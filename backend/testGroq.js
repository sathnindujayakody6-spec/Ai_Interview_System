require('dotenv').config();
const aiService = require('./services/aiService');

async function test() {
  console.log('Testing evaluateAnswer with Groq...');
  const res = await aiService.evaluateAnswer("What is React?", "React is a JavaScript library for building user interfaces.", "Web Development");
  console.log("Evaluate Answer Result:", res);

  console.log('Testing analyzeResume with Groq...');
  const res2 = await aiService.analyzeResume("I am a software engineer with skills in React and Node.js. I have worked on web development projects.");
  console.log("Analyze Resume Result:", res2);
}

test();
