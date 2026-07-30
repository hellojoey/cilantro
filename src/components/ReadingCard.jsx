import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCilantro } from '../context/CilantroContext';
import { supabase } from '../lib/supabase';
import { topicsOf } from '../utils/portrait';
import { findMirrorMoments } from '../utils/insights';
import { getBankPresence } from '../utils/constellationData';
import {
  closeToClosing,
  localDateKey,
  rareInRecord,
  unchartedPick,
  weekMovement,
} from '../utils/readingSections';

// Today's reading — what replaced The Scan.
//
// The design contract, frozen: a reading is daily, short, falsifiable, and at
// least half RELATIVE. It has to be worth reading at 30 answers, which the old
// scan wasn't — a single standing document that only regenerated weekly is a
// thing you read once. So the card is layered:
//
//   a. the AI line — today's daily reading, if one exists. DISPLAY ONLY. The
//      Daily 30 completion is the earn; this card never POSTs /api/daily-reading,
//      or the reading stops being something you get for showing up.
//   b. the deterministic sections — where you moved, rare in your record, the
//      live tension, the dark of the map. No model, no floor: these work at
//      three answers and they are the half of the reading that is checkable.
//   c. the long reading — the old scan, demoted to a collapsed toggle. Same
//      mechanics (30-answer floor, earned regeneration, /api/profile-scan);
//      "scan" is gone from every line of copy the user can see.
//
// Every deterministic line here is derived in utils/readingSections.js and is
// provably true of the answers array alone. A tally never becomes a belief.

// The daily set rolls over on the *local* calendar day (see dateKey in
// CilantroContext and localDateKey in Daily30). The reading is stored under that
// same key — an ISO/UTC date would ask for tomorrow's reading on a late-night
// finish.
const todayKey = () => localDateKey(new Date());

// The long reading's gates — unchanged from the scan they came from.
const FLOOR = 30;               // total answers before the first long reading unlocks
const REGEN_ANSWERS = 25;       // new answers that earn a fresh one
const REGEN_AGE_MS = 7 * 24 * 60 * 60 * 1000; // ...or this much time

// The four readings, in the order they're written.
const SECTIONS = [
  ['whoYouSeem', 'who you seem to be'],
  ['disagreements', 'where you disagree with yourself'],
  ['howYouComeAcross', 'how you might come across'],
  ['tastes', 'what you might like'],
];

const LONG_DESTINATION =
  'a longer reading, drawn from everything you have answered: who you seem to be, ' +
  'where you disagree with yourself, how you might come across, what you might like.';

// 'YYYY-MM-DD' → "July 20". Parsed by parts on purpose: new Date('2026-07-20')
// is parsed as UTC midnight and renders as the 19th west of Greenwich.
const prettyDay = (dateKey) => {
  if (typeof dateKey !== 'string') return '';
  const [y, m, d] = dateKey.split('-').map((n) => parseInt(n, 10));
  if (!y || !m || !d) return '';
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
};

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** A titled block of the reading. Renders nothing when it has nothing true to say. */
function Block({ title, children }) {
  if (!children) return null;
  return (
    <div>
      <h4 className="text-[11px] text-sub opacity-70 font-rounded font-semibold uppercase tracking-wide mb-1.5">
        {title}
      </h4>
      {children}
    </div>
  );
}

