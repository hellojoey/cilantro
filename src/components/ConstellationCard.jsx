import React, { useMemo, useState } from 'react';
import { useCilantro } from '../context/CilantroContext';
import { hashSeed, UNCHARTED_SUFFIX } from '../utils/constellations';
import { buildConstellationSky } from '../utils/constellationData';

// Your constellations — a night-sky map of your inner life.
//
// Topics are stars, sized by how often you've reflected on them and colored by
// which way you lean. Lines between them are questions that carry both topics.
// A dashed warm line is a live tension: two of your current answers disagreeing.
// Dim dashed outlines are areas the bank asks about a lot and you've barely
// touched. One pin, at most, for the most recent tension — and the pin's text
// is the curated note, word for word.
//
// The sky is a fixed dark palette (it is a sky, not a card surface), so these
// hexes are deliberately literal rather than palette tokens. Everything around
// the SVG uses the Greenhouse tokens.

const MIN_ANSWERS = 10;   // below this there is no sky worth drawing

// Layout box handed to the engine. The pin, when there is one, lives in a band
// below it, so a pin can never sit on top of a star.
const W = 320;
const STAR_H = 250;

const SKY = '#1C2419';
const DOT = '#3E5A32';
const LEAN_FILL = { yes: '#7BA05B', no: '#C98A4B', mixed: '#A8B89A' };
const LABEL = '#C9D3BC';
const KINSHIP = '#3E5A32';
const TENSION = '#D8896B';
const UNCHARTED = '#6B7A62';
const PIN_BG = '#FBFAF2';
const PIN_BORDER = '#2C2C2A';
const PIN_EYEBROW = '#8A8878';
const PIN_TEXT = '#44443F';
const PIN_LEADER = '#E8E4D2';

const PIN_W = 190;
const PIN_PAD = 9;
const PIN_LINE_H = 13;
const PIN_WRAP = 30;      // characters per line at 11px in this box
const PIN_GAP = 10;       // between the star field and the pin band

// ── Faint background stars ──
// Hash-seeded, so the same sky always has the same dust. Purely decorative:
// these carry no data and are aria-hidden.
function backgroundDots(height) {
  const dots = [];
  const n = 34;
  for (let i = 0; i < n; i++) {
    const hx = hashSeed(`dust-x-${i}`);
    const hy = hashSeed(`dust-y-${i}`);
    const hr = hashSeed(`dust-r-${i}`);
    dots.push({
      x: Math.round(((hx % 10007) / 10007) * (W - 8) * 100) / 100 + 4,
      y: Math.round(((hy % 10009) / 10009) * (height - 8) * 100) / 100 + 4,
      r: 0.5 + ((hr % 7) / 7) * 0.7,
      o: 0.22 + ((hr % 11) / 11) * 0.3,
    });
  }
  return dots;
}

