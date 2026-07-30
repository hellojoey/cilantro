// Cilantro — today's reading: the deterministic sections.
//
// Everything a reading can say WITHOUT a model. Plain data in, plain objects
// out. This file imports nothing — no React, no question bank, no context — so
// it runs under bare `node` and is tested headless
// (scripts/test-reading-sections.mjs).
//
// House law, same as the constellation engine:
//   · no Date.now() and no `new Date()` without an argument — `now` is a
//     parameter, always. A section that quietly reads the clock cannot be
//     tested and drifts across midnight.
//   · no Math.random. Same input → same output, every time.
//   · no app data imports. Anything bank-shaped (topic resolution, bank ids,
//     garden coverage) is injected by the caller.
//
// Honesty law: every field here must be provably true of the answers array
// alone. A tally is a tally — it never becomes a belief, a score, or a claim
// about what the person values. Where the data is ambiguous (a tie for the
// busiest day, a topic that appears once) the function returns null rather than
// picking a winner, because the copy built on top of it would be a lie.

export const DAY_MS = 24 * 60 * 60 * 1000;

const pad = (n) => String(n).padStart(2, '0');

// The LOCAL calendar day, byte-identical to Daily30's localDateKey and to
// dateKey in CilantroContext. An ISO/UTC key would roll the day over at the
// wrong moment and hand a late-night answer to tomorrow.
export const localDateKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Midnight at the start of `d`'s local day.
export const startOfLocalDay = (d) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

// n whole local days from `d`'s midnight. Built through the local Date
// constructor so DST shifts land on the right calendar day rather than an hour
// either side of it.
export const addDays = (d, n) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const toDate = (value) => (value instanceof Date ? value : new Date(value));

const ms = (value) => {
  if (!value) return NaN;
  const t = value instanceof Date ? value.getTime() : Date.parse(value);
  return Number.isFinite(t) ? t : NaN;
};

// When the answer was first given.
export const createdAtMs = (record) => ms(record?.timestamp ?? record?.createdAt);

// When it was last touched — a changed mind moves this, not createdAt.
export const touchedAtMs = (record) =>
  ms(record?.updatedAt ?? record?.timestamp ?? record?.createdAt);

// Byte-comparable ordering. Deliberately not localeCompare: locale-dependent
// tiebreaks would make the same record read differently on two machines.
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const normalize = (text) => (text || '').toLowerCase().replace(/\s+/g, ' ').trim();

// A record's distinct-question key, matching the convention insights.js and
// constellationData.js use: bank slug when we have one, normalized text
// otherwise (answers recorded before questions carried ids).
export const questionKey = (record) =>
  record?.questionSlug || record?.id || normalize(record?.text);

const rows = (answers) => (Array.isArray(answers) ? answers.filter(Boolean) : []);

const noTopics = () => [];

// Distinct, order-preserving topics for one record.
const uniqueTopics = (record, topicsOf) => {
  const out = [];
  const found = topicsOf(record);
  if (!Array.isArray(found)) return out;
  found.forEach((t) => {
    if (typeof t === 'string' && t.length && !out.includes(t)) out.push(t);
  });
  return out;
};

const pct1 = (part, whole) =>
  whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0;

// ── topicTally ──
// topic → { count, yn, yes, firstMs, lastMs }. An answer counts toward every
// topic it carries, exactly as portrait.js tallies attention. `yes`/`yn` only
// ever count yes/no answers: a 'reflected' record is presence, not a position.
export function topicTally(answers, { topicsOf = noTopics } = {}) {
  const tally = new Map();
  rows(answers).forEach((a) => {
    const directional = a.answer === 'yes' || a.answer === 'no';
    const at = createdAtMs(a);
    uniqueTopics(a, topicsOf).forEach((topic) => {
      const t = tally.get(topic) || {
        count: 0, yn: 0, yes: 0, firstMs: null, lastMs: null,
      };
      t.count++;
      if (directional) {
        t.yn++;
        if (a.answer === 'yes') t.yes++;
      }
      if (Number.isFinite(at)) {
        if (t.firstMs === null || at < t.firstMs) t.firstMs = at;
        if (t.lastMs === null || at > t.lastMs) t.lastMs = at;
      }
      tally.set(topic, t);
    });
  });
  return tally;
}

// Rank a tally: most-touched first, ties by topic name.
const rankTally = (tally) =>
  [...tally.entries()].sort((x, y) =>
    y[1].count !== x[1].count ? y[1].count - x[1].count : cmpStr(x[0], y[0]),
  );

