import React, { useCallback, useEffect, useState } from 'react';
import { useCilantro } from '../context/CilantroContext';
import { supabase } from '../lib/supabase';

// The Scan — an AI-written reading of you, drawn from your own answers.
// Even before you can generate one, the card states the destination: this is
// where the answers are going. Reads the stored scan straight from Supabase;
// only generation goes through the API.
const FLOOR = 30;               // total answers before the first scan unlocks
const REGEN_ANSWERS = 25;       // new answers that earn a fresh scan
const REGEN_AGE_MS = 7 * 24 * 60 * 60 * 1000; // ...or this much time

// The four readings, in the order they're written.
const SECTIONS = [
  ['whoYouSeem', 'who you seem to be'],
  ['disagreements', 'where you disagree with yourself'],
  ['howYouComeAcross', 'how you might come across'],
  ['tastes', 'what you might like'],
];

const DESTINATION =
  'this is where your answers are going: a reading of who you seem to be, ' +
  'where you disagree with yourself, how you might come across, what you might like.';

export default function ScanCard() {
  const { answers, user } = useCilantro();

  const [scan, setScan] = useState(null);          // content jsonb
  const [scanMeta, setScanMeta] = useState(null);  // { createdAt, answersCount }
  const [floor, setFloor] = useState(FLOOR);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  // ── Read the stored scan (if any). Fails soft: a missing table just means
  // "no scan yet" — this card must never take the Profile down with it. ──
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
        setScan(data.content);
        setScanMeta({ createdAt: data.created_at, answersCount: data.answers_count });
      } catch {
        // table not there yet, offline, whatever — treat as no scan
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  const runScan = useCallback(async () => {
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
        setScan(data.scan);
        setScanMeta({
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

  if (!user) return null;

  const count = answers.length;
  const belowFloor = count < floor;
  const scannedOn = scanMeta?.createdAt
    ? new Date(scanMeta.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
    : null;
  const regenEarned =
    !!scanMeta &&
    (count >= (scanMeta.answersCount ?? 0) + REGEN_ANSWERS ||
      Date.now() - new Date(scanMeta.createdAt).getTime() > REGEN_AGE_MS);

  const errorLine =
    error === 'busy'
      ? 'the scan is busy — try again in a few minutes.'
      : error === 'failed'
        ? "the scan couldn't run — try again in a bit."
        : null;

  return (
    <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6 mb-6">
      <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">the scan</h3>

      {scan ? (
        <>
          <div className="space-y-4">
            {SECTIONS.map(([key, label]) =>
              scan[key]?.body ? (
                <div key={key}>
                  <h4 className="text-[11px] text-sub opacity-70 font-rounded font-semibold uppercase tracking-wide mb-1">
                    {label}
                  </h4>
                  <p className="text-sm text-sub leading-relaxed">{scan[key].body}</p>
                </div>
              ) : null
            )}
          </div>

          {scan.closer && (
            <p className="mt-4 text-sm text-sub leading-relaxed italic opacity-70">{scan.closer}</p>
          )}

          {(scannedOn || scanMeta?.answersCount != null) && (
            <p className="mt-4 text-[11px] text-sub opacity-55">
              scanned {scannedOn} · from {scanMeta?.answersCount ?? count} answers
            </p>
          )}

          {regenEarned ? (
            <button
              onClick={runScan}
              disabled={generating}
              className="mt-4 text-xs text-sub opacity-55 hover:opacity-100 transition-opacity font-rounded font-semibold retint"
              aria-label="Run your scan again"
            >
              {generating ? 'scanning…' : 'scan again →'}
            </button>
          ) : (
            <p className="mt-4 text-xs text-sub opacity-55">
              your scan sharpens as you answer — a fresh one unlocks after more answers or a few days.
            </p>
          )}
        </>
      ) : belowFloor ? (
        <>
          <p className="text-sm text-sub leading-relaxed">
            {DESTINATION} your first scan unlocks at {floor} answers.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <div
              className="flex-1 h-2 bg-soft rounded-full overflow-hidden retint"
              role="progressbar"
              aria-valuenow={count}
              aria-valuemin={0}
              aria-valuemax={floor}
              aria-label="Progress toward your first scan"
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
          <p className="text-sm text-sub leading-relaxed">{DESTINATION}</p>
          <button
            onClick={runScan}
            disabled={generating}
            className="mt-4 w-full py-3 bg-deep text-canvas rounded-[18px] font-rounded font-semibold text-sm shadow-ledge retint transition-all active:scale-[0.98] hover:translate-y-[2px] hover:shadow-ledge-sm disabled:hover:translate-y-0 disabled:hover:shadow-ledge"
          >
            {generating ? 'scanning…' : 'run your scan'}
          </button>
        </>
      )}

      {errorLine && <p className="mt-3 text-xs text-sub opacity-70">{errorLine}</p>}
    </div>
  );
}
