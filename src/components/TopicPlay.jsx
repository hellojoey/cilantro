import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCilantro } from '../context/CilantroContext';
import { useVibeTheme } from '../theme/useVibeTheme';
import { questions } from '../data/questions';
import { getQuestionMeta } from '../data/questionMeta';
import { fnv1a } from '../utils/wallData';
import QuestionCard from './QuestionCard';
import ShapesBackground from './ShapesBackground';

// /explore/:tag — topic play.
//
// The wall's tiles have to be PLAYABLE, not posters: tapping #music drops you
// straight into the bank's music questions, in the same rhythm as Home.
//
// ── Why the progression is local ─────────────────────────────────────────────
// The context's free-play flow is built around its own `currentQuestion`:
// `handleAnswer`/`handleSkip` read that single piece of context state, and
// `getNewQuestion` draws from the whole bank at random. There is no way to point
// it at a topic-scoped queue — so this screen owns its own queue and index and
// records each answer through the context's `answerQuestion(question, answer)`
// (a first answer, seeds earned, no `revisited` flag).
//
// Skips here are session-local (`handleSkip` skips the context's current
// question, and no skip-by-text method is exposed). The label promises nothing
// about resurfacing; a locally skipped question returns on the next visit.

// Every bank question carrying `tag`, in bank order.
const bankForTag = (tag) =>
  questions.filter((q) => getQuestionMeta(q.text).tags.includes(tag));

// The run's queue: bank questions for this tag, minus everything already
// answered and everything currently parked in skips.
//
// Order is deterministic — FNV hash of `tag|text` — so the same topic always
// deals its questions in the same order, different topics deal differently, and
// no Math.random is involved. (Bank order would clump questions from one
// category together; the hash spreads them.)
const buildQueue = (tag, answers, skipped) => {
  const answered = new Set(answers.map((a) => a.text));
  const parked = new Set(skipped.map((s) => s.text));
  return bankForTag(tag)
    .filter((q) => !answered.has(q.text) && !parked.has(q.text))
    .map((q) => ({ q, k: fnv1a(`${tag}|${q.text}`) }))
    .sort((a, b) => a.k - b.k || (a.q.text < b.q.text ? -1 : a.q.text > b.q.text ? 1 : 0))
    .map((x) => x.q);
};

const backLink =
  'text-sub hover:text-ink transition-colors text-sm font-rounded font-semibold retint';