// ── composition ──
// What your record is made of, by topic. Two percentages, because a question
// can carry several topics and only one of them can honestly sum to 100:
//   pct   — share of your topic-carrying answers that touch this topic.
//           Rows do NOT sum to 100, and that is correct.
//   share — this topic's slice of all topic-touches. Rows DO sum to ~100.
// The bars render `pct`, so the number under a bar is the bar's own width.
export function composition(answers, { topicsOf = noTopics, limit = 8 } = {}) {
  const list = rows(answers);
  const tally = topicTally(list, { topicsOf });

  let totalTouches = 0;
  tally.forEach((t) => { totalTouches += t.count; });

  const answersWithTopic = list.filter((a) => uniqueTopics(a, topicsOf).length > 0).length;

  const ranked = rankTally(tally);
  const kept = limit > 0 ? ranked.slice(0, limit) : ranked;

  const outRows = kept.map(([topic, t]) => ({
    topic,
    count: t.count,
    pct: pct1(t.count, answersWithTopic),
    share: pct1(t.count, totalTouches),
    yes: t.yes,
    yn: t.yn,
  }));

  return {
    rows: outRows,
    totalTouches,
    answersWithTopic,
    distinctTopics: tally.size,
    untopiced: list.length - answersWithTopic,
  };
}

// ── weekMovement ──
// The last `days` local days, including today, against the `days` before them.
// Relative by construction: the point of the section is the comparison, not the
// count.
//
// Returns:
//   { days, startKey, endKey, count, prevCount, delta, activeDays,
//     topTopic: { topic, count } | null, topTopicTied, revisited, total }
//
//   count      answers first given inside the window
//   prevCount  answers first given in the window before it
//   revisited  answers older than the window that were changed inside it
//   topTopic   strict single most-touched topic of the window, else null —
//              a tie has no honest winner, so it returns null and says so via
//              topTopicTied.
export function weekMovement(answers, { now, topicsOf = noTopics, days = 7 } = {}) {
  const span = Number.isFinite(days) && days > 0 ? Math.floor(days) : 7;
  const nowDate = toDate(now);
  const today = startOfLocalDay(nowDate);
  const start = addDays(today, -(span - 1));
  const end = addDays(today, 1);              // exclusive upper bound
  const prevStart = addDays(start, -span);

  const startMs = start.getTime();
  const endMs = end.getTime();
  const prevStartMs = prevStart.getTime();

  const list = rows(answers);
  const inWindow = [];
  let prevCount = 0;
  let revisited = 0;

  list.forEach((a) => {
    const born = createdAtMs(a);
    if (Number.isFinite(born) && born >= startMs && born < endMs) {
      inWindow.push(a);
      return;
    }
    if (Number.isFinite(born) && born >= prevStartMs && born < startMs) prevCount++;
    const touched = touchedAtMs(a);
    if (
      Number.isFinite(touched) && touched >= startMs && touched < endMs &&
      Number.isFinite(born) && born < startMs
    ) revisited++;
  });

  const dayKeys = new Set();
  inWindow.forEach((a) => dayKeys.add(localDateKey(new Date(createdAtMs(a)))));

  const ranked = rankTally(topicTally(inWindow, { topicsOf }));
  const tied = ranked.length > 1 && ranked[0][1].count === ranked[1][1].count;
  const topTopic = ranked.length && !tied
    ? { topic: ranked[0][0], count: ranked[0][1].count }
    : null;

  return {
    days: span,
    startKey: localDateKey(start),
    endKey: localDateKey(today),
    count: inWindow.length,
    prevCount,
    delta: inWindow.length - prevCount,
    activeDays: dayKeys.size,
    topTopic,
    topTopicTied: tied,
    revisited,
    total: list.length,
  };
}

// ── Flips ──
// changeAnswer pushes the OLD answer onto history and stamps updatedAt, so a
// record with N history entries has been changed N times:
//   history[0].answer  is what you first said
//   history[k].timestamp is when history[k].answer was given
//   the change that produced history[k] happened at history[k+1].timestamp,
//   and the final change happened at updatedAt.
// Both derivations below are exact — no guessing about when a mind moved.
const flipOf = (record) => {
  const history = Array.isArray(record?.history) ? record.history : [];
  if (!history.length) return null;
  const last = touchedAtMs(record);
  const firstAt = ms(history[1]?.timestamp) || last;
  return {
    text: record.text,
    changes: history.length,
    // the first time this question's answer moved
    firstFrom: history[0]?.answer ?? null,
    firstTo: history[1]?.answer ?? record.answer ?? null,
    firstAtMs: Number.isFinite(firstAt) ? firstAt : last,
    // the most recent time it moved
    lastFrom: history[history.length - 1]?.answer ?? null,
    lastTo: record.answer ?? null,
    lastAtMs: last,
  };
};

