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

async function generateQuestions(topic) {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey) throw new Error('No GROQ_API_KEY');

  const prompt = `Generate 12 strictly UNIQUE challenging multiple-choice questions for the topic: ${topic}.
Return strictly a JSON array of objects.
Each object must have:
"topic" (value: "${topic}"),
"question" (string, never append "(Variant N)" or repeat another question),
"options" (array of exactly 4 distinct strings),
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
      temperature: 0.7
    })
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content.trim();
  const start = content.indexOf('[');
  const end = content.lastIndexOf(']');
  const parsed = JSON.parse(content.substring(start, end + 1));
  return deduplicateQuizQuestions(parsed, topic);
}

async function run() {
  console.log('Connecting to DB...');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');

  for (const topic of QUIZ_TOPICS) {
    console.log(`Seeding unique questions for topic: ${topic}...`);
    let uniqueForTopic = [];
    try {
      uniqueForTopic = await generateQuestions(topic);
    } catch (e) {
      console.warn(`AI generation failed for ${topic} (${e.message}), using curated bank.`);
    }

    // Top up with curated bank if AI returned fewer than QUIZ_QUESTION_LIMIT unique questions
    const curatedForTopic = CURATED_QUIZ_BANK.filter((q) => q.topic === topic);
    uniqueForTopic = deduplicateQuizQuestions([...uniqueForTopic, ...curatedForTopic], topic);

    if (uniqueForTopic.length >= QUIZ_QUESTION_LIMIT) {
      await Quiz.deleteMany({ topic });
      await Quiz.insertMany(uniqueForTopic);
      console.log(`Inserted ${uniqueForTopic.length} strictly unique questions for ${topic}`);
    }
  }

  console.log('Finished seeding unique quiz questions!');
  process.exit(0);
}

run();
