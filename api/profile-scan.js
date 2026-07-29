// POST /api/profile-scan
//
// Body: {} (any fields are ignored — see below)
//
// The Scan: Cilantro's reading of a person, drawn only from the yes/no answers
// they have actually given. Four sections and a closer, each carrying the question
// slugs its claims rest on.
//
// There is deliberately no `force` flag. Unlike the daily reading — which is dated,
// so regenerating it is just "today again" — the scan is a single standing document,
// and one you can re-roll on demand is a slot machine rather than a reading.
// Regeneration is earned: 25 more answers, or seven days. Unknown body fields are
// accepted and ignored so a client that sends `{force:true}` gets the honest answer
// (cached) instead of a 400.
//
// The answers are read server-side under the caller's JWT — RLS ("answers own")
// means this endpoint physically cannot read anyone else's reflections.

import contradictionData from '../src/data/contradictions.json' with { type: 'json' };
import {
  authenticate,
  readBody,
  recordGeneration,
  rejectNonPost,
  sendError,
} from './_lib/auth.js';
import {
  MODEL,
  ModelOutputError,
  anthropicErrorResponse,
  createJSON,
} from './_lib/anthropic.js';
import {
  FLOOR,
  findContradictionHits,
  scanEligibility,
  serializeAnswers,
} from './_lib/scanLogic.js';

// Every answer we can read informs the eligibility count and the contradiction
// scan; only the most recent slice is spelled out for the model.
const MAX_ANSWERS = 2000;
const PROMPT_ANSWERS = 400;
const MAX_HITS = 12;

const PAIRS = contradictionData.pairs;

const SYSTEM = `You are the scan — Cilantro's reading of a person, drawn only from the yes/no answers they have actually given.

Rules:
- Describe, don't score. No diagnoses, no personality-type labels, no percentiles, no advice.
- Every claim must rest on the answers provided. In each section's evidence array, cite the question slugs you drew from. If the answers don't clearly support a pattern, say something smaller and truer instead of inventing one.
- "disagreements" may only interpret the contradiction pairs listed in the prompt — never claim a contradiction that isn't listed. If none are listed, say so plainly and warmly.
- "howYouComeAcross" and "tastes" are hunches, and must be voiced as hunches — "you might", "people could read that as", "worth checking against reality". Never state them as findings.
- Address them as "you". Never use their name. Plain prose — no markdown, no headings, no lists inside bodies.
- Quiet, warm, specific. Short sentences over long ones. The bar: nothing in the scan should make a careful reader say "it can't know that."
- When the answers are few or scattered, hedge openly — thinness named is better than confidence faked.
- closer: one or two sentences naming which areas of their answering are still thin and what more answering would sharpen. An observation, not a sales pitch.
- Each section body: two to five sentences.`;

/** One section of the scan. Same shape four times; only the brief differs. */
const section = (body) => ({
  type: 'object',
  additionalProperties: false,
  required: ['body', 'evidence'],
  properties: {
    body: { type: 'string', description: body },
    evidence: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Question slugs (e.g. "deep-042") this section rests on, taken from the answer lines. Empty only when the section is openly hedging about thin data.',
    },
  },
});

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['whoYouSeem', 'disagreements', 'howYouComeAcross', 'tastes', 'closer'],
  properties: {
    whoYouSeem: section(
      'Who they seem to be, from the answers alone. Patterns in what they say yes and no to. Two to five sentences.',
    ),
    disagreements: section(
      'Where they disagree with themselves — interpreting ONLY the contradiction pairs listed in the prompt. If none are listed, say so plainly and warmly. Two to five sentences.',
    ),
    howYouComeAcross: section(
      'A hunch about how they might land on other people. Voiced as a hunch, never as a finding. Two to five sentences.',
    ),
    tastes: section(
      'A hunch about what they appear drawn to — subjects, moods, kinds of question. Voiced as a hunch. Two to five sentences.',
    ),
    closer: {
      type: 'string',
      description:
        'One or two sentences naming which areas of their answering are still thin and what more answering would sharpen. An observation, not a sales pitch.',
    },
  },
};

/** Describe one live contradiction: both questions, both answers, the curated note. */
function renderHit(hit, index) {
  const { pair, aAnswer, bAnswer } = hit;
  return [
    `${index + 1}. "${pair.aText}" (${pair.a}) → ${aAnswer.answer}`,
    `   "${pair.bText}" (${pair.b}) → ${bAnswer.answer}`,
    `   the tension: ${pair.note}`,
  ].join('\n');
}

/** Pull one section out of the model's output, failing loudly on an empty body. */
function readSection(parsed, key) {
  const raw = parsed?.[key] ?? {};
  const body = String(raw.body ?? '').trim();
  if (!body) throw new ModelOutputError(`The model returned an empty "${key}" section.`);
  const evidence = Array.isArray(raw.evidence)
    ? raw.evidence.map((slug) => String(slug).trim()).filter(Boolean)
    : [];
  return { body, evidence };
}

