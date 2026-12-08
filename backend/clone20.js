const { connectDB } = require('./database/db');
const { syncAndCleanQuizDatabase } = require('./services/quizBankService');
require('dotenv').config();

async function run() {
  await connectDB();
  console.log('Connected to database. Running deduplication and quiz bank sync...');
  await syncAndCleanQuizDatabase();
  console.log('Quiz database deduplicated and verified with unique questions per subject.');
  process.exit(0);
}

run().catch((err) => {
  console.error('Quiz cleanup failed:', err);
  process.exit(1);
});
