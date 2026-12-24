import signs from './signs.js';
import signals from './signals.js';
import rightofway from './rightofway.js';
import lanes from './lanes.js';
import speed from './speed.js';
import people from './people.js';
import bigvehicles from './bigvehicles.js';
import parking from './parking.js';
import impaired from './impaired.js';
import attention from './attention.js';
import emergencies from './emergencies.js';
import vehicle from './vehicle.js';
import licensing from './licensing.js';

// Topics in study order. `weight` is how many of the 40 mock exam questions come from each.
export const topics = [signs, signals, rightofway, lanes, speed, people, bigvehicles,
  parking, impaired, attention, emergencies, vehicle, licensing]
  .map(t => ({
    ...t,
    // In the source files the first answer is always the correct one. The app shuffles them.
    questions: t.questions.map(([id, text, answers, why, art]) => ({ id, topic: t.id, text, answers, why, art })),
  }));

export const topicById = Object.fromEntries(topics.map(t => [t.id, t]));
export const questions = topics.flatMap(t => t.questions);
export const questionById = Object.fromEntries(questions.map(q => [q.id, q]));
