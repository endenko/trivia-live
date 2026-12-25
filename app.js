import {
  STORAGE_KEY, TOPICS, TOTAL_QUESTIONS, buildSet, computeScore, recordResult,
  topicBest, overallBest, validateTopic, loadState,
} from './js/utils.js';
import { BANK } from './js/data.js';

const TOPIC_META = {
  'Khoa học': { emoji: '🔬', sub: 'Thế giới tự nhiên & sinh học' },
  'Địa lý': { emoji: '🌍', sub: 'Thế giới & lục địa' },
  'Lịch sử': { emoji: '📜', sub: 'Sự kiện & anh hùng' },
  'Văn hoá': { emoji: '🎭', sub: 'Nghệ thuật & truyền thống' },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { topics: {} };
    return loadState(raw);
  } catch {
    return { topics: {} };
  }
}

let state = load();
let phase = 'topic'; // 'topic' | 'quiz' | 'result'
let topic = 'Khoa học';
let session = null;

const $ = (id) => document.getElementById(id);
const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...state }));
  } catch { /* silent */ }
}

function show(id) {
  ['screenTopic', 'screenQuiz', 'screenResult'].forEach((s) => $(s).classList.toggle('hidden', s !== id));
}

// ---------- topic screen ----------
function renderTopicScreen() {
  show('screenTopic');
  const grid = $('topicGrid');
  grid.innerHTML = TOPICS.map(t => {
    const meta = TOPIC_META[t] || { emoji: '❓', sub: '' };
    const best = topicBest(state, t);
    return `<button class="topic-card" data-topic="${escapeHtml(t)}">
      <span class="topic-card-emoji">${meta.emoji}</span>
      <span class="topic-card-name">${escapeHtml(t)}</span>
      <span class="topic-card-best">${best ? `🏆 Kỷ lục: ${best}%` : 'Chưa chơi'}</span>
    </button>`;
  }).join('');
  grid.querySelectorAll('.topic-card').forEach(card => {
    card.addEventListener('click', () => startQuiz(card.dataset.topic));
  });
  const overall = overallBest(state);
  $('chipOverall').textContent = overall ? `🏆 Kỷ lục: ${overall}%` : '🏆 Kỷ lục: —%';
  phase = 'topic';
}

// ---------- quiz ----------
function startQuiz(t) {
  topic = validateTopic(t);
  session = {
    topic,
    questions: buildSet(BANK, TOTAL_QUESTIONS, Math.random, { topic }),
    index: 0,
    correct: 0,
    startedAt: Date.now(),
    elapsedMs: 0,
    answered: false,
  };
  phase = 'quiz';
  show('screenQuiz');
  renderQuestion();
}

function currentQuestion() {
  return session && session.questions[session.index];
}

function renderQuestion() {
  const q = currentQuestion();
  if (!q) return;
  session.answered = false;
  const total = session.questions.length;
  $('quizTopicTag').textContent = `${TOPIC_META[topic]?.emoji || '❓'} ${topic}`;
  $('quizProgress').textContent = `${session.index + 1} / ${total}`;
  $('quizBarFill').style.width = `${((session.index + 1) / total) * 100}%`;
  $('quizTopicLabel').textContent = `Câu ${session.index + 1} · ${q.topic}`;
  $('quizQ').textContent = q.q;
  const letters = ['A', 'B', 'C', 'D'];
  $('quizChoices').innerHTML = q.choices.map((c, i) => `
    <button class="choice" data-i="${i}">
      <span class="choice-letter">${letters[i]}</span>
      <span>${escapeHtml(c)}</span>
    </button>
  `).join('');
  $('quizChoices').querySelectorAll('.choice').forEach(btn => {
    btn.addEventListener('click', () => answer(Number(btn.dataset.i)));
  });
}

function answer(choiceIndex) {
  if (phase !== 'quiz' || !session || session.answered) return;
  const q = currentQuestion();
  if (!q) return;
  session.answered = true;
  const isCorrect = choiceIndex === q.answer;
  if (isCorrect) session.correct++;
  const btns = $('quizChoices').querySelectorAll('.choice');
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add('correct');
    else if (i === choiceIndex) b.classList.add('wrong');
    else b.classList.add('dim');
  });
  if (isCorrect) toast('✅ Chính xác!');
  else toast('❌ Chưa đúng!');

  setTimeout(() => {
    session.index++;
    if (session.index >= session.questions.length) finishQuiz();
    else renderQuestion();
  }, 1100);
}

function finishQuiz() {
  if (!session) return;
  session.elapsedMs = Date.now() - session.startedAt;
  phase = 'result';
  const total = session.questions.length;
  const correct = session.correct;
  const pct = computeScore(correct, total);
  state = recordResult(state, { topic, pct, correct, total, timeMs: session.elapsedMs });
  save();

  show('screenResult');
  $('resultEmoji').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '💪' : '🔥';
  $('resultKicker').textContent = `${TOPIC_META[topic]?.emoji || '🧠'} ${topic}`;
  $('resultScore').textContent = `${correct}/${total}`;
  $('resultSub').textContent = `Độ chính xác: ${pct}%`;
  const best = topicBest(state, topic);
  $('resultStats').innerHTML = `
    <span>✅ Đúng <b>${correct}/${total}</b></span>
    <span>⏱ Thời gian <b>${formatTime(session.elapsedMs)}</b></span>
    <span>🏆 Kỷ lục <b>${best}%</b></span>
  `;
}

function formatTime(ms) {
  const total = Math.max(0, Math.floor((ms || 0) / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function backToTopics() {
  phase = 'topic';
  session = null;
  renderTopicScreen();
}

// ---------- keyboard ----------
document.addEventListener('keydown', (e) => {
  const editing = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
  if (editing) return;
  if (e.key === 'Escape') {
    if (phase !== 'topic') { backToTopics(); e.preventDefault(); }
    return;
  }
  if (phase === 'quiz') {
    const map = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (map[e.key] !== undefined && !session.answered) answer(map[e.key]);
  }
});

// ---------- init ----------
function init() {
  session = null;
  renderTopicScreen();
  $('btnBack').addEventListener('click', backToTopics);
  $('btnTopics').addEventListener('click', backToTopics);
  $('btnRetry').addEventListener('click', () => startQuiz(topic));
}

window.TRIVIA = {
  get state() { return state; },
  _debug() {
    const q = currentQuestion();
    return { phase, topic, session: session && { index: session.index, correct: session.correct, total: session.questions.length }, currentAnswer: q ? q.answer : null };
  },
};

init();
