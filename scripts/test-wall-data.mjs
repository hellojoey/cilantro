#!/usr/bin/env node
// Headless test for src/utils/wallData.js.
// wallData imports nothing at all (no app data, no React), so plain node ESM
// resolves it directly — no esbuild bundle needed. Fixtures are inline.
//
// Run: node scripts/test-wall-data.mjs

import {
  fnv1a,
  hashPick,
  percentOf,
  gardenProgress,
  topicIndex,
  yourTopicStats,
  closeToClosing,
  filterWall,
} from '../src/utils/wallData.js';

let checks = 0;
let failures = 0;
const ok = (label, cond) => {
  checks++;
  if (cond) {
    console.log(`✓ ${label}`);
  } else {
    console.error(`✗ ${label}`);
    failures++;
  }
};

// ── Fixtures ──────────────────────────────────────────────────────────────
const bank = [
  { text: 'q-music-1' },
  { text: 'q-music-2' },
  { text: 'q-music-3' },
  { text: 'q-rest-1' },
  { text: 'q-rest-2' },
  { text: 'q-solo-1' },
  { text: 'q-untagged' },
  { text: 'q-music-3' }, // duplicate text — must be counted once
];

const META = {
  'q-music-1': { tags: ['music', 'joy'], gardens: [] },
  'q-music-2': { tags: ['music', 'rest'], gardens: [] },
  'q-music-3': { tags: ['music'], gardens: [] },
  'q-rest-1': { tags: ['rest', 'joy'], gardens: [] },
  'q-rest-2': { tags: ['rest'], gardens: [] },
  'q-solo-1': { tags: ['solitude'], gardens: [] },
  'q-untagged': { tags: [], gardens: [] },
};
const meta = (text) => META[text] || { tags: [], gardens: [] };

// ── fnv1a / hashPick ──────────────────────────────────────────────────────
ok('fnv1a is deterministic', fnv1a('music') === fnv1a('music'));
ok('fnv1a separates different strings', fnv1a('music') !== fnv1a('rest'));
ok('fnv1a returns an unsigned 32-bit int', fnv1a('music') >= 0 && fnv1a('music') <= 0xffffffff);
ok('hashPick stays in range', [...Array(50).keys()].every((i) => {
  const p = hashPick(`tag-${i}`, 4);
  return Number.isInteger(p) && p >= 0 && p < 4;
}));
ok('hashPick is deterministic', hashPick('music', 5) === hashPick('music', 5));
ok('hashPick guards n <= 0', hashPick('music', 0) === 0 && hashPick('music', -3) === 0);

// ── percentOf ─────────────────────────────────────────────────────────────
ok('percentOf 0 total is 0', percentOf(3, 0) === 0);
ok('percentOf 4/10 is 40', percentOf(4, 10) === 40);
ok('percentOf 9/11 rounds to 82', percentOf(9, 11) === 82);
ok('percentOf never rounds up to 100 while incomplete', percentOf(999, 1000) === 99);
ok('percentOf 100 only when complete', percentOf(10, 10) === 100);
ok('percentOf never rounds down to 0 while something is answered', percentOf(1, 1000) === 1);
ok('percentOf 0 answered is 0', percentOf(0, 10) === 0);

// ── gardenProgress ────────────────────────────────────────────────────────
const rootless = { id: 'rl', name: 'Rootless' };
const rooted = { id: 'rt', name: 'Rooted', root: { id: 'rt-root', text: 'the root?' } };

{
  const p = gardenProgress(rootless, { answered: 4, total: 10, rootAnswer: null });
  ok('rootless progress is answered/total', p.done === 4 && p.total === 10);
  ok('rootless 4/10 is 40%', p.percent === 40 && Math.abs(p.ratio - 0.4) < 1e-12);
  ok('rootless has no rootWaiting', p.rootWaiting === false);
  ok('rootless started, not complete', p.started === true && p.complete === false);
}
{
  const p = gardenProgress(rootless, { answered: 10, total: 10, rootAnswer: null });
  ok('rootless full coverage is complete at 100%', p.complete === true && p.percent === 100);
}
{
  const p = gardenProgress(rooted, { answered: 10, total: 10, rootAnswer: null });
  ok('rooted counts the root at both ends', p.done === 10 && p.total === 11);
  ok('rooted with all branches but no root is NOT complete', p.complete === false);
  ok('rooted with unanswered root reports rootWaiting', p.rootWaiting === true);
  ok('rooted 10/11 shows 91%', p.percent === 91);
}
{
  const p = gardenProgress(rooted, { answered: 10, total: 10, rootAnswer: 'yes' });
  ok('rooted with answered root is complete', p.complete === true && p.done === 11 && p.percent === 100);
  ok('answered root clears rootWaiting', p.rootWaiting === false);
}
{
  const p = gardenProgress(rootless, null);
  ok('null coverage degrades to an empty garden', p.done === 0 && p.total === 0 && p.percent === 0 && p.complete === false);
}

