const crypto = require('crypto');

const QUIZ_TOPICS = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Database', 'Networking'];
const INTERVIEW_DOMAINS = [
  'Software Engineering',
  'Web Development',
  'Data Science',
  'Networking',
  'Cyber Security',
  'HR'
];
const QUIZ_QUESTION_LIMIT = 10;
const INTERVIEW_QUESTION_LIMIT = 10;

const PLACEHOLDER_VARIANT_REGEX = /(?:\(\s*(?:variant|scenario\s*context)\s*\d+\s*\)|\[\s*variant\s*\d+\s*\])\s*$/i;

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'what', 'which', 'who', 'whom', 'where', 'when', 'why', 'how', 'does', 'do', 'did',
  'in', 'on', 'at', 'by', 'for', 'with', 'from', 'to', 'of', 'as', 'into', 'between',
  'and', 'or', 'not', 'that', 'this', 'these', 'those', 'it', 'its', 'you', 'your',
  'can', 'could', 'would', 'should', 'will', 'used', 'using', 'use', 'about',
  'explain', 'describe', 'tell', 'give', 'example', 'difference', 'compare',
  'following', 'most', 'best', 'correct', 'modern', 'mainly', 'primarily', 'typically'
]);

const PURPOSE_SYNONYM_REGEX = /\b(purpose of|primarily used for|mainly used for|used for|main role of|role of|stand for|stands for)\b/gi;

function normalizeUnicode(value) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFKC').trim().replace(/\s+/g, ' ');
}

function normalizeText(value) {
  return normalizeUnicode(value).toLowerCase();
}

function isPlaceholderVariant(questionText) {
  if (typeof questionText !== 'string') return false;
  return PLACEHOLDER_VARIANT_REGEX.test(normalizeUnicode(questionText));
}

