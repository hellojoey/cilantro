#!/usr/bin/env node
// Cilantro — integrate the 2026-07-29 pitch-garden banks (Joey: "all gardens pass").
//
//   node scripts/integrate-pitch-gardens.mjs            # integrate
//   node scripts/integrate-pitch-gardens.mjs --dry-run  # report only
//
// Takes the QC'd staged banks (scripts/output/pitch-*.json — authored in-session
// per the Garden Pitches board, Fable-reviewed line by line) and bakes them:
//
//   src/data/gardens/<id>.json — existing gardens (goat/afterlife/gaza) gain
//       their root + branch structure with seeds preserved byte-identical;
//       new gardens (enough/theone/believer/quit/taste) are created whole.
//       Items normalized to {id, contentType, text, vibe, difficulty} —
//       per-item tags are stripped here and land in questionMeta instead
//       (bake-garden-questions.mjs precedent).
//   src/data/questionMeta.js — one text-keyed {tags, gardens: []} entry per new
//       question, spliced under a dated marker (same splice as the AI bake).
//   src/data/gardens.js — loader rewritten to import all nine gardens.
//
// Refuses to run if: a seed question text vanishes, any id collides pool-wide,
// any text collides (normalized) with the bank or another garden, a vibe is not
// already in use somewhere, or a difficulty leaves 1..3.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { questionMeta } from '../src/data/questionMeta.js';
import { questions as bankQuestions } from '../src/data/questions.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = (n) => join(ROOT, 'scripts', 'output', n);
const GARDEN = (id) => join(ROOT, 'src', 'data', 'gardens', `${id}.json`);
const QUESTION_META_JS = join(ROOT, 'src', 'data', 'questionMeta.js');
const GARDENS_JS = join(ROOT, 'src', 'data', 'gardens.js');

const DRY_RUN = process.argv.includes('--dry-run');
const normalize = (t) => (t || '').toLowerCase().replace(/\s+/g, ' ').trim();

// Display order on the wall: the contested originals, then the new slate.
const EXISTING = ['goat', 'afterlife', 'gaza'];
const NEW = ['enough', 'theone', 'believer', 'quit', 'taste'];
const ALL = [...EXISTING, ...NEW];

// Garden-level tags for the new five (the join territory). Candidates are
// filtered to tags that actually carry live bank questions — the code agent's
// hard-won rule (its first pass picked `death`, which has 0 live questions).
const TAG_CANDIDATES = {
  enough: ['money', 'spending', 'security', 'career', 'generosity', 'envy'],
  theone: ['love', 'relationships', 'connection', 'dating', 'romance', 'partnership'],
  believer: ['beliefs', 'spirituality', 'faith', 'gratitude', 'meaning', 'values'],
  quit: ['work', 'career', 'purpose', 'ambition', 'burnout', 'goals'],
  taste: ['music', 'movies', 'food', 'style', 'books', 'pop-culture'],
};

// ── Live-tag census (bank questions only, matching the joined-from-bank rule) ──
const liveTagCounts = new Map();
for (const q of bankQuestions) {
  const meta = questionMeta[q.text];
  if (!meta) continue;
  for (const t of meta.tags || []) liveTagCounts.set(t, (liveTagCounts.get(t) || 0) + 1);
}

// ── Existing vocabulary (vibes + normalized texts + ids) ──
const usedVibes = new Set(bankQuestions.map((q) => q.vibe));
const bankTexts = new Set(bankQuestions.map((q) => normalize(q.text)));
const allIds = new Set(bankQuestions.map((q) => q.id));
const allGardenTexts = new Map(); // normalized text → "gardenId" (for cross-garden dupes)

// Seed current vocab from the on-disk gardens (incl. the freshly-baked AI 144).
for (const id of ['ai', ...EXISTING]) {
  if (!existsSync(GARDEN(id))) continue;
  const g = JSON.parse(readFileSync(GARDEN(id), 'utf8'));
  for (const b of g.branches || []) {
    for (const it of b.items) {
      usedVibes.add(it.vibe);
      if (id === 'ai') {
        allGardenTexts.set(normalize(it.text), 'ai');
        allIds.add(it.id);
      }
    }
  }
  if (g.root) usedVibes.add(g.root.vibe);
  if (id === 'ai' && g.root) allGardenTexts.set(normalize(g.root.text), 'ai');
}

const errors = [];
const newMeta = []; // { text, tags }
const summaries = [];
const finalGardens = {};

