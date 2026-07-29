// Cilantro — the constellations: layout engine.
//
// Topics are stars, shared questions are constellation lines, live
// self-contradictions are tension lines, barely-answered areas are dim
// uncharted regions. This file is the *engine* only: it takes pre-aggregated
// numbers and returns geometry. It imports nothing — no React, no question
// bank, no app data — so it runs under plain `node` and can be tested headless.
//
// House law: deterministic all the way down. No Math.random, no Date, no
// locale-sensitive comparisons, and no transcendental math (Math.sin/cos are
// not bit-specified across engines; Math.sqrt and Math.imul are). Same input →
// byte-identical output.

// ── Tunables ──
export const MAX_NODES = 14;      // stars we'll draw before the sky gets noisy
const R_MIN = 4;                  // smallest legible star
const R_MAX = 13;                 // largest star before it stops reading as one
const RADIUS_K = 1.9;             // r = clamp(K * sqrt(count), R_MIN, R_MAX)
const EDGE_RATIO = 1.5;           // kinship edges kept, as a multiple of nodes
const MAX_UNCHARTED = 3;

const MARGIN = 8;                 // sky padding, before the star's own radius
const NODE_PAD = 6;               // breathing room between two footprints

// A star is not just a dot: it's a dot with a name under it, and the name is
// usually the wider of the two. Layout reserves the whole footprint, or the
// sky turns into a pile of overlapping words. Advance width is estimated —
// SVG gives us no measuring tape here, and a measured layout would depend on
// the browser's font, which would break determinism.
export const LABEL_CHAR_W = 5.4;  // ≈ 0.49em at 11px in the rounded stack
const LABEL_TOP = 3;              // gap between the star's edge and the cap height
const LABEL_H = 11;               // cap height + descender
export const LABEL_CLEARANCE = LABEL_TOP + LABEL_H; // reserved below every star
export const UNCHARTED_SUFFIX = ' · uncharted';     // the view renders this too

const ITERATIONS = 260;           // fixed — never data-dependent
const REPULSION = 5200;
const SPRING = 0.035;
const SPRING_REST_PAD = 26;
const CENTERING = 0.010;
const STEP = 0.85;
const MAX_DISPLACEMENT = 6;       // per-iteration clamp; keeps the sim tame
const SEPARATION_PASSES = 4;

const UNCHARTED_R = 9;
export const UNCHARTED_CHAR_W = 4.9; // the uncharted label is set at 10px
const UNCHARTED_ITERATIONS = 120;

// Lean thresholds — the same 65/35 the portrait uses.
export const LEAN_YES = 0.65;
export const LEAN_NO = 0.35;

// ── FNV-1a ──
// The house hash (see ShapesBackground.jsx). Used only to seed positions, so a
// collision just means two stars start life in the same spot and the relaxation
// pushes them apart.
export function hashSeed(str) {
  let h = 0x811c9dc5;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// A hash-derived fraction in [0, 1). Integer math only.
const hashUnit = (str) => (hashSeed(str) % 100003) / 100003;

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

// Round to 2dp so the emitted geometry is tidy and free of float tails.
const r2 = (v) => Math.round(v * 100) / 100;

// Byte-comparable string ordering. Deliberately NOT localeCompare — that is
// locale- and ICU-version-dependent, which would make layout drift between
// machines.
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Half-width of a node's footprint: whichever is wider, the star or its name.
const halfWidthOf = (label, r, charW) => Math.max(r, (String(label).length * charW) / 2);

// Clamp that survives an impossible range — a footprint wider than the sky
// gets centered rather than shoved outside it.
const clampRange = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi));