function normalizeQuestionKey(questionText) {
  if (typeof questionText !== 'string') return '';
  return normalizeUnicode(questionText)
    .replace(PLACEHOLDER_VARIANT_REGEX, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Normalizes prose while preserving operators and code-like syntax tokens
 * (e.g. ===, ==, !==, ??, ||, &&, <tag>, CSS selectors) so distinct code
 * questions are never collapsed into identical strings.
 */
function normalizeSyntaxAwareKey(questionText) {
  return normalizeQuestionKey(questionText)
    .replace(PURPOSE_SYNONYM_REGEX, ' purpose ')
    .replace(/[,:;!?'"`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeLooseKey(questionText) {
  return normalizeQuestionKey(questionText)
    .replace(PURPOSE_SYNONYM_REGEX, ' purpose ')
    .replace(/\?\?/g, ' __NULLISH__ ')
    .replace(/[^\w\s<>#=.|&-]/g, ' ')
    .replace(/__NULLISH__/g, '??')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts technically meaningful code/syntax/protocol tokens so questions about
 * different operators, tags, hooks, or protocols are not falsely flagged as duplicates.
 */
function extractSyntaxTokens(text) {
  const normalized = normalizeUnicode(text);
  const tokens = new Set();

  const matches = [
    normalized.match(/<\/?[a-zA-Z][a-zA-Z0-9-]*\b[^>]*>/g) || [],
    normalized.match(/(?:===|!==|==|!=|>=|<=|\?\?|\|\||&&|=>)/g) || [],
    normalized.match(/\b(?:use[A-Z][a-zA-Z0-9]*|React\.memo|Array\.prototype\.[a-zA-Z]+|Object\.[a-zA-Z]+|Promise\.[a-zA-Z]+|structuredClone|AbortController|WeakMap|WeakSet|AtomicInteger|ConcurrentHashMap|HashMap|FULL JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|GROUP BY|ORDER BY|HAVING|DISTINCT|YEAR|TTL|MTU|CIDR|BGP|ARP|DHCP|ICMP|TCP|UDP|DNS|HTTP\/?[123]?|HTTPS|TLS|SSL|CORS|XSS|CSRF|SSRF|IDOR|RBAC|ABAC|CSP|JWT|PCA|KNN|SVM|L1|L2|ROC-AUC|F1-score|MAE|MSE|RMSE|R-squared)\b/g) || [],
    normalized.match(/\b[a-z]+(?:-[a-z]+)+\b/g) || []
  ];

  for (const group of matches) {
    for (const item of group) {
      tokens.add(item.toLowerCase().replace(/\s+/g, ' '));
    }
  }

  return tokens;
}

function stemToken(token) {
  let t = token.toLowerCase();
  if (t.length > 6 && t.endsWith('ations')) t = t.slice(0, -6) + 'at';
  else if (t.length > 5 && t.endsWith('ation')) t = t.slice(0, -5) + 'at';
  else if (t.length > 4 && t.endsWith('ies')) t = t.slice(0, -3) + 'y';
  else if (t.length > 4 && t.endsWith('ing')) t = t.slice(0, -3);
  else if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') && !t.endsWith('us') && !t.endsWith('is')) {
    t = t.slice(0, -1);
  }
  if (t.length > 4 && t.endsWith('e')) t = t.slice(0, -1);
  if (t.length > 4 && t.endsWith('ed')) t = t.slice(0, -2);
  return t;
}

function tokenizeSignificantWords(text) {
  const tokens = normalizeLooseKey(text)
    .split(' ')
    .map(stemToken)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  return new Set(tokens);
}

function normalizeOptionsSignature(options) {
  if (!Array.isArray(options) || options.length === 0) return '';
  return options
    .map((o) => normalizeText(String(o || '')))
    .filter(Boolean)
    .sort()
    .join('||');
}

function computeQuestionFingerprint(questionText, options = []) {
  const base = normalizeSyntaxAwareKey(questionText);
  const optSig = normalizeOptionsSignature(options);
  const payload = optSig ? `${base}::${optSig}` : base;
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function hasConflictingSyntaxTokens(tokensA, tokensB) {
  if (tokensA.size === 0 || tokensB.size === 0) return false;
  const onlyInA = [...tokensA].filter((t) => !tokensB.has(t));
  const onlyInB = [...tokensB].filter((t) => !tokensA.has(t));
  return onlyInA.length > 0 && onlyInB.length > 0;
}

function isParaphrasedDuplicate(candidateText, existingItems = [], candidateOptions = []) {
  if (!candidateText || typeof candidateText !== 'string') return true;
  const trimmed = normalizeUnicode(candidateText);
  if (!trimmed || trimmed.length < 10 || isPlaceholderVariant(trimmed)) return true;

  const candidateExact = normalizeQuestionKey(trimmed);
  const candidateSyntax = normalizeSyntaxAwareKey(trimmed);
  const candidateOptSig = normalizeOptionsSignature(candidateOptions);
  const candidateSyntaxTokens = extractSyntaxTokens(trimmed);
  const candidateWords = tokenizeSignificantWords(trimmed);

  for (const prevItem of existingItems) {
    const prevText = typeof prevItem === 'string' ? prevItem : prevItem?.question;
    const prevOptions = typeof prevItem === 'string' ? [] : (prevItem?.options || []);
    if (typeof prevText !== 'string' || !prevText.trim()) continue;

    if (normalizeQuestionKey(prevText) === candidateExact) return true;
    if (normalizeSyntaxAwareKey(prevText) === candidateSyntax) return true;

    // Reordered identical option set with overlapping concept
    const prevOptSig = normalizeOptionsSignature(prevOptions);
    if (candidateOptSig && prevOptSig && candidateOptSig === prevOptSig) {
      const prevWordsForOpts = tokenizeSignificantWords(prevText);
      let optOverlap = 0;
      for (const w of candidateWords) {
        if (prevWordsForOpts.has(w)) optOverlap++;
      }
      if (optOverlap >= 2) return true;
    }

    // Preserve distinct code/operator/protocol/hook questions
    const prevSyntaxTokens = extractSyntaxTokens(prevText);
    if (hasConflictingSyntaxTokens(candidateSyntaxTokens, prevSyntaxTokens)) {
      continue;
    }

    const prevWords = tokenizeSignificantWords(prevText);
    if (candidateWords.size >= 2 && prevWords.size >= 2) {
      let intersection = 0;
      for (const token of candidateWords) {
        if (prevWords.has(token)) intersection++;
      }
      const minSize = Math.min(candidateWords.size, prevWords.size);
      const maxSize = Math.max(candidateWords.size, prevWords.size);
      const unionSize = candidateWords.size + prevWords.size - intersection;
      const containmentThreshold = minSize <= 3 ? 0.99 : 0.78;

      if (
        (unionSize > 0 && intersection / unionSize >= 0.68) ||
        (minSize >= 3 && maxSize <= minSize * 2 && intersection / minSize >= containmentThreshold)
      ) {
        return true;
      }
    }
  }

  return false;
}

function resolveCanonicalTopic(topic, allowedTopics = []) {
  if (typeof topic !== 'string') return '';
  const trimmed = normalizeUnicode(topic);
  if (!trimmed) return '';
  const lower = trimmed.toLowerCase();
  const matched = allowedTopics.find((item) => item.toLowerCase() === lower);
  return matched || trimmed;
}

function sanitizeQuizQuestion(raw, fallbackTopic = '') {
  if (!raw || typeof raw !== 'object') return null;

  const topic = resolveCanonicalTopic(raw.topic || fallbackTopic, QUIZ_TOPICS);
  const question = typeof raw.question === 'string' ? normalizeUnicode(raw.question) : '';
  if (!topic || !question || isPlaceholderVariant(question)) return null;

  if (!Array.isArray(raw.options)) return null;
  const seenOptions = new Set();
  const options = [];
  for (const opt of raw.options) {
    if (typeof opt !== 'string') continue;
    const cleaned = normalizeUnicode(opt);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seenOptions.has(key)) {
      seenOptions.add(key);
      options.push(cleaned);
    }
  }

  if (options.length !== 4) return null;

  const rawAnswer = typeof raw.correctAnswer === 'string' ? normalizeUnicode(raw.correctAnswer) : '';
  let matchedOption = null;

  if (rawAnswer) {
    matchedOption =
      options.find((opt) => opt === rawAnswer) ||
      options.find((opt) => opt.toLowerCase() === rawAnswer.toLowerCase());
  } else if (Number.isInteger(raw.correctIndex) && raw.correctIndex >= 0 && raw.correctIndex < 4) {
    matchedOption = options[raw.correctIndex];
  }

  if (!matchedOption) return null;

  const explanation = typeof raw.explanation === 'string' ? normalizeUnicode(raw.explanation) : '';

  const questionNumber = Number.isInteger(raw.questionNumber) && raw.questionNumber >= 1
    ? raw.questionNumber
    : undefined;

  return {
    ...(raw._id ? { _id: raw._id } : {}),
    ...(questionNumber ? { questionNumber } : {}),
    topic,
    question,
    options,
    correctAnswer: matchedOption,
    explanation,
    fingerprint: computeQuestionFingerprint(question, options)
  };
}

function deduplicateQuizQuestions(questions, fallbackTopic = '') {
  if (!Array.isArray(questions)) return [];
  const itemsByTopic = new Map();
  const unique = [];

  for (const item of questions) {
    const sanitized = sanitizeQuizQuestion(item, fallbackTopic);
    if (!sanitized) continue;

    const topicKey = normalizeText(sanitized.topic);
    const existingForTopic = itemsByTopic.get(topicKey) || [];
    if (isParaphrasedDuplicate(sanitized.question, existingForTopic, sanitized.options)) {
      continue;
    }

    existingForTopic.push({ question: sanitized.question, options: sanitized.options });
    itemsByTopic.set(topicKey, existingForTopic);
    unique.push(sanitized);
  }

  return unique;
}

function shuffleArray(items) {
  const arr = Array.isArray(items) ? [...items] : [];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

module.exports = {
  QUIZ_TOPICS,
  INTERVIEW_DOMAINS,
  QUIZ_QUESTION_LIMIT,
  INTERVIEW_QUESTION_LIMIT,
  normalizeUnicode,
  normalizeText,
  isPlaceholderVariant,
  normalizeQuestionKey,
  normalizeSyntaxAwareKey,
  normalizeLooseKey,
  extractSyntaxTokens,
  tokenizeSignificantWords,
  computeQuestionFingerprint,
  isParaphrasedDuplicate,
  resolveCanonicalTopic,
  sanitizeQuizQuestion,
  deduplicateQuizQuestions,
  shuffleArray
};
