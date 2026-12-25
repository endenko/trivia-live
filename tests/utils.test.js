import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  makeRng, randInt, shuffle, pickQuestions, shuffleChoices, buildSet,
  computeScore, recordResult, topicBest, overallBest, validateTopic, loadState, TOPICS,
} from '../js/utils.js';
import { BANK } from '../js/data.js';

test('makeRng deterministic', () => {
  const a = makeRng(5); const b = makeRng(5);
  assert.equal(a(), b());
});

test('randInt bounded', () => {
  const r = makeRng(1);
  for (let i = 0; i < 30; i++) { const n = randInt(2, 5, r); assert.ok(n >= 2 && n <= 5); }
});

test('shuffle: same elements, deterministic with seeded rng', () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8];
  const s1 = shuffle(arr, makeRng(42));
  const s2 = shuffle(arr, makeRng(42));
  assert.deepEqual(s1, s2);
  assert.deepEqual(new Set(s1), new Set(arr));
});

test('pickQuestions: N questions, no repeats, topic filter', () => {
  const set = pickQuestions(BANK, 6, makeRng(7));
  assert.equal(set.length, 6);
  const qs = set.map(q => q.q);
  assert.equal(new Set(qs).size, qs.length);
  const sci = pickQuestions(BANK, 6, makeRng(7), { topic: 'Khoa học' });
  assert.ok(sci.every(q => q.topic === 'Khoa học'));
});

test('shuffleChoices: keeps correct answer, shuffles positions', () => {
  const q = { q: 'x', choices: ['a', 'b', 'c', 'd'], answer: 1, topic: 'T', emoji: '?' };
  const s = shuffleChoices(q, makeRng(2));
  assert.equal(s.choices.length, 4);
  assert.deepEqual(new Set(s.choices), new Set(['a', 'b', 'c', 'd']));
  assert.equal(s.choices[s.answer], 'b'); // correct position marked
});

test('buildSet: N items', () => {
  const set = buildSet(BANK, 8, makeRng(3));
  assert.equal(set.length, 8);
  set.forEach(q => {
    assert.equal(q.choices.length, 4);
    assert.ok(q.answer >= 0 && q.answer < 4);
    assert.ok(q.q.length > 0);
  });
});

test('computeScore: rounding', () => {
  assert.equal(computeScore(3, 4), 75);
  assert.equal(computeScore(0, 8), 0);
  assert.equal(computeScore(1, 0), 0);
});

test('recordResult: tracks topic best + games + last', () => {
  const s1 = { topics: {} };
  const out = recordResult(s1, { topic: 'Khoa học', pct: 75, correct: 6, total: 8, timeMs: 30000 });
  assert.equal(out.topics['Khoa học'].best, 75);
  assert.equal(out.topics['Khoa học'].games, 1);
  assert.equal(out.topics['Khoa học'].last.pct, 75);
  const out2 = recordResult(out, { topic: 'Khoa học', pct: 50, correct: 4, total: 8, timeMs: 25000 });
  assert.equal(out2.topics['Khoa học'].best, 75); // keeps best
  assert.equal(out2.topics['Khoa học'].games, 2);
  assert.equal(out2.topics['Khoa học'].last.pct, 50);
});

test('topicBest / overallBest / validateTopic', () => {
  const s = { topics: { 'Khoa học': { best: 80, games: 2, last: null } } };
  assert.equal(topicBest(s, 'Khoa học'), 80);
  assert.equal(topicBest(s, 'Địa lý'), 0);
  assert.equal(overallBest(s), 80);
  assert.equal(validateTopic('Khoa học'), 'Khoa học');
  assert.equal(validateTopic('???'), 'Khoa học'); // default to first
});

test('loadState: garbage-safe', () => {
  assert.deepEqual(loadState(null), { topics: {} });
  assert.deepEqual(loadState('junk'), { topics: {} });
  const raw = JSON.stringify({
    topics: {
      'Khoa học': { best: 90, games: 2, last: { pct: 75, correct: 6, total: 8, timeMs: 10000 } },
      'Lịch sử': { best: 'bad', games: -1 },
      '???': { best: 100, games: 1 }, // invalid topic — drop
    },
  });
  const s = loadState(raw);
  assert.equal(s.topics['Khoa học'].best, 90);
  assert.equal(s.topics['Khoa học'].games, 2);
  assert.equal(s.topics['Lịch sử'], undefined); // best invalid → dropped
  assert.equal(s.topics['???'], undefined);
});

test('BANK: has questions for every topic', () => {
  for (const t of TOPICS) {
    assert.ok(BANK.filter(q => q.topic === t).length >= 3, `topic ${t} has >=3 questions`);
  }
});
