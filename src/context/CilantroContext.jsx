import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { questions, gardens, getDailyQuestions, SEEDS } from '../data/questions';
import { gardenCoverage } from '../utils/gardenCoverage';
import { buildDrawPool, eligibleDraws, unseenDraws, poolEntryByText } from '../utils/drawPool';
import { getEchoCandidate, ECHO_FREQUENCY } from '../utils/insights';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { migrateLocalData } from '../lib/migrateLocal';
import { syncThemeColor } from '../theme/syncThemeColor';

const CilantroContext = createContext(null);

// ── localStorage helpers (device-level prefs only, e.g. dark mode) ──
const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(`cilantro_${key}`);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(`cilantro_${key}`, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable — silently fail
  }
};

// ── Date helpers (local calendar day, YYYY-MM-DD) ──
const pad = (n) => String(n).padStart(2, '0');
const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toDateKey = (v) => {
  if (!v) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : dateKey(d);
};
const todayKey = () => dateKey(new Date());
const yesterdayKey = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
};
const isToday = (v) => {
  const k = toDateKey(v);
  return k != null && k === todayKey();
};
const isYesterday = (v) => {
  const k = toDateKey(v);
  return k != null && k === yesterdayKey();
};

// Apply day-rollover reset rules to the loaded daily state.
const normalizeStreak = (s) => {
  if (s.lastDate && !isToday(s.lastDate) && !isYesterday(s.lastDate)) {
    return { count: 0, lastDate: null };
  }
  return s;
};
const normalizeAnswered = (a) => {
  if (!isToday(a.date)) {
    return { count: 0, date: new Date().toISOString() };
  }
  return a;
};

// Map a DB answer row → the in-memory answer shape the UI expects.
const mapAnswerRow = (r) => ({
  id: r.id,
  ...(r.question_slug ? { questionSlug: r.question_slug } : {}),
  text: r.question_text,
  vibe: r.vibe,
  difficulty: r.difficulty,
  answer: r.answer,
  ...(r.revisited ? { revisited: true } : {}),
  timestamp: new Date(r.created_at).toISOString(),
  ...(r.updated_at && r.updated_at !== r.created_at
    ? { updatedAt: new Date(r.updated_at).toISOString() }
    : {}),
  ...(r.garden_id ? { gardenId: r.garden_id, gardenName: r.garden_name } : {}),
  history: Array.isArray(r.history) ? r.history : [],
});

// Translate a Supabase auth error into a friendly, user-facing string.
const friendlyAuthError = (error) => {
  const msg = (error?.message || '').toLowerCase();
  if (msg.includes('invalid login')) return 'Incorrect email or password.';
  if (msg.includes('already registered') || msg.includes('already been registered')) {
    return 'That email is already registered.';
  }
  if (msg.includes('duplicate') || msg.includes('unique') || msg.includes('username')) {
    return 'That username is already taken.';
  }
  if (msg.includes('valid email') || msg.includes('invalid email')) {
    return 'Please enter a valid email address.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Please confirm your email before signing in.';
  }
  if (msg.includes('password')) return 'Password must be at least 6 characters.';
  return error?.message || 'Something went wrong. Please try again.';
};

// ── The free-play draw pool ──
// The 2,000-question bank PLUS every garden's branch questions (roots excluded —
// the root is earned inside its garden, never dealt at random). Built once at
// module load: neither the bank nor the gardens change at runtime.
//
// A garden question dealt here plays and records exactly like a bank question —
// same card, `source: 'free'`, no gardenId — carrying its slug so garden
// coverage still sees it (utils/gardenCoverage.js matches on slug first).
const FREE_PLAY_POOL = buildDrawPool(questions, gardens);

// item slug → the garden that authored it. Lets a free-play answer credit the
// garden's stored progress (and, for a rootless garden, its completion bonus)
// without the answer row itself pretending to be garden play.
const GARDEN_BY_ITEM_SLUG = new Map(
  gardens.flatMap((g) => g.items.map((item) => [item.id, g]))
);

