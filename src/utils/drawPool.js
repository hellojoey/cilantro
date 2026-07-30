// Free-play draw pool — the bank plus every garden question.
//
// Pure functions only: no context, no React, no data imports, no Math.random.
// The caller passes the bank and the gardens; picking is done by the caller so
// this file stays deterministic and headlessly testable
// (scripts/test-draw-pool.mjs).
//
// Why a pool at all: free play used to draw from `questions` by ARRAY INDEX and
// track a `usedQuestions` list of those indices. Mixing garden items into that
// array would make every index meaning-dependent on load order. The pool is a
// flat list of question-shaped entries keyed by their own stable id instead, so
// "already dealt this session" is a set of ids and nothing is index-fragile.
//
// House rule (Joey, Jul 2026): "all garden questions should be able to come up
// randomly during the non garden questioning… gardens are constantly growing."
// The ROOT is the exception — it is earned inside the garden and is never dealt.

import { normalize } from './gardenCoverage.js';

// buildDrawPool(bankQuestions, gardens) → [{ id, text, vibe, difficulty }]
//
// Entries carry ONLY question fields. A drawn garden item must be
// indistinguishable from a bank question downstream: the context spreads the
// drawn object into the answer row, so any garden metadata riding along would
// silently record a free answer as garden play.
//
// Garden items that are not questions (quote / vibe cards) stay in the garden —
// the free-play card has no "continue" affordance for them.
export function buildDrawPool(bankQuestions = [], gardens = []) {
  const pool = [];
  const seenIds = new Set();

  const push = (q) => {
    if (!q || !q.text) return;
    // A duplicate id would make the used-set ambiguous; first one wins.
    if (q.id && seenIds.has(q.id)) return;
    if (q.id) seenIds.add(q.id);
    pool.push({
      id: q.id,
      text: q.text,
      vibe: q.vibe,
      difficulty: q.difficulty,
    });
  };

  for (const q of bankQuestions) push(q);

  for (const garden of gardens) {
    if (!garden) continue;
    for (const branch of (garden.branches || [])) {
      for (const item of (branch.items || [])) {
        if ((item.contentType || 'question') !== 'question') continue;
        push(item);
      }
    }
    // garden.root is deliberately NOT pushed.
  }

  return pool;
}

// eligibleDraws(pool, { answers, skippedTexts, usedIds }) → entries
//
// The exclusions are the same for every entry, bank or garden — one pool, one
// rule. A question is eligible when it has not been answered (by slug or by
// text, so an answer recorded from either side counts), is not sitting in the
// skip queue, and has not already been dealt this session.
//
// Deliberate resurfacing is NOT this function's job: the echo and skip-resurface
// paths in the context reach past the pool on purpose.
export function eligibleDraws(pool = [], { answers = [], skippedTexts = [], usedIds = [] } = {}) {
  const answeredSlugs = new Set();
  const answeredTexts = new Set();
  for (const a of answers) {
    if (!a) continue;
    if (a.questionSlug) answeredSlugs.add(a.questionSlug);
    if (a.text) answeredTexts.add(normalize(a.text));
  }
  const skipped = new Set([...skippedTexts].map(normalize));
  const used = usedIds instanceof Set ? usedIds : new Set(usedIds);

  return pool.filter((q) => {
    if (q.id && answeredSlugs.has(q.id)) return false;
    const key = normalize(q.text);
    if (answeredTexts.has(key)) return false;
    if (skipped.has(key)) return false;
    if (q.id && used.has(q.id)) return false;
    return true;
  });
}

// Everything not yet answered and not skipped, ignoring the session's dealt set.
// Used when the session pool runs dry: the dealt set is cleared and the draw
// starts over rather than re-asking answered questions.
export function unseenDraws(pool = [], { answers = [], skippedTexts = [] } = {}) {
  return eligibleDraws(pool, { answers, skippedTexts, usedIds: [] });
}

// Find a pool entry by exact question text (skip resurfacing, "waiting for you"
// answers). Falls back to normalized comparison so whitespace drift can't hide
// a question's slug.
export function poolEntryByText(pool = [], text) {
  if (!text) return null;
  const exact = pool.find((q) => q.text === text);
  if (exact) return exact;
  const key = normalize(text);
  return pool.find((q) => normalize(q.text) === key) || null;
}