// ── topicIndex ────────────────────────────────────────────────────────────
{
  const idx = topicIndex(bank, meta);
  const byTag = Object.fromEntries(idx.map((t) => [t.tag, t.bankCount]));
  ok('topicIndex counts distinct questions per tag', byTag.music === 3 && byTag.rest === 3 && byTag.joy === 2 && byTag.solitude === 1);
  ok('topicIndex ignores duplicate question text', byTag.music === 3);
  ok('topicIndex omits untagged questions', idx.every((t) => t.tag !== ''));
  ok('topicIndex sorts by bankCount desc', idx[0].bankCount >= idx[idx.length - 1].bankCount);
  ok('topicIndex breaks ties alphabetically', idx[0].tag === 'music' && idx[1].tag === 'rest');
  ok('topicIndex handles an empty bank', topicIndex([], meta).length === 0);
  ok('topicIndex survives a missing lookup', topicIndex(bank, null).length === 0);
}

// ── yourTopicStats ────────────────────────────────────────────────────────
{
  // music: yes, yes, no  → lean yes.  rest: no, no (+1 reflected) → lean no.
  // joy: yes, no → tie, no lean.  solitude: reflected only → no lean.
  const answers = [
    { text: 'q-music-1', answer: 'yes' },
    { text: 'q-music-2', answer: 'no' },
    { text: 'q-music-3', answer: 'yes' },
    { text: 'q-rest-1', answer: 'no' },
    { text: 'q-rest-2', answer: 'reflected' },
    { text: 'q-solo-1', answer: 'reflected' },
  ];
  const s = yourTopicStats(answers, meta);
  ok('yourTopicStats counts answered across tags', s.music.answered === 3);
  ok('yourTopicStats leans yes on a strict yes majority', s.music.lean === 'yes' && s.music.yes === 2 && s.music.no === 1);
  ok('yourTopicStats counts reflected toward answered', s.rest.answered === 3);
  ok('yourTopicStats excludes reflected from lean math', s.rest.yes === 0 && s.rest.no === 2 && s.rest.lean === 'no');
  ok('yourTopicStats gives no lean on a tie', s.joy.answered === 2 && s.joy.yes === 1 && s.joy.no === 1 && s.joy.lean === null);
  ok('yourTopicStats gives no lean when reflected-only', s.solitude.answered === 1 && s.solitude.lean === null);
  ok('yourTopicStats omits untouched tags', s.nonsense === undefined);
}
{
  // A re-answered question must count once, with the LAST answer winning.
  const answers = [
    { text: 'q-music-1', answer: 'yes' },
    { text: 'q-music-1', answer: 'no' },
    { text: 'q-music-2', answer: 'no' },
  ];
  const s = yourTopicStats(answers, meta);
  ok('yourTopicStats dedupes by question text', s.music.answered === 2);
  ok('yourTopicStats takes the latest answer', s.music.yes === 0 && s.music.no === 2 && s.music.lean === 'no');
}
{
  const s = yourTopicStats([{ text: 'q-music-1', answer: 'skipped' }, null, { answer: 'yes' }], meta);
  ok('yourTopicStats ignores non-covering and malformed rows', Object.keys(s).length === 0);
  ok('yourTopicStats handles empty answers', Object.keys(yourTopicStats([], meta)).length === 0);
}

