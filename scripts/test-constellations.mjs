// Headless tests for src/utils/constellations.js — the constellation layout
// engine. Pure engine only: no question bank, no React, no app data, so this
// runs under plain `node` and keeps meaning when the bank changes.
//
// The adapter (src/utils/constellationData.js) is what turns answers into this
// input; it pre-filters, so `yesRatio` arriving here is already computed over
// yes/no answers only. The engine never sees raw yes/no counts — a topic with
// no directional answers passes yesRatio: null and reads as mixed.
//
//   node scripts/test-constellations.mjs
import {
  LABEL_CHAR_W,
  LABEL_CLEARANCE as ENGINE_LABEL_CLEARANCE,
  MAX_NODES,
  LEAN_YES,
  LEAN_NO,
  UNCHARTED_CHAR_W,
  UNCHARTED_SUFFIX,
  buildConstellations,
  hashSeed,
  leanOf,
  radiusOf,
} from '../src/utils/constellations.js';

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

const W = 320;
const H = 220;
const MARGIN = 8;            // must match the engine
const LABEL_CLEARANCE = ENGINE_LABEL_CLEARANCE;

const topic = (id, count, yesRatio = 0.5, label = id) => ({ id, label, count, yesRatio });

// The footprint the engine reserves: the star, plus the name under it. Mirrors
// the engine's own rule, built from the constants it exports.
const footprint = (n, charW = LABEL_CHAR_W, suffix = '') => {
  const hw = Math.max(n.r, ((n.label + suffix).length * charW) / 2);
  return { x0: n.x - hw, x1: n.x + hw, y0: n.y - n.r, y1: n.y + n.r + LABEL_CLEARANCE };
};
const boxesOverlap = (a, b) =>
  Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 0.01 &&
  Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 0.01;

// A workable everyday sky: 16 topics, a web of kinship, one tension.
const LABELS = [
  'peace', 'creativity', 'relationships', 'rest', 'fear', 'music', 'food', 'identity',
  'boundaries', 'nature', 'writing', 'sleep', 'memory', 'play', 'travel', 'courage',
];
const COUNTS = [42, 31, 28, 22, 19, 17, 14, 12, 11, 9, 8, 7, 6, 5, 4, 3];
const bigTopics = LABELS.map((l, i) => topic(l, COUNTS[i], (i % 5) / 5 + 0.1));
const bigKinship = [];
for (let i = 0; i < LABELS.length; i++) {
  for (let j = i + 1; j < LABELS.length; j++) {
    if ((i * 7 + j * 3) % 5 === 0) bigKinship.push({ a: LABELS[i], b: LABELS[j], weight: ((i + j) % 6) + 1 });
  }
}
const bigInput = () => ({
  topics: bigTopics,
  kinship: bigKinship,
  tensions: [{ a: 'peace', b: 'fear', note: 'You say you feel at peace, yet fear keeps making the calls.' }],
  uncharted: [{ id: 'grief', label: 'grief' }, { id: 'money', label: 'money' }, { id: 'trivia', label: 'trivia' }],
  width: W,
  height: H,
});

// ── Case 1: determinism ───────────────────────────────────────
console.log('\n── Case 1: determinism ──');
{
  const a = buildConstellations(bigInput());
  const b = buildConstellations(bigInput());
  eq('two builds are byte-identical', JSON.stringify(a), JSON.stringify(b));

  // Same data, different input ordering, must still land the same sky —
  // selection and layout are sorted, not order-dependent.
  const shuffled = {
    ...bigInput(),
    topics: [...bigTopics].reverse(),
    kinship: [...bigKinship].reverse(),
  };
  const c = buildConstellations(shuffled);
  eq(
    'input order does not move the stars',
    JSON.stringify(a.nodes),
    JSON.stringify(c.nodes),
  );

  // A duplicated topic must not double-draw.
  const dupes = buildConstellations({ ...bigInput(), topics: [...bigTopics, topic('peace', 999)] });
  eq('duplicate topic id collapses to one star', dupes.nodes.filter((n) => n.id === 'peace').length, 1);
  eq('...and the first occurrence wins', dupes.nodes.find((n) => n.id === 'peace').count, 42);

  // The hash itself is the seed of everything positional.
  eq('FNV-1a is the house hash (empty string)', hashSeed(''), 0x811c9dc5);
  eq('FNV-1a is stable for a known string', hashSeed('peace|x'), hashSeed('peace|x'));
  ok('FNV-1a separates near-identical seeds', hashSeed('peace|x') !== hashSeed('peace|y'));
}

