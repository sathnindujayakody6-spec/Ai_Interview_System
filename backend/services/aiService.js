const { CURATED_INTERVIEW_BANK } = require('../data/curatedInterviewBank');
const {
  INTERVIEW_DOMAINS,
  QUIZ_TOPICS,
  normalizeUnicode,
  isPlaceholderVariant,
  isParaphrasedDuplicate,
  normalizeLooseKey,
  resolveCanonicalTopic,
  deduplicateQuizQuestions,
  shuffleArray
} = require('../utils/questionUtils');

require('dotenv').config();

const DEFAULT_TIMEOUT_MS = 18000;
const GROQ_MODELS = [
  process.env.GROQ_MODEL,
  'openai/gpt-oss-20b',
  'qwen/qwen3.8-27b',
  'openai/gpt-oss-120b'
].filter(Boolean);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function classifyHttpError(status, body = {}) {
  const code = body?.error?.code || '';
  if (status === 401 || status === 403 || code === 'invalid_api_key') {
    return 'AI_AUTH_ERROR';
  }
  if (status === 429 || code === 'rate_limit_exceeded') {
    return 'AI_RATE_LIMIT';
  }
  if (status === 404 || code === 'model_not_found') {
    return 'AI_MODEL_NOT_FOUND';
  }
  return 'AI_PROVIDER_ERROR';
}

// Helper to parse JSON from LLM response reliably
function extractJson(str) {
  const cleaned = String(str || '').replace(/```json\s*|```/gi, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end !== -1 && end >= start) {
    return JSON.parse(cleaned.substring(start, end + 1));
  }
  return JSON.parse(cleaned);
}

function extractJsonArray(str) {
  const cleaned = String(str || '').replace(/```json\s*|```/gi, '').trim();
  const tryParse = (candidate) => {
    const normalized = candidate.replace(/,\s*([}\]])/g, '$1');
    return JSON.parse(normalized);
  };

  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start !== -1 && end !== -1 && end >= start) {
    try {
      const parsed = tryParse(cleaned.substring(start, end + 1));
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // Fall through to object-by-object recovery
    }
  }

  try {
    const obj = extractJson(cleaned);
    if (obj && Array.isArray(obj.questions)) {
      return obj.questions;
    }
  } catch {
    // Fall through to object-by-object recovery
  }

  // Recover individual valid JSON objects from partially malformed array output
  const recovered = [];
  let depth = 0;
  let objStart = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      if (depth === 0) objStart = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && objStart !== -1) {
        try {
          const item = tryParse(cleaned.slice(objStart, i + 1));
          if (item && typeof item === 'object') recovered.push(item);
        } catch {
          // Skip malformed item
        }
        objStart = -1;
      }
    }
  }

  if (recovered.length > 0) {
    return recovered;
  }

  throw new Error('Expected JSON array in AI response');
}

// Helper to make call to OpenAI API via native fetch if key is present
async function evaluateWithOpenAI(prompt, apiKey, temperature = 0.7) {
  try {
    const response = await fetchWithTimeout('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature
      })
    });
    const data = await response.json();
    if (!response.ok) {
      const kind = classifyHttpError(response.status, data);
      console.error(`OpenAI ${kind} (${response.status}):`, data?.error?.message || 'Unknown error');
      return { ok: false, errorType: kind, content: null };
    }
    const content = data?.choices?.[0]?.message?.content || null;
    return content ? { ok: true, content } : { ok: false, errorType: 'AI_BAD_RESPONSE', content: null };
  } catch (error) {
    const errorType = error?.name === 'AbortError' ? 'AI_TIMEOUT' : 'AI_NETWORK_ERROR';
    console.error(`OpenAI ${errorType}:`, error.message);
    return { ok: false, errorType, content: null };
  }
}

