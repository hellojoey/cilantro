// Cilantro — the constellations: adapter.
//
// Turns the raw answers array into the pre-aggregated shape the pure engine
// wants (src/utils/constellations.js). This is the only layer that knows about
// the question bank, question metadata, or curated contradiction pairs.
//
// Everything here is deterministic and derived: no scores, no ranking of the
// person, nothing invented. Tension notes are the curated pair notes, verbatim.

import { questions } from '../data/questions';
import { topicsOf, topicOf } from './portrait';
import { findMirrorMoments } from './insights';
import { buildConstellations } from './constellations';

// Same normalization portrait.js and insights.js use, so a question answered
// before ids existed still resolves to one distinct question.
const normalize = (text) => (text || '').toLowerCase().replace(/\s+/g, ' ').trim();

// A record's distinct-question key. Slug when we have one (Supabase-era rows
// carry the bank id there); normalized text otherwise.
const questionKey = (record) => record.questionSlug || record.id || normalize(record.text);

const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Topics a record touches, deduped. topicsOf is tags-first with a
// category-prose fallback — see portrait.js; we do not reimplement it.
const uniqueTopics = (record) => {
  const seen = [];
  topicsOf(record).forEach((t) => {
    if (typeof t === 'string' && t.length && !seen.includes(t)) seen.push(t);
  });
  return seen;
};

// ── Bank presence ──
// How many questions in the bank touch each topic. Independent of the user, so
// it's computed once, lazily, and reused. 2,000 questions × a map lookup.
let bankPresence = null;
export const getBankPresence = () => {
  if (bankPresence) return bankPresence;
  const tally = new Map();
  questions.forEach((q) => {
    uniqueTopics({ text: q.text, questionSlug: q.id }).forEach((t) =>
      tally.set(t, (tally.get(t) || 0) + 1)
    );
  });
  bankPresence = tally;
  return tally;
};

// Uncharted only claims what the counts show: a topic the bank asks about a lot
// and you've answered at most this many times.
export const UNCHARTED_MAX_ANSWERS = 2;
// Below this the topic is too thin a slice of the bank to call a "region".
const UNCHARTED_MIN_BANK = 8;
const UNCHARTED_SLOTS = 3;

// ── buildConstellationInput ──
// answers → the engine's input object. Pure; safe to call on every render
// (Profile memoizes it anyway).
export function buildConstellationInput(answers, { width = 320, height = 220 } = {}) {
  const rows = Array.isArray(answers) ? answers : [];

  // ── Topics: one star per topic, sized by how many reflections touch it ──
  // An answer counts toward every topic it carries, exactly as the portrait
  // tallies attention. yesRatio is computed over yes/no answers only — a
  // 'reflected' quote or vibe item has no direction, so it cannot lean.
  const tally = new Map(); // topic → { count, yes, yn }
  rows.forEach((a) => {
    if (!a) return;
    const directional = a.answer === 'yes' || a.answer === 'no';
    uniqueTopics(a).forEach((topic) => {
      const t = tally.get(topic) || { count: 0, yes: 0, yn: 0 };
      t.count++;
      if (directional) {
        t.yn++;
        if (a.answer === 'yes') t.yes++;
      }
      tally.set(topic, t);
    });
  });

  const topics = [...tally.entries()]
    .map(([id, t]) => ({
      id,
      label: id,
      count: t.count,
      yesRatio: t.yn > 0 ? t.yes / t.yn : null,
    }))
    .sort((a, b) => (b.count !== a.count ? b.count - a.count : cmpStr(a.id, b.id)));

  // ── Kinship: two topics linked by the questions that carry both ──
  // Weight = the number of DISTINCT questions you've answered whose topic set
  // contains both. Re-answering the same question doesn't thicken the line.
  const seenQuestions = new Set();
  const kinshipTally = new Map(); // "a b" → { a, b, weight }
  rows.forEach((a) => {
    if (!a) return;
    const key = questionKey(a);
    if (!key || seenQuestions.has(key)) return;
    seenQuestions.add(key);
    const topics_ = uniqueTopics(a).slice().sort(cmpStr);
    for (let i = 0; i < topics_.length; i++) {
      for (let j = i + 1; j < topics_.length; j++) {
        const pairKey = `${topics_[i]} ${topics_[j]}`;
        const prev = kinshipTally.get(pairKey);
        if (prev) prev.weight++;
        else kinshipTally.set(pairKey, { a: topics_[i], b: topics_[j], weight: 1 });
      }
    }
  });

  const kinship = [...kinshipTally.values()].sort((x, y) => {
    if (y.weight !== x.weight) return y.weight - x.weight;
    const ca = cmpStr(x.a, y.a);
    return ca !== 0 ? ca : cmpStr(x.b, y.b);
  });

  // ── Tensions: live contradictions, lifted to topic level ──
  // findMirrorMoments returns the curated pairs whose LATEST answers currently
  // conflict, most recently touched first. Each side's question resolves to its
  // primary topic; the note is the curated line, word for word.
  const tensions = [];
  const seenTensionPairs = new Set();
  findMirrorMoments(rows).forEach((moment) => {
    if (tensions.length >= 3) return;
    const a = topicOf(moment.aEntry);
    const b = topicOf(moment.bEntry);
    // A tension needs two different stars to stretch between. Same topic on
    // both sides is a real contradiction but has no line to draw.
    if (!a || !b || a === b) return;
    const key = a < b ? `${a} ${b}` : `${b} ${a}`;
    if (seenTensionPairs.has(key)) return;
    seenTensionPairs.add(key);
    tensions.push({ a, b, note: moment.pair?.note || '' });
  });

  // ── Uncharted: big in the bank, barely touched by you ──
  const presence = getBankPresence();
  const uncharted = [...presence.entries()]
    .filter(([topic, bankCount]) => {
      if (bankCount < UNCHARTED_MIN_BANK) return false;
      const mine = tally.get(topic);
      return (mine ? mine.count : 0) <= UNCHARTED_MAX_ANSWERS;
    })
    .sort((x, y) => (y[1] !== x[1] ? y[1] - x[1] : cmpStr(x[0], y[0])))
    .slice(0, UNCHARTED_SLOTS)
    .map(([topic]) => ({ id: topic, label: topic }));

  return { topics, kinship, tensions, uncharted, width, height };
}

// Convenience: answers → laid-out sky, in one call.
export function buildConstellationSky(answers, box) {
  return buildConstellations(buildConstellationInput(answers, box));
}

export default buildConstellationInput;
