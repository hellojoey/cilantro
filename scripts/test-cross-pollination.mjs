#!/usr/bin/env node
// Headless tests for garden cross-pollination:
//
//   1. utils/drawPool.js      — the free-play pool (bank + garden questions)
//   2. utils/gardenCoverage.js — source-agnostic coverage + branch stepping
//   3. joinedFromBank          — the tag join that makes gardens "grow"
//
// Sections 1–3 run on inline fixtures so the assertions keep their meaning when
// the bank and the gardens change. Section 4 asserts against the REAL garden
// JSON + question bank, because the authored tags are only worth anything if
// they exist in the bank's vocabulary.
//
//   node scripts/test-cross-pollination.mjs

import { buildDrawPool, eligibleDraws, unseenDraws, poolEntryByText } from '../src/utils/drawPool.js';
import {
  gardenCoverage,
  nextUnansweredIndex,
  firstUnansweredIndex,
  joinedFromBank,
  joinedLabel,
} from '../src/utils/gardenCoverage.js';
import { gardens } from '../src/data/gardens.js';
import { questions } from '../src/data/questions.js';
import { getQuestionMeta } from '../src/data/questionMeta.js';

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

// ── Fixtures ──────────────────────────────────────────────────────────────
const bank = [
  { id: 'bank-01', text: 'Bank one?', vibe: 'reflection', difficulty: 1 },
  { id: 'bank-02', text: 'Bank two?', vibe: 'reflection', difficulty: 2 },
  { id: 'bank-03', text: 'Bank three?', vibe: 'play', difficulty: 1 },
];

// A rooted garden with two branches, plus one non-question card that must stay
// inside the garden (free play has no "continue" affordance for it).
const rooted = {
  id: 'fix',
  name: 'Fixture',
  tags: ['music', 'rest'],
  root: { id: 'fix-root', text: 'The root question?', vibe: 'decision', difficulty: 3 },
  branches: [
    {
      key: 'one',
      name: 'branch one',
      items: [
        { id: 'fix-1a', contentType: 'question', text: 'Fix one A?', vibe: 'truth', difficulty: 3 },
        { id: 'fix-1b', contentType: 'question', text: 'Fix one B?', vibe: 'truth', difficulty: 3 },
      ],
    },
    {
      key: 'two',
      name: 'branch two',
      items: [
        { id: 'fix-2a', contentType: 'question', text: 'Fix two A?', vibe: 'fear', difficulty: 3 },
        { id: 'fix-quote', contentType: 'quote', text: 'A quote, not a question.', difficulty: 1 },
      ],
    },
    { key: 'empty', name: 'nothing yet', items: [] },
  ],
};
rooted.items = rooted.branches.flatMap((b) => b.items);

// A free-play answer: source 'free', NO gardenId, slug carried through.
const freeAnswer = (slug, text, answer = 'yes') => ({
  id: `row-${slug}`,
  questionSlug: slug,
  text,
  vibe: 'truth',
  difficulty: 3,
  answer,
  timestamp: '2026-07-30T12:00:00.000Z',
});
// A garden-play answer, for contrast.
const gardenAnswer = (slug, text, answer = 'yes') => ({
  ...freeAnswer(slug, text, answer),
  gardenId: 'fix',
  gardenName: 'Fixture',
});

