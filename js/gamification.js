// LUMI ENGLISH — Gamification Engine
const GAME_STATE_KEY = 'lumi_game_state';
const LEVEL_THRESHOLDS = [
  { min: 0, name: 'Beginner', nameVn: 'Người mới', icon: '🌱', color: '#34d399' },
  { min: 100, name: 'Explorer', nameVn: 'Khám phá', icon: '🔍', color: '#60a5fa' },
  { min: 300, name: 'Communicator', nameVn: 'Giao tiếp', icon: '💬', color: '#a78bfa' },
  { min: 600, name: 'Conversationalist', nameVn: 'Trò chuyện', icon: '🌟', color: '#fbbf24' }
];

function getDefaultState() {
  return {
    xp: 0,
    streak: 0,
    lastLoginDate: null,
    currentDay: 1,
    lessonsCompleted: [],
    userName: '',
    userGoal: '',
    onboarded: false,
    totalCorrect: 0,
    totalAnswered: 0,
    wordsLearned: 0
  };
}

function loadGameState() {
  try {
    const saved = localStorage.getItem(GAME_STATE_KEY);
    if (saved) {
      return { ...getDefaultState(), ...JSON.parse(saved) };
    }
  } catch (e) {}
  return getDefaultState();
}

function saveGameState(state) {
  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function addXP(amount) {
  const state = loadGameState();
  state.xp += amount;
  saveGameState(state);
  return state.xp;
}

function updateStreak() {
  const state = loadGameState();
  const today = new Date().toDateString();
  if (state.lastLoginDate === today) return state.streak;
  
  if (state.lastLoginDate) {
    const last = new Date(state.lastLoginDate);
    const now = new Date();
    const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      state.streak += 1;
    } else if (diffDays > 1) {
      state.streak = 1;
    }
  } else {
    state.streak = 1;
  }
  
  state.lastLoginDate = today;
  saveGameState(state);
  return state.streak;
}

function getLevel(xp) {
  let level = LEVEL_THRESHOLDS[0];
  for (const t of LEVEL_THRESHOLDS) {
    if (xp >= t.min) level = t;
  }
  return level;
}

function getNextLevel(xp) {
  for (const t of LEVEL_THRESHOLDS) {
    if (xp < t.min) return t;
  }
  return null;
}

function getLevelProgress(xp) {
  const current = getLevel(xp);
  const next = getNextLevel(xp);
  if (!next) return 100;
  const range = next.min - current.min;
  const progress = xp - current.min;
  return Math.min(100, Math.round((progress / range) * 100));
}

function getAheadPercent(xp) {
  // Simulated: higher XP = higher percentile
  if (xp >= 600) return 95;
  if (xp >= 300) return 85;
  if (xp >= 100) return 73;
  if (xp >= 50) return 60;
  if (xp >= 10) return 45;
  return 30;
}

function completeLesson(dayKey, correctCount, totalCount) {
  const state = loadGameState();
  const xpEarned = 50 + (correctCount * 10);
  state.xp += xpEarned;
  state.totalCorrect += correctCount;
  state.totalAnswered += totalCount;
  state.wordsLearned += totalCount;
  if (!state.lessonsCompleted.includes(dayKey)) {
    state.lessonsCompleted.push(dayKey);
  }
  // Advance day
  const dayNum = parseInt(dayKey.replace('day', ''));
  if (dayNum >= state.currentDay) {
    state.currentDay = dayNum + 1;
  }
  saveGameState(state);
  return { xpEarned, totalXP: state.xp, streak: state.streak };
}
