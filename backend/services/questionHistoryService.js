const { QuestionHistory, Interview } = require('../database/db');
const {
  normalizeText,
  normalizeUnicode,
  normalizeQuestionKey,
  computeQuestionFingerprint
} = require('../utils/questionUtils');

/**
 * Retrieves previously presented questions for a user + moduleType + subject/domain
 * so Level-2 cross-assessment duplicate exclusion persists across sessions, refreshes, and logouts.
 */
async function getUserQuestionHistory(userId, moduleType, subjectOrDomain) {
  const uid = String(userId);
  const subjectKey = normalizeText(subjectOrDomain);

  const records = await QuestionHistory.find({
    userId: uid,
    moduleType,
    subjectKey
  });

  const historyItems = (Array.isArray(records) ? records : []).map((rec) => ({
    questionId: rec.questionId ? String(rec.questionId) : '',
    question: rec.questionText,
    options: Array.isArray(rec.options) ? rec.options : [],
    fingerprint: rec.fingerprint || ''
  }));

  // Also incorporate legacy Interview records if moduleType === 'interview'
  if (moduleType === 'interview') {
    try {
      const legacyInterviews = await Interview.find({ userId: uid });
      const seenNorms = new Set(historyItems.map((h) => normalizeQuestionKey(h.question)));
      for (const item of Array.isArray(legacyInterviews) ? legacyInterviews : []) {
        if (normalizeText(item.topic) !== subjectKey || typeof item.question !== 'string') continue;
        const norm = normalizeQuestionKey(item.question);
        if (!norm || seenNorms.has(norm)) continue;
        seenNorms.add(norm);
        historyItems.push({
          questionId: item.questionId ? String(item.questionId) : '',
          question: item.question,
          options: [],
          fingerprint: computeQuestionFingerprint(item.question)
        });
      }
    } catch (err) {
      console.warn('Could not merge legacy Interview history:', err.message);
    }
  }

  return historyItems;
}

/**
 * Persists newly presented questions into QuestionHistory for a user + moduleType + subject/domain.
 */
async function recordPresentedQuestions(userId, moduleType, subjectOrDomain, sessionId, questions = []) {
  const uid = String(userId);
  const subjectKey = normalizeText(subjectOrDomain);
  const existing = await getUserQuestionHistory(uid, moduleType, subjectOrDomain);
  const existingFingerprints = new Set(existing.map((item) => item.fingerprint).filter(Boolean));
  const existingNorms = new Set(existing.map((item) => normalizeQuestionKey(item.question)));

  const now = new Date().toISOString();
  for (const q of questions) {
    const qText = normalizeUnicode(q?.question || '');
    if (!qText) continue;

    const options = Array.isArray(q?.options) ? q.options : [];
    const fingerprint = q?.fingerprint || computeQuestionFingerprint(qText, options);
    const normalizedText = normalizeQuestionKey(qText);

    if (existingFingerprints.has(fingerprint) || existingNorms.has(normalizedText)) {
      continue;
    }

    await QuestionHistory.create({
      userId: uid,
      moduleType,
      subjectOrDomain,
      subjectKey,
      questionId: q?._id ? String(q._id) : (q?.questionId ? String(q.questionId) : ''),
      sessionId: sessionId || '',
      questionText: qText,
      normalizedText,
      fingerprint,
      options,
      presentedAt: now
    });

    existingFingerprints.add(fingerprint);
    existingNorms.add(normalizedText);
  }
}

module.exports = {
  getUserQuestionHistory,
  recordPresentedQuestions
};