// ══════════════════════════════════════════════════════════════════════════
console.log('\n── 1. the free-play pool ──');
// ══════════════════════════════════════════════════════════════════════════
{
  const pool = buildDrawPool(bank, [rooted]);
  const ids = pool.map((q) => q.id);

  eq('pool carries the whole bank', ids.filter((i) => i.startsWith('bank-')).length, 3);
  ok('pool carries garden branch questions', ids.includes('fix-1a') && ids.includes('fix-1b') && ids.includes('fix-2a'));
  ok('pool NEVER carries the root', !ids.includes('fix-root'));
  ok('pool leaves non-question cards in the garden', !ids.includes('fix-quote'));
  eq('pool size is bank + garden questions', pool.length, 6);

  const entry = pool.find((q) => q.id === 'fix-1a');
  eq('a pooled garden item keeps its slug as id', entry.id, 'fix-1a');
  eq('a pooled garden item keeps its text', entry.text, 'Fix one A?');
  ok('a pooled garden item carries ONLY question fields',
    JSON.stringify(Object.keys(entry).sort()) === JSON.stringify(['difficulty', 'id', 'text', 'vibe']),
    `keys were ${Object.keys(entry).join()}`);
  ok('a pooled entry carries no gardenId', entry.gardenId === undefined && entry.contentType === undefined);

  eq('pool dedupes ids, first wins', buildDrawPool([...bank, { id: 'bank-01', text: 'Impostor?' }], []).length, 3);
  eq('pool tolerates no gardens', buildDrawPool(bank, []).length, 3);
  eq('pool tolerates no arguments', buildDrawPool().length, 0);
  eq('pool tolerates a garden with no branches', buildDrawPool([], [{ id: 'x' }]).length, 0);

  eq('poolEntryByText finds a garden question', poolEntryByText(pool, 'Fix one A?').id, 'fix-1a');
  eq('poolEntryByText finds a bank question', poolEntryByText(pool, 'Bank two?').id, 'bank-02');
  eq('poolEntryByText tolerates whitespace drift', poolEntryByText(pool, '  Fix one A?  ').id, 'fix-1a');
  eq('poolEntryByText misses cleanly', poolEntryByText(pool, 'nope'), null);
}

// ── exclusions apply to bank and garden entries alike ─────────────────────
{
  const pool = buildDrawPool(bank, [rooted]);

  const afterSlug = eligibleDraws(pool, { answers: [freeAnswer('fix-1a', 'Fix one A?')] });
  ok('an answered garden item leaves the pool (slug match)', !afterSlug.some((q) => q.id === 'fix-1a'));
  eq('...and nothing else leaves with it', afterSlug.length, 5);

  const afterGardenPlay = eligibleDraws(pool, { answers: [gardenAnswer('fix-1b', 'Fix one B?')] });
  ok('an item answered IN the garden also leaves the free-play pool',
    !afterGardenPlay.some((q) => q.id === 'fix-1b'));

  // A legacy row with no slug still matches on text.
  const afterText = eligibleDraws(pool, {
    answers: [{ text: 'Fix two A?', answer: 'no' }],
  });
  ok('a slugless answer still excludes by text', !afterText.some((q) => q.id === 'fix-2a'));

  const afterBank = eligibleDraws(pool, { answers: [freeAnswer('bank-01', 'Bank one?')] });
  ok('the same rule applies to bank questions', !afterBank.some((q) => q.id === 'bank-01'));

  const afterSkip = eligibleDraws(pool, { skippedTexts: ['Fix one A?', 'Bank three?'] });
  ok('skipped questions leave the pool, garden or bank',
    !afterSkip.some((q) => q.id === 'fix-1a') && !afterSkip.some((q) => q.id === 'bank-03'));
  eq('...and only those', afterSkip.length, 4);

  const afterUsed = eligibleDraws(pool, { usedIds: ['fix-1a', 'bank-02'] });
  eq('already dealt this session leaves the pool', afterUsed.length, 4);

  ok('a reflected answer counts as answered',
    !eligibleDraws(pool, { answers: [freeAnswer('fix-2a', 'Fix two A?', 'reflected')] })
      .some((q) => q.id === 'fix-2a'));

  eq('unseenDraws ignores the session dealt set',
    unseenDraws(pool, { answers: [freeAnswer('bank-01', 'Bank one?')] }).length, 5);
  eq('eligibleDraws with no exclusions is the whole pool', eligibleDraws(pool).length, 6);
  eq('eligibleDraws tolerates junk rows',
    eligibleDraws(pool, { answers: [null, {}, { text: '' }] }).length, 6);
}

