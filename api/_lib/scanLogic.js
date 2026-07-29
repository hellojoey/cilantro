// Cilantro v4 — The Scan: the parts that are decidable without a model.
//
// Everything here is pure and takes its inputs as arguments — no Supabase, no
// Anthropic, no JSON imports, no `now`. That is what lets scripts/test-scan-logic.mjs
// run the real decision code headlessly with `node`, no bundler and no network.
//
// The division of labour matters: this file decides *whether* a scan happens and
// *what the model is allowed to see*. The model only interprets. In particular it
// never discovers a contradiction — findContradictionHits() finds them from the
// curated pairs, and the prompt hands over the finished list.

// ── Eligibility constants ──
// FLOOR: below this a scan would be a horoscope. 30 answers is where the curated
// contradiction pairs start firing often enough for "disagreements" to have
// anything real in it.
// The two regeneration doors are deliberately narrow — a scan you can refresh at
// will is a slot machine, not a reading.
export const FLOOR = 30;
export const REGEN_ANSWER_DELTA = 25;
export const REGEN_MAX_AGE_DAYS = 7;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Milliseconds for a Date, epoch number, or ISO string. NaN when unreadable. */
function msOf(value) {
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  return Date.parse(String(value ?? ''));
}

/**
 * When an answer last meant what it says. Mirrors insights.js's
 * `updatedAt || timestamp`, in the answers table's column names. Unreadable or
 * missing timestamps sort as oldest rather than poisoning a comparator with NaN.
 */
function timeOf(row) {
  const ms = msOf(row?.updated_at ?? row?.created_at);
  return Number.isFinite(ms) ? ms : 0;
}

// Same normalization as src/utils/insights.js, so an answer recorded before
// questions carried slugs still resolves to the same question.
const normalize = (text) => (text || '').toLowerCase().replace(/\s+/g, ' ').trim();

/**
 * Should we spend a model call?
 *
 * @param {{ totalAnswers: number, existing: ?{answers_count: number, created_at: string} }} input
 *        `existing` is the stored profile_scans row, or null when there isn't one.
 * @param {Date|number|string} now  Injected so the age door is testable.
 * @returns {{ eligible: boolean, reason: string }}
 *        reason ∈ under_floor | no_scan | earned_count | earned_age | not_earned
 */
export function scanEligibility({ totalAnswers, existing } = {}, now = new Date()) {
  const total = Number.isFinite(Number(totalAnswers)) ? Number(totalAnswers) : 0;

  // The floor comes first, even when a scan already exists. Under 30 answers
  // there is nothing honest to say, and nothing honest to re-say.
  if (total < FLOOR) return { eligible: false, reason: 'under_floor' };
  if (!existing) return { eligible: true, reason: 'no_scan' };

  const storedCount = Number.isFinite(Number(existing.answers_count))
    ? Number(existing.answers_count)
    : 0;
  if (total >= storedCount + REGEN_ANSWER_DELTA) {
    return { eligible: true, reason: 'earned_count' };
  }

  const createdMs = msOf(existing.created_at);
  const nowMs = msOf(now);
  if (!Number.isFinite(createdMs) || !Number.isFinite(nowMs)) {
    // A scan we can't date is a scan we can't gate. Let it regenerate rather than
    // locking someone out of their own profile forever on a bad timestamp.
    return { eligible: true, reason: 'earned_age' };
  }
  if (nowMs - createdMs >= REGEN_MAX_AGE_DAYS * DAY_MS) {
    return { eligible: true, reason: 'earned_age' };
  }

  return { eligible: false, reason: 'not_earned' };
}

/**
 * Latest yes/no answer per question, keyed by slug and by normalized text.
 *
 * Reimplements src/utils/insights.js#latestAnswers against the answers *table*
 * (question_slug / question_text / created_at) rather than the client's camelCase
 * records. Kept here rather than imported because insights.js pulls JSON with
 * import attributes and reaches into src/data — neither survives a plain
 * `node` import.
 *
 * Unlike insights.js this sorts by time instead of trusting array order, so
 * "latest wins" holds however the rows arrive. Ties keep input order (Array#sort
 * is stable), so the later row still wins.
 */
export function latestAnswers(rows) {
  const bySlug = new Map();
  const byText = new Map();

  const ordered = [...(rows ?? [])].sort((x, y) => timeOf(x) - timeOf(y));
  for (const row of ordered) {
    // 'reflected' means they sat with the question without committing. It is not
    // a position, so it can't contradict one.
    if (row?.answer !== 'yes' && row?.answer !== 'no') continue;
    const entry = { ...row, effectiveTime: row.updated_at ?? row.created_at };
    if (row.question_slug) bySlug.set(row.question_slug, entry);
    byText.set(normalize(row.question_text), entry);
  }

  return { bySlug, byText };
}

/**
 * Live contradictions: curated pairs whose two latest answers match one of the
 * pair's conflict combinations.
 *
 * The combination matters and is not symmetric — a pair declaring
 * conflict [["yes","yes"]] must not fire on yes/no. This is the whole reason the
 * server computes hits instead of asking the model to spot tensions: a model will
 * always find one.
 *
 * @param {Array} answerRows  answers-table rows.
 * @param {Array} pairs       src/data/contradictions.json `pairs`.
 * @returns {Array<{pair: object, aAnswer: object, bAnswer: object}>}
 *          aAnswer/bAnswer are the full latest-answer rows for each side of the
 *          pair (read `.answer` for the 'yes'/'no'). Most recently touched first.
 */
export function findContradictionHits(answerRows, pairs) {
  const rows = answerRows ?? [];
  const list = pairs ?? [];
  if (!rows.length || !list.length) return [];

  const latest = latestAnswers(rows);
  const hits = [];

  for (const pair of list) {
    if (!pair) continue;
    const aEntry = latest.bySlug.get(pair.a) || latest.byText.get(normalize(pair.aText));
    const bEntry = latest.bySlug.get(pair.b) || latest.byText.get(normalize(pair.bText));
    if (!aEntry || !bEntry) continue;

    const fired = (pair.conflict ?? []).some(
      (combo) => Array.isArray(combo) && aEntry.answer === combo[0] && bEntry.answer === combo[1],
    );
    if (fired) hits.push({ pair, aAnswer: aEntry, bAnswer: bEntry });
  }

  const touchedAt = (hit) => Math.max(timeOf(hit.aAnswer), timeOf(hit.bAnswer));
  hits.sort((h1, h2) => touchedAt(h2) - touchedAt(h1));
  return hits;
}

/**
 * Render answers for the prompt, oldest first — the same line shape
 * api/daily-reading.js uses, plus the slug so the model has something citable to
 * put in an evidence array. An answer with no slug can still inform the prose;
 * it just can't be cited.
 *
 * @returns {string} newline-joined lines (empty string for no rows).
 */
export function serializeAnswers(rows) {
  return [...(rows ?? [])]
    .sort((x, y) => timeOf(x) - timeOf(y))
    .map((a) => {
      const where = a.garden_name ? ` [${a.garden_name}]` : '';
      const again = a.revisited ? ' (revisited)' : '';
      const slug = a.question_slug ? ` · slug: ${a.question_slug}` : '';
      const day = String(a.created_at ?? '').slice(0, 10);
      return `${day} · ${a.vibe}${where} — "${a.question_text}" → ${a.answer}${again}${slug}`;
    })
    .join('\n');
}