// Helper to make call to Groq API with automatic model fallback and rate-limit retry
async function evaluateWithGroq(prompt, apiKey, temperature = 0.7) {
  let lastErrorType = 'AI_PROVIDER_ERROR';

  for (const model of GROQ_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model,
            messages: [{ role: 'user', content: prompt }],
            temperature
          })
        });

        const data = await response.json();
        if (!response.ok) {
          lastErrorType = classifyHttpError(response.status, data);
          console.error(`Groq ${lastErrorType} (${response.status}) on model ${model}:`, data?.error?.message || 'Unknown error');

          if (lastErrorType === 'AI_AUTH_ERROR') {
            return { ok: false, errorType: lastErrorType, content: null };
          }
          if (lastErrorType === 'AI_MODEL_NOT_FOUND') {
            break; // Try next fallback model
          }
          if (lastErrorType === 'AI_RATE_LIMIT' && attempt === 0) {
            await sleep(800);
            continue;
          }
          break;
        }

        const content = data?.choices?.[0]?.message?.content || null;
        if (content) {
          return { ok: true, content };
        }
        lastErrorType = 'AI_BAD_RESPONSE';
      } catch (error) {
        lastErrorType = error?.name === 'AbortError' ? 'AI_TIMEOUT' : 'AI_NETWORK_ERROR';
        console.error(`Groq ${lastErrorType} on model ${model}:`, error.message);
        if (attempt === 0) {
          await sleep(400);
        }
      }
    }
  }

  return { ok: false, errorType: lastErrorType, content: null };
}

// Helper to make call to Gemini API
async function evaluateWithGemini(prompt, apiKey) {
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    const data = await response.json();
    if (!response.ok) {
      const kind = classifyHttpError(response.status, data);
      console.error(`Gemini ${kind} (${response.status}):`, data?.error?.message || 'Unknown error');
      return { ok: false, errorType: kind, content: null };
    }
    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    return content ? { ok: true, content } : { ok: false, errorType: 'AI_BAD_RESPONSE', content: null };
  } catch (error) {
    const errorType = error?.name === 'AbortError' ? 'AI_TIMEOUT' : 'AI_NETWORK_ERROR';
    console.error(`Gemini ${errorType}:`, error.message);
    return { ok: false, errorType, content: null };
  }
}

async function callConfiguredProviders(prompt, temperature = 0.7) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  const errors = [];

  if (groqKey) {
    const res = await evaluateWithGroq(prompt, groqKey, temperature);
    if (res.ok && res.content) return { ok: true, content: res.content };
    errors.push(res.errorType);
  }
  if (geminiKey) {
    const res = await evaluateWithGemini(prompt, geminiKey);
    if (res.ok && res.content) return { ok: true, content: res.content };
    errors.push(res.errorType);
  }
  if (openaiKey) {
    const res = await evaluateWithOpenAI(prompt, openaiKey, temperature);
    if (res.ok && res.content) return { ok: true, content: res.content };
    errors.push(res.errorType);
  }

  return {
    ok: false,
    errorType: errors[0] || 'AI_NOT_CONFIGURED',
    content: null
  };
}

