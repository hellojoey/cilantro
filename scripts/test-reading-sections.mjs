// Headless tests for src/utils/readingSections.js — the deterministic half of
// today's reading. Fixtures are hand-built on purpose: these assertions must
// keep meaning when the question bank and the real answers table change.
//
// Dates are constructed with the LOCAL Date constructor (year, month, day, …) so
// the suite is correct in any timezone — the module's windows are local-day
// windows, and a UTC fixture would silently pass or fail depending on where the
// machine is.
//
//   node scripts/test-reading-sections.mjs
import {
  bankCoverage,
  changedMindCount,
  closeToClosing,
  composition,
  distinctQuestionCount,
  localDateKey,
  rareInRecord,
  topicTally,
  unchartedPick,
  weekMovement,
} from '../src/utils/readingSections.js';

let passed = 0;
let failed = 0;
const ok = (label, cond, detail) => {
  if (cond) {
    passed++;
    console.log(`  ok   ${label}`);
  } else {
    failed++;
    console.log(`  FAIL ${label}${detail ? ` — ${detail}` : ''}`);
  }
};
const eq = (label, actual, expected) =>
  ok(label, actual === expected, `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const deep = (label, actual, expected) =>
  ok(
    label,
    JSON.stringify(actual) === JSON.stringify(expected),
    `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`,
  );

// Local wall-clock helper: local(2026, 7, 29, 23, 30) is July 29th 23:30 *here*.
const local = (y, m, d, h = 12, min = 0) => new Date(y, m - 1, d, h, min, 0, 0);
const iso = (...args) => local(...args).toISOString();

// A yes/no answer. `tags` is fixture metadata the injected topicsOf reads —
// the real app resolves topics through portrait.js instead.
const ans = (text, answer, at, tags = [], extra = {}) => ({
  text,
  answer,
  timestamp: at,
  tags,
  ...extra,
});
const topicsOf = (record) => (Array.isArray(record?.tags) ? record.tags : []);

// ── Case 1: empty and near-empty records ──────────────────────
console.log('\n── Case 1: empty / single ──');
{
  const NOW = local(2026, 7, 29, 10, 0);

  const wEmpty = weekMovement([], { now: NOW, topicsOf });
  eq('empty: week count 0', wEmpty.count, 0);
  eq('empty: week prevCount 0', wEmpty.prevCount, 0);
  eq('empty: week activeDays 0', wEmpty.activeDays, 0);
  eq('empty: no top topic', wEmpty.topTopic, null);
  eq('empty: window ends today', wEmpty.endKey, '2026-07-29');
  eq('empty: window starts 6 days back', wEmpty.startKey, '2026-07-23');

  const cEmpty = composition([], { topicsOf });
  deep('empty: composition rows', cEmpty.rows, []);
  eq('empty: composition distinctTopics 0', cEmpty.distinctTopics, 0);
  eq('empty: composition answersWithTopic 0', cEmpty.answersWithTopic, 0);

  const rEmpty = rareInRecord([], { topicsOf });
  eq('empty: no firstAnswer', rEmpty.firstAnswer, null);
  eq('empty: no busiestDay', rEmpty.busiestDay, null);
  eq('empty: no flips', rEmpty.firstFlip, null);
  eq('empty: no newestTopic', rEmpty.newestTopic, null);
  eq('empty: no longestQuiet', rEmpty.longestQuiet, null);

  eq('null-ish input is tolerated', weekMovement(null, { now: NOW }).count, 0);
  eq('changedMindCount([]) is 0', changedMindCount([]), 0);
  eq('distinctQuestionCount([]) is 0', distinctQuestionCount([]), 0);

  // Single answer: real facts, no invented superlatives.
  const one = [ans('a?', 'yes', iso(2026, 7, 29, 9, 0), ['peace'])];
  const rOne = rareInRecord(one, { topicsOf });
  eq('single: firstAnswer text', rOne.firstAnswer.text, 'a?');
  eq('single: firstAnswer dateKey', rOne.firstAnswer.dateKey, '2026-07-29');
  eq('single: busiestDay stays null (one answer is not a busy day)', rOne.busiestDay, null);
  eq('single: newestTopic stays null (one topic is not "newest")', rOne.newestTopic, null);
  eq('single: longestQuiet stays null', rOne.longestQuiet, null);
  const cOne = composition(one, { topicsOf });
  eq('single: one row', cOne.rows.length, 1);
  eq('single: row is 100% of topic-carrying answers', cOne.rows[0].pct, 100);
  eq('single: row is 100% of touches', cOne.rows[0].share, 100);
}

// ── Case 2: the week window, straddling local midnight ────────
console.log('\n── Case 2: week window / local midnight ──');
{
  // "Now" is 00:30 on the 29th. The window is the 23rd 00:00 → the 29th 24:00.
  const NOW = local(2026, 7, 29, 0, 30);
  const list = [
    ans('inside, 30 min ago', 'yes', iso(2026, 7, 29, 0, 5), ['peace']),
    ans('inside, first minute of the window', 'no', iso(2026, 7, 23, 0, 0), ['peace']),
    ans('inside, last minute of the 23rd', 'yes', iso(2026, 7, 23, 23, 59), ['fear']),
    // One minute before the window opens — so it lands in the PREVIOUS window,
    // not outside everything. This is the midnight boundary that matters.
    ans('one minute before the window opens', 'yes', iso(2026, 7, 22, 23, 59), ['fear']),
    ans('previous window', 'no', iso(2026, 7, 18, 12, 0), ['fear']),
    ans('previous window edge', 'no', iso(2026, 7, 16, 0, 0), ['fear']),
    ans('older than both windows', 'yes', iso(2026, 7, 15, 23, 59), ['fear']),
  ];
  const w = weekMovement(list, { now: NOW, topicsOf });
  eq('window start is the 23rd', w.startKey, '2026-07-23');
  eq('window end is the 29th', w.endKey, '2026-07-29');
  eq('3 answers inside the window', w.count, 3);
  eq('the 23rd at 00:00 counts as inside', w.count >= 3, true);
  eq('3 answers in the previous window', w.prevCount, 3);
  eq('delta is this week minus last', w.delta, 0);

  // 23:59 on the 22nd and 00:00 on the 23rd are one minute apart and land in
  // different windows — the split is the local midnight, exactly.
  const straddle = [
    ans('just before midnight', 'yes', iso(2026, 7, 22, 23, 59), ['peace']),
    ans('just after midnight', 'no', iso(2026, 7, 23, 0, 0), ['peace']),
  ];
  const wStraddle = weekMovement(straddle, { now: NOW, topicsOf });
  eq('midnight splits the pair: one inside', wStraddle.count, 1);
  eq('midnight splits the pair: one in the previous window', wStraddle.prevCount, 1);
  eq('the older of the two never counts twice', wStraddle.count + wStraddle.prevCount, 2);
  eq('activeDays counts distinct local days', w.activeDays, 2);
  eq('top topic of the window', w.topTopic?.topic, 'peace');
  eq('top topic count', w.topTopic?.count, 2);
  eq('no revisits', w.revisited, 0);
  eq('total is the whole record', w.total, 7);

  // A tie has no honest winner.
  const tied = [
    ans('x', 'yes', iso(2026, 7, 28, 9, 0), ['peace']),
    ans('y', 'no', iso(2026, 7, 28, 10, 0), ['fear']),
  ];
  const wTied = weekMovement(tied, { now: NOW, topicsOf });
  eq('tied top topic returns null', wTied.topTopic, null);
  eq('...and says it was a tie', wTied.topTopicTied, true);

  // A late-night answer belongs to the day it was given, not to UTC's day.
  const lateNight = [ans('late', 'yes', iso(2026, 7, 29, 23, 45), ['peace'])];
  eq(
    'a 23:45 answer keys to its own local day',
    localDateKey(new Date(Date.parse(lateNight[0].timestamp))),
    '2026-07-29',
  );
  eq(
    'a 23:45 answer is inside a window ending today',
    weekMovement(lateNight, { now: local(2026, 7, 29, 23, 50), topicsOf }).count,
    1,
  );

  // A changed mind inside the window on an old answer is a revisit, not a new
  // answer.
  const revisits = [
    ans('old one', 'no', iso(2026, 6, 1, 9, 0), ['peace'], {
      updatedAt: iso(2026, 7, 28, 9, 0),
      history: [{ answer: 'yes', timestamp: iso(2026, 6, 1, 9, 0) }],
    }),
  ];
  const wRev = weekMovement(revisits, { now: NOW, topicsOf });
  eq('revisit is not counted as a new answer', wRev.count, 0);
  eq('revisit is counted as a revisit', wRev.revisited, 1);

  // Custom span.
  eq('30-day span reaches back further', weekMovement(list, { now: NOW, topicsOf, days: 30 }).count, 7);
  eq('1-day span is just today', weekMovement(list, { now: NOW, topicsOf, days: 1 }).count, 1);
}

// ── Case 3: composition percentages ───────────────────────────
console.log('\n── Case 3: composition ──');
{
  const list = [
    ans('q1', 'yes', iso(2026, 7, 20), ['peace', 'emotions']),
    ans('q2', 'no', iso(2026, 7, 21), ['peace']),
    ans('q3', 'yes', iso(2026, 7, 22), ['peace', 'fear']),
    ans('q4', 'reflected', iso(2026, 7, 23), ['fear']),
    ans('q5', 'yes', iso(2026, 7, 24), []),           // untagged: drops out
  ];
  const c = composition(list, { topicsOf });
  eq('4 answers carry a topic', c.answersWithTopic, 4);
  eq('1 answer carries none', c.untopiced, 1);
  eq('3 distinct topics', c.distinctTopics, 3);
  eq('6 topic touches', c.totalTouches, 6);
  eq('top row is the most-touched topic', c.rows[0].topic, 'peace');
  eq('top row count', c.rows[0].count, 3);
  eq('top row pct is share of topic-carrying answers', c.rows[0].pct, 75);
  eq('top row share is slice of all touches', c.rows[0].share, 50);
  const shareSum = c.rows.reduce((s, r) => s + r.share, 0);
  ok('shares sum to ~100', Math.abs(shareSum - 100) < 0.5, `got ${shareSum}`);
  const pctSum = c.rows.reduce((s, r) => s + r.pct, 0);
  ok('pcts may exceed 100 (a question can carry several topics)', pctSum > 100, `got ${pctSum}`);
  ok('every pct is within 0–100', c.rows.every((r) => r.pct >= 0 && r.pct <= 100), 'out of range');
  ok(
    'rows are ordered by count, descending',
    c.rows.every((r, i) => i === 0 || c.rows[i - 1].count >= r.count),
    'not sorted',
  );
  eq('reflected answers count as attention, not as a lean', c.rows.find((r) => r.topic === 'fear').yn, 1);
  eq('limit caps the rows', composition(list, { topicsOf, limit: 2 }).rows.length, 2);

  const tally = topicTally(list, { topicsOf });
  eq('tally tracks yes/no separately from count', tally.get('peace').yes, 2);
  eq('tally count includes every touch', tally.get('peace').count, 3);
}

// ── Case 4: flips and rare-in-record ─────────────────────────
console.log('\n── Case 4: flips / rare ──');
{
  const list = [
    ans('the old one', 'no', iso(2026, 5, 1, 9, 0), ['peace'], {
      updatedAt: iso(2026, 6, 10, 9, 0),
      history: [{ answer: 'yes', timestamp: iso(2026, 5, 1, 9, 0) }],
    }),
    ans('the twice-changed one', 'yes', iso(2026, 6, 1, 9, 0), ['fear'], {
      updatedAt: iso(2026, 7, 28, 9, 0),
      history: [
        { answer: 'yes', timestamp: iso(2026, 6, 1, 9, 0) },
        { answer: 'no', timestamp: iso(2026, 7, 1, 9, 0) },
      ],
    }),
    ans('steady', 'yes', iso(2026, 7, 20, 9, 0), ['courage']),
    ans('steady 2', 'no', iso(2026, 7, 20, 10, 0), ['courage']),
    ans('steady 3', 'yes', iso(2026, 7, 20, 11, 0), ['grief']),
  ];

  eq('two answers have been changed', changedMindCount(list), 2);

  const r = rareInRecord(list, { topicsOf });
  eq('firstAnswer is the oldest', r.firstAnswer.text, 'the old one');
  eq('busiestDay is the day with three', r.busiestDay.dateKey, '2026-07-20');
  eq('busiestDay count', r.busiestDay.count, 3);

  // First flip: the old one changed on Jun 10 (its only change → updatedAt).
  eq('firstFlip is the earliest change', r.firstFlip.text, 'the old one');
  eq('firstFlip from', r.firstFlip.from, 'yes');
  eq('firstFlip to', r.firstFlip.to, 'no');
  eq('firstFlip dateKey', r.firstFlip.dateKey, '2026-06-10');

  // Latest flip: the twice-changed one, most recently on Jul 28, no → yes.
  eq('latestFlip is the most recent change', r.latestFlip.text, 'the twice-changed one');
  eq('latestFlip from is the last history entry', r.latestFlip.from, 'no');
  eq('latestFlip to is the current answer', r.latestFlip.to, 'yes');
  eq('latestFlip dateKey', r.latestFlip.dateKey, '2026-07-28');

  // A twice-changed record's FIRST flip is derived from history[1], not
  // updatedAt — the intermediate timestamp is the one that's true.
  const twiceOnly = rareInRecord([list[1]], { topicsOf });
  eq('first flip of a twice-changed answer uses history[1]', twiceOnly.firstFlip.dateKey, '2026-07-01');
  eq('...from its first answer', twiceOnly.firstFlip.from, 'yes');
  eq('...to its second', twiceOnly.firstFlip.to, 'no');

  eq('newestTopic is the latest first-appearance', r.newestTopic.topic, 'grief');
  eq('newestTopic dateKey', r.newestTopic.dateKey, '2026-07-20');
  eq('longestQuiet spans the biggest gap', r.longestQuiet.days, 49);
  eq('longestQuiet from', r.longestQuiet.fromKey, '2026-06-01');
  eq('longestQuiet to', r.longestQuiet.toKey, '2026-07-20');

  // A tie for busiest day is not a superlative.
  const tiedDays = [
    ans('a', 'yes', iso(2026, 7, 1, 9, 0), ['x']),
    ans('b', 'no', iso(2026, 7, 1, 10, 0), ['x']),
    ans('c', 'yes', iso(2026, 7, 2, 9, 0), ['y']),
    ans('d', 'no', iso(2026, 7, 2, 10, 0), ['y']),
  ];
  eq('tied busiest days return null', rareInRecord(tiedDays, { topicsOf }).busiestDay, null);

  // Same-day answers are not a quiet stretch.
  eq('no gap ≥ 2 days → longestQuiet null', rareInRecord(tiedDays, { topicsOf }).longestQuiet, null);

  // Unparseable timestamps drop out instead of poisoning the math.
  const junk = [...list, ans('junk', 'yes', 'not-a-date', ['peace'])];
  eq('unparseable timestamps are excluded', rareInRecord(junk, { topicsOf }).total, 5);
}

// ── Case 5: distinct questions, bank coverage ────────────────
console.log('\n── Case 5: distinct / bank coverage ──');
{
  const list = [
    ans('Did you feel at peace today?', 'yes', iso(2026, 7, 1), [], { questionSlug: 'deep-001' }),
    ans('Did you feel at peace today?', 'no', iso(2026, 7, 2), [], { questionSlug: 'deep-001' }),
    ans('Are you being honest with yourself?', 'yes', iso(2026, 7, 3), []),
    ans('A garden item, not in the bank', 'no', iso(2026, 7, 4), [], { gardenId: 'ai' }),
  ];
  eq('re-answers collapse to one distinct question', distinctQuestionCount(list), 3);

  const bankIds = new Set(['deep-001', 'deep-002', 'deep-003', 'deep-004']);
  const bankTexts = new Set(['did you feel at peace today?', 'are you being honest with yourself?']);
  const bc = bankCoverage(list, { bankIds, bankTexts });
  eq('bank coverage counts slug and text hits once each', bc.answered, 2);
  eq('bank coverage total is the bank size', bc.total, 4);
  eq('bank coverage pct', bc.pct, 50);
  eq('garden answers do not inflate bank coverage', bc.answered < 3, true);
  eq('no bank injected → 0 of 0', bankCoverage(list, {}).total, 0);
}

// ── Case 6: the dark of the map ───────────────────────────────
console.log('\n── Case 6: uncharted / close to closing ──');
{
  const list = [
    ans('q1', 'yes', iso(2026, 7, 1), ['peace']),
    ans('q2', 'no', iso(2026, 7, 2), ['peace']),
    ans('q3', 'yes', iso(2026, 7, 3), ['peace']),
    ans('q4', 'yes', iso(2026, 7, 4), ['money']),
  ];
  const presence = new Map([
    ['peace', 90],     // heavily asked, but well travelled → not uncharted
    ['grief', 40],     // heavily asked, never touched → the pick
    ['money', 30],     // touched once, so still eligible but weaker
    ['whimsy', 3],     // too thin a slice of the bank to call a region
  ]);
  const pick = unchartedPick(list, { topicsOf, bankPresence: presence });
  eq('uncharted pick is the biggest untouched region', pick.topic, 'grief');
  eq('uncharted pick carries the bank count', pick.bankCount, 40);
  eq('uncharted pick knows how little you have touched it', pick.mine, 0);
  eq('no bank presence → no pick', unchartedPick(list, { topicsOf }), null);
  eq(
    'a topic you have answered 3 times is not uncharted',
    unchartedPick(list, { topicsOf, bankPresence: new Map([['peace', 90]]) }),
    null,
  );

  const coverages = [
    { id: 'ai', name: 'AI', icon: '🤖', answered: 9, total: 10 },
    { id: 'goat', name: 'GOAT', icon: '🐐', answered: 5, total: 10 },
    { id: 'gaza', name: 'Gaza', icon: '🕊️', answered: 1, total: 10 },
    { id: 'afterlife', name: 'Afterlife', icon: '👻', answered: 10, total: 10 },
    { id: 'empty', name: 'Empty', icon: '∅', answered: 0, total: 0 },
  ];
  const close = closeToClosing(coverages);
  eq('two gardens are close to closing', close.length, 2);
  eq('closest first', close[0].id, 'ai');
  eq('pct is answered over total', close[0].pct, 90);
  eq('remaining is what is left', close[0].remaining, 1);
  eq('a finished garden is not "close to closing"', close.some((c) => c.id === 'afterlife'), false);
  eq('a barely-started garden is not either', close.some((c) => c.id === 'gaza'), false);
  eq('an empty garden cannot divide by zero', close.some((c) => c.id === 'empty'), false);
  eq('limit is honored', closeToClosing(coverages, { limit: 1 }).length, 1);
  eq('minPct is honored', closeToClosing(coverages, { minPct: 95 }).length, 0);
  eq('closeToClosing tolerates junk', closeToClosing(null).length, 0);
}

// ── Summary ───────────────────────────────────────────────────
console.log('');
if (failed) {
  console.log(`${failed} check${failed === 1 ? '' : 's'} FAILED (${passed} passed)`);
  process.exit(1);
}
console.log(`all ${passed} checks passed`);
