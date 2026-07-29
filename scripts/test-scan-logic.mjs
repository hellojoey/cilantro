// Headless tests for api/_lib/scanLogic.js — the parts of The Scan that are
// decidable without a model. Fixtures are hand-built on purpose: these assertions
// must keep meaning when the question bank and the real answers table change.
//
//   node scripts/test-scan-logic.mjs
import {
  FLOOR,
  REGEN_ANSWER_DELTA,
  REGEN_MAX_AGE_DAYS,
  findContradictionHits,
  scanEligibility,
  serializeAnswers,
} from '../api/_lib/scanLogic.js';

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

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date('2026-07-28T12:00:00.000Z');
const daysBefore = (n, ms = 0) => new Date(NOW.getTime() - n * DAY_MS + ms).toISOString();

// ── Case 1: eligibility ───────────────────────────────────────
console.log('\n── Case 1: eligibility ──');
{
  const reason = (totalAnswers, existing) =>
    scanEligibility({ totalAnswers, existing }, NOW).reason;
  const eligible = (totalAnswers, existing) =>
    scanEligibility({ totalAnswers, existing }, NOW).eligible;

  eq('constants are the frozen contract', `${FLOOR}/${REGEN_ANSWER_DELTA}/${REGEN_MAX_AGE_DAYS}`, '30/25/7');

  // Path 1 — under the floor.
  eq('29 answers, no scan → under_floor', reason(29, null), 'under_floor');
  eq('under_floor is not eligible', eligible(29, null), false);
  eq('0 answers → under_floor', reason(0, null), 'under_floor');
  // The floor outranks a stored scan: if someone's answers are gone, so is the
  // ground the scan stood on.
  eq(
    'under floor even with a stored scan → under_floor',
    reason(10, { answers_count: 60, created_at: daysBefore(30) }),
    'under_floor',
  );

  // Path 2 — no scan yet. Exact boundary at the floor.
  eq('exactly 30 answers, no scan → no_scan', reason(FLOOR, null), 'no_scan');
  eq('exactly 30 answers, no scan → eligible', eligible(FLOOR, null), true);
  eq('200 answers, no scan → no_scan', reason(200, null), 'no_scan');

  // Path 3 — earned by count. Boundary at stored + 25.
  const fresh = { answers_count: 30, created_at: daysBefore(1) };
  eq('stored 30, now 55 (+25 exactly) → earned_count', reason(55, fresh), 'earned_count');
  eq('stored 30, now 56 → earned_count', reason(56, fresh), 'earned_count');
  eq('stored 30, now 54 (+24) → not_earned', reason(54, fresh), 'not_earned');

  // Path 4 — earned by age. Boundary at 7 days.
  const old7 = { answers_count: 30, created_at: daysBefore(7) };
  const almost7 = { answers_count: 30, created_at: daysBefore(7, 60 * 1000) }; // 7d minus a minute
  eq('stored scan exactly 7 days old → earned_age', reason(31, old7), 'earned_age');
  eq('stored scan 7 days old → eligible', eligible(31, old7), true);
  eq('stored scan 6d23h59m old → not_earned', reason(31, almost7), 'not_earned');
  eq('stored scan 30 days old → earned_age', reason(31, { answers_count: 30, created_at: daysBefore(30) }), 'earned_age');

  // Path 5 — nothing earned.
  eq('few new answers, recent scan → not_earned', reason(31, fresh), 'not_earned');
  eq('not_earned is not eligible', eligible(31, fresh), false);

  // Count wins over age when both would fire — the reason is reported, so it
  // shouldn't silently flip.
  eq(
    'both doors open → reports earned_count',
    reason(100, { answers_count: 30, created_at: daysBefore(30) }),
    'earned_count',
  );

  // An undateable scan must not lock someone out of their own profile.
  eq(
    'unparseable created_at → earned_age',
    reason(31, { answers_count: 30, created_at: 'not a date' }),
    'earned_age',
  );
}

