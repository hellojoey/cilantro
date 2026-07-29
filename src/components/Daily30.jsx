import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCilantro } from '../context/CilantroContext';
import { supabase } from '../lib/supabase';
import QuestionCard from './QuestionCard';

// The daily set rolls over on the *local* calendar day (see dateKey in
// CilantroContext). Build the reading's date the same way — an ISO/UTC date
// would ask for tomorrow's reading on a late-night finish.
const pad = (n) => String(n).padStart(2, '0');
const localDateKey = (d = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export default function Daily30() {
  const navigate = useNavigate();
  const { dailyQuestions, dailyAnswered, dailyStreak, handleDaily30Answer, user } = useCilantro();

  const [questionIndex, setQuestionIndex] = useState(dailyAnswered.count);
  const [localTransitioning, setLocalTransitioning] = useState(false);

  // ── Today's reading — the payoff for finishing the set ──
  const [reading, setReading] = useState(null);
  const [readingLoading, setReadingLoading] = useState(false);
  const [readingError, setReadingError] = useState(null); // 'busy' | 'failed'
  const requestedRef = useRef(null);

  const isComplete = dailyAnswered.count >= 30;

  useEffect(() => {
    if (!isComplete || !supabase || !user?.id) return;

    // One ask per user per day. The server is idempotent (it returns the
    // stored reading), but revisiting the screen shouldn't ping it again.
    const key = `${user.id}:${localDateKey()}`;
    if (requestedRef.current === key) return;
    requestedRef.current = key;

    let cancelled = false;
    let settled = false;
    setReadingLoading(true);
    setReadingError(null);

    (async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;
        if (!token) throw new Error('no session');

        const res = await fetch('/api/daily-reading', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ date: localDateKey() }),
        });
        if (cancelled) return;

        if (!res.ok) {
          setReadingError(res.status === 429 ? 'busy' : 'failed');
          return;
        }

        const data = await res.json();
        if (cancelled) return;
        // 'created' | 'cached' | 'unsaved' all carry a body worth showing.
        // 'empty' carries none — in that case say nothing at all.
        if (data?.body) setReading(String(data.body));
      } catch {
        if (!cancelled) setReadingError('failed');
      } finally {
        settled = true;
        if (!cancelled) setReadingLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      // StrictMode tears the first effect down mid-flight; release the guard
      // so the remount can ask again instead of stranding "reading your day…".
      if (!settled && requestedRef.current === key) requestedRef.current = null;
    };
  }, [isComplete, user?.id]);

  // Already completed
  if (isComplete) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center px-6 py-12 retint">
        <div className="max-w-sm w-full text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h2 className="text-2xl font-rounded font-semibold text-deep mb-2 retint">Daily 30 Complete!</h2>
          <p className="text-sub mb-2">
            You've answered all 30 questions today.
          </p>
          {dailyStreak.count > 0 && (
            <p className="mb-8">
              <span className="inline-block bg-soft text-deep font-bold rounded-full px-3 py-1 text-xs retint">
                🔥 {dailyStreak.count} day streak
              </span>
            </p>
          )}

          {readingLoading && (
            <p className="mb-8 text-xs text-sub opacity-55">reading your day…</p>
          )}

          {reading && (
            <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6 mb-8 text-left">
              <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">
                today's reading
              </h3>
              <p className="text-sm text-sub leading-relaxed whitespace-pre-line">{reading}</p>
              <p className="mt-4 text-[11px] text-sub opacity-55">from today's answers</p>
            </div>
          )}

          {readingError && (
            <p className="mb-8 text-xs text-sub opacity-70">
              {readingError === 'busy'
                ? 'the reading is busy — check back in a bit.'
                : "today's reading couldn't come through — it'll be here tomorrow."}
            </p>
          )}

          <button
            onClick={() => navigate('/')}
            className="py-4 px-11 bg-deep text-canvas font-rounded font-semibold rounded-[18px] shadow-ledge transition-all hover:translate-y-[2px] hover:shadow-ledge-sm active:scale-[0.98] retint"
          >
            back to home
          </button>
        </div>
      </div>
    );
  }

  const currentQ = dailyQuestions[questionIndex];
  const progress = ((questionIndex + 1) / 30) * 100;

  if (!currentQ) {
    navigate('/');
    return null;
  }

  const onAnswer = (answer) => {
    setLocalTransitioning(true);
    const completed = handleDaily30Answer(questionIndex, answer);

    setTimeout(() => {
      if (completed) {
        // Let state update, then component will re-render to completion screen
        setQuestionIndex(30);
      } else {
        setQuestionIndex(prev => prev + 1);
      }
      setLocalTransitioning(false);
    }, 400);
  };

  const onSkip = () => {
    setLocalTransitioning(true);
    setTimeout(() => {
      if (questionIndex >= 29) {
        navigate('/');
      } else {
        setQuestionIndex(prev => prev + 1);
      }
      setLocalTransitioning(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col retint">
      <header className="pt-8 pb-4 px-6">
        <div className="max-w-sm mx-auto">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => navigate('/')}
              className="text-sub hover:text-ink transition-colors text-sm retint"
              aria-label="Exit Daily 30"
            >
              ← exit
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-ink retint">Daily 30</span>
              {dailyStreak.count > 0 && (
                <span className="text-[11px] bg-soft text-deep font-bold px-2.5 py-0.5 rounded-full retint">
                  🔥 {dailyStreak.count}
                </span>
              )}
            </div>
            <span className="text-xs text-sub retint" aria-label={`Question ${questionIndex + 1} of 30`}>
              {questionIndex + 1}/30
            </span>
          </div>
          {/* Progress bar */}
          <div
            className="h-1 bg-soft rounded-full overflow-hidden retint"
            role="progressbar"
            aria-valuenow={questionIndex + 1}
            aria-valuemin={0}
            aria-valuemax={30}
            aria-label="Daily 30 progress"
          >
            <div
              className="h-full bg-accent transition-all duration-300 rounded-full retint"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-8">
        <div className="max-w-sm w-full">
          <QuestionCard
            question={currentQ.text}
            vibe={currentQ.vibe}
            isTransitioning={localTransitioning}
            onYes={() => onAnswer('yes')}
            onNo={() => onAnswer('no')}
            onSkip={onSkip}
          />
        </div>
      </main>
    </div>
  );
}
