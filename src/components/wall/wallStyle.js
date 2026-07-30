// Shared presentation vocabulary for the Gardens discovery wall.
//
// PALETTE NOTE (investigated Jul 2026): the generated theme CSS scopes every
// palette family to the ROOT element — `:root[data-palette="x"]` and
// `.dark[data-palette="x"]` (src/theme/palettes.css). Putting `data-palette` on
// an individual tile therefore does NOTHING; there is no attribute-scoped rule
// to match it. So tiles are varied with ACCENT-TOKEN OPACITY instead, which
// re-tints with the rest of the scene for free and keeps every text/background
// pairing inside the palette's own AA-checked range.
//
// Every class here is a literal string so Tailwind's static scan emits it.

// Low-alpha accent washes over bg-card. Capped at /20 so `text-ink` keeps its
// contrast in both light and dark mode (accent is a mid tone in light, a light
// tone in dark, and at these alphas the card underneath still dominates).
export const TINTS = [
  'bg-card',
  'bg-accent/5',
  'bg-accent/10',
  'bg-soft',
  'bg-accent/20',
  'bg-mid/40',
];

// Masonry tile heights — the "different card shapes" of the wall. Used with a
// CSS multi-column container, so height variety is what creates the stagger.
export const TILE_HEIGHTS = [
  'min-h-[88px]',
  'min-h-[112px]',
  'min-h-[136px]',
  'min-h-[164px]',
];

// Topic name scale, also hash-picked, so the wall reads like a poster grid
// rather than a table.
export const TILE_TYPE = ['text-base', 'text-lg', 'text-xl'];

// The chunky card body: ink border + offset shadow, per the Greenhouse idiom.
export const CARD = 'bg-card border-2 border-ink rounded-chunk shadow-chunk-sm retint';

// Hover: the card lifts toward the reader and its shadow deepens. Transform is
// behind motion-safe: so `prefers-reduced-motion` gets the shadow change only.
export const LIFT =
  'transition-[transform,box-shadow] hover:shadow-chunk ' +
  'motion-safe:hover:-translate-x-[2px] motion-safe:hover:-translate-y-[2px]';

// Staggered entrance. `slideUp` is the existing keyframe in src/index.css; the
// arbitrary-animation utility is emitted inside a
// `prefers-reduced-motion: no-preference` media query by the motion-safe:
// variant, so reduced-motion users get no animation AND no fill-mode (the tile
// is simply visible immediately — never stuck at opacity 0).
export const ENTER = 'motion-safe:animate-[slideUp_0.45s_ease-out_both]';

// Cheap, capped stagger — 30ms per tile, never more than half a second, so the
// last tile of a long shelf is not invisible for an awkward beat.
export const enterDelay = (index) => ({ animationDelay: `${Math.min(index * 30, 500)}ms` });