// How many answers have been changed at least once.
export function changedMindCount(answers) {
  return rows(answers).filter((a) => Array.isArray(a.history) && a.history.length > 0).length;
}

// Distinct questions in the record (a re-answer is not a new question).
export function distinctQuestionCount(answers) {
  const seen = new Set();
  rows(answers).forEach((a) => {
    const key = questionKey(a);
    if (key) seen.add(key);
  });
  return seen.size;
}

// ── bankCoverage ──
// How much of the question bank this record has actually met. Bank identity is
// injected (a Set of bank ids and a Set of normalized bank texts) so this file
// stays free of data imports.
export function bankCoverage(answers, { bankIds, bankTexts } = {}) {
  const ids = bankIds instanceof Set ? bankIds : new Set();
  const texts = bankTexts instanceof Set ? bankTexts : new Set();
  const hit = new Set();
  rows(answers).forEach((a) => {
    const slug = a.questionSlug || a.id;
    if (slug && ids.has(slug)) { hit.add(slug); return; }
    const norm = normalize(a.text);
    if (texts.has(norm)) hit.add(norm);
  });
  return { answered: hit.size, total: ids.size, pct: pct1(hit.size, ids.size) };
}

// ── rareInRecord ──
// Honest superlatives. Every field is either exactly derivable or null.
//
//   firstAnswer   { text, atMs, dateKey }            where the record starts
//   busiestDay    { dateKey, count } | null          strict single max, ≥2
//   firstFlip     { text, from, to, atMs, dateKey }  the first mind you changed
//   latestFlip    { text, from, to, atMs, dateKey }  the most recent one
//   newestTopic   { topic, count, atMs, dateKey }    latest first-appearance
//   longestQuiet  { days, fromKey, toKey } | null    biggest gap between answers
//   total         answers considered
export function rareInRecord(answers, { topicsOf = noTopics } = {}) {
  const list = rows(answers).filter((a) => Number.isFinite(createdAtMs(a)));
  const out = {
    firstAnswer: null,
    busiestDay: null,
    firstFlip: null,
    latestFlip: null,
    newestTopic: null,
    longestQuiet: null,
    total: list.length,
  };
  if (!list.length) return out;

  const byBirth = [...list].sort((a, b) => {
    const d = createdAtMs(a) - createdAtMs(b);
    return d !== 0 ? d : cmpStr(String(a.text), String(b.text));
  });

  const first = byBirth[0];
  out.firstAnswer = {
    text: first.text,
    atMs: createdAtMs(first),
    dateKey: localDateKey(new Date(createdAtMs(first))),
  };

  // Busiest day — only when one day genuinely stands alone.
  const perDay = new Map();
  byBirth.forEach((a) => {
    const key = localDateKey(new Date(createdAtMs(a)));
    perDay.set(key, (perDay.get(key) || 0) + 1);
  });
  const days = [...perDay.entries()].sort((x, y) =>
    y[1] !== x[1] ? y[1] - x[1] : cmpStr(x[0], y[0]),
  );
  if (days.length && days[0][1] >= 2 && (days.length === 1 || days[0][1] > days[1][1])) {
    out.busiestDay = { dateKey: days[0][0], count: days[0][1] };
  }

  // Flips.
  const flips = list.map(flipOf).filter(Boolean);
  if (flips.length) {
    const earliest = [...flips].sort((a, b) =>
      a.firstAtMs !== b.firstAtMs ? a.firstAtMs - b.firstAtMs : cmpStr(String(a.text), String(b.text)),
    )[0];
    out.firstFlip = {
      text: earliest.text,
      from: earliest.firstFrom,
      to: earliest.firstTo,
      atMs: earliest.firstAtMs,
      dateKey: localDateKey(new Date(earliest.firstAtMs)),
    };
    const latest = [...flips].sort((a, b) =>
      b.lastAtMs !== a.lastAtMs ? b.lastAtMs - a.lastAtMs : cmpStr(String(a.text), String(b.text)),
    )[0];
    out.latestFlip = {
      text: latest.text,
      from: latest.lastFrom,
      to: latest.lastTo,
      atMs: latest.lastAtMs,
      dateKey: localDateKey(new Date(latest.lastAtMs)),
    };
  }

  // Newest topic — the topic whose FIRST appearance is the most recent. Needs
  // at least two topics, or "newest" means nothing.
  const tally = topicTally(list, { topicsOf });
  if (tally.size >= 2) {
    const seeded = [...tally.entries()].filter(([, t]) => Number.isFinite(t.firstMs));
    if (seeded.length) {
      const newest = seeded.sort((x, y) =>
        y[1].firstMs !== x[1].firstMs ? y[1].firstMs - x[1].firstMs : cmpStr(x[0], y[0]),
      )[0];
      out.newestTopic = {
        topic: newest[0],
        count: newest[1].count,
        atMs: newest[1].firstMs,
        dateKey: localDateKey(new Date(newest[1].firstMs)),
      };
    }
  }

  // Longest quiet stretch — whole local days between two consecutive answers.
  if (byBirth.length >= 3) {
    let best = null;
    for (let i = 1; i < byBirth.length; i++) {
      const a = startOfLocalDay(new Date(createdAtMs(byBirth[i - 1])));
      const b = startOfLocalDay(new Date(createdAtMs(byBirth[i])));
      const gap = Math.round((b.getTime() - a.getTime()) / DAY_MS);
      if (gap >= 2 && (!best || gap > best.days)) {
        best = { days: gap, fromKey: localDateKey(a), toKey: localDateKey(b) };
      }
    }
    out.longestQuiet = best;
  }

  return out;
}