// Push two footprints apart along whichever axis they overlap least. Boxes run
// from the top of the star to the bottom of its label, so this resolves
// star-on-star, label-on-label and star-on-label collisions in one rule.
// `a` and `b` are mutated; both stay inside their own bounds.
function separate(a, b, ba, bb) {
  const ax0 = a.x - ba.hw;
  const ax1 = a.x + ba.hw;
  const bx0 = b.x - bb.hw;
  const bx1 = b.x + bb.hw;
  const overlapX = Math.min(ax1, bx1) - Math.max(ax0, bx0) + NODE_PAD;
  if (overlapX <= 0) return;

  const ay0 = a.y - a.r;
  const ay1 = a.y + a.r + LABEL_CLEARANCE;
  const by0 = b.y - b.r;
  const by1 = b.y + b.r + LABEL_CLEARANCE;
  const overlapY = Math.min(ay1, by1) - Math.max(ay0, by0) + NODE_PAD;
  if (overlapY <= 0) return;

  // Ties resolve by id, never by input order or float noise.
  const idFirst = cmpStr(a.id, b.id) < 0 ? -1 : 1;

  if (overlapX <= overlapY) {
    const dir = a.x < b.x ? -1 : a.x > b.x ? 1 : idFirst;
    const push = overlapX / 2;
    a.x = clampRange(a.x + dir * push, ba.minX, ba.maxX);
    b.x = clampRange(b.x - dir * push, bb.minX, bb.maxX);
  } else {
    const ca = (ay0 + ay1) / 2;
    const cb = (by0 + by1) / 2;
    const dir = ca < cb ? -1 : ca > cb ? 1 : idFirst;
    const push = overlapY / 2;
    a.y = clampRange(a.y + dir * push, ba.minY, ba.maxY);
    b.y = clampRange(b.y - dir * push, bb.minY, bb.maxY);
  }
}

// ── lean ──
// yesRatio is expected to already exclude non-yes/no answers (the adapter
// filters; see constellationData.js). A topic with no yes/no answers at all
// passes null and reads as mixed — silence is not a lean.
export function leanOf(yesRatio) {
  if (typeof yesRatio !== 'number' || !isFinite(yesRatio)) return 'mixed';
  if (yesRatio >= LEAN_YES) return 'yes';
  if (yesRatio <= LEAN_NO) return 'no';
  return 'mixed';
}

// ── radius ──
// Absolute function of count, not of the set — so a star's size means the same
// thing on every sky, and the test can assert monotonicity directly.
export function radiusOf(count) {
  const n = typeof count === 'number' && count > 0 ? count : 0;
  return clamp(RADIUS_K * Math.sqrt(n), R_MIN, R_MAX);
}

// Canonical undirected key, so {a,b} and {b,a} dedupe to one edge.
const edgeKey = (a, b) => (a < b ? `${a}\u0000${b}` : `${b}\u0000${a}`);

