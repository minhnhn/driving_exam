import { topics, topicById, questions, questionById } from './data/index.js';
import { sources } from './data/sources.js';
import { sign, caption } from './signs.js';
import * as store from './store.js';

const app = document.getElementById('app');
const tabs = document.getElementById('tabs');
let state = store.load(questionById, topicById);
let canSave = true;

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const pct = n => `${Math.round(n * 100)}%`;
const save = () => { canSave = store.save(state); };
const go = hash => { if (location.hash === `#${hash}`) render(); else location.hash = hash; };
const active = () => state.session && !state.session.done ? state.session : null;

// The green mileage sign: places on the left, distances on the right.
const mileage = rows => `<dl class="mileage">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/* ---------- Learn ---------- */

function learnView() {
  const done = topics.filter(t => store.known(state, t) === t.questions.length).length;
  const next = topics.find(t => !state.read.includes(t.id)) || topics.find(t => store.known(state, t) < t.questions.length);
  const s = active();
  const best = state.exams.length ? Math.max(...state.exams.map(e => e.score)) : null;
  return `
  <header class="guide"><div class="wrap"><div class="panel">
    <h1>Washington driving test</h1>
    ${mileage([
      ['Ready for the exam', pct(store.readiness(state, topics))],
      ['Topics mastered', `${done} / ${topics.length}`],
      ['Best mock exam', best === null ? 'None yet' : `${best} / ${store.EXAM_SIZE}`],
    ])}
    ${s ? `<a class="btn gold" href="#quiz">Continue ${s.kind === 'exam' ? 'mock exam' : 'practice'}, question ${s.at + 1}</a>`
      : next ? `<a class="btn gold" href="#topic-${next.id}">${state.read.length ? 'Next' : 'Start'}: ${next.title}</a>`
      : `<a class="btn gold" href="#exam">Take a mock exam</a>`}
  </div></div></header>
  <section class="wrap">
    <h2>Topics</h2>
    <p class="muted">Read the lesson, then practice until the bar is full. Each topic shows how many of the ${store.EXAM_SIZE} mock exam questions come from it.</p>
    <ul class="topics">${topics.map(t => {
      const k = store.known(state, t);
      return `<li><a href="#topic-${t.id}">
        <span class="thumb">${sign(thumb[t.id])}</span>
        <span class="what"><b>${t.title}</b><small>${t.blurb}</small>
          <span class="bar"><i style="width:${100 * k / t.questions.length}%"></i></span>
          <small>${k} of ${t.questions.length} known, ${t.weight} on the exam</small></span></a></li>`;
    }).join('')}</ul>
    <p class="muted small">Independent study tool, not made by the Department of Licensing. The questions are practice questions written from the driver guide, not the real test questions. <a href="${sources.guide.url}">Read the official guide</a></p>
  </section>`;
}

const thumb = {
  signs: 'stop', signals: 'lightyellow', 'right-of-way': 'yield', lanes: 'dashwhite', speed: 'speed25', people: 'pedestrian',
  'big-vehicles': 'schoolbus', parking: 'uphill', impaired: 'nouturn', attention: 'signalahead', emergencies: 'slippery', vehicle: 'handleft', licensing: 'exit',
};

function topicView(t) {
  const at = topics.indexOf(t);
  const next = topics[at + 1];
  return `
  <header class="guide slim"><div class="wrap"><div class="panel">
    <a class="back" href="#learn">All topics</a>
    <h1>${t.title}</h1>
    <p>${store.known(state, t)} of ${t.questions.length} questions known</p>
  </div></div></header>
  <article class="wrap lesson">
    ${t.lessons.map(l => `<section>
      <h2>${l.title}</h2>
      ${l.art ? `<ul class="art">${l.art.map(a => `<li>${sign(a)}<span>${caption[a] || ''}</span></li>`).join('')}</ul>` : ''}
      <ul class="points">${l.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <p class="src">Source: ${l.src.map(k => `<a href="${sources[k].url}">${sources[k].label}</a>`).join(', ')}</p>
    </section>`).join('')}
    <div class="actions">
      <button class="btn" data-do="practice" data-topic="${t.id}">Practice this topic</button>
      ${next ? `<a class="btn quiet" href="#topic-${next.id}">Next: ${next.title}</a>` : ''}
    </div>
  </article>`;
}

/* ---------- Mock exam and review ---------- */

function examView() {
  const s = active();
  const running = s?.kind === 'exam';
  return `
  <header class="guide"><div class="wrap"><div class="panel">
    <h1>Mock exam</h1>
    ${mileage([['Questions', store.EXAM_SIZE], ['Correct to pass', store.PASS], ['Mistakes allowed', store.EXAM_SIZE - store.PASS]])}
    ${running ? '<a class="btn gold" href="#quiz">Continue your exam</a>' : '<button class="btn gold" data-do="exam">Start the exam</button>'}
  </div></div></header>
  <section class="wrap">
    <h2>How it works</h2>
    <ul class="points">
      <li>The question count and pass mark match the Washington knowledge test.</li>
      <li>You see your answers and explanations at the end, not during the exam.</li>
      <li>There is no timer. You can go back and change an answer before you finish.</li>
      <li>You can close the app and continue later on this device.</li>
      <li>Aim for 36 or more, a few times in a row, before you book the real test.</li>
    </ul>
    ${running ? '<button class="btn quiet" data-do="exam">Start over with new questions</button>' : ''}
    ${s && !running ? '<p class="muted">Starting an exam ends the practice round you have open. Your answers so far are kept.</p>' : ''}
    ${history()}
  </section>`;
}

function history() {
  if (!state.exams.length) return '';
  return `<h2>Your scores</h2><ol class="scores">${[...state.exams].reverse().slice(0, 10).map(e => {
    const ok = e.score >= store.PASS;
    return `<li><span>${new Date(e.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
      <span class="bar pass"><i class="${ok ? '' : 'low'}" style="width:${100 * e.score / store.EXAM_SIZE}%"></i></span>
      <b>${e.score} ${ok ? 'Pass' : 'Not yet'}</b></li>`;
  }).join('')}</ol><p class="muted small">The line marks the pass score of ${store.PASS}.</p>`;
}

function reviewView() {
  const missed = store.missedIds(state, questions);
  return `
  <header class="guide slim"><div class="wrap"><div class="panel">
    <h1>Review</h1>
    <p>${missed.length ? `${plural(missed.length, 'question')} to go over` : 'No missed questions'}</p>
    ${missed.length ? '<button class="btn gold" data-do="missed">Practice missed questions</button>' : ''}
  </div></div></header>
  <section class="wrap">
    ${missed.length ? `<p class="muted">A question leaves this list when you answer it correctly twice in a row.</p>
      ${missed.map(id => card(questionById[id])).join('')}`
      : `<p>Questions you get wrong in practice or in a mock exam are collected here.</p>`}
    <h2>Mixed practice</h2>
    <p>Ten questions from all topics, starting with the ones you have seen least.</p>
    <button class="btn" data-do="mixed">Start mixed practice</button>
    <button class="btn quiet" data-do="pictures">Practice signs and pictures</button>
  </section>`;
}

const card = (q, picked) => `<details class="card"><summary>${q.art ? `<span class="mini">${sign(q.art)}</span>` : ''}<span>${esc(q.text)}</span></summary>
  ${picked !== undefined ? `<p class="yours">Your answer: ${picked === null ? 'none' : esc(q.answers[picked])}</p>` : ''}
  <p><b>${esc(q.answers[0])}</b></p><p>${esc(q.why)}</p>
  <p class="src"><a href="#topic-${q.topic}">${topicById[q.topic].title}</a></p></details>`;

/* ---------- Questions ---------- */

function start(kind, title, items, back = null) {
  state.session = { kind, title, back, at: 0, done: false, items };
  save();
  go('quiz');
}

function quizView() {
  const s = state.session;
  if (!s) return `<section class="wrap"><h1>No questions open</h1><a class="btn" href="#learn">Choose a topic</a></section>`;
  if (s.done) return s.kind === 'exam' ? examResult(s) : practiceResult(s);
  const it = s.items[s.at];
  const q = questionById[it.id];
  const exam = s.kind === 'exam';
  const shown = !exam && it.pick !== null;
  const last = s.at === s.items.length - 1;
  const unanswered = s.items.filter(i => i.pick === null).length;
  return `
  <section class="wrap quiz">
    <div class="top"><a class="back" href="#${exam ? 'exam' : s.back ? `topic-${s.back}` : 'review'}">Save and leave</a><span>${esc(s.title)}</span></div>
    <progress max="${s.items.length}" value="${s.at + (it.pick !== null ? 1 : 0)}" aria-label="Progress"></progress>
    <p class="muted">Question ${s.at + 1} of ${s.items.length}</p>
    ${q.art ? `<div class="picture">${sign(q.art)}</div>` : ''}
    <h1 id="question">${esc(q.text)}</h1>
    <ol class="answers" aria-labelledby="question">${it.order.map((a, i) => {
      const cls = shown ? (a === 0 ? 'right' : i === it.pick ? 'wrong' : 'off') : i === it.pick ? 'picked' : '';
      const note = shown ? (a === 0 ? 'Correct' : i === it.pick ? 'Your answer' : '') : '';
      return `<li><button id="a${i}" class="${cls}" data-do="answer" data-i="${i}" aria-pressed="${i === it.pick}" ${shown ? 'disabled' : ''}>
        <span>${esc(q.answers[a])}</span>${note ? `<em>${note}</em>` : ''}</button></li>`;
    }).join('')}</ol>
    <div role="status">${shown ? `<div class="why ${store.isRight(it) ? 'ok' : 'no'}"><b>${store.isRight(it) ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why)}</div>` : ''}</div>
    <div class="actions row">
      ${exam && s.at > 0 ? '<button class="btn quiet" data-do="prev">Back</button>' : ''}
      ${exam ? (last ? '<button class="btn" data-do="finish" id="next">Finish exam</button>' : `<button class="btn" data-do="next" id="next">${it.pick === null ? 'Skip for now' : 'Next'}</button>`)
        : shown ? `<button class="btn" data-do="${last ? 'finish' : 'next'}" id="next">${last ? 'See results' : 'Next question'}</button>` : ''}
    </div>
    ${exam && last && unanswered ? `<p class="muted">${plural(unanswered, 'question')} without an answer. Unanswered questions count as wrong. <button class="link" data-do="jump">Go to the first one</button></p>` : ''}
  </section>`;
}

function examResult(s) {
  const score = s.items.filter(store.isRight).length;
  const ok = score >= store.PASS;
  const wrong = s.items.filter(i => !store.isRight(i));
  const rows = topics.map(t => {
    const own = s.items.filter(i => questionById[i.id].topic === t.id);
    return { t, n: own.length, right: own.filter(store.isRight).length };
  }).filter(r => r.n).sort((a, b) => a.right / a.n - b.right / b.n);
  return `
  <header class="guide"><div class="wrap"><div class="panel">
    <h1>${ok ? 'You passed' : 'Not a pass yet'}</h1>
    ${mileage([['Your score', `${score} / ${s.items.length}`], ['Needed to pass', store.PASS], [ok ? 'Correct answers to spare' : 'Correct answers short', Math.abs(score - store.PASS)]])}
    ${wrong.length ? '<button class="btn gold" data-do="wrongs">Practice what you missed</button>' : '<button class="btn gold" data-do="exam">Take another exam</button>'}
  </div></div></header>
  <section class="wrap">
    <h2>By topic, weakest first</h2>
    <ul class="by">${rows.map(r => `<li><a href="#topic-${r.t.id}">${r.t.title}</a><span class="bar"><i class="${r.right === r.n ? '' : 'low'}" style="width:${100 * r.right / r.n}%"></i></span><b>${r.right}/${r.n}</b></li>`).join('')}</ul>
    ${wrong.length ? `<h2>What you missed</h2>${wrong.map(i => card(questionById[i.id], i.pick === null ? null : i.order[i.pick])).join('')}` : ''}
    <div class="actions"><button class="btn" data-do="exam">Take another exam</button></div>
  </section>`;
}

function practiceResult(s) {
  const right = s.items.filter(store.isRight).length;
  const t = s.back && topicById[s.back];
  const next = t && topics[topics.indexOf(t) + 1];
  return `
  <header class="guide slim"><div class="wrap"><div class="panel">
    <h1>${right} of ${s.items.length} correct</h1>
    <p>${t ? `${t.title}: ${store.known(state, t)} of ${t.questions.length} known` : esc(s.title)}</p>
    ${t ? `<button class="btn gold" data-do="practice" data-topic="${t.id}">Practice more</button>` : '<a class="btn gold" href="#review">Back to review</a>'}
  </div></div></header>
  <section class="wrap">
    ${right < s.items.length ? `<h2>Look at these again</h2>${s.items.filter(i => !store.isRight(i)).map(i => card(questionById[i.id], i.order[i.pick])).join('')}` : '<p>All correct.</p>'}
    <div class="actions">${next ? `<a class="btn" href="#topic-${next.id}">Next: ${next.title}</a>` : ''}<a class="btn quiet" href="#learn">All topics</a></div>
  </section>`;
}

/* ---------- Progress ---------- */

function progressView() {
  const answered = Object.values(state.q).reduce((n, r) => n + r.right + r.wrong, 0);
  const right = Object.values(state.q).reduce((n, r) => n + r.right, 0);
  return `
  <header class="guide"><div class="wrap"><div class="panel">
    <h1>Your progress</h1>
    ${mileage([['Ready for the exam', pct(store.readiness(state, topics))], ['Questions answered', answered], ['Answered correctly', answered ? pct(right / answered) : 'None yet']])}
  </div></div></header>
  <section class="wrap">
    ${canSave ? '' : '<p class="why no"><b>This browser is blocking saved data.</b> Your progress will be lost when you close the page. Leave private browsing to keep it.</p>'}
    ${history()}
    <h2>Where it is saved</h2>
    <p>Progress stays in this browser, on this device. Each person who opens the app has their own.</p>
    <p>On an iPhone, open the app in Safari, tap Share, then Add to Home Screen, and study from that icon. Safari can clear saved data for sites you haven’t opened for a week, and the icon keeps its own copy.</p>
    <h2>Move to another device</h2>
    <p>Copy your progress here, then paste it in the app on the other device.</p>
    <button class="btn quiet" data-do="copy">Copy my progress</button>
    <label for="code">Paste progress from another device</label>
    <textarea id="code" rows="3" autocomplete="off" spellcheck="false"></textarea>
    <button class="btn quiet" data-do="restore">Replace my progress with this</button>
    <p id="msg" role="status"></p>
    <h2>Start over</h2>
    <button class="btn danger" data-do="reset">Erase all progress</button>
  </section>`;
}

/* ---------- Actions ---------- */

const practice = (list, title, back) => start('practice', title, store.pickPractice(state, list), back);

const actions = {
  practice(el) {
    const t = topicById[el.dataset.topic];
    if (!state.read.includes(t.id)) state.read.push(t.id);
    practice(t.questions, t.title, t.id);
  },
  mixed: () => practice(questions, 'Mixed practice'),
  pictures: () => practice(questions.filter(q => q.art), 'Signs and pictures'),
  missed() { practice(store.missedIds(state, questions).map(id => questionById[id]), 'Missed questions'); },
  wrongs() {
    const ids = state.session.items.filter(i => !store.isRight(i)).map(i => i.id);
    start('practice', 'Missed in the exam', store.pickPractice(state, ids.map(id => questionById[id]), ids.length));
  },
  exam: () => start('exam', 'Mock exam', store.pickExam(state, topics)),
  answer(el) {
    const s = state.session, it = s.items[s.at];
    if (s.kind === 'practice') {
      if (it.pick !== null) return;
      it.pick = Number(el.dataset.i);
      store.record(state, it.id, store.isRight(it));
    } else it.pick = Number(el.dataset.i);
    save(); render(false);
    document.getElementById(s.kind === 'practice' ? 'next' : `a${it.pick}`)?.focus({ preventScroll: true });
    if (s.kind === 'practice') document.getElementById('next')?.scrollIntoView({ block: 'nearest' });
  },
  next() { state.session.at++; save(); render(); },
  prev() { state.session.at--; save(); render(); },
  jump() { state.session.at = state.session.items.findIndex(i => i.pick === null); save(); render(); },
  finish() {
    const s = state.session;
    if (s.done) return;
    s.done = true;
    if (s.kind === 'exam') {
      s.items.forEach(i => store.record(state, i.id, store.isRight(i)));
      state.exams.push({ at: Date.now(), score: s.items.filter(store.isRight).length });
      state.exams = state.exams.slice(-50);
    }
    save(); render();
  },
  async copy() {
    const data = JSON.stringify(state), box = document.getElementById('code');
    try { await navigator.clipboard.writeText(data); say('Copied. Paste it in the app on your other device.'); }
    catch { box.value = data; box.select(); say('Your progress is in the box above. Select it and copy.'); }
  },
  restore(el) {
    let raw;
    try { raw = JSON.parse(document.getElementById('code').value); } catch { /* handled below */ }
    if (!raw || raw.v !== 1) return say('That doesn’t look like progress from this app. Copy it again and paste all of it.');
    if (!confirmed(el, 'Tap again to replace your progress')) return;
    state = store.clean(raw, questionById, topicById);
    save(); render(); say('Your progress is restored.');
  },
  reset(el) {
    if (!confirmed(el, 'Tap again to erase everything')) return;
    state = store.reset(); save(); render(); say('All progress is erased.');
  },
};

const say = t => { document.getElementById('msg').textContent = t; };
function confirmed(el, question) {
  if (el.dataset.sure) return true;
  const label = el.textContent;
  el.dataset.sure = '1'; el.textContent = question;
  setTimeout(() => { delete el.dataset.sure; el.textContent = label; }, 5000);
  return false;
}

/* ---------- Router ---------- */

const views = { learn: learnView, exam: examView, review: reviewView, progress: progressView, quiz: quizView };

function render(moved = true) {
  const hash = location.hash.slice(1) || 'learn';
  const topic = hash.startsWith('topic-') && Object.hasOwn(topicById, hash.slice(6)) && topicById[hash.slice(6)];
  const name = Object.hasOwn(views, hash) ? hash : 'learn';
  app.innerHTML = topic ? topicView(topic) : views[name]();
  const quizOpen = !topic && name === 'quiz' && !!active();
  tabs.hidden = quizOpen;
  const tab = topic || name === 'learn' ? 'learn' : name === 'quiz' ? (state.session?.kind === 'exam' ? 'exam' : 'review') : name;
  for (const a of tabs.querySelectorAll('a')) {
    if (a.hash === `#${tab}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  if (moved) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
}

app.addEventListener('click', e => {
  const el = e.target.closest('[data-do]');
  if (el) actions[el.dataset.do](el);
});
addEventListener('keydown', e => {
  if (location.hash === '#quiz' && active() && /^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const b = document.getElementById(`a${e.key - 1}`);
    if (b && !b.disabled) b.click();
  }
});
addEventListener('hashchange', () => render());
// Another tab changed the progress. Use it, so the two tabs don't overwrite each other.
addEventListener('storage', () => { state = store.load(questionById, topicById); render(false); });

render();
save();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