export default function TopicPlay() {
  // React Router already percent-decodes params, so no second decode here.
  // (Every tag in the bank is kebab-case `[a-z0-9-]+`, so the round trip through
  // TopicTile's encodeURIComponent is a no-op today; the encode stays as
  // insurance against a future tag with punctuation in it.)
  const { tag: routeTag } = useParams();
  const tag = routeTag || '';
  const navigate = useNavigate();
  const { answers, skippedQuestions, answerQuestion } = useCilantro();

  // The queue is a SNAPSHOT taken when the run starts. It must not shrink as
  // answers land, or the current question would vanish mid-run and "7 of 23"
  // would keep moving. Reset-on-param-change during render is React's
  // documented pattern for derived state (no effect, no flash).
  const [run, setRun] = useState(() => ({
    tag,
    queue: buildQueue(tag, answers, skippedQuestions),
    index: 0,
  }));
  if (run.tag !== tag) {
    setRun({ tag, queue: buildQueue(tag, answers, skippedQuestions), index: 0 });
  }

  const [isTransitioning, setIsTransitioning] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const current = run.tag === tag ? run.queue[run.index] : undefined;

  // Re-tint the scene to this question's vibe, exactly as Home does. Called
  // before any early return so the hook order stays stable; with no question in
  // hand it resets to the home-base palette.
  useVibeTheme(current?.vibe);

  const bankCount = useMemo(() => bankForTag(tag).length, [tag]);
  const stillUnanswered = useMemo(() => {
    const answered = new Set(answers.map((a) => a.text));
    return bankForTag(tag).filter((q) => !answered.has(q.text)).length;
  }, [tag, answers]);

  const total = run.queue.length;
  const remaining = Math.max(total - run.index, 0);

  const advance = (delay) => {
    setIsTransitioning(true);
    clearTimeout(timer.current);
    const forTag = tag;
    timer.current = setTimeout(() => {
      // If the route moved to another topic while the flash was playing, the
      // queue has already been rebuilt at index 0 — don't bump past its first
      // question.
      setRun((r) => (r.tag === forTag ? { ...r, index: r.index + 1 } : r));
      setIsTransitioning(false);
    }, delay);
  };

  const onAnswer = (answer) => {
    if (!current || isTransitioning) return;
    answerQuestion(current, answer);
    advance(400); // same answered-flash beat as Home
  };

  const onSkip = () => {
    if (!current || isTransitioning) return;
    advance(300); // same skip beat as Home
  };

  // ── Frame ────────────────────────────────────────────────────────────────
  // Not PageShell: the shell deliberately resets the palette, and this screen
  // shows a question, so it keeps its own vibe tinting (same rule as Home).
  const frame = (heading, note, children) => (
    <div className="min-h-screen flex flex-col relative">
      <ShapesBackground seed={current?.text || `topic:${tag}`} />
      <header className="pt-8 pb-4 px-6 relative">
        <div className="max-w-sm mx-auto w-full flex justify-between items-center gap-3">
          <button onClick={() => navigate('/gardens')} className={backLink} aria-label="Go back">
            ← back
          </button>
          <h1 className="text-xl font-rounded font-semibold tracking-wide text-deep retint truncate">
            {heading}
          </h1>
          <span className="text-xs text-sub font-rounded font-semibold retint shrink-0 tabular-nums">
            {note}
          </span>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 pb-8 relative">
        <div className="max-w-sm w-full">{children}</div>
      </main>
    </div>
  );

  // ── Unknown / untagged topic ─────────────────────────────────────────────
  if (bankCount === 0) {
    return frame(
      `#${tag}`,
      '',
      <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint px-6 py-8 text-center">
        <p className="text-ink font-rounded retint">no questions carry this topic.</p>
        <Link
          to="/gardens"
          className="inline-block mt-4 text-sm font-rounded font-bold text-deep hover:opacity-75 transition-opacity retint"
        >
          back to the wall
        </Link>
      </div>
    );
  }

  // ── Nothing left to play ─────────────────────────────────────────────────
  if (!current) {
    // "everything" is only claimed when it is literally true — no unanswered
    // question in this topic remains. Otherwise the run simply ran out (the
    // queue skipped what was already parked, and skips taken during the run stay
    // for next time), and the line says exactly that plus the true remainder.
    const done = stillUnanswered === 0;
    return frame(
      `#${tag}`,
      `${bankCount} in the bank`,
      <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint px-6 py-8 text-center">
        <p className="text-ink font-rounded text-lg retint">
          {done ? "you've answered everything here" : "that's everything this run had"}
        </p>
        <p className="text-xs text-sub retint mt-2 tabular-nums">
          {done
            ? `${bankCount} ${bankCount === 1 ? 'question' : 'questions'} in #${tag}`
            : `${stillUnanswered} still unanswered in #${tag}`}
        </p>
        <Link
          to="/gardens"
          className="inline-block mt-5 text-sm font-rounded font-bold text-deep hover:opacity-75 transition-opacity retint"
        >
          back to the wall
        </Link>
      </div>
    );
  }

  // ── The run ──────────────────────────────────────────────────────────────
  return frame(
    `#${tag}`,
    `${remaining} left`,
    <>
      <QuestionCard
        question={current.text}
        vibe={current.vibe}
        isTransitioning={isTransitioning}
        onYes={() => onAnswer('yes')}
        onNo={() => onAnswer('no')}
        onSkip={onSkip}
        skipLabel="skip this one"
      />
      <p className="text-center text-xs text-sub retint mt-5 tabular-nums">
        {run.index + 1} of {total}
      </p>
    </>
  );
}