// ── closeToClosing ────────────────────────────────────────────────────────
{
  const gardens = [
    { id: 'a', name: 'Alpha' },                       // 4/10  = 40% — boundary, IN
    { id: 'b', name: 'Bravo' },                       // 3/10  = 30% — OUT
    { id: 'c', name: 'Charlie' },                     // 9/10  = 90% — IN
    { id: 'd', name: 'Delta' },                       // 10/10 = 100% — complete, OUT
    { id: 'e', name: 'Echo', root: { id: 'e-r' } },   // 10/11 = 91% — IN, root waiting
    { id: 'f', name: 'Foxtrot' },                     // no items — OUT
  ];
  const cov = {
    a: { answered: 4, total: 10, rootAnswer: null },
    b: { answered: 3, total: 10, rootAnswer: null },
    c: { answered: 9, total: 10, rootAnswer: null },
    d: { answered: 10, total: 10, rootAnswer: null },
    e: { answered: 10, total: 10, rootAnswer: null },
    f: { answered: 0, total: 0, rootAnswer: null },
  };
  const list = closeToClosing(gardens, (id) => cov[id] || null, 0.4);
  const ids = list.map((x) => x.garden.id);
  ok('closeToClosing includes the threshold boundary exactly', ids.includes('a'));
  ok('closeToClosing excludes below threshold', !ids.includes('b'));
  ok('closeToClosing excludes complete gardens', !ids.includes('d'));
  ok('closeToClosing excludes empty gardens', !ids.includes('f'));
  ok('closeToClosing sorts by coverage desc', JSON.stringify(ids) === JSON.stringify(['e', 'c', 'a']));
  ok('closeToClosing reports rootWaiting only for a rooted, unrooted-answer garden',
    list.find((x) => x.garden.id === 'e').rootWaiting === true &&
    list.find((x) => x.garden.id === 'c').rootWaiting === false);
  ok('closeToClosing percents match the ratios',
    list.find((x) => x.garden.id === 'c').percent === 90 &&
    list.find((x) => x.garden.id === 'e').percent === 91 &&
    list.find((x) => x.garden.id === 'a').percent === 40);

  // Threshold boundary is inclusive at other values too.
  ok('closeToClosing honours a custom threshold (0.9 keeps 90%)',
    closeToClosing(gardens, (id) => cov[id] || null, 0.9).map((x) => x.garden.id).join() === 'e,c');
  ok('closeToClosing honours a custom threshold (0.95 drops 90%)',
    closeToClosing(gardens, (id) => cov[id] || null, 0.95).length === 0);
  ok('closeToClosing with no coverage fn is empty', closeToClosing(gardens, null).length === 0);
  ok('closeToClosing with no gardens is empty', closeToClosing([], (id) => cov[id]).length === 0);

  // Stable tie order by name.
  const tied = closeToClosing(
    [{ id: 'z', name: 'Zulu' }, { id: 'y', name: 'Yankee' }],
    () => ({ answered: 5, total: 10, rootAnswer: null }),
    0.4
  );
  ok('closeToClosing breaks ties by garden name', tied.map((x) => x.garden.id).join() === 'y,z');
}

// ── filterWall ────────────────────────────────────────────────────────────
{
  const gardens = [
    { id: 'ai', name: 'AI', description: 'Tool or trash, helper or hazard.' },
    { id: 'goat', name: 'The GOAT', description: 'What does best even mean?' },
  ];
  const topics = [{ tag: 'music', bankCount: 91 }, { tag: 'rest', bankCount: 66 }];

  const all = filterWall('', gardens, topics);
  ok('filterWall passes everything on an empty query', all.gardens.length === 2 && all.topics.length === 2);
  ok('filterWall marks an empty query inactive', all.active === false && all.empty === false);
  ok('filterWall treats whitespace as empty', filterWall('   ', gardens, topics).active === false);

  const g = filterWall('GOAT', gardens, topics);
  ok('filterWall matches garden names case-insensitively', g.gardens.length === 1 && g.gardens[0].id === 'goat');
  ok('filterWall reports active on a real query', g.active === true);

  const d = filterWall('hazard', gardens, topics);
  ok('filterWall matches garden descriptions', d.gardens.length === 1 && d.gardens[0].id === 'ai');

  const t = filterWall('MUS', gardens, topics);
  ok('filterWall matches tags case-insensitively', t.topics.length === 1 && t.topics[0].tag === 'music');

  const hash = filterWall('#music', gardens, topics);
  ok('filterWall strips a leading hash', hash.topics.length === 1 && hash.topics[0].tag === 'music');

  const none = filterWall('zzzz', gardens, topics);
  ok('filterWall reports empty when nothing matches', none.empty === true && none.gardens.length === 0 && none.topics.length === 0);

  ok('filterWall does not mutate its inputs', gardens.length === 2 && topics.length === 2);
  ok('filterWall handles null query', filterWall(null, gardens, topics).active === false);
}

if (failures) {
  console.error(`\n${failures} of ${checks} checks failed.`);
  process.exit(1);
}
console.log(`\nall ${checks} checks passed`);