// ── unchartedPick ──
// One topic the bank asks about a lot and this record has barely touched.
// `bankPresence` is a Map (or entries array) of topic → how many bank questions
// carry it — injected, because the bank lives in app data.
export function unchartedPick(answers, {
  topicsOf = noTopics,
  bankPresence = null,
  minBank = 8,
  maxMine = 2,
} = {}) {
  const entries = bankPresence instanceof Map
    ? [...bankPresence.entries()]
    : Array.isArray(bankPresence) ? bankPresence : [];
  if (!entries.length) return null;

  const tally = topicTally(answers, { topicsOf });
  const candidates = entries
    .filter(([topic, bankCount]) => {
      if (typeof topic !== 'string' || !topic.length) return false;
      if (!Number.isFinite(bankCount) || bankCount < minBank) return false;
      const mine = tally.get(topic);
      return (mine ? mine.count : 0) <= maxMine;
    })
    .sort((x, y) => (y[1] !== x[1] ? y[1] - x[1] : cmpStr(x[0], y[0])));

  if (!candidates.length) return null;
  const [topic, bankCount] = candidates[0];
  return { topic, bankCount, mine: tally.get(topic)?.count || 0 };
}

// ── closeToClosing ──
// Gardens you've started and nearly finished. `coverages` is a plain array of
// { id, name, icon, answered, total } — the caller reads them out of context, so
// this stays pure. Closest to done first.
export function closeToClosing(coverages, { minPct = 50, limit = 3 } = {}) {
  const list = Array.isArray(coverages) ? coverages.filter(Boolean) : [];
  return list
    .filter((c) => Number.isFinite(c.total) && c.total > 0 && Number.isFinite(c.answered))
    .map((c) => ({
      id: c.id,
      name: c.name,
      icon: c.icon || null,
      answered: c.answered,
      total: c.total,
      remaining: c.total - c.answered,
      // Integer, with the same rounding guards as the wall (utils/wallData.js
      // percentOf): never 100 while unfinished, never 0 while started — and the
      // same garden must read the same % on Profile and on the Gardens wall.
      pct: (() => {
        let p = Math.round((c.answered / c.total) * 100);
        if (p >= 100 && c.answered < c.total) p = 99;
        if (p <= 0 && c.answered > 0) p = 1;
        return p;
      })(),
    }))
    .filter((c) => c.pct >= minPct && c.answered < c.total)
    .sort((x, y) => (y.pct !== x.pct ? y.pct - x.pct : cmpStr(String(x.name), String(y.name))))
    .slice(0, limit > 0 ? limit : list.length);
}

export default {
  bankCoverage,
  changedMindCount,
  closeToClosing,
  composition,
  distinctQuestionCount,
  rareInRecord,
  topicTally,
  unchartedPick,
  weekMovement,
};
