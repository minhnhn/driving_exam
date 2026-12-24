import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { topics, topicById, questions, questionById } from '../js/data/index.js';
import { sources } from '../js/data/sources.js';
import { hasSign, caption } from '../js/signs.js';
import * as store from '../js/store.js';

const fresh = () => store.reset();

test('every question is complete, and ids are unique', () => {
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const q of questions) {
    assert.equal(new Set(q.answers).size, 4, q.id);
    assert.ok(q.text && q.why, q.id);
    if (q.art) assert.ok(hasSign(q.art), `${q.id}: ${q.art}`);
  }
});

test('the correct answer does not stand out by its length', () => {
  const longest = questions.filter(q => q.answers[0].length > Math.max(...q.answers.slice(1).map(a => a.length)) * 1.35
    && q.answers[0].length > Math.max(...q.answers.slice(1).map(a => a.length)) + 8);
  assert.ok(longest.length <= 3, longest.map(q => q.id).join());
});

test('lessons cite known sources and drawn signs', () => {
  for (const l of topics.flatMap(t => t.lessons)) {
    assert.ok(l.src.length && l.src.every(s => sources[s]), l.title);
    for (const a of l.art || []) assert.ok(hasSign(a) && caption[a], a);
  }
});

test('the exam has 40 different questions with the right number from each topic', () => {
  const items = store.pickExam(fresh(), topics);
  assert.equal(items.length, store.EXAM_SIZE);
  assert.equal(new Set(items.map(i => i.id)).size, store.EXAM_SIZE);
  for (const t of topics) assert.equal(items.filter(i => questionById[i.id].topic === t.id).length, t.weight, t.id);
});

test('a missed question needs two correct answers in a row to leave review', () => {
  const s = fresh();
  store.record(s, 'sg01', false);
  assert.deepEqual(store.missedIds(s, questions), ['sg01']);
  store.record(s, 'sg01', true);
  assert.equal(store.missedIds(s, questions).length, 1);
  store.record(s, 'sg01', true);
  assert.equal(store.missedIds(s, questions).length, 0);
});

test('readiness goes from 0 to 1', () => {
  const s = fresh();
  assert.equal(store.readiness(s, topics), 0);
  questions.forEach(q => store.record(s, q.id, true));
  assert.ok(Math.abs(store.readiness(s, topics) - 1) < 1e-9);
});

test('saved data survives a round trip, and bad data is dropped', () => {
  const s = fresh();
  s.read.push('signs');
  store.record(s, 'sg01', true);
  s.exams.push({ at: 1, score: 35 });
  s.session = { kind: 'exam', title: 'Mock exam', back: null, at: 3, done: false, items: store.pickExam(s, topics) };
  assert.deepEqual(store.clean(JSON.parse(JSON.stringify(s)), questionById, topicById), s);
  const bad = store.clean({ v: 1, read: ['nope'], q: { nope: {}, sg01: { right: '<b>' } }, exams: [{ score: 99 }], session: { kind: 'exam', items: [{ id: 'x' }], at: 0 } }, questionById, topicById);
  assert.deepEqual(bad, fresh());
});

test('the offline cache lists every file the app loads', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of readdirSync(new URL('../js/data/', import.meta.url))) assert.ok(sw.includes(f.replace('.js', '')), f);
  for (const f of ['icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png']) assert.ok(existsSync(new URL(`../${f}`, import.meta.url)), f);
});