// Complex heuristics-based Mock AI engine fallback
const MOCK_AI = {
  analyzeResume(text) {
    const sections = {
      projects: /project|portfolio|work|hackathon|personal work/i.test(text),
      skills: /skills|languages|technologies|expertise|tools/i.test(text),
      experience: /experience|employment|work history|job|internship/i.test(text),
      education: /education|degree|university|college|school|academic/i.test(text),
      summary: /summary|profile|about me|objective/i.test(text)
    };

    const missingSections = [];
    if (!sections.projects) missingSections.push('Projects Section');
    if (!sections.skills) missingSections.push('Technical Skills Section');
    if (!sections.experience) missingSections.push('Work Experience Section');
    if (!sections.education) missingSections.push('Education Section');
    if (!sections.summary) missingSections.push('Professional Summary / Objective');

    const commonSkills = ['react', 'node', 'javascript', 'html', 'css', 'python', 'java', 'sql', 'database', 'git', 'docker', 'aws', 'kubernetes', 'typescript', 'mongodb', 'c\\+\\+', 'networking', 'cybersecurity'];
    const detectedSkills = [];
    commonSkills.forEach(skill => {
      const reg = new RegExp(`\\b${skill}\\b`, 'i');
      if (reg.test(text)) {
        detectedSkills.push(skill.toUpperCase() === 'SQL' || skill.toUpperCase() === 'AWS' || skill.toUpperCase() === 'CSS' || skill.toUpperCase() === 'HTML' ? skill.toUpperCase() : skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    });

    let experienceLevel = 'Junior / Entry Level';
    const midRegex = /mid-level|2-4 years|3\+ years|4 years/i;
    const seniorRegex = /senior|lead|5\+ years|8\+ years|10 years/i;
    if (seniorRegex.test(text)) {
      experienceLevel = 'Senior Level';
    } else if (midRegex.test(text)) {
      experienceLevel = 'Mid Level';
    }

    const grammarIssues = [];
    if (text.length > 50 && !/[.!?]$/.test(text.trim())) {
      grammarIssues.push('Missing ending punctuation in sentences.');
    }
    if (/\bi\b/g.test(text)) {
      grammarIssues.push("Ensure personal pronoun 'I' is capitalized.");
    }
    if (/gonna|wanna/i.test(text)) {
      grammarIssues.push("Avoid informal contractions like 'gonna' or 'wanna'. Use formal language.");
    }

    const feedback = [];
    if (missingSections.length > 0) {
      feedback.push(`Include a dedicated ${missingSections[0]} to make your resume structure professional.`);
    }
    if (detectedSkills.length < 4) {
      feedback.push('Add more technical keywords to pass automated ATS screening filters.');
    } else {
      feedback.push(`Excellent keywords list! You have highlighted strong technologies like ${detectedSkills.slice(0, 3).join(', ')}.`);
    }
    if (!sections.summary) {
      feedback.push("A short 3-sentence summary at the top helps capture recruiters' attention instantly.");
    }
    if (experienceLevel === 'Junior / Entry Level' && detectedSkills.includes('React') && !sections.projects) {
      feedback.push('As an entry-level React developer, including links to active GitHub projects is highly recommended.');
    }

    const score = Math.max(40, 100 - (missingSections.length * 10) - (grammarIssues.length * 5) + (detectedSkills.length * 2));

    return {
      missingSections,
      skills: detectedSkills,
      experienceLevel,
      grammarIssues,
      feedback,
      score: Math.min(score, 98)
    };
  },

  evaluateAnswer(question, answer, topic) {
    const cleanAns = answer.trim().toLowerCase();
    const words = cleanAns.split(/\s+/).length;

    if (words < 5) {
      return {
        technicalAccuracy: 2,
        grammar: 5,
        completeness: 2,
        feedback: 'Your answer is too short. Please provide a detailed response with technical examples.',
        confidenceScore: 3
      };
    }

    const keyTerms = [];

    if (topic === 'Software Engineering' || /react|state|props|solid|architecture|pattern|test/i.test(question)) {
      keyTerms.push('architecture', 'component', 'design', 'pattern', 'test', 'complexity', 'scalability', 'maintainability', 'interface', 'dependency');
    } else if (topic === 'Web Development' || /css|html|javascript|cors|dom|http/i.test(question)) {
      keyTerms.push('dom', 'css', 'html', 'javascript', 'event', 'asynchronous', 'promise', 'http', 'browser', 'api', 'state', 'props');
    } else if (topic === 'Data Science' || /machine learning|regression|overfitting|bias|variance/i.test(question)) {
      keyTerms.push('data', 'model', 'training', 'test', 'overfitting', 'algorithm', 'features', 'accuracy', 'regression', 'gradient', 'validation');
    } else if (topic === 'Networking' || /dns|ip|tcp|udp|http|tls/i.test(question)) {
      keyTerms.push('ip', 'protocol', 'packets', 'tcp', 'udp', 'connection', 'handshake', 'port', 'dns', 'router', 'client', 'server');
    } else if (topic === 'Cyber Security' || /encryption|xss|sql injection|csrf|auth/i.test(question)) {
      keyTerms.push('security', 'encryption', 'vulnerability', 'attack', 'authentication', 'authorization', 'token', 'sql injection', 'xss', 'hash');
    } else {
      keyTerms.push('experience', 'skills', 'project', 'team', 'challenge', 'outcome', 'learn', 'communication', 'priority', 'impact');
    }

    let matchCount = 0;
    keyTerms.forEach(term => {
      if (cleanAns.includes(term)) matchCount++;
    });

    const technicalAccuracy = Math.min(10, Math.max(3, Math.round((matchCount / keyTerms.length) * 12) + 3));
    const completeness = Math.min(10, Math.max(3, Math.round((words / 45) * 5) + 3));

    let grammarScore = 10;
    const typos = [/\bi'm\b/i, /\bdon't\b/i, /\bcant\b/i, /\bdont\b/i, /\bthey're\b/i];
    typos.forEach(t => {
      if (t.test(answer)) grammarScore--;
    });
    if (words > 10 && !/[.!?]$/.test(answer.trim())) grammarScore--;
    grammarScore = Math.max(5, grammarScore);

    const confidenceScore = Math.round((words > 30 ? 8 : 5) + (matchCount > 2 ? 2 : 0));

    let feedback = '';
    if (technicalAccuracy > 7) {
      feedback = 'Excellent answer! You mentioned key terms and explained the concepts clearly. To make it perfect, discuss a real-world project example where you applied this.';
    } else if (technicalAccuracy > 5) {
      feedback = `Good attempt. Your answer covers some basics but could be more precise. Consider explaining how these concepts relate to ${keyTerms.slice(0, 3).join(', ')}.`;
    } else {
      feedback = `The response is a bit brief or misses core technical explanations. Be sure to elaborate on terms like ${keyTerms.slice(0, 3).join(', ')} to demonstrate deeper understanding.`;
    }

    return {
      technicalAccuracy,
      grammar: grammarScore,
      completeness,
      feedback,
      confidenceScore: Math.min(10, confidenceScore)
    };
  },

  recommendCareer(quizAttempts, interviewAttempts) {
    const topicScores = {};
    const topicCounts = {};

    const addScore = (topic, score) => {
      if (!topic) return;
      const normalizedTopic = topic.trim().toLowerCase();
      if (!topicScores[normalizedTopic]) {
        topicScores[normalizedTopic] = 0;
        topicCounts[normalizedTopic] = 0;
      }
      topicScores[normalizedTopic] += score;
      topicCounts[normalizedTopic]++;
    };

    quizAttempts.forEach(q => addScore(q.topic, q.score || 0));
    interviewAttempts.forEach(i => addScore(i.topic, i.score || 0));

    let bestTopic = 'web development';
    let bestAvg = 0;

    for (const t in topicScores) {
      const avg = topicScores[t] / topicCounts[t];
      if (avg > bestAvg) {
        bestAvg = avg;
        bestTopic = t;
      }
    }

    let recommendedCareer = 'Full Stack Web Developer';
    let explanation = 'You show high proficiency in Web Development and general systems design, making you ideal for full stack development.';
    let jobs = [
      { title: 'Junior Frontend React Developer', type: 'Graduate Position', company: 'TechCorp Solutions', location: 'Remote / Bengaluru' },
      { title: 'Node.js Fullstack Intern', type: 'Internship', company: 'InnoSoft Systems', location: 'Hybrid / Pune' }
    ];

    if (bestTopic.includes('data science')) {
      recommendedCareer = 'Data Scientist / ML Engineer';
      explanation = 'Your high scores in Data Science and Database modules reflect a strong analytical mind, great for analytics and training AI models.';
      jobs = [
        { title: 'Data Analyst Graduate', type: 'Graduate Position', company: 'DataSync Analytics', location: 'Office / Delhi' },
        { title: 'AI/ML Engineering Intern', type: 'Internship', company: 'DeepMind Tech Labs', location: 'Remote' }
      ];
    } else if (bestTopic.includes('networking')) {
      recommendedCareer = 'Network Engineer / Cloud Associate';
      explanation = 'With excellent understanding of routing protocols, IP routing, and DNS, you are well-positioned for cloud networking or system operations.';
      jobs = [
        { title: 'Cloud Infrastructure Graduate', type: 'Graduate Position', company: 'SkyNet Services', location: 'Office / Mumbai' },
        { title: 'Network Systems Intern', type: 'Internship', company: 'CoreRoute Telecom', location: 'Remote' }
      ];
    } else if (bestTopic.includes('security')) {
      recommendedCareer = 'Cybersecurity Analyst / SecOps Engineer';
      explanation = 'Your strong scores in Cyber Security reflect good knowledge of cryptographic protocols, access control lists, and firewalls.';
      jobs = [
        { title: 'Security Analyst (SOC)', type: 'Graduate Position', company: 'SecureSphere Defense', location: 'Hybrid / Noida' },
        { title: 'Penetration Testing Intern', type: 'Internship', company: 'CyberGuard Consultants', location: 'Remote' }
      ];
    } else if (bestTopic.includes('software engineering') || bestTopic.includes('java')) {
      recommendedCareer = 'Backend Software Engineer';
      explanation = 'Your high logical precision in core object-oriented structures and software design principles is perfect for large scale backend services.';
      jobs = [
        { title: 'Graduate Software Engineer (Java)', type: 'Graduate Position', company: 'Global Finance Tech', location: 'Office / Bengaluru' },
        { title: 'Backend Systems Intern', type: 'Internship', company: 'MicroServe Corp', location: 'Remote' }
      ];
    }

    return {
      recommendedCareer,
      explanation,
      jobs
    };
  }
};

async function analyzeResume(resumeText) {
  const prompt = `Analyze the following CV/Resume text and output a JSON object containing:
1. "missingSections": array of strings (e.g. "Projects Section", "Professional Summary")
2. "skills": array of technical skills detected
3. "experienceLevel": "Junior / Entry Level" or "Mid Level" or "Senior Level"
4. "grammarIssues": array of strings listing style/grammar recommendations
5. "feedback": array of strings offering constructive feedback on how to improve the CV
6. "score": number from 0 to 100 based on CV strength.

Format the response strictly as valid JSON, with no markdown styling around the JSON.
Here is the resume text:
${resumeText}`;

  const res = await callConfiguredProviders(prompt, 0.4);
  if (res.ok && res.content) {
    try {
      return extractJson(res.content);
    } catch (err) {
      console.error('Failed to parse AI JSON response for resume:', err.message);
    }
  }

  return MOCK_AI.analyzeResume(resumeText);
}

async function evaluateAnswer(question, answer, topic) {
  const prompt = `You are a technical interviewer. Evaluate the student's answer to the interview question in the topic of "${topic}".
Question: "${question}"
Student's Answer: "${answer}"

Analyze the answer and output a JSON object containing:
1. "technicalAccuracy": number from 1 to 10
2. "grammar": number from 1 to 10
3. "completeness": number from 1 to 10
4. "feedback": detailed written response constructive evaluation
5. "confidenceScore": number from 1 to 10 (confidence and assertiveness of tone)

Format the response strictly as valid JSON, with no markdown styling around the JSON.`;

  const res = await callConfiguredProviders(prompt, 0.5);
  if (res.ok && res.content) {
    try {
      const parsed = extractJson(res.content);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    } catch (err) {
      console.error('Failed to parse AI JSON response for answer evaluation:', err.message);
    }
  }

  return MOCK_AI.evaluateAnswer(question, answer, topic);
}

function getCareerRecommendation(quizAttempts, interviewAttempts) {
  return MOCK_AI.recommendCareer(quizAttempts, interviewAttempts);
}

/**
 * Generates up to `count` strictly unique, schema-validated MCQs for `topic`
 * using bounded recovery retries if partial/duplicate candidates are returned.
 */
async function generateQuizQuestions(topic, count = 10, existingItems = []) {
  const canonicalTopic = resolveCanonicalTopic(topic, QUIZ_TOPICS);
  const collected = [];
  const avoidItems = [...(existingItems || [])];

  for (let round = 0; round < 3 && collected.length < count; round++) {
    const needed = count - collected.length;
    const requestCount = Math.min(15, needed + 3);
    const avoidTexts = avoidItems
      .map((item) => (typeof item === 'string' ? item : item?.question))
      .filter(Boolean)
      .slice(-30);

    const prompt = `Generate exactly ${requestCount} strictly UNIQUE, technically accurate multiple-choice questions for the Assessment Subject: "${canonicalTopic}".
Rules:
- Cover diverse concepts across theory, practical application, code/syntax, debugging, and real-world scenarios.
- Every question MUST test a completely distinct concept.
- NEVER include "(Variant N)" or repeat/rephrase any excluded question below.
- Each object MUST have:
  "topic": "${canonicalTopic}",
  "question": string (clear, unambiguous, grammatically correct),
  "options": array of exactly 4 distinct non-empty strings,
  "correctAnswer": string matching one of the 4 options verbatim,
  "explanation": non-empty string explaining why the answer is correct.
- Return ONLY a valid raw JSON array, with no markdown fences or extra text. Escape all internal double quotes cleanly (or use backticks/single quotes inside strings).
${avoidTexts.length > 0 ? `\nPreviously asked or existing questions to EXCLUDE (do not repeat or paraphrase):\n${avoidTexts.map((q, i) => `${i + 1}. ${q}`).join('\n')}` : ''}`;

    const res = await callConfiguredProviders(prompt, 0.75 + round * 0.08);
    if (!res.ok || !res.content) {
      if (res.errorType === 'AI_AUTH_ERROR' || res.errorType === 'AI_NOT_CONFIGURED') {
        break;
      }
      continue;
    }

    try {
      const parsed = extractJsonArray(res.content);
      const validBatch = deduplicateQuizQuestions(parsed, canonicalTopic);
      for (const candidate of validBatch) {
        if (!candidate.explanation) continue;
        if (isParaphrasedDuplicate(candidate.question, avoidItems, candidate.options)) continue;

        avoidItems.push({ question: candidate.question, options: candidate.options });
        collected.push(candidate);
        if (collected.length >= count) break;
      }
    } catch (err) {
      console.error(`AI quiz generation parse error (round ${round + 1}):`, err.message);
    }
  }

  return collected.slice(0, count);
}

const DOMAIN_DIVERSITY_ANGLES = [
  'core fundamentals and underlying principles',
  'system design, architecture, and scalability',
  'debugging, troubleshooting, and failure recovery',
  'performance optimization and edge cases',
  'security, reliability, and best practices',
  'real-world scenario trade-offs and testing',
  'behavioral collaboration and decision-making',
  'practical implementation and code/data quality'
];

/**
 * Generates a validated batch of `count` strictly unique domain-specific interview questions
 * with bounded recovery rounds and structured JSON validation.
 */
async function generateInterviewQuestionBatch(topic, count = 10, existingTexts = []) {
  const canonicalTopic = resolveCanonicalTopic(topic, INTERVIEW_DOMAINS);
  const avoidTexts = (existingTexts || [])
    .filter((q) => typeof q === 'string' && q.trim())
    .map((q) => normalizeUnicode(q));

  const collected = [];
  let lastErrorType = null;

  for (let round = 0; round < 3 && collected.length < count; round++) {
    const needed = count - collected.length;
    const requestCount = Math.min(14, needed + 3);
    const recentAvoid = [...avoidTexts, ...collected.map((c) => c.question)].slice(-35);

    const prompt = `Generate exactly ${requestCount} strictly UNIQUE, professional interview questions for the Assessment Domain: "${canonicalTopic}".
Requirements:
- Cover distinct subtopics and angles: ${DOMAIN_DIVERSITY_ANGLES.slice(0, 6).join(', ')}.
- Include a realistic mix of conceptual, practical, analytical, and scenario-based questions tailored strictly to "${canonicalTopic}".
- Never mix unrelated domains.
- Never repeat, rephrase, or produce semantically equivalent questions to any excluded question below.
- Return ONLY a valid raw JSON array of objects, with no markdown fences or prose.
- Each object MUST have:
  "question": non-empty string (at least 15 characters, professional interview question),
  "topic": "${canonicalTopic}",
  "competency": short string naming the specific skill/concept tested,
  "difficulty": "Foundational" | "Intermediate" | "Applied"
${recentAvoid.length > 0 ? `\nExcluded previously asked questions (DO NOT repeat or paraphrase):\n${recentAvoid.map((q, i) => `${i + 1}. ${q}`).join('\n')}` : ''}`;

    const res = await callConfiguredProviders(prompt, 0.8 + round * 0.05);
    if (!res.ok || !res.content) {
      lastErrorType = res.errorType;
      if (res.errorType === 'AI_AUTH_ERROR' || res.errorType === 'AI_NOT_CONFIGURED') {
        break;
      }
      continue;
    }

    try {
      const parsed = extractJsonArray(res.content);
      if (!Array.isArray(parsed)) continue;

      for (const item of parsed) {
        const qText = typeof item === 'string'
          ? normalizeUnicode(item)
          : normalizeUnicode(item?.question || '');
        if (!qText || qText.length < 15 || isPlaceholderVariant(qText)) continue;

        const allExisting = [...avoidTexts, ...collected.map((c) => c.question)];
        if (isParaphrasedDuplicate(qText, allExisting)) continue;

        const slug = normalizeLooseKey(qText).slice(0, 20).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const questionId = `ai-${slug || 'q'}-${Date.now().toString(36)}-${collected.length + 1}`;
        collected.push({
          questionId,
          topic: canonicalTopic,
          question: qText,
          competency: normalizeUnicode(item?.competency || canonicalTopic),
          difficulty: normalizeUnicode(item?.difficulty || 'Intermediate')
        });

        if (collected.length >= count) break;
      }
    } catch (err) {
      lastErrorType = 'AI_BAD_RESPONSE';
      console.error(`AI interview batch parse error (round ${round + 1}):`, err.message);
    }
  }

  return {
    questions: collected,
    errorType: collected.length >= count ? null : lastErrorType
  };
}

async function generateInterviewQuestion(topic, options = {}) {
  const canonicalTopic = resolveCanonicalTopic(topic, INTERVIEW_DOMAINS);
  const {
    sessionAskedIds = [],
    sessionAskedQuestions = [],
    historyAskedQuestions = []
  } = options;

  const bank = CURATED_INTERVIEW_BANK[canonicalTopic] || [];
  const bankById = new Map(bank.map((item) => [item.questionId, item.question]));

  const strictIds = new Set((sessionAskedIds || []).map(String));
  const strictTexts = [
    ...(sessionAskedQuestions || []),
    ...Array.from(strictIds).map((id) => bankById.get(id)).filter(Boolean)
  ];

  const allAvoidTexts = [...strictTexts, ...(historyAskedQuestions || [])];

  const batchResult = await generateInterviewQuestionBatch(canonicalTopic, 1, allAvoidTexts);
  if (batchResult.questions.length > 0) {
    return batchResult.questions[0];
  }

  const unseenAll = bank.filter(
    (item) =>
      !strictIds.has(item.questionId) &&
      !isParaphrasedDuplicate(item.question, allAvoidTexts)
  );
  if (unseenAll.length > 0) {
    const picked = shuffleArray(unseenAll)[0];
    return {
      questionId: picked.questionId,
      topic: canonicalTopic,
      question: picked.question
    };
  }

  const unseenInSession = bank.filter(
    (item) =>
      !strictIds.has(item.questionId) &&
      !isParaphrasedDuplicate(item.question, strictTexts)
  );
  if (unseenInSession.length > 0) {
    const picked = shuffleArray(unseenInSession)[0];
    return {
      questionId: picked.questionId,
      topic: canonicalTopic,
      question: picked.question
    };
  }

  return null;
}

module.exports = {
  analyzeResume,
  evaluateAnswer,
  getCareerRecommendation,
  generateInterviewQuestion,
  generateInterviewQuestionBatch,
  generateQuizQuestions
};