// ── Case 2: contradiction matcher ─────────────────────────────
console.log('\n── Case 2: contradiction matcher ──');
{
  const PAIR_GUT = {
    a: 'deep-042',
    aText: 'Do you trust your first instinct?',
    b: 'deep-041',
    bText: 'Did your gut tell you something today that you ignored?',
    conflict: [['yes', 'yes']],
    note: 'You trust your first instinct, yet today your gut spoke and went unheard.',
  };
  const PAIR_REST = {
    a: 'growth-044',
    aText: 'Do you rest without guilt when you need to?',
    b: 'wellness-130',
    bText: "Have you put off resting because there's always more to do?",
    conflict: [['yes', 'yes']],
    note: 'You say rest comes without guilt, yet it keeps getting postponed.',
  };
  // A pair that fires on disagreement in either direction — proves the matcher
  // reads the combos rather than assuming yes/yes.
  const PAIR_SPLIT = {
    a: 'light-001',
    aText: 'Do you like surprises?',
    b: 'light-002',
    bText: 'Do you plan every trip down to the hour?',
    conflict: [['yes', 'yes'], ['no', 'no']],
    note: 'Surprises and itineraries want different things from you.',
  };

  const ans = (o) => ({
    question_slug: null,
    question_text: '',
    vibe: 'reflection',
    answer: 'yes',
    garden_name: null,
    revisited: false,
    created_at: daysBefore(10),
    ...o,
  });

  // Slug match.
  let hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, created_at: daysBefore(5) }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, created_at: daysBefore(4) }),
    ],
    [PAIR_GUT],
  );
  eq('slug match fires', hits.length, 1);
  eq('hit carries the pair', hits[0]?.pair?.a, 'deep-042');
  eq('hit carries the a-side answer', hits[0]?.aAnswer?.answer, 'yes');
  eq('hit carries the b-side answer', hits[0]?.bAnswer?.answer, 'yes');

  // Text fallback — pre-slug answers still resolve.
  hits = findContradictionHits(
    [
      ans({ question_slug: null, question_text: '  Do You  Trust your first INSTINCT? ' }),
      ans({ question_slug: null, question_text: PAIR_GUT.bText }),
    ],
    [PAIR_GUT],
  );
  eq('text-fallback match fires (case + whitespace normalized)', hits.length, 1);

  // 'reflected' is not a position, so it cannot contradict one.
  hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'reflected' }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, answer: 'yes' }),
    ],
    [PAIR_GUT],
  );
  eq("'reflected' side is dropped → no hit", hits.length, 0);

  // Latest answer wins — and the sort, not the array order, decides which is latest.
  hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'no', created_at: daysBefore(9) }),
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'yes', created_at: daysBefore(2) }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, answer: 'yes', created_at: daysBefore(3) }),
    ],
    [PAIR_GUT],
  );
  eq('latest answer wins (no → yes) → hit', hits.length, 1);

  hits = findContradictionHits(
    [
      // Same rows, most-recent-first, to prove input order does not decide.
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'yes', created_at: daysBefore(2) }),
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'no', created_at: daysBefore(9) }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, answer: 'yes', created_at: daysBefore(3) }),
    ],
    [PAIR_GUT],
  );
  eq('latest wins regardless of input order → hit', hits.length, 1);

  hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'yes', created_at: daysBefore(9) }),
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'no', created_at: daysBefore(2) }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, answer: 'yes', created_at: daysBefore(3) }),
    ],
    [PAIR_GUT],
  );
  eq('changing your mind clears the tension → no hit', hits.length, 0);

  // The combination is the rule. A [["yes","yes"]] pair must not fire on yes/no.
  hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'yes' }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, answer: 'no' }),
    ],
    [PAIR_GUT],
  );
  eq('conflict [["yes","yes"]] does NOT fire on yes/no', hits.length, 0);

  // ...and the combos are positional, not a set.
  hits = findContradictionHits(
    [
      ans({ question_slug: 'light-001', question_text: PAIR_SPLIT.aText, answer: 'yes' }),
      ans({ question_slug: 'light-002', question_text: PAIR_SPLIT.bText, answer: 'no' }),
    ],
    [PAIR_SPLIT],
  );
  eq('multi-combo pair does not fire on an unlisted combo', hits.length, 0);

  hits = findContradictionHits(
    [
      ans({ question_slug: 'light-001', question_text: PAIR_SPLIT.aText, answer: 'no' }),
      ans({ question_slug: 'light-002', question_text: PAIR_SPLIT.bText, answer: 'no' }),
    ],
    [PAIR_SPLIT],
  );
  eq('multi-combo pair fires on its second combo', hits.length, 1);

  // Half a pair is not a pair.
  hits = findContradictionHits(
    [ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, answer: 'yes' })],
    [PAIR_GUT],
  );
  eq('only one side answered → no hit', hits.length, 0);

  // Ordering: most recently touched tension first.
  hits = findContradictionHits(
    [
      ans({ question_slug: 'deep-042', question_text: PAIR_GUT.aText, created_at: daysBefore(40) }),
      ans({ question_slug: 'deep-041', question_text: PAIR_GUT.bText, created_at: daysBefore(39) }),
      ans({ question_slug: 'growth-044', question_text: PAIR_REST.aText, created_at: daysBefore(20) }),
      ans({ question_slug: 'wellness-130', question_text: PAIR_REST.bText, created_at: daysBefore(2) }),
    ],
    [PAIR_GUT, PAIR_REST],
  );
  eq('both pairs fire', hits.length, 2);
  eq('most-recently-touched pair is first', hits[0]?.pair?.a, 'growth-044');
  eq('older tension is second', hits[1]?.pair?.a, 'deep-042');

  // Degenerate inputs.
  eq('no answers → no hits', findContradictionHits([], [PAIR_GUT]).length, 0);
  eq('no pairs → no hits', findContradictionHits([ans({})], []).length, 0);
  eq('null inputs → no hits', findContradictionHits(null, null).length, 0);
}