// ══════════════════════════════════════════════════════════════════════════
console.log('\n── 2. coverage is source-agnostic ──');
// ══════════════════════════════════════════════════════════════════════════
{
  const c = gardenCoverage(rooted, [freeAnswer('fix-1a', 'Fix one A?')]);
  eq('a FREE answer of a garden item advances coverage', c.answered, 1);
  ok('...and lands in the right branch',
    c.byBranch.find((b) => b.key === 'one').answered === 1 &&
    c.byBranch.find((b) => b.key === 'two').answered === 0);
  ok('...and registers in answeredIds', c.answeredIds.has('fix-1a'));
  eq('...and counts toward the yes tally', c.byBranch.find((b) => b.key === 'one').yes, 1);
  eq('total still counts branch items only (root excluded)', c.total, 4);
}
{
  // The same item, answered either way, must read identically.
  const free = gardenCoverage(rooted, [freeAnswer('fix-1a', 'Fix one A?')]);
  const inGarden = gardenCoverage(rooted, [gardenAnswer('fix-1a', 'Fix one A?')]);
  eq('free and garden answers produce the same answered count', free.answered, inGarden.answered);
  ok('free and garden answers produce the same branch tallies',
    JSON.stringify(free.byBranch) === JSON.stringify(inGarden.byBranch));
}
{
  // A legacy garden row: no slug, no gardenId — text is all there is.
  const c = gardenCoverage(rooted, [{ text: 'fix one b?  ', answer: 'no' }]);
  eq('text fallback still covers (case + whitespace insensitive)', c.answered, 1);
  ok('...resolving to the item id', c.answeredIds.has('fix-1b'));
}
{
  const c = gardenCoverage(rooted, [
    freeAnswer('fix-1a', 'Fix one A?'),
    { text: 'Something else entirely?', answer: 'yes' },
  ]);
  eq('unrelated answers do not inflate coverage', c.answered, 1);
}
{
  // Every branch item answered OUT in free play → the root is earned.
  const allFree = [
    freeAnswer('fix-1a', 'Fix one A?'),
    freeAnswer('fix-1b', 'Fix one B?'),
    freeAnswer('fix-2a', 'Fix two A?', 'no'),
    freeAnswer('fix-quote', 'A quote, not a question.', 'reflected'),
  ];
  const c = gardenCoverage(rooted, allFree);
  eq('all branch items covered in free play', c.answered, 4);
  ok('branchesCovered ignores the empty branch', c.branchesCovered === true);
  ok('ROOT UNLOCKS on free-play answers alone', c.rootUnlocked === true);
  eq('the root itself is still unanswered', c.rootAnswer, null);

  const withRoot = gardenCoverage(rooted, [...allFree, gardenAnswer('fix-root', 'The root question?', 'yes')]);
  eq('the root answer reads back', withRoot.rootAnswer, 'yes');
  eq('the root does not inflate the branch total', withRoot.total, 4);
  eq('the root does not inflate the branch answered count', withRoot.answered, 4);

  // One item short → still locked.
  const short = gardenCoverage(rooted, allFree.slice(0, 3));
  ok('one item short keeps the root locked', short.rootUnlocked === false);
}
{
  // Later rows win, so re-answering does not double-count.
  const c = gardenCoverage(rooted, [
    gardenAnswer('fix-1a', 'Fix one A?', 'yes'),
    freeAnswer('fix-1a', 'Fix one A?', 'no'),
  ]);
  eq('a re-answer counts once', c.answered, 1);
  const b = c.byBranch.find((x) => x.key === 'one');
  ok('...with the latest answer winning', b.yes === 0 && b.no === 1);
}
{
  const c = gardenCoverage(rooted, [freeAnswer('fix-1a', 'Fix one A?', 'skipped')]);
  eq('a non-covering answer covers nothing', c.answered, 0);
}

