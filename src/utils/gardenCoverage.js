// Garden coverage — the shared kernel for branch-based gardens.
// Pure functions only: no context, no React, no data imports.
// Coverage = which garden items the user has already met (answered yes/no,
// or sat with via "reflected"). Tallies count only yes/no — a reflection is
// presence, not a position.
//
// Legacy garden answers (pre-roots) carry no questionSlug, so matching falls
// back to normalized text — which is why live garden question text must never
// be edited.
//
// SOURCE-AGNOSTIC (Jul 2026): matching no longer filters on `gardenId`. Garden
// items are dealt in the free-play rotation too (see utils/drawPool.js), and a
// free answer records `source: 'free'` with no gardenId — so an answer given
// outside the garden must still cover the item. An item is covered when ANY
// answer row matches it: by slug first, normalized text second.

export const normalize = (text) => (text || '').toLowerCase().replace(/\s+/g, ' ').trim();

const isCovering = (a) =>
  a && (a.answer === 'yes' || a.answer === 'no' || a.answer === 'reflected');

// gardenCoverage(garden, answers) → {
//   byBranch: [{ key, name, total, answered, yes, no }],   // in garden order, incl. empty branches
//   total, answered,                                       // across all branch items (root excluded)
//   answeredIds: Set<itemId>,                              // legacy text matches resolve to item ids
//   branchesCovered,                                       // every non-empty branch fully answered
//   rootUnlocked,                                          // has a root AND branchesCovered
//   rootAnswer: 'yes' | 'no' | null,
// }
export function gardenCoverage(garden, answers = []) {
  const branches = garden.branches || [];

  // Every answer row counts, whatever its source: garden play, free play,
  // Daily 30. Later rows win, so a re-answer supersedes the original.
  const bySlug = new Map();
  const byText = new Map();
  for (const a of answers) {
    if (!a) continue;
    if (a.questionSlug) bySlug.set(a.questionSlug, a);
    byText.set(normalize(a.text), a);
  }
  const answerFor = (item) =>
    bySlug.get(item.id) || byText.get(normalize(item.text)) || null;

  const answeredIds = new Set();
  const byBranch = branches.map((b) => {
    let answered = 0;
    let yes = 0;
    let no = 0;
    for (const item of b.items) {
      const a = answerFor(item);
      if (isCovering(a)) {
        answered++;
        answeredIds.add(item.id);
        if (a.answer === 'yes') yes++;
        else if (a.answer === 'no') no++;
      }
    }
    return { key: b.key, name: b.name, total: b.items.length, answered, yes, no };
  });

  const total = byBranch.reduce((s, b) => s + b.total, 0);
  const answered = byBranch.reduce((s, b) => s + b.answered, 0);
  const nonEmpty = byBranch.filter((b) => b.total > 0);
  const branchesCovered = nonEmpty.length > 0 && nonEmpty.every((b) => b.answered === b.total);

  let rootAnswer = null;
  if (garden.root) {
    const r = bySlug.get(garden.root.id) || byText.get(normalize(garden.root.text)) || null;
    if (r && (r.answer === 'yes' || r.answer === 'no')) rootAnswer = r.answer;
  }

  return {
    byBranch,
    total,
    answered,
    answeredIds,
    branchesCovered,
    rootUnlocked: Boolean(garden.root) && branchesCovered,
    rootAnswer,
  };
}

// First item in a branch the user hasn't covered yet (resumability).
// Legacy shape: a fully-covered branch answers 0. Prefer nextUnansweredIndex,
// which distinguishes "start here" from "nothing left".
export function firstUnansweredIndex(branch, answeredIds) {
  const i = nextUnansweredIndex(branch, answeredIds, 0);
  return i === -1 ? 0 : i;
}

// The next item at or after `from` that the user has not covered, or -1 when the
// branch has nothing left. Garden items can now be answered in free play, so the
// branch flow must STEP OVER covered items rather than walk the list in order —
// re-asking one would append a duplicate answer row.
export function nextUnansweredIndex(branch, answeredIds, from = 0) {
  const items = (branch && branch.items) || [];
  const covered = answeredIds || new Set();
  for (let i = Math.max(0, from); i < items.length; i++) {
    if (!covered.has(items[i].id)) return i;
  }
  return -1;
}

// ── joinedFromBank ────────────────────────────────────────────────────────
// "Gardens constantly growing": bank questions that share a topic tag with the
// garden but are NOT authored garden items. Informational only — this count is
// deliberately kept out of branch/root/explored math (the earned root arc stays
// exactly as authored), so nothing here can inflate a garden's progress.
//
// garden: { tags?: string[], branches?, root? }
// bankQuestions: [{ text }]  ·  metaLookup: (text) => { tags: string[] }
// answers: [{ text, answer }]
// → { total, answered, examples }  — examples are up to 3 question texts,
//   unanswered ones first, in bank order (deterministic, no shuffle).
export function joinedFromBank(garden, bankQuestions = [], metaLookup, answers = []) {
  const tags = new Set((garden && garden.tags) || []);
  const empty = { total: 0, answered: 0, examples: [] };
  if (tags.size === 0) return empty;

  const lookup = typeof metaLookup === 'function' ? metaLookup : () => null;

  // Authored garden text (branch items + root) is excluded: those are the
  // garden itself, not questions it grew toward.
  const authored = new Set();
  for (const b of (garden.branches || [])) {
    for (const item of (b.items || [])) authored.add(normalize(item.text));
  }
  if (garden.root) authored.add(normalize(garden.root.text));

  const covered = new Set();
  for (const a of answers) {
    if (isCovering(a)) covered.add(normalize(a.text));
  }

  const seen = new Set();
  const unanswered = [];
  const answeredExamples = [];
  let total = 0;
  let answered = 0;

  for (const q of bankQuestions) {
    const text = q && q.text;
    if (!text) continue;
    const key = normalize(text);
    if (seen.has(key) || authored.has(key)) continue;
    const qTags = (lookup(text) || {}).tags || [];
    if (!qTags.some((t) => tags.has(t))) continue;
    seen.add(key);
    total++;
    if (covered.has(key)) {
      answered++;
      if (answeredExamples.length < 3) answeredExamples.push(text);
    } else if (unanswered.length < 3) {
      unanswered.push(text);
    }
  }

  return {
    total,
    answered,
    examples: [...unanswered, ...answeredExamples].slice(0, 3),
  };
}

// One phrasing for the join, shared by the wall tile and the garden overview so
// the two can never word the same fact differently. Both numbers are literal
// counts from joinedFromBank; null when there is nothing to say.
export function joinedLabel(joined, { short = false } = {}) {
  if (!joined || joined.total <= 0) return null;
  const noun = joined.total === 1 ? 'question' : 'questions';
  const head = short
    ? `+${joined.total} related in the bank`
    : `+${joined.total} related ${noun} from the bank`;
  return `${head} · ${joined.answered} answered`;
}