// ── Case 2: node cap and selection ────────────────────────────
console.log('\n── Case 2: node cap and selection ──');
{
  eq('the cap is the frozen contract', MAX_NODES, 14);

  const many = Array.from({ length: 40 }, (_, i) => topic(`t${String(i).padStart(2, '0')}`, 100 - i));
  const out = buildConstellations({ topics: many, width: W, height: H });
  eq('40 topics → 14 stars', out.nodes.length, 14);
  eq('the highest count is in', out.nodes[0].id, 't00');
  eq('the 14th-highest is in', out.nodes[13].id, 't13');
  ok('the 15th-highest is out', !out.nodes.some((n) => n.id === 't14'));

  // Ties break by label, then id — never by input order.
  const tied = [
    topic('z-id', 5, 0.5, 'apple'),
    topic('a-id', 5, 0.5, 'cherry'),
    topic('m-id', 5, 0.5, 'banana'),
  ];
  const tieOut = buildConstellations({ topics: tied, width: W, height: H });
  eq(
    'equal counts order by label',
    tieOut.nodes.map((n) => n.label).join(','),
    'apple,banana,cherry',
  );
  const tieRev = buildConstellations({ topics: [...tied].reverse(), width: W, height: H });
  eq(
    '...regardless of input order',
    tieRev.nodes.map((n) => n.label).join(','),
    'apple,banana,cherry',
  );

  // Same label, different id → id is the final tiebreak.
  const sameLabel = [topic('b', 3, 0.5, 'same'), topic('a', 3, 0.5, 'same')];
  eq(
    'identical label falls through to id',
    buildConstellations({ topics: sameLabel, width: W, height: H }).nodes.map((n) => n.id).join(','),
    'a,b',
  );

  // Topics without a usable id are dropped rather than crashing.
  const junk = buildConstellations({
    topics: [topic('real', 4), null, { id: '', label: 'blank', count: 9 }, { label: 'no id', count: 9 }],
    width: W,
    height: H,
  });
  eq('malformed topics are dropped', junk.nodes.length, 1);
  eq('...and the real one survives', junk.nodes[0].id, 'real');

  // A topic with no label falls back to its id, so a star is never nameless.
  const unlabeled = buildConstellations({ topics: [{ id: 'solitude', count: 4 }], width: W, height: H });
  eq('missing label falls back to id', unlabeled.nodes[0].label, 'solitude');
}

// ── Case 3: lean thresholds ───────────────────────────────────
console.log('\n── Case 3: lean thresholds ──');
{
  eq('thresholds are the portrait\'s 65/35', `${LEAN_YES}/${LEAN_NO}`, '0.65/0.35');

  eq('exactly 0.65 → yes', leanOf(0.65), 'yes');
  eq('just under 0.65 → mixed', leanOf(0.6499999), 'mixed');
  eq('exactly 0.35 → no', leanOf(0.35), 'no');
  eq('just over 0.35 → mixed', leanOf(0.3500001), 'mixed');
  eq('0.5 → mixed', leanOf(0.5), 'mixed');
  eq('1 → yes', leanOf(1), 'yes');
  eq('0 → no', leanOf(0), 'no');

  // No directional answers is not a lean.
  eq('null yesRatio → mixed', leanOf(null), 'mixed');
  eq('undefined yesRatio → mixed', leanOf(undefined), 'mixed');
  eq('NaN yesRatio → mixed', leanOf(NaN), 'mixed');
  eq('non-numeric yesRatio → mixed', leanOf('0.9'), 'mixed');

  // ...and the engine carries that verdict onto the node.
  const out = buildConstellations({
    topics: [topic('a', 9, 0.65), topic('b', 8, 0.35), topic('c', 7, 0.5), { id: 'd', label: 'd', count: 6 }],
    width: W,
    height: H,
  });
  const leanById = Object.fromEntries(out.nodes.map((n) => [n.id, n.lean]));
  eq('node a leans yes at the boundary', leanById.a, 'yes');
  eq('node b leans no at the boundary', leanById.b, 'no');
  eq('node c is mixed', leanById.c, 'mixed');
  eq('node d (no ratio) is mixed', leanById.d, 'mixed');
  eq('a missing yesRatio is reported as null, not guessed', out.nodes.find((n) => n.id === 'd').yesRatio, null);
}