// ── Case 3: serializer ────────────────────────────────────────
console.log('\n── Case 3: serializer ──');
{
  const rows = [
    // Deliberately out of order: the serializer sorts, the caller shouldn't have to.
    {
      question_slug: 'deep-041',
      question_text: 'Did your gut tell you something today that you ignored?',
      vibe: 'reflection',
      answer: 'no',
      garden_name: null,
      revisited: true,
      created_at: '2026-07-20T09:00:00.000Z',
    },
    {
      question_slug: 'deep-042',
      question_text: 'Do you trust your first instinct?',
      vibe: 'clarity',
      answer: 'yes',
      garden_name: 'The Quiet Room',
      revisited: false,
      created_at: '2026-07-02T18:30:00.000Z',
    },
    {
      question_slug: null,
      question_text: 'Do you like surprises?',
      vibe: 'play',
      answer: 'reflected',
      garden_name: null,
      revisited: false,
      created_at: '2026-07-11T08:15:00.000Z',
    },
  ];

  const lines = serializeAnswers(rows).split('\n');
  eq('one line per answer', lines.length, 3);
  eq(
    'oldest first',
    lines[0],
    '2026-07-02 · clarity [The Quiet Room] — "Do you trust your first instinct?" → yes · slug: deep-042',
  );
  eq('middle line is the July 11 answer', lines[1].slice(0, 10), '2026-07-11');
  eq(
    'no slug → nothing to cite, and no empty marker',
    lines[1],
    '2026-07-11 · play — "Do you like surprises?" → reflected',
  );
  eq(
    'revisited is marked, slug still trails',
    lines[2],
    '2026-07-20 · reflection — "Did your gut tell you something today that you ignored?" → no (revisited) · slug: deep-041',
  );
  ok('garden marker only where there is a garden', lines.filter((l) => l.includes('[')).length === 1);
  ok('every slugged line ends with its slug', lines.filter((l) => / · slug: [a-z]+-\d+$/.test(l)).length === 2);
  eq('no rows → empty string', serializeAnswers([]), '');
  eq('null rows → empty string', serializeAnswers(null), '');
}

console.log(
  failed ? `\n${passed} passed, ${failed} FAILED` : `\nall ${passed} checks passed`,
);
process.exit(failed ? 1 : 0);