export function CilantroProvider({ children }) {
  // ── Theme state (device pref, stays in localStorage) ──
  const [darkMode, setDarkMode] = useState(() => loadFromStorage('darkMode', false));

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // The dark class changes what --c-bg resolves to, so the mobile status bar
    // has to follow it as well as the per-vibe palette (see useVibeTheme).
    syncThemeColor();
    saveToStorage('darkMode', darkMode);
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  // ── Auth state ──
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);

  // ── Core state (backed by Supabase) ──
  const [answers, setAnswers] = useState([]);
  const [seeds, setSeeds] = useState(SEEDS.STARTING_BALANCE);
  const [gardenUnlocks, setGardenUnlocks] = useState({});
  const [gardenCompletions, setGardenCompletions] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);

  // ── Daily 30 state ──
  const [dailyStreak, setDailyStreak] = useState({ count: 0, lastDate: null });
  const [dailyAnswered, setDailyAnswered] = useState({ count: 0, date: null });

  // ── Transient state (not persisted) ──
  // Ids already dealt this session (pool entry ids, not array indices — the pool
  // mixes two sources, so positional bookkeeping would be meaningless).
  const [dealtIds, setDealtIds] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [seedAnimation, setSeedAnimation] = useState(null);
  const [dailyQuestions] = useState(getDailyQuestions);

  // ── Refs for persistence gating ──
  const userIdRef = useRef(null);   // current auth user id (for writes)
  const hydratedRef = useRef(false); // true once initial DB load finished

  // ══════════════════════════════════════════════════════════════
  // Persistence helpers (write-through to Supabase; errors non-fatal)
  // ══════════════════════════════════════════════════════════════
  const persistProfile = useCallback((patch) => {
    if (!supabase || !userIdRef.current) return;
    supabase
      .from('profiles')
      .update(patch)
      .eq('id', userIdRef.current)
      .then(({ error }) => {
        if (error) console.error('persist profile failed', error);
      });
  }, []);

  const insertAnswerRow = useCallback((a, source) => {
    if (!supabase || !userIdRef.current) return;
    supabase
      .from('answers')
      .insert({
        id: a.id,
        user_id: userIdRef.current,
        question_text: a.text,
        question_slug: a.questionSlug ?? null,
        vibe: a.vibe,
        difficulty: a.difficulty ?? 1,
        garden_id: a.gardenId ?? null,
        garden_name: a.gardenName ?? null,
        answer: a.answer,
        source,
        revisited: a.revisited ?? false,
        history: a.history ?? [],
        created_at: a.timestamp,
        updated_at: a.updatedAt ?? a.timestamp,
      })
      .then(({ error }) => {
        if (error) console.error('insert answer failed', error);
      });
  }, []);

  const updateAnswerRow = useCallback((a) => {
    if (!supabase || !userIdRef.current) return;
    supabase
      .from('answers')
      .update({ answer: a.answer, updated_at: a.updatedAt, history: a.history })
      .eq('id', a.id)
      .then(({ error }) => {
        if (error) console.error('update answer failed', error);
      });
  }, []);

  const upsertGardenState = useCallback((gardenId, fields) => {
    if (!supabase || !userIdRef.current) return;
    supabase
      .from('garden_states')
      .upsert(
        { user_id: userIdRef.current, garden_id: gardenId, ...fields },
        { onConflict: 'user_id,garden_id' }
      )
      .then(({ error }) => {
        if (error) console.error('upsert garden state failed', error);
      });
  }, []);

  const insertSkip = useCallback((skip) => {
    if (!supabase || !userIdRef.current) return;
    // Re-skipping re-queues the question: replace any prior row so created_at
    // (the resurface clock) restarts.
    supabase
      .from('skips')
      .delete()
      .eq('user_id', userIdRef.current)
      .eq('question_text', skip.text)
      .then(() =>
        supabase
          .from('skips')
          .insert({ user_id: userIdRef.current, question_text: skip.text, vibe: skip.vibe ?? null })
      )
      .then(({ error }) => {
        if (error) console.error('insert skip failed', error);
      });
  }, []);

  const deleteSkip = useCallback((text) => {
    if (!supabase || !userIdRef.current) return;
    supabase
      .from('skips')
      .delete()
      .eq('user_id', userIdRef.current)
      .eq('question_text', text)
      .then(({ error }) => {
        if (error) console.error('delete skip failed', error);
      });
  }, []);

  // ── Write-through effects for profile-backed scalar state ──
  useEffect(() => {
    if (!hydratedRef.current) return;
    persistProfile({ seeds });
  }, [seeds, persistProfile]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    persistProfile({
      daily_streak_count: dailyStreak.count,
      daily_streak_last_date: toDateKey(dailyStreak.lastDate),
    });
  }, [dailyStreak, persistProfile]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    persistProfile({
      daily_answered_count: dailyAnswered.count,
      daily_answered_date: toDateKey(dailyAnswered.date),
    });
  }, [dailyAnswered, persistProfile]);

  // ══════════════════════════════════════════════════════════════
  // Session load / restore
  // ══════════════════════════════════════════════════════════════
  const fetchProfile = useCallback(async (id) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (data) return data;
      if (error) console.error('fetch profile failed', error);
      // Profile row is created by a DB trigger on signup — retry briefly.
      await new Promise((r) => setTimeout(r, 300));
    }
    return null;
  }, []);

  const loadUserData = useCallback(
    async (sessionUser) => {
      hydratedRef.current = false;
      userIdRef.current = sessionUser.id;
      const id = sessionUser.id;
      try {
        let profile = await fetchProfile(id);

        let answersRes = await supabase
          .from('answers')
          .select('*')
          .eq('user_id', id)
          .order('created_at', { ascending: true });
        if (answersRes.error) console.error('load answers failed', answersRes.error);
        let answerRows = answersRes.data || [];

        // First-login migration: only when the account has no answers yet.
        if (answerRows.length === 0) {
          const migrated = await migrateLocalData(supabase, id);
          if (migrated) {
            profile = await fetchProfile(id);
            const refetch = await supabase
              .from('answers')
              .select('*')
              .eq('user_id', id)
              .order('created_at', { ascending: true });
            answerRows = refetch.data || [];
          }
        }

        const [gsRes, skipRes] = await Promise.all([
          supabase.from('garden_states').select('*').eq('user_id', id),
          supabase
            .from('skips')
            .select('*')
            .eq('user_id', id)
            .order('created_at', { ascending: true }),
        ]);
        const gardenStates = gsRes.data || [];
        const skipRows = skipRes.data || [];

        // ── Push into React state ──
        setUser({
          firstName: profile?.first_name ?? '',
          username: profile?.username ?? '',
          email: sessionUser.email,
          id,
          isAdmin: profile?.is_admin ?? false,
          memberSince: profile?.created_at ?? null,
        });
        setSeeds(profile ? profile.seeds : SEEDS.STARTING_BALANCE);

        const streak = normalizeStreak({
          count: profile?.daily_streak_count ?? 0,
          lastDate: profile?.daily_streak_last_date ?? null,
        });
        const answered = normalizeAnswered({
          count: profile?.daily_answered_count ?? 0,
          date: profile?.daily_answered_date ?? null,
        });
        setDailyStreak(streak);
        setDailyAnswered(answered);

        setAnswers(answerRows.map(mapAnswerRow));

        const unlocks = {};
        const completions = {};
        gardenStates.forEach((g) => {
          if (g.unlocked) unlocks[g.garden_id] = true;
          completions[g.garden_id] = g.progress;
        });
        setGardenUnlocks(unlocks);
        setGardenCompletions(completions);

        setSkippedQuestions(
          skipRows.map((s) => ({ text: s.question_text, vibe: s.vibe, skippedAt: s.created_at }))
        );

        setIsLoggedIn(true);

        // Persist any day-rollover reset back to the profile (best-effort).
        if (profile) {
          const patch = {};
          if (
            (profile.daily_streak_count ?? 0) !== streak.count ||
            (profile.daily_streak_last_date ?? null) !== toDateKey(streak.lastDate)
          ) {
            patch.daily_streak_count = streak.count;
            patch.daily_streak_last_date = toDateKey(streak.lastDate);
          }
          if (
            (profile.daily_answered_count ?? 0) !== answered.count ||
            (profile.daily_answered_date ?? null) !== toDateKey(answered.date)
          ) {
            patch.daily_answered_count = answered.count;
            patch.daily_answered_date = toDateKey(answered.date);
          }
          if (Object.keys(patch).length > 0) {
            supabase
              .from('profiles')
              .update(patch)
              .eq('id', id)
              .then(({ error }) => {
                if (error) console.error('persist daily reset failed', error);
              });
          }
        }
      } catch (e) {
        console.error('loadUserData failed', e);
        setIsLoggedIn(true);
      } finally {
        hydratedRef.current = true;
      }
    },
    [fetchProfile]
  );

  const resetUserState = useCallback(() => {
    hydratedRef.current = false;
    setUser(null);
    setIsLoggedIn(false);
    setAnswers([]);
    setSeeds(SEEDS.STARTING_BALANCE);
    setGardenUnlocks({});
    setGardenCompletions({});
    setSkippedQuestions([]);
    setDailyStreak({ count: 0, lastDate: null });
    setDailyAnswered({ count: 0, date: null });
  }, []);

  // ── Auth listener: restore session on load + react to sign in/out ──
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null;
      // Defer Supabase calls out of the auth callback — running them inline
      // can contend with the client's internal auth lock and hang sign-in.
      setTimeout(async () => {
        if (sessionUser) {
          if (userIdRef.current !== sessionUser.id) {
            await loadUserData(sessionUser);
          }
        } else if (userIdRef.current !== null) {
          userIdRef.current = null;
          resetUserState();
        }
        setAuthLoading(false);
      }, 0);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, [loadUserData, resetUserState]);

  // ── Initialize first question ──
  useEffect(() => {
    if (!currentQuestion) {
      setCurrentQuestion(getNewQuestion());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Seed animation helper ──
  const showSeedAnimation = useCallback((text) => {
    setSeedAnimation(text);
    setTimeout(() => setSeedAnimation(null), 1500);
  }, []);

  // ── Earn seeds ──
  const earnSeeds = useCallback((difficulty) => {
    const earned = difficulty || 1;
    setSeeds((prev) => prev + earned);
    showSeedAnimation(`+${earned}`);
  }, [showSeedAnimation]);

  // ── Get new question ──
  // Two ways a past question comes back around, in priority order:
  //  1. Skip-resurface: a "not right now" skip aged past the delay returns —
  //     the user may feel differently now.
  //  2. Echo (every Nth draw): a question answered long ago returns, so
  //     answering again reveals constancy or drift.
  const RESURFACE_AFTER_MS = 60 * 60 * 1000; // 1 hour
  const RESURFACE_CHANCE = 0.25;

  const getResurfaceCandidate = useCallback(() => {
    const now = Date.now();
    const ripe = skippedQuestions.filter(
      (s) => s.skippedAt && now - new Date(s.skippedAt).getTime() > RESURFACE_AFTER_MS
    );
    for (const skip of ripe) { // oldest first (load order is created_at asc)
      const q = poolEntryByText(FREE_PLAY_POOL, skip.text);
      if (q) return q;
    }
    return null;
  }, [skippedQuestions]);

  const freePlayCount = useRef(0);
  const getNewQuestion = useCallback(() => {
    const resurfaceable = getResurfaceCandidate();
    if (resurfaceable && Math.random() < RESURFACE_CHANCE) {
      return { ...resurfaceable, resurfaced: true };
    }

    freePlayCount.current += 1;
    if (freePlayCount.current % ECHO_FREQUENCY === 0) {
      // Echo stays bank-only: it deliberately re-asks something already
      // answered, and a garden item has a garden flow for that.
      const echo = getEchoCandidate(answers, questions);
      if (echo) {
        return {
          ...echo.question,
          _echo: { previousAnswer: echo.previousAnswer, previousTime: echo.previousTime },
        };
      }
    }

    const skippedTexts = skippedQuestions.map((s) => s.text);
    let available = eligibleDraws(FREE_PLAY_POOL, { answers, skippedTexts, usedIds: dealtIds });
    if (available.length === 0) {
      // Session run dry: give ripe skips one more look, then clear the dealt set
      // and start the rotation over. Only when literally everything is answered
      // or skipped does the whole pool come back.
      if (resurfaceable) return { ...resurfaceable, resurfaced: true };
      setDealtIds([]);
      available = unseenDraws(FREE_PLAY_POOL, { answers, skippedTexts });
      if (available.length === 0) available = FREE_PLAY_POOL;
    }
    const pick = available[Math.floor(Math.random() * available.length)];
    setDealtIds((prev) => (pick.id ? [...prev, pick.id] : prev));
    return pick;
  }, [dealtIds, answers, skippedQuestions, getResurfaceCandidate]);

  // Shared completion accounting for a freshly-recorded garden item answer.
  // Progress + completion derive from coverage (not an index), so it is correct
  // no matter which branch/order the item was answered in — or whether it was
  // answered inside the garden at all. The completion seed bonus fires exactly
  // once, when the LAST remaining item of a ROOTLESS garden becomes answered;
  // rooted gardens pay out on the root answer instead (see
  // handleGardenRootAnswer). "Was complete before" is derived from coverage
  // prior to the new answer so a bonus is never double-awarded.
  //
  // Defined above the free-play handlers on purpose: they call it too, so a
  // garden question finished out in the rotation still credits its garden.
  const finishGardenItem = useCallback((garden, newAnswer) => {
    const before = gardenCoverage(garden, answers);
    const after = gardenCoverage(garden, [...answers, newAnswer]);

    setGardenCompletions((prev) => ({ ...prev, [garden.id]: after.answered }));

    const rootless = !garden.root;
    const wasComplete = before.total > 0 && before.answered === before.total;
    const nowComplete = after.total > 0 && after.answered === after.total;

    upsertGardenState(garden.id, {
      unlocked: true,
      progress: after.answered,
      completed_at: rootless && nowComplete ? new Date().toISOString() : null,
    });

    if (rootless && nowComplete && !wasComplete) {
      const totalDifficulty = garden.items.reduce((sum, item) => sum + item.difficulty, 0);
      const bonus = totalDifficulty * SEEDS.GARDEN_COMPLETION_MULTIPLIER;
      setSeeds((prev) => prev + bonus);
      showSeedAnimation(`+${bonus} bonus!`);
      return true;
    }
    return false;
  }, [answers, showSeedAnimation, upsertGardenState]);

  // A free answer whose slug belongs to a garden item is still that item being
  // met. The answer ROW stays a plain free answer (no gardenId — coverage does
  // not need one); this only keeps the garden's stored progress and its
  // completion bonus honest. No-op for the ~2,000 bank questions.
  const creditGardenItem = useCallback((questionSlug, newAnswer) => {
    const garden = questionSlug ? GARDEN_BY_ITEM_SLUG.get(questionSlug) : null;
    if (garden) finishGardenItem(garden, newAnswer);
  }, [finishGardenItem]);

  // ── Answer a free-play question ──
  const handleAnswer = useCallback((answer) => {
    if (!currentQuestion) return;
    setIsTransitioning(true);
    earnSeeds(currentQuestion.difficulty);

    // Strip transient flags, and pull the question's string id (v3.1 bank,
    // e.g. "deep-042") out as a slug for the Mirror engine — the answer's own
    // id must stay a UUID (it is the answers-table primary key).
    const { resurfaced, _echo, id: questionSlug, ...questionFields } = currentQuestion;
    const newAnswer = {
      ...questionFields,
      id: crypto.randomUUID(),
      ...(questionSlug ? { questionSlug } : {}),
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'free');
    creditGardenItem(questionSlug, newAnswer);

    // Answering resolves any pending skip for this question.
    if (skippedQuestions.some((s) => s.text === currentQuestion.text)) {
      setSkippedQuestions((prev) => prev.filter((s) => s.text !== currentQuestion.text));
      deleteSkip(currentQuestion.text);
    }

    setTimeout(() => {
      setCurrentQuestion(getNewQuestion());
      setIsTransitioning(false);
    }, 400);
  }, [currentQuestion, earnSeeds, getNewQuestion, insertAnswerRow, skippedQuestions, deleteSkip, creditGardenItem]);

  // ── Skip a free-play question ("not right now" — re-queues for later) ──
  const handleSkip = useCallback(() => {
    if (!currentQuestion) return;
    setIsTransitioning(true);
    const entry = {
      text: currentQuestion.text,
      vibe: currentQuestion.vibe,
      skippedAt: new Date().toISOString(),
    };
    setSkippedQuestions((prev) => [...prev.filter((s) => s.text !== entry.text), entry]);
    insertSkip(entry);
    setTimeout(() => {
      setCurrentQuestion(getNewQuestion());
      setIsTransitioning(false);
    }, 300);
  }, [currentQuestion, getNewQuestion, insertSkip]);

  // ── Answer a previously-skipped question (from Profile's "waiting for you") ──
  const answerSkipped = useCallback((text, answer) => {
    const skip = skippedQuestions.find((s) => s.text === text);
    if (!skip) return;
    // Pool lookup, not bank lookup: a skipped garden question must keep its slug
    // so answering it here still covers the garden item.
    const q = poolEntryByText(FREE_PLAY_POOL, text);
    earnSeeds(q?.difficulty ?? 1);

    const newAnswer = {
      id: crypto.randomUUID(),
      ...(q?.id ? { questionSlug: q.id } : {}),
      text,
      vibe: q?.vibe ?? skip.vibe ?? 'reflection',
      difficulty: q?.difficulty ?? 1,
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'free');
    creditGardenItem(q?.id, newAnswer);

    setSkippedQuestions((prev) => prev.filter((s) => s.text !== text));
    deleteSkip(text);
  }, [skippedQuestions, earnSeeds, insertAnswerRow, deleteSkip, creditGardenItem]);

  // ── Change an answer (free) ──
  // Simplification (Jul 2026): flipping an answer no longer costs seeds.
  const changeAnswer = useCallback((index) => {
    const target = answers[index];
    if (!target) return;

    const historyEntry = {
      answer: target.answer,
      timestamp: target.updatedAt || target.timestamp,
    };
    const updated = {
      ...target,
      answer: target.answer === 'yes' ? 'no' : 'yes',
      updatedAt: new Date().toISOString(),
      history: [...(target.history || []), historyEntry],
    };

    setAnswers((prev) => prev.map((a, i) => (i === index ? updated : a)));
    updateAnswerRow(updated);
  }, [answers, updateAnswerRow]);

  // ── Re-answer a question today (Mirror Moments) ──
  // Free, earns no seeds: revisiting a tension is reflection, not farming.
  // Appends a fresh entry so the old answer stays in your record.
  const reanswer = useCallback((question, answer) => {
    const newAnswer = {
      id: crypto.randomUUID(),
      ...(question.id ? { questionSlug: question.id } : {}),
      text: question.text,
      vibe: question.vibe,
      difficulty: question.difficulty,
      answer,
      revisited: true,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'free');
  }, [insertAnswerRow]);

  // ── Answer a question outside the free-play rotation (topic play) ──
  // Mirrors handleAnswer minus the currentQuestion/transition machinery: the
  // caller owns its own queue and pacing. A first answer recorded here is a
  // first answer — no `revisited` flag — and it earns seeds like any other.
  const answerQuestion = useCallback((question, answer) => {
    if (!question) return;
    earnSeeds(question.difficulty ?? 1);
    const { resurfaced, _echo, id: questionSlug, ...questionFields } = question;
    const newAnswer = {
      ...questionFields,
      id: crypto.randomUUID(),
      ...(questionSlug ? { questionSlug } : {}),
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'free');
    creditGardenItem(questionSlug, newAnswer);

    // Answering resolves any pending skip for this question.
    if (skippedQuestions.some((s) => s.text === question.text)) {
      setSkippedQuestions((prev) => prev.filter((s) => s.text !== question.text));
      deleteSkip(question.text);
    }
  }, [earnSeeds, insertAnswerRow, skippedQuestions, deleteSkip, creditGardenItem]);

  // ── Garden methods ──
  // Simplification (Jul 2026): every garden is open — no unlock gate in the UI.
  // The gardenUnlocks state + unlockGarden/peekGarden + garden_states.unlocked
  // plumbing are kept intact (reversible by design), but nothing gates on them,
  // so this always reports unlocked.
  const isGardenUnlocked = useCallback(() => {
    return true;
  }, []);

  const getGardenProgress = useCallback((gardenId) => {
    return gardenCompletions[gardenId] || 0;
  }, [gardenCompletions]);

  const unlockGarden = useCallback((garden) => {
    if (seeds < garden.seedCost) {
      showSeedAnimation('Not enough seeds!');
      return false;
    }
    setSeeds((prev) => prev - garden.seedCost);
    setGardenUnlocks((prev) => ({ ...prev, [garden.id]: true }));
    upsertGardenState(garden.id, {
      unlocked: true,
      progress: gardenCompletions[garden.id] || 0,
    });
    showSeedAnimation(`-${garden.seedCost} 🔓`);
    return true;
  }, [seeds, gardenCompletions, showSeedAnimation, upsertGardenState]);

  const peekGarden = useCallback((garden) => {
    if (seeds < SEEDS.PEEK_COST) {
      showSeedAnimation('Not enough seeds!');
      return null;
    }
    setSeeds((prev) => prev - SEEDS.PEEK_COST);
    showSeedAnimation(`-${SEEDS.PEEK_COST}`);
    return garden.items.slice(0, 3);
  }, [seeds, showSeedAnimation]);

  // ── Garden coverage (branch-based, derived from answers) ──
  // One coverage object per garden, recomputed only when answers change.
  const gardenCoverageMap = useMemo(() => {
    const map = {};
    for (const g of gardens) map[g.id] = gardenCoverage(g, answers);
    return map;
  }, [answers]);

  const getGardenCoverage = useCallback(
    (gardenId) => gardenCoverageMap[gardenId] || null,
    [gardenCoverageMap]
  );

  // ── Garden answer (for question items) ──
  const handleGardenAnswer = useCallback((garden, item, answer) => {
    const currentItem = item;
    earnSeeds(currentItem.difficulty);

    const newAnswer = {
      id: crypto.randomUUID(),
      questionSlug: currentItem.id,
      text: currentItem.text,
      vibe: currentItem.vibe || garden.name.toLowerCase(),
      difficulty: currentItem.difficulty,
      gardenId: garden.id,
      gardenName: garden.name,
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'garden');

    return finishGardenItem(garden, newAnswer);
  }, [earnSeeds, insertAnswerRow, finishGardenItem]);

  // ── Garden continue (for quote/vibe items) ──
  const handleGardenContinue = useCallback((garden, item) => {
    const currentItem = item;
    earnSeeds(1);

    const newAnswer = {
      id: crypto.randomUUID(),
      questionSlug: currentItem.id,
      text: currentItem.text,
      vibe: currentItem.vibe || garden.name.toLowerCase(),
      difficulty: currentItem.difficulty,
      gardenId: garden.id,
      gardenName: garden.name,
      answer: 'reflected',
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'garden');

    return finishGardenItem(garden, newAnswer);
  }, [earnSeeds, insertAnswerRow, finishGardenItem]);

  // ── Garden root answer (the earned final question; yes/no only, no skip) ──
  // The rooted-garden payoff: recorded like any answer but awards the completion
  // bonus here instead of on the last branch item. Guarded on prior root state
  // so re-answering never re-pays the bonus.
  const handleGardenRootAnswer = useCallback((garden, answer) => {
    if (!garden.root) return false;
    const root = garden.root;
    earnSeeds(root.difficulty);

    const newAnswer = {
      id: crypto.randomUUID(),
      questionSlug: root.id,
      text: root.text,
      vibe: root.vibe || garden.name.toLowerCase(),
      difficulty: root.difficulty,
      gardenId: garden.id,
      gardenName: garden.name,
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'garden');

    const before = gardenCoverage(garden, answers);
    upsertGardenState(garden.id, {
      unlocked: true,
      progress: before.answered,
      completed_at: new Date().toISOString(),
    });

    if (before.rootAnswer == null) {
      const totalDifficulty = garden.items.reduce((sum, it) => sum + it.difficulty, 0);
      const bonus = totalDifficulty * SEEDS.GARDEN_COMPLETION_MULTIPLIER;
      setSeeds((prev) => prev + bonus);
      showSeedAnimation(`+${bonus} bonus!`);
      return true;
    }
    return false;
  }, [answers, earnSeeds, insertAnswerRow, showSeedAnimation, upsertGardenState]);

  // ── Daily 30 methods ──
  const handleDaily30Answer = useCallback((questionIndex, answer) => {
    const currentQ = dailyQuestions[questionIndex];
    earnSeeds(currentQ.difficulty);

    const newAnswer = {
      id: crypto.randomUUID(),
      ...(currentQ.id ? { questionSlug: currentQ.id } : {}),
      text: currentQ.text,
      vibe: currentQ.vibe || 'daily',
      difficulty: currentQ.difficulty,
      answer,
      timestamp: new Date().toISOString(),
    };
    setAnswers((prev) => [...prev, newAnswer]);
    insertAnswerRow(newAnswer, 'daily30');

    setDailyAnswered((prev) => ({
      count: prev.count + 1,
      date: new Date().toISOString(),
    }));

    if (questionIndex >= 29) {
      const newStreak = dailyStreak.count + 1;
      setDailyStreak({ count: newStreak, lastDate: new Date().toISOString() });
      const streakBonus = SEEDS.DAILY_30_BASE_BONUS + (newStreak * SEEDS.DAILY_30_STREAK_MULTIPLIER);
      setSeeds((prev) => prev + streakBonus);
      showSeedAnimation(`+${streakBonus} Daily 30 bonus!`);
      return true;
    }
    return false;
  }, [dailyQuestions, dailyStreak, earnSeeds, showSeedAnimation, insertAnswerRow]);

  // ── Auth methods ──
  const login = useCallback(async (email, password) => {
    if (!supabase) return { error: 'Cilantro needs its backend keys.' };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: friendlyAuthError(error) };
    return {};
  }, []);

  const signup = useCallback(async ({ email, password, firstName, username }) => {
    if (!supabase) return { error: 'Cilantro needs its backend keys.' };
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { first_name: firstName, username } },
    });
    if (error) return { error: friendlyAuthError(error) };
    if (!data.session) return { needsConfirmation: true };
    return {};
  }, []);

  const logout = useCallback(async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) console.error('signOut failed', error);
  }, []);

  const value = {
    // Theme
    darkMode, toggleDarkMode,
    // Auth
    isLoggedIn, authLoading, user, login, signup, logout,
    // Questions
    currentQuestion, isTransitioning,
    handleAnswer, handleSkip,
    // Answers
    answers, changeAnswer, reanswer, answerQuestion,
    skippedQuestions, answerSkipped,
    // Seeds
    seeds, seedAnimation, earnSeeds, showSeedAnimation,
    // Gardens
    gardens, gardenUnlocks, gardenCompletions,
    isGardenUnlocked, getGardenProgress, getGardenCoverage,
    unlockGarden, peekGarden,
    handleGardenAnswer, handleGardenContinue, handleGardenRootAnswer,
    // Daily 30
    dailyQuestions, dailyAnswered, dailyStreak,
    handleDaily30Answer,
  };

  return (
    <CilantroContext.Provider value={value}>
      {children}
    </CilantroContext.Provider>
  );
}

export function useCilantro() {
  const context = useContext(CilantroContext);
  if (!context) {
    throw new Error('useCilantro must be used within a CilantroProvider');
  }
  return context;
}
