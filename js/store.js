// Progress lives in this browser only. Nothing is sent anywhere.
const KEY = 'wa-driving-exam';
const blank = () => ({ v: 1, read: [], q: {}, exams: [], session: null });

export const PASS = 32;
export const EXAM_SIZE = 40;

const int = (n, max = 1e6) => Number.isInteger(n) && n >= 0 && n <= max;

/** Keeps only well-formed data for questions and topics that exist, so old or edited data can't break the app. */
export function clean(raw, questionById, topicById) {
  const s = blank();
  if (!raw || typeof raw !== 'object') return s;
  if (Array.isArray(raw.read)) s.read = [...new Set(raw.read.filter(id => Object.hasOwn(topicById, id)))];
  for (const [id, r] of Object.entries(raw.q || {})) {
    if (Object.hasOwn(questionById, id) && r && int(r.right) && int(r.wrong) && int(r.streak)) {
      s.q[id] = { right: r.right, wrong: r.wrong, streak: r.streak };
    }
  }
  if (Array.isArray(raw.exams)) {
    s.exams = raw.exams.filter(e => e && int(e.score, EXAM_SIZE) && int(e.at, 1e15)).map(e => ({ at: e.at, score: e.score })).slice(-50);
  }
  const x = raw.session;
  if (x && ['exam', 'practice'].includes(x.kind) && Array.isArray(x.items) && x.items.length
    && int(x.at, x.items.length - 1)
    && x.items.every(i => i && Object.hasOwn(questionById, i.id) && Array.isArray(i.order)
      && [...i.order].sort().join() === '0,1,2,3' && (i.pick === null || int(i.pick, 3)))) {
    s.session = { kind: x.kind, title: String(x.title || ''), back: Object.hasOwn(topicById, x.back) ? x.back : null,
      at: x.at, done: x.done === true, items: x.items.map(i => ({ id: i.id, order: i.order, pick: i.pick })) };
  }
  return s;
}

export function load(questionById, topicById) {
  try { return clean(JSON.parse(localStorage.getItem(KEY)), questionById, topicById); } catch { return blank(); }
}

/** Returns false if the browser refuses to store data, for example in some private modes. */
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}

export const reset = blank;

export function record(state, id, correct) {
  const r = state.q[id] ||= { right: 0, wrong: 0, streak: 0 };
  if (correct) { r.right++; r.streak++; } else { r.wrong++; r.streak = 0; }
}

// A missed question stays in review until it is answered correctly twice in a row.
export const isMissed = r => !!r && r.wrong > 0 && r.streak < 2;
export const isKnown = r => !!r && r.streak > 0 && !isMissed(r);

export const known = (state, topic) => topic.questions.filter(q => isKnown(state.q[q.id])).length;
export const missedIds = (state, questions) => questions.filter(q => isMissed(state.q[q.id])).map(q => q.id);

/** Share of the exam the user is ready for, from 0 to 1, with each topic counted by its exam weight. */
export function readiness(state, topics) {
  const total = topics.reduce((n, t) => n + t.weight, 0);
  return topics.reduce((n, t) => n + t.weight * known(state, t) / t.questions.length, 0) / total;
}

export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const seen = (state, id) => { const r = state.q[id]; return r ? r.right + r.wrong : 0; };
const item = id => ({ id, order: shuffle([0, 1, 2, 3]), pick: null });

/** Missed questions first, then the ones seen least. */
export function pickPractice(state, questions, size = 10) {
  const rank = q => isMissed(state.q[q.id]) ? -1 : seen(state, q.id);
  return shuffle(questions).sort((a, b) => rank(a) - rank(b)).slice(0, size).map(q => item(q.id));
}

/** Forty questions, a fixed number from each topic, preferring the ones seen least. */
export function pickExam(state, topics) {
  return shuffle(topics.flatMap(t =>
    shuffle(t.questions).sort((a, b) => seen(state, a.id) - seen(state, b.id)).slice(0, t.weight).map(q => item(q.id))));
}

/** The correct answer is always answer 0 in the data. `order` says which answer is shown in each position. */
export const isRight = i => i.pick !== null && i.order[i.pick] === 0;