// Greedy word wrap on a character budget. Deterministic, and it never drops or
// rewrites a word — the curated note has to survive intact.
function wrapText(text, maxChars) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    if (!line.length) line = word;
    else if (line.length + 1 + word.length <= maxChars) line = `${line} ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  });
  if (line.length) lines.push(line);
  return lines;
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

export default function ConstellationCard() {
  const { answers } = useCilantro();
  const [selectedId, setSelectedId] = useState(null);

  // The card must never take Profile down with it. A bad answer row, a bank
  // change, anything — fall back to the empty sky.
  const sky = useMemo(() => {
    try {
      if (!Array.isArray(answers) || answers.length < MIN_ANSWERS) return null;
      const built = buildConstellationSky(answers, { width: W, height: STAR_H });
      return built && built.nodes.length ? built : null;
    } catch {
      return null;
    }
  }, [answers]);

  const nodes = sky?.nodes || [];
  const edges = sky?.edges || [];
  const unchartedNodes = sky?.unchartedNodes || [];

  // One pin, at most: the most recent tension. Adapter order is recency order,
  // and the engine emits tensions in that order.
  const pinEdge = edges.find((e) => e.type === 'tension' && e.note) || null;
  const pinLines = pinEdge ? wrapText(pinEdge.note, PIN_WRAP) : [];
  const pinH = pinEdge ? PIN_PAD * 2 + 11 + 5 + pinLines.length * PIN_LINE_H : 0;
  const pinY = STAR_H + PIN_GAP;
  const pinX = Math.min(Math.max((pinEdge?.midX ?? W / 2) - PIN_W / 2, 8), W - PIN_W - 8);
  const H = pinEdge ? pinY + pinH + 8 : STAR_H;

  const dots = useMemo(() => backgroundDots(H), [H]);

  const selected = nodes.find((n) => n.id === selectedId) || null;

  // ── Empty sky ──
  if (!sky) {
    return (
      <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6 mb-6">
        <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">
          your constellations
        </h3>
        <svg
          viewBox={`0 0 ${W} ${STAR_H}`}
          width="100%"
          className="block rounded-[14px] font-rounded"
          role="img"
          aria-label="An empty night sky. Your constellations fill in as you answer."
        >
          <rect x="0" y="0" width={W} height={STAR_H} rx="14" fill={SKY} />
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={DOT} opacity={d.o} />
          ))}
          <text
            x={W / 2}
            y={STAR_H / 2}
            textAnchor="middle"
            fontSize="12"
            fill={LABEL}
            opacity="0.6"
          >
            your sky fills in as you answer
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-card border-2 border-ink rounded-chunk shadow-chunk retint p-6 mb-6">
      <h3 className="text-xs text-sub font-rounded font-semibold uppercase tracking-wide mb-4">
        your constellations
      </h3>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        className="block rounded-[14px] font-rounded"
        aria-label="A map of your topics as stars, with lines between the ones your questions share."
      >
        <style>{DRIFT_CSS}</style>

        {/* Sky. Clicking it clears the readout. */}
        <rect
          x="0"
          y="0"
          width={W}
          height={H}
          rx="14"
          fill={SKY}
          onClick={() => setSelectedId(null)}
        />
        {dots.map((d, i) => (
          <circle key={`dust-${i}`} cx={d.x} cy={d.y} r={d.r} fill={DOT} opacity={d.o} aria-hidden="true" />
        ))}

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

        {/* Cilantro noticed — one pin, the most recent tension, verbatim. */}
        {pinEdge && (
          <g>
            <line
              x1={pinEdge.midX}
              y1={pinEdge.midY}
              x2={Math.min(Math.max(pinEdge.midX, pinX + 12), pinX + PIN_W - 12)}
              y2={pinY}
              stroke={PIN_LEADER}
              strokeWidth="0.8"
              opacity="0.75"
              aria-hidden="true"
            />
            <rect
              x={pinX}
              y={pinY}
              width={PIN_W}
              height={pinH}
              rx="8"
              fill={PIN_BG}
              stroke={PIN_BORDER}
              strokeWidth="1.5"
            />
            <text
              x={pinX + PIN_PAD}
              y={pinY + PIN_PAD + 8}
              fontSize="9.5"
              fill={PIN_EYEBROW}
              letterSpacing="0.6"
              fontWeight="600"
            >
              CILANTRO NOTICED
            </text>
            {pinLines.map((line, i) => (
              <text
                key={i}
                x={pinX + PIN_PAD}
                y={pinY + PIN_PAD + 8 + 5 + (i + 1) * PIN_LINE_H - 3}
                fontSize="11"
                fill={PIN_TEXT}
              >
                {line}
              </text>
            ))}
          </g>
        )}
      </svg>

      {/* Readout — what one star actually holds. */}
      <p className="mt-3 text-xs text-sub min-h-[1.25rem]" aria-live="polite">
        {selected
          ? `${selected.label} — ${selected.count} ${selected.count === 1 ? 'answer' : 'answers'}, ${leanWord(selected.lean)}`
          : ''}
      </p>

      {/* Legend */}
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-sub opacity-70">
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
    </div>
  );
}