// ── Case 4: radius ────────────────────────────────────────────
console.log('\n── Case 4: radius ──');
{
  // Absolute function of count — a star's size means the same thing on
  // every sky, so it can be checked without reference to the set.
  let monotonic = true;
  for (let n = 0; n < 400; n++) {
    if (radiusOf(n + 1) < radiusOf(n)) monotonic = false;
  }
  ok('radius never shrinks as count grows', monotonic);
  ok('radius is clamped below', radiusOf(0) === 4 && radiusOf(1) === 4);
  ok('radius is clamped above', radiusOf(1000) === 13 && radiusOf(100000) === 13);
  ok('a mid count lands between the clamps', radiusOf(16) > 4 && radiusOf(16) < 13);
  ok('a bigger topic is a bigger star', radiusOf(30) > radiusOf(10));
  eq('nonsense count is treated as zero', radiusOf('lots'), 4);
  eq('negative count is treated as zero', radiusOf(-5), 4);

  const out = buildConstellations(bigInput());
  const sorted = [...out.nodes].sort((a, b) => a.count - b.count);
  let nodeMonotonic = true;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].r < sorted[i - 1].r) nodeMonotonic = false;
  }
  ok('emitted node radii track their counts', nodeMonotonic);
}

// ── Case 5: everything stays inside the box ───────────────────
console.log('\n── Case 5: bounds ──');
{
  const check = (out, w, h, label) => {
    const bad = out.nodes.filter(
      (n) =>
        n.x - n.r < MARGIN - 0.01 ||
        n.x + n.r > w - MARGIN + 0.01 ||
        n.y - n.r < MARGIN - 0.01 ||
        n.y + n.r + LABEL_CLEARANCE > h - MARGIN + 0.01
    );
    ok(`${label}: every star (center ± radius) is inside, with label clearance`, bad.length === 0,
      bad.length ? `${bad.length} out: ${JSON.stringify(bad[0])}` : '');
    const badU = out.unchartedNodes.filter(
      (u) =>
        u.x - u.r < MARGIN - 0.01 ||
        u.x + u.r > w - MARGIN + 0.01 ||
        u.y - u.r < MARGIN - 0.01 ||
        u.y + u.r + LABEL_CLEARANCE > h - MARGIN + 0.01
    );
    ok(`${label}: every uncharted region is inside too`, badU.length === 0);
  };

  check(buildConstellations(bigInput()), W, H, 'default box');
  check(buildConstellations({ ...bigInput(), width: 180, height: 130 }), 180, 130, 'cramped box');
  check(buildConstellations({ ...bigInput(), width: 640, height: 480 }), 640, 480, 'roomy box');

  // A box so small nothing fits must still clamp rather than emit NaN.
  const tiny = buildConstellations({ ...bigInput(), width: 40, height: 40 });
  ok('an impossible box still yields finite coordinates',
    tiny.nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y)));

  // Stars must not sit on top of each other.
  const out = buildConstellations(bigInput());
  let minGap = Infinity;
  for (let i = 0; i < out.nodes.length; i++) {
    for (let j = i + 1; j < out.nodes.length; j++) {
      const a = out.nodes[i];
      const b = out.nodes[j];
      const gap = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2) - a.r - b.r;
      if (gap < minGap) minGap = gap;
    }
  }
  ok('no two stars overlap', minGap > 0, `closest edge-to-edge gap ${minGap.toFixed(2)}`);

  // Coordinates are rounded, so the emitted SVG has no float tails.
  ok('coordinates are rounded to 2dp',
    out.nodes.every((n) => Math.abs(n.x * 100 - Math.round(n.x * 100)) < 1e-9));

  // ── Label footprints ──
  // A star is a dot with a name under it. Reserving only the dot is what turns
  // a constellation into a pile of overlapping words, so the name counts.
  const boxes = [
    ...out.nodes.map((n) => footprint(n)),
    ...out.unchartedNodes.map((u) => footprint(u, UNCHARTED_CHAR_W, UNCHARTED_SUFFIX)),
  ];
  const spill = boxes.filter((b) => b.x0 < MARGIN - 0.01 || b.x1 > W - MARGIN + 0.01);
  ok('no label runs off the side of the sky', spill.length === 0,
    spill.length ? `${spill.length} spilled, first ${JSON.stringify(spill[0])}` : '');

  let collisions = 0;
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (boxesOverlap(boxes[i], boxes[j])) collisions++;
    }
  }
  eq('no two footprints overlap (stars and uncharted together)', collisions, 0);

  // A label wider than the whole sky is centered, not shoved outside it.
  const shouty = buildConstellations({
    topics: [topic('a', 9, 0.5, 'a-topic-label-far-too-long-to-ever-fit'), topic('b', 8)],
    width: 120,
    height: 120,
  });
  ok('an unfittable label is centered rather than pushed out of frame',
    shouty.nodes.every((n) => Number.isFinite(n.x) && n.x > 0 && n.x < 120));
}

