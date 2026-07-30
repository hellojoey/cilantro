import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCilantro } from '../context/CilantroContext';
import { formatTime, questions } from '../data/questions';
import { vibeAccent } from '../theme/palettes';
import { portrait, topicsOf } from '../utils/portrait';
import { findMirrorMoments } from '../utils/insights';
import { getQuestionMeta } from '../data/questionMeta';
import {
  bankCoverage,
  changedMindCount,
  closeToClosing,
  composition,
} from '../utils/readingSections';
import PageShell from './PageShell';
import ConstellationHero from './ConstellationHero';
import ReadingCard from './ReadingCard';

// Profile — the character sheet.
//
// The page that answers "what have I actually built here". Desktop-first: a
// full-bleed constellation hero with your identity and headline numbers laid over
// it, then a 12-column grid — today's reading, your portrait and the full answer
// log down the main column; the metrics, the composition of your record, the
// gardens you're close to closing, the Daily 30 and the skip queue down the side.
//
// On mobile the grid collapses and the blocks interleave in the order they had
// before the redesign (reading → portrait → daily 30 → waiting → log), with the
// new metric blocks slotted in high rather than buried at the bottom. That's what
// the `contents` / `order-*` pairing is doing: on small screens each card is a
// direct flex child of the outer column, so `order-N` can sequence across BOTH
// wrappers; at `lg` the wrappers become real grid columns and the orders reset.
//
// House law on numbers: every figure on this page must be literally true of the
// data. We describe, we don't score. A tally never claims what someone
// "believes" — a yes/no record carries no valence, so no line here pretends it
// does, and no superlative appears unless the data makes it provable (see
// utils/readingSections.js, which returns null rather than guessing).

// Bank identity, built once: the ids and normalized texts of every question in
// the bank, so "how much of the bank have you answered" can be counted honestly
// — garden items and retired questions can't inflate it.
const normalize = (text) => (text || '').toLowerCase().replace(/\s+/g, ' ').trim();
const BANK_IDS = new Set(questions.map((q) => q.id));
const BANK_TEXTS = new Set(questions.map((q) => normalize(q.text)));

// Mobile stacking order. Written out as literal class strings because Tailwind
// scans source text — an `order-${n}` template would never be generated.
const ORDER = {
  1: 'order-1 lg:order-none',
  2: 'order-2 lg:order-none',
  3: 'order-3 lg:order-none',
  4: 'order-4 lg:order-none',
  5: 'order-5 lg:order-none',
  6: 'order-6 lg:order-none',
  7: 'order-7 lg:order-none',
  8: 'order-8 lg:order-none',
};

/** A metric tile: one number, one label, nothing implied. */
function StatTile({ value, suffix, label }) {
  return (
    <div className="bg-soft rounded-[14px] px-3 py-3 retint">
      <p className="text-xl font-rounded font-semibold text-ink leading-none">
        {value}
        {suffix ? <span className="text-sub text-base">{suffix}</span> : null}
      </p>
      <p className="text-[10px] uppercase tracking-wider text-sub mt-1.5 leading-tight">{label}</p>
    </div>
  );
}