// ══════════════════════════════════════════════════════════════════════════
console.log('\n── 3. the branch flow steps over free-play answers ──');
// ══════════════════════════════════════════════════════════════════════════
{
  const branch = rooted.branches[0]; // fix-1a, fix-1b
  const none = new Set();
  eq('an untouched branch starts at item one', nextUnansweredIndex(branch, none), 0);

  const firstAnsweredFree = gardenCoverage(rooted, [freeAnswer('fix-1a', 'Fix one A?')]).answeredIds;
  eq('an item answered in FREE PLAY is skipped by the branch flow',
    nextUnansweredIndex(branch, firstAnsweredFree), 1);

  const bothAnswered = gardenCoverage(rooted, [
    freeAnswer('fix-1a', 'Fix one A?'),
    gardenAnswer('fix-1b', 'Fix one B?'),
  ]).answeredIds;
  eq('a fully covered branch reports -1 (nothing left)',
    nextUnansweredIndex(branch, bothAnswered), -1);
  eq('legacy firstUnansweredIndex still answers 0 there',
    firstUnansweredIndex(branch, bothAnswered), 0);

  // Advancing mid-flow: answer item one in the garden, item two already done
  // out in free play → the flow must fall off the end, not re-ask item two.
  eq('advancing steps past an item answered elsewhere',
    nextUnansweredIndex(branch, bothAnswered, 1), -1);

  const secondOnly = gardenCoverage(rooted, [freeAnswer('fix-1b', 'Fix one B?')]).answeredIds;
  eq('advancing from index 0 skips a covered item two', nextUnansweredIndex(branch, secondOnly, 1), -1);
  eq('...but entering the branch still starts at item one', nextUnansweredIndex(branch, secondOnly), 0);

  eq('nextUnansweredIndex clamps a negative start', nextUnansweredIndex(branch, none, -5), 0);
  eq('nextUnansweredIndex past the end is -1', nextUnansweredIndex(branch, none, 9), -1);
  eq('nextUnansweredIndex tolerates a missing branch', nextUnansweredIndex(null, none), -1);
  eq('nextUnansweredIndex tolerates a missing set', nextUnansweredIndex(branch, null), 0);
}

// ══════════════════════════════════════════════════════════════════════════
console.log('\n── 4. joinedFromBank ──');
// ══════════════════════════════════════════════════════════════════════════
{
  const joinBank = [
    { text: 'Tagged music one?' },
    { text: 'Tagged music two?' },
    { text: 'Tagged rest one?' },
    { text: 'Tagged elsewhere?' },
    { text: 'Untagged?' },
    { text: 'Tagged music two?' },   // duplicate text — counted once
    { text: 'Fix one A?' },          // same text as an authored garden item
  ];
  const META = {
    'Tagged music one?': { tags: ['music'] },
    'Tagged music two?': { tags: ['music', 'joy'] },
    'Tagged rest one?': { tags: ['rest'] },
    'Tagged elsewhere?': { tags: ['joy'] },
    'Untagged?': { tags: [] },
    'Fix one A?': { tags: ['music'] },
  };
  const meta = (t) => META[t] || { tags: [] };

  const j = joinedFromBank(rooted, joinBank, meta, []);
  eq('joins bank questions carrying any garden tag', j.total, 3);
  eq('nothing answered yet', j.answered, 0);
  ok('excludes questions that carry none of the tags',
    !j.examples.includes('Tagged elsewhere?') && !j.examples.includes('Untagged?'));
  ok('excludes authored garden items even when tagged', !j.examples.includes('Fix one A?'));
  eq('examples are capped at three', j.examples.length, 3);

  const j2 = joinedFromBank(rooted, joinBank, meta, [
    { text: 'Tagged music one?', answer: 'yes' },
    { text: 'Tagged rest one?', answer: 'reflected' },
    { text: 'Tagged elsewhere?', answer: 'yes' },   // not in the join
  ]);
  eq('answered counts only joined questions', j2.answered, 2);
  eq('total is unchanged by answering', j2.total, 3);
  eq('unanswered examples come first', j2.examples[0], 'Tagged music two?');

  eq('a skipped answer does not count as answered',
    joinedFromBank(rooted, joinBank, meta, [{ text: 'Tagged music one?', answer: 'skipped' }]).answered, 0);

  const untagged = joinedFromBank({ id: 'x', branches: [] }, joinBank, meta, []);
  eq('a garden with no tags joins nothing', untagged.total, 0);
  eq('...and says nothing', joinedLabel(untagged), null);
  eq('a garden with an empty tag list joins nothing',
    joinedFromBank({ id: 'x', tags: [], branches: [] }, joinBank, meta, []).total, 0);
  eq('tolerates a missing meta lookup', joinedFromBank(rooted, joinBank, null, []).total, 0);
  eq('tolerates an empty bank', joinedFromBank(rooted, [], meta, []).total, 0);

  // ── the shared label ──
  eq('label reads literally', joinedLabel({ total: 12, answered: 3 }),
    '+12 related questions from the bank · 3 answered');
  eq('label is singular at one', joinedLabel({ total: 1, answered: 0 }),
    '+1 related question from the bank · 0 answered');
  eq('short label for the wall tile', joinedLabel({ total: 12, answered: 3 }, { short: true }),
    '+12 related in the bank · 3 answered');
  eq('label says nothing at zero', joinedLabel({ total: 0, answered: 0 }), null);
  eq('label tolerates null', joinedLabel(null), null);
}

