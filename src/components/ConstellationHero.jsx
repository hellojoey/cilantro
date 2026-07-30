import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useCilantro } from '../context/CilantroContext';
import { hashSeed, UNCHARTED_SUFFIX } from '../utils/constellations';
import { buildConstellationSky } from '../utils/constellationData';

// Your constellations — the top of the character sheet.
//
// Same sky as before (the engine in utils/constellations.js and the adapter in
// utils/constellationData.js are untouched); what changed is the frame. It used
// to be a 320px card on a phone-width column. Now it is the hero of the Profile:
// full-bleed, sized to the page, with your identity and your headline numbers
// laid over it.
//
// Topics are stars, sized by how often you've reflected on them and colored by
// which way you lean. Lines between them are questions that carry both topics.
// A dashed warm line is a live tension: two of your current answers disagreeing.
// Dim dashed outlines are areas the bank asks about a lot and you've barely
// touched.
//
// The old SVG pin ("cilantro noticed") is gone from the sky — the most recent
// tension now has a proper home in today's reading, where it comes with both
// question texts and a door to /insights. A pin fighting the identity overlay
// for the same corner was the wrong trade.
//
// The layout engine takes a box in pixels, so the box is MEASURED (ResizeObserver)
// rather than assumed: at 1 unit = 1 CSS pixel the engine's label-width estimates
// and font sizes stay honest at any width.
//
// The sky is a fixed dark palette (it is a sky, not a card surface), so these
// hexes are deliberately literal rather than palette tokens — a token would
// re-tint the sky to the page theme and the stars would vanish in light mode.
// Everything outside the sky uses the Greenhouse tokens.

const MIN_ANSWERS = 10;   // below this there is no sky worth drawing

const SKY = '#1C2419';
const DOT = '#3E5A32';
const LEAN_FILL = { yes: '#7BA05B', no: '#C98A4B', mixed: '#A8B89A' };
const LABEL = '#C9D3BC';
const KINSHIP = '#3E5A32';
const TENSION = '#D8896B';
const UNCHARTED = '#6B7A62';

// Overlay type. Both sit on SKY: #E8EEDF ≈ 13:1, #C9D3BC ≈ 9.7:1 — AA with room
// to spare, which is what lets the secondary line run at 80% opacity.
const SKY_TEXT = '#E8EEDF';
const SKY_DIM = '#C9D3BC';

// Bands reserved for the overlays. The star field is laid out BETWEEN them, so
// no star and no label can ever land under the identity block or the stats row.
const TOP_BAND = 86;
const BOTTOM_BAND = 78;
const MIN_SKY = 140;      // never hand the engine a squashed box

// ── Faint background stars ──
// Hash-seeded, so the same sky always has the same dust. Purely decorative:
// these carry no data and are aria-hidden. Count scales with area so a wide
// desktop sky isn't emptier than a phone one.
function backgroundDots(width, height) {
  const dots = [];
  const n = Math.max(24, Math.min(90, Math.round((width * height) / 2600)));
  for (let i = 0; i < n; i++) {
    const hx = hashSeed(`dust-x-${i}`);
    const hy = hashSeed(`dust-y-${i}`);
    const hr = hashSeed(`dust-r-${i}`);
    dots.push({
      x: Math.round(((hx % 10007) / 10007) * (width - 8) * 100) / 100 + 4,
      y: Math.round(((hy % 10009) / 10009) * (height - 8) * 100) / 100 + 4,
      r: 0.5 + ((hr % 7) / 7) * 0.7,
      o: 0.22 + ((hr % 11) / 11) * 0.3,
    });
  }
  return dots;
}

// Per-star drift, derived from the id hash: ≤3px, 6–10s, phase-offset by a
// negative delay so no two stars breathe together. Disabled under
// prefers-reduced-motion (see the stylesheet below).
function driftStyle(id) {
  const h = hashSeed(`drift-${id}`);
  const dx = (((h % 7) - 3) / 3) * 2.4;
  const dy = ((((h >>> 3) % 7) - 3) / 3) * 2.4;
  return {
    '--cst-dx': `${Math.round(dx * 100) / 100}px`,
    '--cst-dy': `${Math.round(dy * 100) / 100}px`,
    animationDuration: `${6 + ((h >>> 6) % 41) / 10}s`,
    animationDelay: `-${((h >>> 11) % 80) / 10}s`,
  };
}

const DRIFT_CSS = `
.cst-star {
  animation-name: cst-drift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  cursor: pointer;
}
@keyframes cst-drift {
  0%   { transform: translate(0px, 0px); }
  50%  { transform: translate(var(--cst-dx, 0px), var(--cst-dy, 0px)); }
  100% { transform: translate(0px, 0px); }
}
@media (prefers-reduced-motion: reduce) {
  .cst-star { animation: none; }
}
`;

const leanWord = (lean) => (lean === 'yes' ? 'mostly yes' : lean === 'no' ? 'mostly no' : 'split');