/** A card in either column. `order` sequences it on mobile only. */
function Panel({ order, children }) {
  return (
    <div className={`${ORDER[order]} bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6`}>
      {children}
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const {
    user, logout,
    answers, changeAnswer,
    skippedQuestions, answerSkipped,
    gardens, gardenCompletions, getGardenCoverage,
    dailyAnswered, dailyStreak,
    darkMode,
  } = useCilantro();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState(null);

  // Most-used topic tags across this user's reflections (top 8) — the answer
  // log's filter chips.
  const topTags = useMemo(() => {
    const counts = {};
    for (const a of answers) {
      for (const t of getQuestionMeta(a.text).tags) {
        counts[t] = (counts[t] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((x, y) => y[1] - x[1])
      .slice(0, 8)
      .map(([t]) => t);
  }, [answers]);

  const filteredAnswers = answers.filter((a) => {
    if (searchQuery && !a.text.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (activeTag && !getQuestionMeta(a.text).tags.includes(activeTag)) return false;
    return true;
  });

  // Portrait: a few plain sentences about where you lean and where your
  // attention goes — no scores, no verdict. Empty until ~10 reflections.
  const portraitLines = portrait(answers, skippedQuestions);

  // ── The metrics ──
  // Each is a count of something that literally happened.
  const comp = useMemo(() => composition(answers, { topicsOf, limit: 8 }), [answers]);
  const changedMinds = useMemo(() => changedMindCount(answers), [answers]);
  const bank = useMemo(
    () => bankCoverage(answers, { bankIds: BANK_IDS, bankTexts: BANK_TEXTS }),
    [answers],
  );
  const tensions = useMemo(() => {
    try {
      return findMirrorMoments(answers).length;
    } catch {
      return 0;
    }
  }, [answers]);

  // Gardens ≥50% covered and not yet closed. Coverage comes from context, so
  // only current gardens count — a stale garden_states row can't invent one.
  const closing = useMemo(() => {
    try {
      const coverages = (gardens || []).map((g) => {
        const c = getGardenCoverage(g.id);
        // Rooted gardens count the root as a +1 item at BOTH ends of the
        // ratio — same arithmetic as the wall (utils/wallData.js), so the two
        // surfaces can never show different percentages for the same garden.
        const rooted = Boolean(g.root);
        return {
          id: g.id, name: g.name, icon: g.icon,
          answered: (c?.answered ?? 0) + (rooted && c?.rootAnswer ? 1 : 0),
          total: (c?.total ?? 0) + (rooted ? 1 : 0),
        };
      });
      return closeToClosing(coverages, { limit: 4 });
    } catch {
      return [];
    }
  }, [gardens, getGardenCoverage, gardenCompletions]);

  const signOut = () => { logout(); navigate('/welcome'); };

  return (
    <PageShell title="profile" backTo="/" width="wide">
      {/* ── The hero: the sky, your name, your headline numbers ── */}
      <ConstellationHero onSignOut={user ? signOut : null} />

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
        {/* ══ Main column ══ */}
        <div className="contents lg:block lg:col-span-8 lg:space-y-6">
          {/* Today's reading — the AI line, the deterministic sections, and the
              long reading folded away inside it. */}
          <div className={ORDER[1]}>
            <ReadingCard />
          </div>

          {/* Your portrait — plain sentences, no scores */}
          {answers.length > 0 && (
            <Panel order={4}>
              <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">your portrait</h3>
              {portraitLines.length > 0 ? (
                <div className="space-y-3">
                  {portraitLines.map((line, i) => (
                    <p key={i} className="text-sm text-sub leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-sub leading-relaxed">
                  answer more questions and a portrait starts to form
                </p>
              )}
              {/* Quiet door to the opt-in graphs page */}
              <button
                onClick={() => navigate('/graphs')}
                className="mt-4 text-xs text-sub opacity-55 hover:opacity-100 transition-opacity font-rounded font-semibold retint"
                aria-label="Open your graphs"
              >
                graphs →
              </button>
            </Panel>
          )}

          {/* Answer log — search, topic chips, change, history */}
          {answers.length > 0 && (
            <Panel order={8}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm text-sub font-rounded font-semibold">your reflections</h3>
                <span className="text-xs text-sub opacity-55 tabular-nums">
                  {filteredAnswers.length === answers.length
                    ? answers.length
                    : `${filteredAnswers.length} of ${answers.length}`}
                </span>
              </div>

              {/* Search input */}
              <div className="relative mb-4">
                <label htmlFor="search-reflections" className="sr-only">Search reflections</label>
                <input
                  id="search-reflections"
                  type="text"
                  placeholder="search reflections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2 px-3 text-sm bg-soft border-2 border-mid rounded-xl text-ink placeholder-sub focus:outline-none focus:border-ink retint"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sub opacity-55 hover:opacity-100 transition-opacity"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Topic filter chips (from question hashtags) */}
              {topTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {topTags.map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTag(activeTag === t ? null : t)}
                      aria-pressed={activeTag === t}
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-colors retint ${
                        activeTag === t
                          ? 'bg-deep text-canvas'
                          : 'bg-soft text-deep hover:bg-mid'
                      }`}
                    >
                      #{t}
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-4 max-h-96 lg:max-h-[34rem] overflow-auto">
                {[...filteredAnswers].reverse().map((a, i) => {
                  const actualIndex = answers.indexOf(a);
                  return (
                    <div key={i} className="border-b border-mid pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: vibeAccent(a.vibe, darkMode ? 'dark' : 'light') }}
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-ink leading-relaxed">
                            {a.text}
                          </p>

                          {/* Garden/Daily30 tag */}
                          {a.gardenName && (
                            <span className="inline-block text-[11px] font-bold text-deep bg-soft px-2.5 py-0.5 rounded-full mt-1 retint">
                              {a.gardenName}
                            </span>
                          )}

                          {/* Current answer */}
                          <div className="flex items-center gap-3 mt-2">
                            {a.answer === 'reflected' ? (
                              <span className="text-xs font-bold px-3 py-1 rounded-full bg-soft text-sub retint">
                                reflected
                              </span>
                            ) : (
                              <button
                                onClick={() => changeAnswer(actualIndex)}
                                className="text-xs font-bold px-3 py-1 rounded-full bg-soft text-deep hover:bg-mid transition-colors retint"
                                aria-label={`Change answer from ${a.answer}`}
                              >
                                {a.answer}
                              </button>
                            )}
                            <span className="text-xs text-sub">
                              {formatTime(a.updatedAt || a.timestamp)}
                            </span>
                          </div>

                          {/* Answer history */}
                          {a.history && a.history.length > 0 && (
                            <div className="mt-2 pl-2 border-l-2 border-mid">
                              {[...a.history].reverse().map((h, hi) => (
                                <div key={hi} className="flex items-center gap-2 py-1">
                                  <span className="text-xs text-sub">
                                    {h.answer}
                                  </span>
                                  <span className="text-xs text-sub opacity-60">
                                    {formatTime(h.timestamp)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredAnswers.length === 0 && (searchQuery || activeTag) && (
                  <p className="text-center text-sub text-sm py-4">
                    no matches found
                  </p>
                )}
              </div>
            </Panel>
          )}
        </div>

        {/* ══ Side column ══ */}
        <div className="contents lg:block lg:col-span-4 lg:space-y-6">
          {/* The numbers. Each one is a count of something that happened. */}
          <Panel order={2}>
            <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">the numbers</h3>
            <div className="grid grid-cols-2 gap-2">
              <StatTile value={answers.length} label="reflections" />
              <StatTile value={dailyStreak.count} label="day streak" />
              <StatTile value={changedMinds} label="changed minds" />
              <StatTile value={tensions} label="live tensions" />
              <StatTile value={comp.distinctTopics} label="topics touched" />
              <StatTile value={`${bank.pct}%`} label={`of the bank · ${bank.answered}/${bank.total}`} />
            </div>
          </Panel>

          {/* What the record is made of. The number beside each bar IS the bar. */}
          {comp.rows.length > 0 && (
            <Panel order={3}>
              <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-1">what you keep circling</h3>
              <p className="text-[11px] text-sub opacity-70 mb-4">
                share of your {comp.answersWithTopic} topic-carrying reflections that touch each — one question can carry several
              </p>
              <div className="space-y-2.5">
                {comp.rows.map((row) => (
                  <div key={row.topic}>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="text-xs text-ink truncate">{row.topic}</span>
                      <span className="text-[11px] text-sub flex-shrink-0 tabular-nums">
                        {row.count} · {row.pct}%
                      </span>
                    </div>
                    <div
                      className="h-2 bg-soft rounded-full overflow-hidden retint"
                      role="progressbar"
                      aria-valuenow={row.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${row.topic}: ${row.count} reflections, ${row.pct} percent of the ones that carry a topic`}
                    >
                      <div
                        className="h-full bg-accent rounded-full retint"
                        style={{ width: `${Math.max(row.pct, 1.5)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {/* Gardens you've nearly finished. */}
          {closing.length > 0 && (
            <Panel order={5}>
              <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-1">close to closing</h3>
              <p className="text-[11px] text-sub opacity-70 mb-4">
                gardens you're most of the way through
              </p>
              <div className="space-y-3">
                {closing.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => navigate(`/gardens/${g.id}`)}
                    className="w-full text-left bg-soft rounded-[14px] p-3 hover:bg-mid transition-colors retint"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-ink font-rounded font-semibold truncate">
                        {g.icon ? `${g.icon} ` : ''}{g.name}
                      </span>
                      <span className="text-xs text-sub flex-shrink-0 tabular-nums">{g.pct}%</span>
                    </div>
                    <div className="mt-2 h-1.5 bg-card rounded-full overflow-hidden retint">
                      <div className="h-full bg-accent rounded-full retint" style={{ width: `${g.pct}%` }} />
                    </div>
                    <p className="mt-2 text-[11px] text-sub">
                      {g.answered} of {g.total} · {g.remaining} {g.remaining === 1 ? 'question' : 'questions'} from closed
                    </p>
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {/* Daily 30 */}
          <Panel order={6}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-rounded font-semibold text-ink">Daily 30</h3>
                <p className="text-xs text-sub mt-1">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
              </div>
              {dailyStreak.count > 0 && (
                <span className="text-xs bg-soft text-deep font-bold px-2 py-1 rounded-full retint">
                  🔥 {dailyStreak.count} day streak
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-2 bg-soft rounded-full overflow-hidden retint" role="progressbar" aria-valuenow={dailyAnswered.count} aria-valuemin={0} aria-valuemax={30} aria-label="Daily 30 progress">
                <div
                  className="h-full bg-accent rounded-full transition-all retint"
                  style={{ width: `${(dailyAnswered.count / 30) * 100}%` }}
                />
              </div>
              <span className="text-xs text-sub">{dailyAnswered.count}/30</span>
            </div>
            <button
              onClick={() => navigate('/daily30')}
              className="w-full py-3 bg-deep text-canvas rounded-[18px] font-rounded font-semibold text-sm shadow-ledge retint transition-all active:scale-[0.98] hover:translate-y-[2px] hover:shadow-ledge-sm disabled:hover:translate-y-0 disabled:hover:shadow-ledge"
              disabled={dailyAnswered.count >= 30}
            >
              {dailyAnswered.count === 0 ? "start today's daily 30" : dailyAnswered.count < 30 ? 'continue daily 30' : 'completed ✓'}
            </button>
          </Panel>

          {/* Skipped questions — "not right now" queue, answerable in place */}
          {skippedQuestions.length > 0 && (
            <Panel order={7}>
              <h3 className="text-sm text-sub font-rounded font-semibold mb-1">waiting for you ({skippedQuestions.length})</h3>
              <p className="text-xs text-sub mb-4">
                questions you skipped — answer when it feels right, or let them come back around
              </p>
              <div className="space-y-4 max-h-64 overflow-auto">
                {skippedQuestions.map((q) => (
                  <div key={q.text} className="border-b border-mid pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: vibeAccent(q.vibe, darkMode ? 'dark' : 'light') }}
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-ink leading-relaxed">{q.text}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => answerSkipped(q.text, 'yes')}
                            className="text-xs font-bold px-3 py-1 rounded-full bg-soft text-deep hover:bg-mid transition-colors retint"
                            aria-label={`Answer yes to: ${q.text}`}
                          >
                            yes
                          </button>
                          <button
                            onClick={() => answerSkipped(q.text, 'no')}
                            className="text-xs font-bold px-3 py-1 rounded-full bg-soft text-deep hover:bg-negate transition-colors retint"
                            aria-label={`Answer no to: ${q.text}`}
                          >
                            no
                          </button>
                          {q.skippedAt && (
                            <span className="text-xs text-sub ml-1">
                              skipped {formatTime(q.skippedAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </div>

      {answers.length === 0 && skippedQuestions.length === 0 && (
        <p className="text-center text-sub mt-12">
          no reflections yet
        </p>
      )}
    </PageShell>
  );
}
