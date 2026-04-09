// localStorage-based progress tracking for Elise

const STORAGE_KEY = 'drivers-prep-progress';

function getProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getTopicProgress(topicId) {
  const progress = getProgress();
  return progress[topicId] || { lessonsRead: [], quizScores: [], bestScore: 0, completed: false };
}

export function markLessonRead(topicId, lessonIndex) {
  const progress = getProgress();
  if (!progress[topicId]) {
    progress[topicId] = { lessonsRead: [], quizScores: [], bestScore: 0, completed: false };
  }
  if (!progress[topicId].lessonsRead.includes(lessonIndex)) {
    progress[topicId].lessonsRead.push(lessonIndex);
  }
  saveProgress(progress);
}

export function saveQuizScore(topicId, score, total) {
  const progress = getProgress();
  if (!progress[topicId]) {
    progress[topicId] = { lessonsRead: [], quizScores: [], bestScore: 0, completed: false };
  }
  const pct = Math.round((score / total) * 100);
  progress[topicId].quizScores.push({ score, total, pct, date: new Date().toISOString() });
  if (pct > progress[topicId].bestScore) {
    progress[topicId].bestScore = pct;
  }
  if (pct >= 80) {
    progress[topicId].completed = true;
  }
  saveProgress(progress);
  return pct;
}

export function getAllProgress() {
  return getProgress();
}

export function getOverallStats(topics) {
  const progress = getProgress();
  const totalTopics = topics.length;
  const completedTopics = topics.filter(t => progress[t.id]?.completed).length;
  const totalQuizzesTaken = Object.values(progress).reduce((sum, p) => sum + (p.quizScores?.length || 0), 0);
  return { totalTopics, completedTopics, totalQuizzesTaken };
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}