export default function ReadingCard() {
  const navigate = useNavigate();
  const { answers, user, dailyStreak, dailyAnswered, gardens, getGardenCoverage } = useCilantro();

  // ── a. Today's AI reading ──
  const [reading, setReading] = useState(null);     // { body, createdAt } | null
  const [readingChecked, setReadingChecked] = useState(false);

  // ── c. The long reading (the old scan) ──
  const [long, setLong] = useState(null);           // content jsonb
  const [longMeta, setLongMeta] = useState(null);   // { createdAt, answersCount }
  const [floor, setFloor] = useState(FLOOR);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [longOpen, setLongOpen] = useState(false);

  const dayKey = todayKey();

  // Read today's reading straight from the table. Fails soft: a missing row, a
  // missing table, offline — all just mean "no reading today". Never a POST.
  useEffect(() => {
    if (!supabase || !user?.id) return;
    let cancelled = false;
    (async () => {
      try {
        const { data, error: readError } = await supabase
          .from('daily_readings')
          .select('body, created_at')
          .eq('user_id', user.id)
          .eq('reading_date', dayKey)
          .maybeSingle();
        if (cancelled) return;
        if (!readError && data?.body) setReading({ body: data.body, createdAt: data.created_at });
      } catch {
        // treat as no reading
      } finally {
        if (!cancelled) setReadingChecked(true);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id, dayKey]);

  // Read the stored long reading (if any). Same fail-soft rule: this card must
  // never take the Profile down with it.
  useEffect(() => {
    if (!supabase || !user?.id) return;
    let cancelled = false;
    (async () => {
      try {
        const { data, error: readError } = await supabase
          .from('profile_scans')
          .select('content, model, answers_count, created_at')
          .eq('user_id', user.id)
          .maybeSingle();
        if (cancelled) return;
        if (readError || !data?.content) return;
        setLong(data.content);
        setLongMeta({ createdAt: data.created_at, answersCount: data.answers_count });
      } catch {
        // table not there yet, offline, whatever — treat as none
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  const drawLong = useCallback(async () => {
    if (generating) return;
    setGenerating(true);
    setError(null);
    try {
      if (!supabase) throw new Error('no client');
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) throw new Error('no session');

      const res = await fetch('/api/profile-scan', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      if (!res.ok) {
        setError(res.status === 429 ? 'busy' : 'failed');
        return;
      }

      const data = await res.json();
      if (data?.status === 'ineligible') {
        if (typeof data.floor === 'number') setFloor(data.floor);
        return;
      }
      if (data?.scan) {
        // 'unsaved' is valid content — it just won't survive a reload.
        setLong(data.scan);
        setLongMeta({
          createdAt: data.created_at || new Date().toISOString(),
          answersCount: data.answers_count ?? answers.length,
        });
        return;
      }
      setError('failed');
    } catch {
      setError('failed');
    } finally {
      setGenerating(false);
    }
  }, [generating, answers.length]);

  // ── b. The deterministic sections ──
  // `now` is captured once per answers change rather than read inside the
  // selectors: readingSections is clock-free by law, and a section that
  // re-derived "today" on every render would flicker across midnight.
  const week = useMemo(
    () => weekMovement(answers, { now: new Date(), topicsOf }),
    [answers],
  );
  const rare = useMemo(() => rareInRecord(answers, { topicsOf }), [answers]);

  const uncharted = useMemo(() => {
    try {
      return unchartedPick(answers, { topicsOf, bankPresence: getBankPresence() });
    } catch {
      return null;
    }
  }, [answers]);

  const closing = useMemo(() => {
    try {
      const coverages = (gardens || []).map((g) => {
        const c = getGardenCoverage(g.id);
        // Root counts at both ends of the ratio — matches the wall's math
        // (utils/wallData.js) so Profile and Gardens never disagree on a %.
        const rooted = Boolean(g.root);
        return {
          id: g.id, name: g.name, icon: g.icon,
          answered: (c?.answered ?? 0) + (rooted && c?.rootAnswer ? 1 : 0),
          total: (c?.total ?? 0) + (rooted ? 1 : 0),
        };
      });
      return closeToClosing(coverages, { limit: 1 });
    } catch {
      return [];
    }
  }, [gardens, getGardenCoverage]);

  // The most recent live tension, consumed from the engine — never invented.
  const tension = useMemo(() => {
    try {
      return findMirrorMoments(answers)[0] || null;
    } catch {
      return null;
    }
  }, [answers]);

  if (!user) return null;

  const count = answers.length;
  const belowFloor = count < floor;
  const longDrawnOn = longMeta?.createdAt ? prettyDay(localDateKey(new Date(longMeta.createdAt))) : null;
  const regenEarned =
    !!longMeta &&
    (count >= (longMeta.answersCount ?? 0) + REGEN_ANSWERS ||
      Date.now() - new Date(longMeta.createdAt).getTime() > REGEN_AGE_MS);

  const errorLine =
    error === 'busy'
      ? 'the long reading is busy — try again in a few minutes.'
      : error === 'failed'
        ? "the long reading couldn't come through — try again in a bit."
        : null;

  // ── "where you moved" ──
  const movementLines = [];
  if (week.count > 0 || week.prevCount > 0) {
    const base = `${plural(week.count, 'answer', 'answers')} in the last ${week.days} days, across ${plural(week.activeDays, 'day', 'days')}.`;
    const against =
      week.prevCount === week.count
        ? ` the same as the ${week.days} days before.`
        : ` the ${week.days} days before that: ${week.prevCount}.`;
    movementLines.push(base + against);
  }
  if (week.topTopic) {
    movementLines.push(
      `you fed ${week.topTopic.topic} most this week — ${week.topTopic.count} of ${week.count}.`,
    );
  } else if (week.topTopicTied && week.count > 0) {
    movementLines.push('no single topic took the lead this week.');
  }
  if (week.revisited > 0) {
    movementLines.push(
      `you also went back and changed ${plural(week.revisited, 'older answer', 'older answers')}.`,
    );
  }
  if (dailyStreak?.count > 0) {
    movementLines.push(`${plural(dailyStreak.count, 'day', 'days')} of daily 30 in a row.`);
  } else if (week.count > 0) {
    movementLines.push('no daily 30 streak going right now.');
  }

  // ── "rare in your record" ──
  // Every template is provable from answers[] alone; anything not derivable is
  // simply absent. Ordered most-recent-first, capped at four so the block stays
  // a handful of facts rather than a dump.
  const rareLines = [];
  if (rare.latestFlip) {
    rareLines.push(
      `the last time you changed your mind: “${rare.latestFlip.text}” — ${rare.latestFlip.from} became ${rare.latestFlip.to}, ${prettyDay(rare.latestFlip.dateKey)}.`,
    );
  }
  // Only worth a second line when it's a genuinely different question — the
  // same one twice reads like a bug.
  if (rare.firstFlip && rare.firstFlip.text !== rare.latestFlip?.text) {
    rareLines.push(
      `the first one you ever changed: “${rare.firstFlip.text}”, ${prettyDay(rare.firstFlip.dateKey)}.`,
    );
  }
  if (rare.busiestDay) {
    rareLines.push(
      `your heaviest day was ${prettyDay(rare.busiestDay.dateKey)} — ${plural(rare.busiestDay.count, 'answer', 'answers')}.`,
    );
  }
  if (rare.newestTopic) {
    rareLines.push(
      `newest thing in your record: ${rare.newestTopic.topic}, first touched ${prettyDay(rare.newestTopic.dateKey)}.`,
    );
  }
  if (rare.longestQuiet) {
    rareLines.push(
      `your longest quiet stretch: ${plural(rare.longestQuiet.days, 'day', 'days')}, ${prettyDay(rare.longestQuiet.fromKey)} to ${prettyDay(rare.longestQuiet.toKey)}.`,
    );
  }
  if (!rareLines.length && rare.firstAnswer) {
    rareLines.push(
      `it starts here: “${rare.firstAnswer.text}”, ${prettyDay(rare.firstAnswer.dateKey)}.`,
    );
  }
  const rareShown = rareLines.slice(0, 4);

  // ── "the dark of the map" ──
  const darkLines = [];
  if (uncharted) {
    darkLines.push(
      uncharted.mine === 0
        ? `the bank asks about ${uncharted.topic} ${uncharted.bankCount} times. you have never answered one of them.`
        : `the bank asks about ${uncharted.topic} ${uncharted.bankCount} times. you have answered ${uncharted.mine} of them.`,
    );
  }
  const nearGarden = closing[0] || null;

  return (
    // Spacing is the page's job — Profile's grid owns the gaps between cards.
    <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6">
      <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">
        today's reading
      </h3>

      {/* ── a. The AI line ── */}
      {reading ? (
        <div className="mb-6">
          <p className="text-sm text-ink leading-relaxed whitespace-pre-line">{reading.body}</p>
          <p className="mt-2 text-[11px] text-sub opacity-55">drawn today</p>
        </div>
      ) : readingChecked ? (
        <div className="mb-6">
          <button
            onClick={() => navigate('/daily30')}
            className="text-sm text-sub leading-relaxed text-left hover:text-ink transition-colors"
          >
            {dailyAnswered?.count >= 30
              ? "your daily 30 is done — open it to draw today's reading →"
              : "complete your daily 30 to draw today's reading →"}
          </button>
        </div>
      ) : null}

      {/* ── b. Deterministic sections — always whatever is true ── */}
      <div className="space-y-5">
        <Block title="where you moved">
          {movementLines.length ? (
            <div className="space-y-1">
              {movementLines.map((line, i) => (
                <p key={i} className="text-sm text-sub leading-relaxed">{line}</p>
              ))}
            </div>
          ) : null}
        </Block>

        <Block title="rare in your record">
          {rareShown.length ? (
            <div className="space-y-1">
              {rareShown.map((line, i) => (
                <p key={i} className="text-sm text-sub leading-relaxed">{line}</p>
              ))}
            </div>
          ) : null}
        </Block>

        <Block title="the live tension">
          {tension ? (
            <div>
              <p className="text-sm text-ink leading-relaxed">
                “{tension.pair.aText}” — {tension.aEntry.answer}
              </p>
              <p className="text-sm text-ink leading-relaxed mt-1">
                “{tension.pair.bText}” — {tension.bEntry.answer}
              </p>
              <button
                onClick={() => navigate('/insights')}
                className="mt-2 text-xs text-sub opacity-70 hover:opacity-100 transition-opacity font-rounded font-semibold"
              >
                want to find out which one you mean? revisit it →
              </button>
            </div>
          ) : null}
        </Block>

        <Block title="the dark of the map">
          {darkLines.length || nearGarden ? (
            <div className="space-y-1">
              {darkLines.map((line, i) => (
                <p key={i} className="text-sm text-sub leading-relaxed">{line}</p>
              ))}
              {nearGarden && (
                <p className="text-sm text-sub leading-relaxed">
                  {nearGarden.name} is {nearGarden.pct}% answered —{' '}
                  {plural(nearGarden.remaining, 'question', 'questions')} from closed.{' '}
                  <button
                    onClick={() => navigate(`/gardens/${nearGarden.id}`)}
                    className="text-sub opacity-70 hover:opacity-100 transition-opacity font-rounded font-semibold underline"
                  >
                    finish it →
                  </button>
                </p>
              )}
            </div>
          ) : null}
        </Block>
      </div>

      {/* ── c. The long reading — collapsed by default ── */}
      <div className="mt-6 pt-4 border-t border-mid">
        <button
          onClick={() => setLongOpen((v) => !v)}
          aria-expanded={longOpen}
          className="w-full flex items-center justify-between gap-3 text-left group"
        >
          <span className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide opacity-70 group-hover:opacity-100 transition-opacity">
            the long reading
          </span>
          <span className="text-xs text-sub opacity-55" aria-hidden="true">{longOpen ? '−' : '+'}</span>
        </button>

        {longOpen && (
          <div className="mt-4">
            {long ? (
              <>
                <div className="space-y-4">
                  {SECTIONS.map(([key, label]) =>
                    long[key]?.body ? (
                      <div key={key}>
                        <h4 className="text-[11px] text-sub opacity-70 font-rounded font-semibold uppercase tracking-wide mb-1">
                          {label}
                        </h4>
                        <p className="text-sm text-sub leading-relaxed">{long[key].body}</p>
                      </div>
                    ) : null,
                  )}
                </div>

                {long.closer && (
                  <p className="mt-4 text-sm text-sub leading-relaxed italic opacity-70">{long.closer}</p>
                )}

                {(longDrawnOn || longMeta?.answersCount != null) && (
                  <p className="mt-4 text-[11px] text-sub opacity-55">
                    drawn {longDrawnOn} · from {longMeta?.answersCount ?? count} answers
                  </p>
                )}

                {regenEarned ? (
                  <button
                    onClick={drawLong}
                    disabled={generating}
                    className="mt-4 text-xs text-sub opacity-55 hover:opacity-100 transition-opacity font-rounded font-semibold retint"
                    aria-label="Draw the long reading again"
                  >
                    {generating ? 'drawing…' : 'draw it again →'}
                  </button>
                ) : (
                  <p className="mt-4 text-xs text-sub opacity-55">
                    the long reading sharpens as you answer — a fresh one unlocks after more answers or a few days.
                  </p>
                )}
              </>
            ) : belowFloor ? (
              <>
                <p className="text-sm text-sub leading-relaxed">
                  {LONG_DESTINATION} it unlocks at {floor} answers.
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <div
                    className="flex-1 h-2 bg-soft rounded-full overflow-hidden retint"
                    role="progressbar"
                    aria-valuenow={count}
                    aria-valuemin={0}
                    aria-valuemax={floor}
                    aria-label="Progress toward your first long reading"
                  >
                    <div
                      className="h-full bg-accent rounded-full transition-all retint"
                      style={{ width: `${Math.min((count / floor) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-sub">{count} of {floor}</span>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-sub leading-relaxed">{LONG_DESTINATION}</p>
                <button
                  onClick={drawLong}
                  disabled={generating}
                  className="mt-4 w-full py-3 bg-deep text-canvas rounded-[18px] font-rounded font-semibold text-sm shadow-ledge retint transition-all active:scale-[0.98] hover:translate-y-[2px] hover:shadow-ledge-sm disabled:hover:translate-y-0 disabled:hover:shadow-ledge"
                >
                  {generating ? 'drawing…' : 'draw the long reading'}
                </button>
              </>
            )}

            {errorLine && <p className="mt-3 text-xs text-sub opacity-70">{errorLine}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