export default async function handler(req, res) {
  if (rejectNonPost(req, res)) return;

  // Parsed for shape only — the scan takes no parameters, and the caller's
  // identity comes from the JWT, never the body.
  const body = readBody(req);
  if (body === null) return sendError(res, 400, 'Body must be valid JSON.');

  const { supabase, user, error: authError } = await authenticate(req);
  if (authError) return sendError(res, authError.status, authError.message);

  try {
    // ── The stored scan, if any. Its answers_count is the regeneration gate. ──
    const { data: existing, error: existingError } = await supabase
      .from('profile_scans')
      .select('content, model, answers_count, created_at')
      .eq('user_id', user.id) // defence in depth; RLS enforces this regardless
      .maybeSingle();

    if (existingError) {
      return sendError(res, 502, `Could not check for an existing scan: ${existingError.message}`);
    }

    // ── The caller's own answers, all of them (RLS-scoped) ──
    const { data: answers, error: answersError } = await supabase
      .from('answers')
      .select('question_slug, question_text, vibe, answer, garden_name, revisited, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(MAX_ANSWERS);

    if (answersError) {
      return sendError(res, 502, `Could not read your answers: ${answersError.message}`);
    }

    const rows = answers ?? [];
    const totalAnswers = rows.length;

    const { eligible, reason } = scanEligibility({ totalAnswers, existing }, new Date());

    if (reason === 'under_floor') {
      return res.status(200).json({
        status: 'ineligible',
        answers_count: totalAnswers,
        floor: FLOOR,
      });
    }

    if (!eligible) {
      // A scan exists and regeneration hasn't been earned. No model call.
      return res.status(200).json({
        status: 'cached',
        scan: existing.content,
        created_at: existing.created_at,
        answers_count: existing.answers_count,
      });
    }

    // ── Contradictions are found here, not by the model ──
    // A model asked to spot tensions will always find one. It only ever gets to
    // interpret the curated pairs that actually fired.
    const hits = findContradictionHits(rows, PAIRS).slice(0, MAX_HITS);

    const lines = serializeAnswers(rows.slice(-PROMPT_ANSWERS));
    const shown = Math.min(totalAnswers, PROMPT_ANSWERS);
    const window =
      shown < totalAnswers
        ? `Here are their ${shown} most recent answers of ${totalAnswers} total, oldest first.`
        : `Here are all ${totalAnswers} of their answers, oldest first.`;

    const hitBlock = hits.length
      ? `These contradiction pairs are currently live — their latest answers to both questions conflict. Most recently touched first. These are the ONLY contradictions you may write about:\n\n${hits
          .map(renderHit)
          .join('\n\n')}`
      : 'No contradiction pairs are currently live. Say so plainly and warmly in "disagreements" — do not go looking for a tension elsewhere.';

    const { parsed, usage } = await createJSON({
      system: SYSTEM,
      prompt: `${window}\n"reflected" means they sat with the question without committing to yes or no.\nEach line ends with the question's slug where it has one — those slugs are what you cite in an evidence array. A line with no slug can still inform what you write, but cannot be cited.\n\n${lines}\n\n${hitBlock}\n\nWrite their scan.`,
      schema: SCHEMA,
      effort: 'high',
    });

    const scan = {
      whoYouSeem: readSection(parsed, 'whoYouSeem'),
      disagreements: readSection(parsed, 'disagreements'),
      howYouComeAcross: readSection(parsed, 'howYouComeAcross'),
      tastes: readSection(parsed, 'tastes'),
      closer: String(parsed?.closer ?? '').trim(),
    };
    if (!scan.closer) {
      return sendError(res, 502, 'The model returned an empty closer.');
    }

    // ── Persist. Requires the policies from 007. ──
    // created_at is written explicitly rather than left to the column default:
    // an upsert that hits the update branch would otherwise keep the original
    // timestamp, and the seven-day regeneration door would never close again.
    const { data: saved, error: saveError } = await supabase
      .from('profile_scans')
      .upsert(
        {
          user_id: user.id,
          content: scan,
          model: MODEL,
          answers_count: totalAnswers,
          created_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' },
      )
      .select('content, created_at, answers_count')
      .maybeSingle();

    if (saveError) {
      // The scan is good even if storage refused — hand it back rather than
      // throwing away a paid model call.
      console.warn('[profile-scan] save failed:', saveError.message);
      return res.status(200).json({
        status: 'unsaved',
        scan,
        answers_count: totalAnswers,
        message: 'Scan generated but could not be saved.',
      });
    }

    await recordGeneration(supabase, {
      actor_id: user.id,
      kind: 'profile_scan',
      model: MODEL,
      request: {},
      result: { answers_considered: totalAnswers, contradiction_hits: hits.length }, // counts only, never content
      usage: usage ?? {},
      web_search_used: false,
    });

    return res.status(200).json({
      status: 'created',
      scan: saved?.content ?? scan,
      created_at: saved?.created_at ?? null,
      answers_count: saved?.answers_count ?? totalAnswers,
    });
  } catch (err) {
    if (err instanceof ModelOutputError) return sendError(res, 502, err.message);
    const mapped = anthropicErrorResponse(err);
    if (mapped) return sendError(res, mapped.status, mapped.message);
    console.error('[profile-scan] unexpected:', err?.message);
    return sendError(res, 500, 'Unexpected error generating the scan.');
  }
}
