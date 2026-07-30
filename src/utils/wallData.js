// Wall data — the pure selectors behind the Gardens discovery wall.
//
// Data in, data out. No React, no app-data imports, no Date, no Math.random:
// the caller passes the question bank, a meta lookup, the answers array and a
// coverage function, so this file is testable headlessly
// (scripts/test-wall-data.mjs) and deterministic across renders.
//
// House law on truthfulness applies here: a tally never claims a stance. `lean`
// is only 'yes' or 'no' on a STRICT majority of yes/no answers, and 'reflected'
// answers are presence, not a position — they count toward `answered` and are
// excluded from the lean math (same rule as utils/gardenCoverage.js).

// ── FNV-1a ────────────────────────────────────────────────────────────────
// Same idiom as components/ShapesBackground.jsx: a couple of lines, no deps,
// well-spread over short strings. Used only to pick presentation variants, so a
// collision just means two tiles share a size.
export function fnv1a(str) {
  let h = 0x811c9dc5;
  const s = String(str ?? '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// Deterministic index in [0, n) for a string. n <= 0 → 0.
//
// Scales the whole 32-bit hash rather than taking `% n`: FNV-1a mixes its LOW
// bits weakly, so a plain modulo by a small n visibly clumps (measured on the
// wall's top-30 tags — different salts produced identical bucket counts). Using
// the high bits spreads tile sizes evenly.
export function hashPick(str, n) {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const buckets = Math.floor(n);
  return Math.min(buckets - 1, Math.floor((fnv1a(str) / 0x100000000) * buckets));
}

// ── Percentages ───────────────────────────────────────────────────────────
// A displayed percent must never round into a claim the data does not support:
// 10/11 is 91%, but 99/100 must not read "100%" while something is unanswered,
// and 1/300 must not read "0%" while something IS answered.
export function percentOf(done, total) {
  if (!total || total <= 0) return 0;
  const raw = (done / total) * 100;
  let p = Math.round(raw);
  if (p >= 100 && done < total) p = 99;
  if (p <= 0 && done > 0) p = 1;
  return p;
}

// ── Garden progress ───────────────────────────────────────────────────────
// Rooted gardens count the root as a +1 item at BOTH ends of the ratio (the
// root is the earned final question), rootless gardens are just answered/total.
// This mirrors the arithmetic the old Gardens list used, kept in one place so
// the wall's tease shelf and hero tiles can never disagree.
//
// garden: { id, root? }   coverage: gardenCoverage() output (or null)
export function gardenProgress(garden, coverage) {
  const rooted = Boolean(garden && garden.root);
  const answered = (coverage && coverage.answered) || 0;
  const totalItems = (coverage && coverage.total) || 0;
  const rootAnswered = Boolean(coverage && coverage.rootAnswer);
  const done = answered + (rooted && rootAnswered ? 1 : 0);
  const total = totalItems + (rooted ? 1 : 0);
  return {
    done,
    total,
    ratio: total > 0 ? done / total : 0,
    percent: percentOf(done, total),
    started: done > 0,
    complete: total > 0 && done >= total,
    // Literal: this garden HAS a root and the root has not been answered.
    rootWaiting: rooted && !rootAnswered,
  };
}

// ── topicIndex ────────────────────────────────────────────────────────────
// bankQuestions: [{ text }]  ·  metaLookup: (text) => { tags: string[] }
// → [{ tag, bankCount }] sorted by bankCount desc, then tag asc (stable).
// Questions are deduped by text so bankCount is a count of DISTINCT questions.
export function topicIndex(bankQuestions = [], metaLookup) {
  const lookup = typeof metaLookup === 'function' ? metaLookup : () => null;
  const counts = new Map();
  const seen = new Set();
  for (const q of bankQuestions) {
    const text = q && q.text;
    if (!text || seen.has(text)) continue;
    seen.add(text);
    const tags = (lookup(text) || {}).tags || [];
    const once = new Set(tags);
    for (const tag of once) {
      if (!tag) continue;
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, bankCount]) => ({ tag, bankCount }))
    .sort((a, b) => b.bankCount - a.bankCount || (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));
}

// ── yourTopicStats ────────────────────────────────────────────────────────
// answers: [{ text, answer }] in chronological order (that is how the context
// loads and appends them)  ·  metaLookup: (text) => { tags: string[] }
// → { [tag]: { tag, answered, yes, no, lean } }
//
// Answers are deduped by question text, LAST occurrence winning, because a
// question can be answered again (echoes, Mirror re-answers) and "12 answered"
// must mean twelve distinct questions, not twelve rows.
export function yourTopicStats(answers = [], metaLookup) {
  const lookup = typeof metaLookup === 'function' ? metaLookup : () => null;
  const latest = new Map();
  for (const a of answers) {
    if (!a || !a.text) continue;
    latest.set(a.text, a.answer);
  }

  const stats = {};
  for (const [text, answer] of latest) {
    const covering = answer === 'yes' || answer === 'no' || answer === 'reflected';
    if (!covering) continue;
    const tags = new Set((lookup(text) || {}).tags || []);
    for (const tag of tags) {
      if (!tag) continue;
      const s = stats[tag] || (stats[tag] = { tag, answered: 0, yes: 0, no: 0, lean: null });
      s.answered += 1;
      if (answer === 'yes') s.yes += 1;
      else if (answer === 'no') s.no += 1;
    }
  }
  for (const tag of Object.keys(stats)) {
    const s = stats[tag];
    // Strict majority of the yes/no answers only. Ties, and reflected-only
    // topics, say nothing.
    s.lean = s.yes > s.no ? 'yes' : s.no > s.yes ? 'no' : null;
  }
  return stats;
}

// ── closeToClosing ────────────────────────────────────────────────────────
// The tease shelf: gardens far enough in to feel close, not yet finished.
// gardens: [{ id, root? , ...}]  ·  coverageFn: (gardenId) => coverage | null
// threshold: FRACTION (0..1), inclusive lower bound. Default 0.4 = 40%.
// → [{ garden, done, total, ratio, percent, rootWaiting }] sorted by ratio desc,
//   then by garden name asc for a stable order.
export function closeToClosing(gardens = [], coverageFn, threshold = 0.4) {
  const cover = typeof coverageFn === 'function' ? coverageFn : () => null;
  const out = [];
  for (const garden of gardens) {
    if (!garden) continue;
    const p = gardenProgress(garden, cover(garden.id));
    if (p.total <= 0) continue;
    if (p.complete) continue;              // already closed — nothing to tease
    if (p.ratio < threshold) continue;     // inclusive at the boundary
    out.push({
      garden,
      done: p.done,
      total: p.total,
      ratio: p.ratio,
      percent: p.percent,
      rootWaiting: p.rootWaiting,
    });
  }
  return out.sort((a, b) => {
    if (b.ratio !== a.ratio) return b.ratio - a.ratio;
    const an = (a.garden.name || '').toLowerCase();
    const bn = (b.garden.name || '').toLowerCase();
    return an < bn ? -1 : an > bn ? 1 : 0;
  });
}

// ── filterWall ────────────────────────────────────────────────────────────
// One query, every shelf. Case-insensitive substring over garden name +
// description and over tag names. A leading '#' is stripped so typing "#music"
// finds the music topic. Empty / whitespace-only query passes everything
// through untouched (active: false), so the wall is never accidentally hidden.
export function filterWall(query, gardens = [], topics = []) {
  const q = String(query ?? '').trim().toLowerCase().replace(/^#+/, '');
  if (!q) {
    return { query: '', active: false, gardens: [...gardens], topics: [...topics], empty: false };
  }
  const has = (v) => String(v ?? '').toLowerCase().includes(q);
  const g = gardens.filter((x) => x && (has(x.name) || has(x.description)));
  const t = topics.filter((x) => x && has(x.tag));
  return {
    query: q,
    active: true,
    gardens: g,
    topics: t,
    empty: g.length === 0 && t.length === 0,
  };
}