// ── buildConstellations ──
// input:
//   topics    [{ id, label, count, yesRatio }]  pre-aggregated, one per topic
//   kinship   [{ a, b, weight }]                topic co-occurrence
//   tensions  [{ a, b, note }]                  live contradictions, most recent first
//   uncharted [{ id, label }]                   up to 3 dim regions
//   width, height                               layout box
// returns { nodes, edges, unchartedNodes }
export function buildConstellations(input = {}) {
  const {
    topics = [],
    kinship = [],
    tensions = [],
    uncharted = [],
    width = 320,
    height = 220,
  } = input || {};

  const W = typeof width === 'number' && width > 0 ? width : 320;
  const H = typeof height === 'number' && height > 0 ? height : 220;

  // ── 1. Pick the stars ──
  // Highest count wins; ties broken by label then id so the same data always
  // produces the same fourteen.
  const valid = (topics || []).filter((t) => t && typeof t.id === 'string' && t.id.length);
  const byId = new Map();
  valid.forEach((t) => {
    // First occurrence of an id wins — a duplicated topic must not double-draw.
    if (!byId.has(t.id)) byId.set(t.id, t);
  });

  const ranked = [...byId.values()].sort((a, b) => {
    const ca = typeof a.count === 'number' ? a.count : 0;
    const cb = typeof b.count === 'number' ? b.count : 0;
    if (cb !== ca) return cb - ca;
    const la = cmpStr(a.label || a.id, b.label || b.id);
    if (la !== 0) return la;
    return cmpStr(a.id, b.id);
  });

  const chosen = new Map();
  ranked.slice(0, MAX_NODES).forEach((t) => chosen.set(t.id, t));

  // ── 2. Tensions come first among the lines ──
  // A tension line with a missing endpoint cannot be drawn, so an endpoint that
  // missed the count cap is promoted back in — but only if it exists in
  // `topics` at all. We never invent a star.
  const keptTensions = [];
  const seenTension = new Set();
  (tensions || []).forEach((t) => {
    if (!t || typeof t.a !== 'string' || typeof t.b !== 'string' || t.a === t.b) return;
    if (!byId.has(t.a) || !byId.has(t.b)) return;
    const key = edgeKey(t.a, t.b);
    if (seenTension.has(key)) return;
    seenTension.add(key);
    if (!chosen.has(t.a)) chosen.set(t.a, byId.get(t.a));
    if (!chosen.has(t.b)) chosen.set(t.b, byId.get(t.b));
    keptTensions.push(t);
  });

  // Stable node order: same ranking rule as the cap, so output order is fixed.
  const nodeSources = [...chosen.values()].sort((a, b) => {
    const ca = typeof a.count === 'number' ? a.count : 0;
    const cb = typeof b.count === 'number' ? b.count : 0;
    if (cb !== ca) return cb - ca;
    const la = cmpStr(a.label || a.id, b.label || b.id);
    if (la !== 0) return la;
    return cmpStr(a.id, b.id);
  });

  const nodes = nodeSources.map((t) => {
    const count = typeof t.count === 'number' && t.count > 0 ? t.count : 0;
    const yesRatio = typeof t.yesRatio === 'number' && isFinite(t.yesRatio) ? t.yesRatio : null;
    return {
      id: t.id,
      label: typeof t.label === 'string' && t.label.length ? t.label : t.id,
      count,
      yesRatio,
      lean: leanOf(yesRatio),
      r: radiusOf(count),
      x: 0,
      y: 0,
    };
  });

  if (!nodes.length) {
    return { nodes: [], edges: [], unchartedNodes: [] };
  }

  const index = new Map();
  nodes.forEach((n, i) => index.set(n.id, i));

  // ── 3. Kinship edges ──
  // Drop anything touching a star that didn't make the sky, dedupe, then keep
  // the strongest ~1.5x node-count of them. Tension pairs are excluded here so
  // a line is never drawn twice in two colors.
  const kinSeen = new Map();
  (kinship || []).forEach((e) => {
    if (!e || typeof e.a !== 'string' || typeof e.b !== 'string' || e.a === e.b) return;
    if (!index.has(e.a) || !index.has(e.b)) return;
    const key = edgeKey(e.a, e.b);
    if (seenTension.has(key)) return;
    const weight = typeof e.weight === 'number' && e.weight > 0 ? e.weight : 0;
    if (weight <= 0) return;
    // Duplicate pairs collapse to the strongest.
    const prev = kinSeen.get(key);
    if (!prev || weight > prev.weight) {
      const [a, b] = e.a < e.b ? [e.a, e.b] : [e.b, e.a];
      kinSeen.set(key, { a, b, weight });
    }
  });

  const kinEdges = [...kinSeen.values()]
    .sort((x, y) => {
      if (y.weight !== x.weight) return y.weight - x.weight;
      const ca = cmpStr(x.a, y.a);
      if (ca !== 0) return ca;
      return cmpStr(x.b, y.b);
    })
    .slice(0, Math.floor(nodes.length * EDGE_RATIO));

  // ── 4. Seed positions from the id hash ──
  // Inside the box, honoring each star's own radius and its label's clearance.
  const bounds = nodes.map((n) => {
    const hw = halfWidthOf(n.label, n.r, LABEL_CHAR_W);
    return {
      hw,
      minX: MARGIN + hw,
      maxX: W - MARGIN - hw,
      minY: MARGIN + n.r,
      maxY: H - MARGIN - n.r - LABEL_CLEARANCE,
    };
  });

  nodes.forEach((n, i) => {
    const b = bounds[i];
    n.x = clampRange(
      b.minX + hashUnit(`${n.id}|x`) * Math.max(0, b.maxX - b.minX),
      b.minX,
      b.maxX
    );
    n.y = clampRange(
      b.minY + hashUnit(`${n.id}|y`) * Math.max(0, b.maxY - b.minY),
      b.minY,
      b.maxY
    );
  });

  // Deterministic non-zero separation for two stars that land on the same point.
  const nudge = (id, salt) => {
    const u = hashUnit(`${id}|${salt}`);
    return u < 0.5 ? -(0.5 + u) : 0.5 + u;
  };

  // ── 5. Force relaxation — a fixed number of iterations, no early exit ──
  const springs = [
    ...kinEdges.map((e) => ({ a: e.a, b: e.b, k: SPRING })),
    // Tension pairs pull a little harder: a disagreement should read as two
    // stars in the same neighborhood, close enough to see the dashed line.
    ...keptTensions.map((t) => ({ a: t.a, b: t.b, k: SPRING * 1.4 })),
  ];

  const cx = W / 2;
  const cy = (H - LABEL_CLEARANCE) / 2;
  const fx = new Float64Array(nodes.length);
  const fy = new Float64Array(nodes.length);

  for (let iter = 0; iter < ITERATIONS; iter++) {
    fx.fill(0);
    fy.fill(0);

    // Repulsion — every pair.
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const ni = nodes[i];
        const nj = nodes[j];
        let dx = ni.x - nj.x;
        let dy = ni.y - nj.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1e-9) {
          dx = nudge(ni.id, 'rx');
          dy = nudge(nj.id, 'ry');
          d2 = dx * dx + dy * dy;
        }
        const d = Math.sqrt(d2);
        const f = REPULSION / d2;
        const ux = dx / d;
        const uy = dy / d;
        fx[i] += ux * f;
        fy[i] += uy * f;
        fx[j] -= ux * f;
        fy[j] -= uy * f;
      }
    }

    // Edge attraction.
    for (let s = 0; s < springs.length; s++) {
      const sp = springs[s];
      const i = index.get(sp.a);
      const j = index.get(sp.b);
      const ni = nodes[i];
      const nj = nodes[j];
      let dx = nj.x - ni.x;
      let dy = nj.y - ni.y;
      let d2 = dx * dx + dy * dy;
      if (d2 < 1e-9) {
        dx = nudge(ni.id, 'sx');
        dy = nudge(nj.id, 'sy');
        d2 = dx * dx + dy * dy;
      }
      const d = Math.sqrt(d2);
      const rest = ni.r + nj.r + SPRING_REST_PAD;
      const f = sp.k * (d - rest);
      const ux = dx / d;
      const uy = dy / d;
      fx[i] += ux * f;
      fy[i] += uy * f;
      fx[j] -= ux * f;
      fy[j] -= uy * f;
    }

    // Centering — keeps the sky a constellation rather than a border.
    for (let i = 0; i < nodes.length; i++) {
      fx[i] += (cx - nodes[i].x) * CENTERING;
      fy[i] += (cy - nodes[i].y) * CENTERING;
    }

    // Integrate with a cooling step, then clamp back into the box.
    const cool = STEP * (1 - iter / ITERATIONS);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const b = bounds[i];
      n.x = clampRange(n.x + clamp(fx[i] * cool, -MAX_DISPLACEMENT, MAX_DISPLACEMENT), b.minX, b.maxX);
      n.y = clampRange(n.y + clamp(fy[i] * cool, -MAX_DISPLACEMENT, MAX_DISPLACEMENT), b.minY, b.maxY);
    }

    // Hard separation — the sim will happily settle with two names on top of
    // each other; this pass won't. Pairs are visited in fixed order.
    for (let pass = 0; pass < SEPARATION_PASSES; pass++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          separate(nodes[i], nodes[j], bounds[i], bounds[j]);
        }
      }
    }
  }

  // ── 6. Uncharted regions ──
  // Placed in the emptiest corner: the corner whose anchor the existing stars
  // crowd least. Emptiness is a fixed 1/(1+d) sum, so it never ties on chance.
  const unchartedList = (uncharted || [])
    .filter((u) => u && typeof u.id === 'string' && u.id.length && !index.has(u.id))
    .slice(0, MAX_UNCHARTED);

  const unchartedNodes = [];
  if (unchartedList.length) {
    // Same footprint rule as the stars, but the rendered name carries the
    // " · uncharted" suffix, so that's what has to fit.
    const uBounds = unchartedList.map((u) => {
      const label = typeof u.label === 'string' && u.label.length ? u.label : u.id;
      const hw = halfWidthOf(label + UNCHARTED_SUFFIX, UNCHARTED_R, UNCHARTED_CHAR_W);
      return {
        hw,
        minX: MARGIN + hw,
        maxX: W - MARGIN - hw,
        minY: MARGIN + UNCHARTED_R,
        maxY: H - MARGIN - UNCHARTED_R - LABEL_CLEARANCE,
      };
    });
    const uMinY = MARGIN + UNCHARTED_R;
    const uMaxY = H - MARGIN - UNCHARTED_R - LABEL_CLEARANCE;
    const widest = uBounds.reduce((m, b) => (b.hw > m ? b.hw : m), UNCHARTED_R);

    // Fixed corner order — the tiebreak, if two corners score identically.
    const corners = [
      { ax: MARGIN + widest, ay: uMaxY },     // bottom-left
      { ax: W - MARGIN - widest, ay: uMaxY }, // bottom-right
      { ax: MARGIN + widest, ay: uMinY },     // top-left
      { ax: W - MARGIN - widest, ay: uMinY }, // top-right
    ];

    let best = 0;
    let bestScore = Infinity;
    corners.forEach((c, ci) => {
      let score = 0;
      nodes.forEach((n) => {
        const dx = n.x - c.ax;
        const dy = n.y - c.ay;
        score += 1 / (1 + Math.sqrt(dx * dx + dy * dy));
      });
      if (score < bestScore) {
        bestScore = score;
        best = ci;
      }
    });

    const corner = corners[best];
    // Stack them away from the corner, into the sky.
    const towardY = corner.ay < H / 2 ? 1 : -1;
    const rowH = UNCHARTED_R * 2 + LABEL_CLEARANCE + NODE_PAD;

    unchartedList.forEach((u, i) => {
      const b = uBounds[i];
      unchartedNodes.push({
        id: u.id,
        label: typeof u.label === 'string' && u.label.length ? u.label : u.id,
        r: UNCHARTED_R,
        x: clampRange(corner.ax, b.minX, b.maxX),
        y: clampRange(corner.ay + towardY * i * rowH, b.minY, b.maxY),
      });
    });

    // Final settle over stars AND uncharted regions together. The stars have
    // to give ground here: an uncharted corner that sits on top of a
    // constellation isn't a region, it's a smudge. Only genuine overlaps move
    // anything, so a settled star field barely shifts. Fixed pair order.
    const all = [...nodes, ...unchartedNodes];
    const allBounds = [...bounds, ...uBounds];
    for (let iter = 0; iter < UNCHARTED_ITERATIONS; iter++) {
      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          separate(all[i], all[j], allBounds[i], allBounds[j]);
        }
      }
    }
  }

  nodes.forEach((n) => {
    n.x = r2(n.x);
    n.y = r2(n.y);
    n.r = r2(n.r);
  });
  unchartedNodes.forEach((u) => {
    u.x = r2(u.x);
    u.y = r2(u.y);
  });

  // ── 7. Emit edges with their geometry ──
  const geom = (a, b) => {
    const na = nodes[index.get(a)];
    const nb = nodes[index.get(b)];
    return {
      x1: na.x,
      y1: na.y,
      x2: nb.x,
      y2: nb.y,
      midX: r2((na.x + nb.x) / 2),
      midY: r2((na.y + nb.y) / 2),
    };
  };

  const edges = [
    ...kinEdges.map((e) => ({ type: 'kinship', a: e.a, b: e.b, weight: e.weight, ...geom(e.a, e.b) })),
    // Tensions last so they paint on top of the kinship web.
    ...keptTensions.map((t) => ({
      type: 'tension',
      a: t.a,
      b: t.b,
      note: typeof t.note === 'string' ? t.note : '',
      ...geom(t.a, t.b),
    })),
  ];

  return { nodes, edges, unchartedNodes };
}

export default buildConstellations;
