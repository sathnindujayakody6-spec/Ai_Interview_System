const mongoose = require('mongoose');
const { CURATED_QUIZ_BANK } = require('./data/curatedQuizBank');
const {
  QUIZ_TOPICS,
  QUIZ_QUESTION_LIMIT,
  deduplicateQuizQuestions
} = require('./utils/questionUtils');
require('dotenv').config();

const QuizSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true }
}, { timestamps: true });

const Quiz = mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema);

async function fetchQuestionsFromGroq(topic) {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey) throw new Error('No GROQ_API_KEY');

  const prompt = `Generate 12 strictly UNIQUE, scenario-based real-world technical interview multiple-choice questions for the topic: ${topic}.
Return strictly a JSON array of objects.
Each object must have:
"topic" (value: "${topic}"),
"question" (string, a realistic scenario without any "(Variant N)" labels),
"options" (array of exactly 4 strings, clear and distinct),
"correctAnswer" (string that exactly matches one option),
"explanation" (string).
Do NOT include markdown formatting like \`\`\`json. Return only the raw JSON array.`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${groqKey}`
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8
    })
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content.trim();
  const start = content.indexOf('[');
  const end = content.lastIndexOf(']');
  const parsed = JSON.parse(content.substring(start, end + 1));
  return deduplicateQuizQuestions(parsed, topic);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  await Quiz.deleteMany({});
  console.log('Wiped existing questions.');

  for (const topic of QUIZ_TOPICS) {
    console.log(`Generating unique questions for ${topic} via AI...`);
    let uniqueQuestions = [];
    let attempts = 0;
    while (uniqueQuestions.length < QUIZ_QUESTION_LIMIT && attempts < 2) {
      try {
        const fetched = await fetchQuestionsFromGroq(topic);
        uniqueQuestions = deduplicateQuizQuestions([...uniqueQuestions, ...fetched], topic);
        if (uniqueQuestions.length >= QUIZ_QUESTION_LIMIT) break;
      } catch (err) {
        attempts++;
        console.log(`Attempt ${attempts} failed for ${topic}: ${err.message}.`);
        if (attempts < 2) await sleep(5000);
      }
    }

    const curatedForTopic = CURATED_QUIZ_BANK.filter((q) => q.topic === topic);
    uniqueQuestions = deduplicateQuizQuestions([...uniqueQuestions, ...curatedForTopic], topic);

    await Quiz.insertMany(uniqueQuestions);
    console.log(`Inserted ${uniqueQuestions.length} strictly unique questions for ${topic}.`);
  }

  console.log('Completed seeding unique real-world questions across all topics!');
  process.exit(0);
}

run();