// ── Case 6: kinship edges ─────────────────────────────────────
console.log('\n── Case 6: kinship edges ──');
{
  const out = buildConstellations(bigInput());
  const kin = out.edges.filter((e) => e.type === 'kinship');
  ok('kinship edges are capped at 1.5x the star count',
    kin.length <= Math.floor(out.nodes.length * 1.5),
    `${kin.length} edges for ${out.nodes.length} nodes`);

  const ids = new Set(out.nodes.map((n) => n.id));
  ok('no edge points at a star that did not make the sky',
    out.edges.every((e) => ids.has(e.a) && ids.has(e.b)));

  // The cap keeps the strongest.
  const weighted = buildConstellations({
    topics: [topic('a', 9), topic('b', 8), topic('c', 7)],
    kinship: [
      { a: 'a', b: 'b', weight: 1 },
      { a: 'b', b: 'c', weight: 9 },
      { a: 'a', b: 'c', weight: 5 },
    ],
    width: W,
    height: H,
  });
  const wk = weighted.edges.filter((e) => e.type === 'kinship');
  eq('strongest edge is first', `${wk[0].a}-${wk[0].b}`, 'b-c');
  eq('weakest edge is last', `${wk[wk.length - 1].a}-${wk[wk.length - 1].b}`, 'a-b');

  // Pruning: an edge to a topic that missed the cap is dropped entirely.
  const many = Array.from({ length: 30 }, (_, i) => topic(`t${String(i).padStart(2, '0')}`, 100 - i));
  const pruned = buildConstellations({
    topics: many,
    kinship: [
      { a: 't00', b: 't29', weight: 99 },   // t29 missed the cap
      { a: 't00', b: 't01', weight: 1 },
      { a: 't00', b: 'ghost', weight: 99 }, // never a topic at all
    ],
    width: W,
    height: H,
  });
  ok('edge to a dropped star is pruned', !pruned.edges.some((e) => e.a === 't29' || e.b === 't29'));
  ok('edge to a topic that never existed is pruned', !pruned.edges.some((e) => e.b === 'ghost'));
  eq('the surviving edge is kept', pruned.edges.filter((e) => e.type === 'kinship').length, 1);

  // Degenerate edges.
  const degen = buildConstellations({
    topics: [topic('a', 5), topic('b', 4)],
    kinship: [
      { a: 'a', b: 'a', weight: 3 },   // self-loop
      { a: 'a', b: 'b', weight: 0 },   // no weight is no kinship
      { a: 'a', b: 'b', weight: 2 },
      { a: 'b', b: 'a', weight: 4 },   // same pair, reversed
      null,
    ],
    width: W,
    height: H,
  });
  eq('self-loops, zero weights and reversals collapse to one edge', degen.edges.length, 1);
  eq('...keeping the strongest weight', degen.edges[0].weight, 4);

  // Edges carry their endpoints' geometry so the view never re-derives it.
  const e0 = out.edges[0];
  const na = out.nodes.find((n) => n.id === e0.a);
  const nb = out.nodes.find((n) => n.id === e0.b);
  ok('edge geometry matches its endpoints',
    e0.x1 === na.x && e0.y1 === na.y && e0.x2 === nb.x && e0.y2 === nb.y);
  ok('edge midpoint is the midpoint',
    Math.abs(e0.midX - (na.x + nb.x) / 2) < 0.01 && Math.abs(e0.midY - (na.y + nb.y) / 2) < 0.01);
}