for (const id of ALL) {
  const pitch = JSON.parse(readFileSync(OUT(`pitch-${id}.json`), 'utf8'));
  const g = pitch.garden;
  if (g.id !== id) errors.push(`${id}: pitch garden id is "${g.id}"`);

  // Preserve fields the pitch snapshot may lack or trail on (the code agent
  // added `tags` to existing garden files after the authors snapshotted them).
  if (EXISTING.includes(id)) {
    const current = JSON.parse(readFileSync(GARDEN(id), 'utf8'));
    if (Array.isArray(current.tags)) g.tags = current.tags;
    // Every current question text must survive (items, or promoted to root).
    const newTexts = new Set(
      (g.branches || []).flatMap((b) => b.items.map((i) => normalize(i.text)))
    );
    if (g.root) newTexts.add(normalize(g.root.text));
    for (const b of current.branches || []) {
      for (const it of b.items) {
        if (!newTexts.has(normalize(it.text))) {
          errors.push(`${id}: seed text lost — "${it.text}"`);
        }
      }
    }
  }

  // Normalize items; collect meta; validate.
  let count = 0;
  for (const b of g.branches || []) {
    b.items = b.items.map((it) => {
      count++;
      const norm = normalize(it.text);
      if (allIds.has(it.id)) errors.push(`${id}: duplicate id pool-wide — ${it.id}`);
      allIds.add(it.id);
      if (bankTexts.has(norm)) errors.push(`${id}: text collides with bank — "${it.text}"`);
      if (allGardenTexts.has(norm) && allGardenTexts.get(norm) !== id) {
        errors.push(`${id}: text collides with garden ${allGardenTexts.get(norm)} — "${it.text}"`);
      }
      allGardenTexts.set(norm, id);
      if (!usedVibes.has(it.vibe)) errors.push(`${id}: new vibe "${it.vibe}" on ${it.id}`);
      if (!(it.difficulty >= 1 && it.difficulty <= 3)) {
        errors.push(`${id}: difficulty ${it.difficulty} on ${it.id}`);
      }
      if (!(it.text in questionMeta) && !newMeta.some((m) => m.text === it.text)) {
        newMeta.push({ text: it.text, tags: Array.isArray(it.tags) ? it.tags : [] });
      }
      return {
        id: it.id,
        contentType: it.contentType || 'question',
        text: it.text,
        vibe: it.vibe,
        difficulty: it.difficulty,
      };
    });
  }
  if (g.root) {
    const { id: rid, text, vibe, difficulty, tags } = g.root;
    g.root = { id: rid, text, vibe, difficulty };
    if (!usedVibes.has(vibe)) errors.push(`${id}: new vibe "${vibe}" on root`);
    if (!(text in questionMeta) && !newMeta.some((m) => m.text === text)) {
      newMeta.push({ text, tags: Array.isArray(tags) ? tags : [] });
    }
    allGardenTexts.set(normalize(text), id);
  } else {
    errors.push(`${id}: no root`);
  }

  // Garden-level tags for the new five: candidates filtered to live tags.
  if (NEW.includes(id)) {
    const live = (TAG_CANDIDATES[id] || []).filter((t) => (liveTagCounts.get(t) || 0) > 0);
    g.tags = live;
    if (live.length === 0) errors.push(`${id}: no live garden tags survived the census`);
  }

  finalGardens[id] = g;
  summaries.push(
    `  ${id.padEnd(10)} ${String(count).padStart(3)} items · root "${g.root?.text ?? '—'}"` +
      (NEW.includes(id) ? ` · tags [${(g.tags || []).join(', ')}]` : '')
  );
}

// ── Report ──
console.log('══════════════════════════════════════════════════════');
console.log(` PITCH-GARDEN INTEGRATION${DRY_RUN ? ' (dry run)' : ''}`);
console.log('══════════════════════════════════════════════════════');
for (const s of summaries) console.log(s);
console.log(`  new questionMeta entries: ${newMeta.length}`);
if (errors.length) {
  console.error('\nREFUSING TO INTEGRATE:');
  for (const e of errors) console.error('  · ' + e);
  process.exit(1);
}
if (DRY_RUN) {
  console.log('  (dry run — nothing written)');
  process.exit(0);
}

// ── Write garden JSONs ──
for (const id of ALL) {
  writeFileSync(GARDEN(id), JSON.stringify(finalGardens[id], null, 2) + '\n');
}

// ── Splice questionMeta ──
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const MARKER = '  // ── Pitch-garden banks baked (Jul 29, 2026) ──';
let src = readFileSync(QUESTION_META_JS, 'utf8');
if (!src.includes(MARKER)) {
  const headerLine =
    '// Garden bake Jul 29, 2026: entries below the "Pitch-garden banks baked" marker were added by scripts/integrate-pitch-gardens.mjs.';
  if (!src.includes(headerLine)) {
    src = src.replace('export const questionMeta = {', `${headerLine}\nexport const questionMeta = {`);
  }
  const closeMarker = '\n};\n\nconst EMPTY = { tags: [], gardens: [] };';
  const idx = src.indexOf(closeMarker);
  if (idx === -1) throw new Error('questionMeta close anchor not found');
  const block =
    '\n' +
    [MARKER, ...newMeta.map((e) => `  ${q(e.text)}:\n    { tags: [${(e.tags || []).map(q).join(', ')}], gardens: [] },`)].join('\n') +
    '\n';
  src = src.slice(0, idx) + block + src.slice(idx);
  writeFileSync(QUESTION_META_JS, src);
}

// ── Rewrite the loader ──
const ORDER = ['ai', 'goat', 'afterlife', 'gaza', ...NEW];
const loader = readFileSync(GARDENS_JS, 'utf8');
const importBlock = ORDER.map((n) => `import ${n} from './gardens/${n}.json' with { type: 'json' };`).join('\n');
let out = loader
  .replace(/import ai from[\s\S]*?gaza\.json' with \{ type: 'json' \};/, importBlock)
  .replace(/const sources = \[[^\]]*\];/, `const sources = [${ORDER.join(', ')}];`);
writeFileSync(GARDENS_JS, out);

console.log('  written: 8 garden JSONs · questionMeta splice · gardens.js loader');
console.log('══════════════════════════════════════════════════════');
