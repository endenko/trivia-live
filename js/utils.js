// TriviaLive — pure helpers (ES modules)
export const STORAGE_KEY = 'trivia-live:state:v1';
export const TOPICS = ['Khoa học', 'Địa lý', 'Lịch sử', 'Văn hoá'];
export const TOTAL_QUESTIONS = 8;

// deterministic seeded RNG (mulberry32)
export function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(min, max, rng = Math.random) {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return lo + Math.floor(rng() * (hi - lo + 1));
}

// Fisher-Yates
export function shuffle(arr, rng = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Select N questions from bank without replacement (by index), shuffled
export function pickQuestions(bank, n, rng = Math.random, opts = {}) {
  const idx = shuffle(bank.map((_, i) => i), rng);
  const picked = [];
  const topic = opts.topic || null;
  const filtered = topic ? bank.map((q, i) => ({ q, i })).filter(({ q }) => q.topic === topic) : bank.map((q, i) => ({ q, i }));
  if (!filtered.length) return [];
  const sorted = shuffle(filtered.map(({ i }) => i), rng);
  for (let i = 0; i < Math.min(n, sorted.length); i++) {
    picked.push(bank[sorted[i]]);
  }
  return picked;
}

// Shuffle choices while tracking the correct answer index
export function shuffleChoices(q, rng = Math.random) {
  const pairs = q.choices.map((c, i) => ({ c, isCorrect: i === q.answer }));
  const shuffled = shuffle(pairs, rng);
  return {
    ...q,
    choices: shuffled.map(p => p.c),
    answer: shuffled.findIndex(p => p.isCorrect),
  };
}

// Build the play set: pick N, shuffle choices
export function buildSet(bank, n, rng = Math.random, opts = {}) {
  return pickQuestions(bank, n, rng, opts).map(q => shuffleChoices(q, rng));
}

export function computeScore(correct, total) {
  if (!total || total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

// Track bests per topic; overall best = max over topics
export function recordResult(state, { topic, pct, correct, total, timeMs }) {
  const topics = { ...state.topics };
  const prev = topics[topic] ? topics[topic].best : 0;
  topics[topic] = {
    best: Math.max(prev, pct),
    games: (topics[topic] ? topics[topic].games : 0) + 1,
    last: { pct, correct, total, timeMs: Math.max(0, Math.floor(timeMs || 0)) },
  };
  return { ...state, topics };
}

export function topicBest(state, topic) {
  const t = state.topics && state.topics[topic];
  return t ? t.best : 0;
}

export function overallBest(state) {
  const bests = Object.values(state.topics || {}).map(t => t.best || 0);
  return bests.length ? Math.max(...bests) : 0;
}

export function validateTopic(topic, topics = TOPICS) {
  return topics.includes(topic) ? topic : topics[0];
}

export function loadState(raw) {
  const empty = { topics: {} };
  try {
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return empty;
    const topics = {};
    if (parsed.topics && typeof parsed.topics === 'object') {
      for (const [t, v] of Object.entries(parsed.topics)) {
        if (!TOPICS.includes(t)) continue;
        const best = Number(v.best);
        const games = Number(v.games);
        if (!Number.isFinite(best) || best < 0) continue;
        topics[t] = {
          best,
          games: Number.isInteger(games) && games >= 0 ? games : 0,
          last: v.last && typeof v.last === 'object' ? { pct: Number(v.last.pct) || 0, correct: Number(v.last.correct) || 0, total: Number(v.last.total) || 0, timeMs: Number(v.last.timeMs) || 0 } : null,
        };
      }
    }
    return { topics };
  } catch {
    return empty;
  }
}