// ── Case 7: tension edges ─────────────────────────────────────
console.log('\n── Case 7: tension edges ──');
{
  const out = buildConstellations(bigInput());
  const ten = out.edges.filter((e) => e.type === 'tension');
  eq('the tension survives', ten.length, 1);
  eq('the curated note rides along, verbatim', ten[0].note,
    'You say you feel at peace, yet fear keeps making the calls.');
  eq('tensions paint last (on top of the kinship web)', out.edges[out.edges.length - 1].type, 'tension');

  // A tension endpoint that missed the count cap is promoted back in — a line
  // with a missing end cannot be drawn. This is the one thing that puts the
  // node count above MAX_NODES.
  const many = Array.from({ length: 30 }, (_, i) => topic(`t${String(i).padStart(2, '0')}`, 100 - i));
  const promoted = buildConstellations({
    topics: many,
    tensions: [{ a: 't00', b: 't25', note: 'note' }],
    width: W,
    height: H,
  });
  eq('a tension promotes its missing endpoint', promoted.nodes.length, 15);
  ok('the promoted star is really there', promoted.nodes.some((n) => n.id === 't25'));
  eq('the tension edge is drawn', promoted.edges.filter((e) => e.type === 'tension').length, 1);

  // ...but only from topics we were actually given. We never invent a star.
  const invented = buildConstellations({
    topics: many,
    tensions: [{ a: 't00', b: 'never-a-topic', note: 'note' }],
    width: W,
    height: H,
  });
  eq('a tension to an unknown topic is dropped', invented.edges.length, 0);
  eq('...and no star is invented', invented.nodes.length, 14);

  // Duplicate / degenerate tensions.
  const dupe = buildConstellations({
    topics: [topic('a', 5), topic('b', 4)],
    tensions: [
      { a: 'a', b: 'b', note: 'first' },
      { a: 'b', b: 'a', note: 'second' },  // same pair, reversed
      { a: 'a', b: 'a', note: 'self' },
    ],
    width: W,
    height: H,
  });
  eq('a topic pair carries one tension line', dupe.edges.length, 1);
  eq('...the first one given (recency order comes from the adapter)', dupe.edges[0].note, 'first');

  // A tension pair is never also drawn as a kinship line.
  const both = buildConstellations({
    topics: [topic('a', 5), topic('b', 4)],
    kinship: [{ a: 'a', b: 'b', weight: 7 }],
    tensions: [{ a: 'a', b: 'b', note: 'n' }],
    width: W,
    height: H,
  });
  eq('a pair is drawn once, as the tension', both.edges.length, 1);
  eq('...and it is the tension that wins', both.edges[0].type, 'tension');
}