// ══════════════════════════════════════════════════════════════════════════
console.log('\n── 5. the real gardens and the real bank ──');
// ══════════════════════════════════════════════════════════════════════════
{
  const bankTags = new Set();
  for (const q of questions) for (const t of getQuestionMeta(q.text).tags) bankTags.add(t);

  for (const g of gardens) {
    ok(`[${g.id}] declares tags`, Array.isArray(g.tags) && g.tags.length >= 2 && g.tags.length <= 5,
      `tags were ${JSON.stringify(g.tags)}`);
    const unknown = (g.tags || []).filter((t) => !bankTags.has(t));
    ok(`[${g.id}] every tag exists in the bank vocabulary`, unknown.length === 0,
      `unknown: ${unknown.join()}`);

    const j = joinedFromBank(g, questions, getQuestionMeta, []);
    ok(`[${g.id}] the join finds real questions (${j.total})`, j.total > 0);
    const authored = new Set(g.items.map((i) => i.text));
    ok(`[${g.id}] the join never returns an authored item`,
      j.examples.every((t) => !authored.has(t)));
  }

  // The pool, built from the real data.
  const pool = buildDrawPool(questions, gardens);
  const gardenItemCount = gardens.reduce((n, g) => n + g.items.length, 0);
  eq('real pool = bank + every garden item', pool.length, questions.length + gardenItemCount);
  const poolIds = new Set(pool.map((q) => q.id));
  ok('no real root is in the pool', gardens.every((g) => !g.root || !poolIds.has(g.root.id)));
  eq('real pool has no duplicate ids', poolIds.size, pool.length);
  ok('every real garden item is drawable',
    gardens.every((g) => g.items.every((it) => poolIds.has(it.id))));

  // End to end on real data: clear a whole rootless garden in free play.
  const rootless = gardens.find((g) => !g.root && g.items.length > 0);
  if (rootless) {
    const allFree = rootless.items.map((it) => freeAnswer(it.id, it.text, 'yes'));
    const c = gardenCoverage(rootless, allFree);
    eq(`[${rootless.id}] free play alone can close a real garden`, c.answered, c.total);
    ok(`[${rootless.id}] ...and every item drops out of the pool`,
      !eligibleDraws(pool, { answers: allFree }).some((q) => poolIds.has(q.id) && rootless.items.some((it) => it.id === q.id)));
  }

  const withRoot = gardens.find((g) => g.root && g.items.length > 0);
  if (withRoot) {
    const allFree = withRoot.items.map((it) => freeAnswer(it.id, it.text, 'yes'));
    const c = gardenCoverage(withRoot, allFree);
    ok(`[${withRoot.id}] free play alone unlocks a real root`, c.rootUnlocked === true);
    eq(`[${withRoot.id}] ...without answering it`, c.rootAnswer, null);
  }
}

console.log('');
if (failed) {
  console.log(`${failed} of ${passed + failed} checks failed.`);
  process.exit(1);
}
console.log(`all ${passed} checks passed`);