// ── Box measurement ──
// Starts at a sane phone-ish box so the first paint is already a sky rather than
// a blank, then follows the element. Rounded to whole pixels: a fractional width
// would re-run the force layout on every sub-pixel resize tick.
function useMeasuredBox(ref, fallback = { width: 340, height: 360 }) {
  const [box, setBox] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const w = Math.round(el.clientWidth);
      const h = Math.round(el.clientHeight);
      if (w > 0 && h > 0) {
        setBox((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };
    read();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', read);
      return () => window.removeEventListener('resize', read);
    }
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return box;
}

/** One headline number, laid over the sky. */
function HeroStat({ value, suffix, label }) {
  return (
    <div>
      <p className="font-rounded font-semibold text-xl leading-none" style={{ color: SKY_TEXT }}>
        {value}
        {suffix ? <span style={{ color: SKY_DIM, opacity: 0.75 }}>{suffix}</span> : null}
      </p>
      <p
        className="text-[10px] uppercase tracking-wider mt-1"
        style={{ color: SKY_DIM, opacity: 0.8 }}
      >
        {label}
      </p>
    </div>
  );
}

export default function ConstellationHero({ onSignOut }) {
  const { answers, user, dailyStreak, gardens, getGardenCoverage } = useCilantro();
  const [selectedId, setSelectedId] = useState(null);
  const boxRef = useRef(null);
  const { width: W, height: H } = useMeasuredBox(boxRef);

  const enoughAnswers = Array.isArray(answers) && answers.length >= MIN_ANSWERS;

  // The star field's own box: the sky minus the two overlay bands.
  const skyH = Math.max(MIN_SKY, H - TOP_BAND - BOTTOM_BAND);

  // The hero must never take Profile down with it. A bad answer row, a bank
  // change, anything — fall back to the empty sky.
  const sky = useMemo(() => {
    try {
      if (!enoughAnswers) return null;
      const built = buildConstellationSky(answers, { width: W, height: skyH });
      return built && built.nodes.length ? built : null;
    } catch {
      return null;
    }
  }, [answers, enoughAnswers, W, skyH]);

  const nodes = sky?.nodes || [];
  const edges = sky?.edges || [];
  const unchartedNodes = sky?.unchartedNodes || [];

  const dots = useMemo(() => backgroundDots(W, H), [W, H]);
  const selected = nodes.find((n) => n.id === selectedId) || null;

  // Gardens the user has actually explored (started or completed). Only current
  // gardens count — stale garden_states rows for retired gardens must not
  // inflate the total.
  // Derived from coverage, not the legacy gardenCompletions counter — answers
  // are the cross-device source of truth (garden-roots principle), and stale
  // ids from retired gardens can't inflate the count because only current
  // gardens are checked. Coverage rather than a raw gardenId scan because a
  // garden question can now be answered out in the free-play rotation: that
  // answer carries no gardenId, and it still means you have been in this garden.
  const gardensExplored = (gardens || []).filter((g) => {
    const c = getGardenCoverage(g.id);
    return Boolean(c && (c.answered > 0 || c.rootAnswer));
  }).length;

  const memberSince = user?.memberSince
    ? new Date(user.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : null;

  // Compact when there's no sky yet: an empty hero should be a quiet strip, not
  // a 55vh void with one sentence in the middle of it.
  const heroHeight = sky ? 'clamp(320px, 55vh, 520px)' : '210px';

  return (
    <div className="mb-6">
      <div
        ref={boxRef}
        className="relative overflow-hidden rounded-chunk border-2 border-ink shadow-chunk"
        style={{ height: heroHeight, backgroundColor: SKY }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          height="100%"
          className="absolute inset-0 block font-rounded"
          role={sky ? undefined : 'img'}
          aria-label={
            sky
              ? 'A map of your topics as stars, with lines between the ones your questions share.'
              : 'An empty night sky. Your constellations fill in as you answer.'
          }
        >
          <style>{DRIFT_CSS}</style>

          {/* Sky. Clicking it clears the readout. */}
          <rect x="0" y="0" width={W} height={H} fill={SKY} onClick={() => setSelectedId(null)} />
          {dots.map((d, i) => (
            <circle key={`dust-${i}`} cx={d.x} cy={d.y} r={d.r} fill={DOT} opacity={d.o} aria-hidden="true" />
          ))}

          {sky ? (
            // Everything data-bearing lives in the reserved middle band.
            <g transform={`translate(0, ${TOP_BAND})`}>
              {/* Uncharted regions — dim, dashed, unclaimed. */}
              {unchartedNodes.map((u) => (
                <g key={`unch-${u.id}`} aria-hidden="true">
                  <circle
                    cx={u.x}
                    cy={u.y}
                    r={u.r}
                    fill="none"
                    stroke={UNCHARTED}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.45"
                  />
                  <text
                    x={u.x}
                    y={u.y + u.r + 11}
                    textAnchor="middle"
                    fontSize="10"
                    fill={UNCHARTED}
                    opacity="0.6"
                  >
                    {u.label}{UNCHARTED_SUFFIX}
                  </text>
                </g>
              ))}

              {/* Kinship lines, then tensions on top. Lines are static: the stars
                  drift, but only by a couple of pixels, so nothing visibly detaches. */}
              {edges
                .filter((e) => e.type === 'kinship')
                .map((e) => (
                  <line
                    key={`kin-${e.a}-${e.b}`}
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={KINSHIP}
                    strokeWidth="1"
                    opacity="0.85"
                    aria-hidden="true"
                  />
                ))}
              {edges
                .filter((e) => e.type === 'tension')
                .map((e) => (
                  <line
                    key={`ten-${e.a}-${e.b}`}
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={TENSION}
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                    opacity="0.9"
                    aria-hidden="true"
                  />
                ))}

              {/* Stars */}
              {nodes.map((n) => (
                <g
                  key={n.id}
                  className="cst-star"
                  style={driftStyle(n.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.label}, ${n.count} ${n.count === 1 ? 'answer' : 'answers'}, ${leanWord(n.lean)}`}
                  aria-pressed={selectedId === n.id}
                  onClick={() => setSelectedId(selectedId === n.id ? null : n.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(selectedId === n.id ? null : n.id);
                    }
                  }}
                >
                  {selectedId === n.id && (
                    <circle cx={n.x} cy={n.y} r={n.r + 4} fill="none" stroke={LABEL} strokeWidth="1" opacity="0.7" />
                  )}
                  <circle cx={n.x} cy={n.y} r={n.r} fill={LEAN_FILL[n.lean] || LEAN_FILL.mixed} />
                  <text
                    x={n.x}
                    y={n.y + n.r + 11}
                    textAnchor="middle"
                    fontSize="11"
                    fill={LABEL}
                    opacity={selectedId === n.id ? 1 : 0.82}
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </g>
          ) : (
            <text
              x={W / 2}
              y={H / 2 + 4}
              textAnchor="middle"
              fontSize="12"
              fill={LABEL}
              opacity="0.6"
            >
              your sky fills in as you answer
            </text>
          )}
        </svg>

        {/* Legibility scrims — the dust is allowed into the overlay bands, the
            text has to win anyway. Fixed sky hexes for the same reason as above. */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0"
          style={{ height: TOP_BAND + 20, background: 'linear-gradient(to bottom, rgba(28,36,25,0.92), rgba(28,36,25,0))' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{ height: BOTTOM_BAND + 20, background: 'linear-gradient(to top, rgba(28,36,25,0.92), rgba(28,36,25,0))' }}
          aria-hidden="true"
        />

        {/* ── Identity, overlaid ── */}
        <div className="absolute inset-x-0 top-0 px-5 pt-5 sm:px-6 sm:pt-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'rgba(232,238,223,0.14)', border: `1.5px solid ${SKY_DIM}` }}
              aria-hidden="true"
            >
              <span className="font-rounded font-bold text-lg" style={{ color: SKY_TEXT }}>
                {user?.firstName?.charAt(0).toUpperCase() || '?'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-rounded font-semibold text-lg leading-tight truncate" style={{ color: SKY_TEXT }}>
                {user?.firstName || 'you'}
              </p>
              <p className="text-xs truncate" style={{ color: SKY_DIM, opacity: 0.8 }}>
                {user?.username ? `@${user.username}` : ''}
                {user?.username && memberSince ? ' · ' : ''}
                {memberSince ? `since ${memberSince}` : ''}
              </p>
            </div>
          </div>
          {onSignOut && (
            <button
              onClick={onSignOut}
              className="text-xs font-rounded font-semibold opacity-70 hover:opacity-100 transition-opacity flex-shrink-0"
              style={{ color: SKY_DIM }}
            >
              sign out
            </button>
          )}
        </div>

        {/* ── Headline numbers, overlaid ── */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-6 sm:pb-6">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
            <HeroStat value={answers.length} label="reflections" />
            <HeroStat value={dailyStreak?.count ?? 0} label="day streak" />
            <HeroStat
              value={gardensExplored}
              suffix={`/${(gardens || []).length}`}
              label="gardens explored"
            />
          </div>
        </div>
      </div>

      {/* Readout + legend — quiet, on the page rather than on the sky, so the
          sky stays a sky. */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-xs text-sub min-h-[1.25rem]" aria-live="polite">
          {selected
            ? `${selected.label} — ${selected.count} ${selected.count === 1 ? 'answer' : 'answers'}, ${leanWord(selected.lean)}`
            : !sky && answers.length > 0
              ? `${MIN_ANSWERS - answers.length} more ${MIN_ANSWERS - answers.length === 1 ? 'answer' : 'answers'} and your first constellations appear`
              : ''}
        </p>
        {sky && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-sub opacity-70">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: LEAN_FILL.yes }} />
              leans yes
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: LEAN_FILL.no }} />
              leans no
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block w-3 h-0 border-t border-dashed" style={{ borderColor: TENSION }} />
              tension
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className="inline-block w-2 h-2 rounded-full border border-dashed"
                style={{ borderColor: UNCHARTED }}
              />
              uncharted
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