// ── Case 8: uncharted regions ─────────────────────────────────
console.log('\n── Case 8: uncharted regions ──');
{
  const a = buildConstellations(bigInput());
  const b = buildConstellations(bigInput());
  eq('three uncharted regions placed', a.unchartedNodes.length, 3);
  eq('placement is deterministic', JSON.stringify(a.unchartedNodes), JSON.stringify(b.unchartedNodes));
  ok('uncharted regions carry their labels',
    a.unchartedNodes.every((u) => typeof u.label === 'string' && u.label.length));

  // They cluster: an "uncharted region" is a corner of the sky, not confetti.
  const spread = Math.max(...a.unchartedNodes.map((u) => u.x)) - Math.min(...a.unchartedNodes.map((u) => u.x));
  ok('they sit together in one corner', spread <= W / 2, `x spread ${spread}`);

  // Never a duplicate of a star.
  const overlap = buildConstellations({
    topics: [topic('rest', 5), topic('fear', 4)],
    uncharted: [{ id: 'rest', label: 'rest' }, { id: 'grief', label: 'grief' }],
    width: W,
    height: H,
  });
  eq('an uncharted topic that is already a star is dropped', overlap.unchartedNodes.length, 1);
  eq('...leaving the genuinely untouched one', overlap.unchartedNodes[0].id, 'grief');

  // Cap at three.
  const flood = buildConstellations({
    topics: [topic('a', 5)],
    uncharted: Array.from({ length: 9 }, (_, i) => ({ id: `u${i}`, label: `u${i}` })),
    width: W,
    height: H,
  });
  eq('at most three uncharted regions', flood.unchartedNodes.length, 3);

  // Uncharted must not sit on a star.
  let minGap = Infinity;
  a.unchartedNodes.forEach((u) => {
    a.nodes.forEach((n) => {
      const gap = Math.sqrt((u.x - n.x) ** 2 + (u.y - n.y) ** 2) - u.r - n.r;
      if (gap < minGap) minGap = gap;
    });
  });
  ok('uncharted regions clear the stars', minGap > 0, `closest gap ${minGap.toFixed(2)}`);
}

// ── Case 9: degenerate input ──────────────────────────────────
console.log('\n── Case 9: degenerate input ──');
{
  const empty = buildConstellations({ topics: [], kinship: [], tensions: [], uncharted: [] });
  eq('no topics → no stars', empty.nodes.length, 0);
  eq('no topics → no lines', empty.edges.length, 0);
  eq('no topics → no uncharted (nothing to be empty next to)', empty.unchartedNodes.length, 0);

  eq('no argument at all does not throw', buildConstellations().nodes.length, 0);
  eq('null argument does not throw', buildConstellations(null).nodes.length, 0);
  eq('an empty object does not throw', buildConstellations({}).nodes.length, 0);

  const one = buildConstellations({ topics: [topic('solitude', 1, 1)], width: W, height: H });
  eq('a single answer is still a star', one.nodes.length, 1);
  eq('...leaning the only way it can', one.nodes[0].lean, 'yes');
  eq('...with no lines', one.edges.length, 0);
  ok('...inside the box', one.nodes[0].x >= MARGIN && one.nodes[0].x <= W - MARGIN);

  // Missing sub-arrays.
  const bare = buildConstellations({ topics: [topic('a', 3), topic('b', 2)] });
  eq('missing kinship/tensions/uncharted is fine', bare.nodes.length, 2);
  eq('...and produces no lines', bare.edges.length, 0);

  // A nonsense box falls back to the default rather than emitting NaN.
  const badBox = buildConstellations({ topics: [topic('a', 3)], width: 0, height: -10 });
  ok('a zero/negative box falls back to the default',
    Number.isFinite(badBox.nodes[0].x) && Number.isFinite(badBox.nodes[0].y));
}

console.log(
  failed ? `\n${passed} passed, ${failed} FAILED` : `\nall ${passed} checks passed`,
);
process.exit(failed ? 1 : 0);
