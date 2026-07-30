import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useVibeTheme } from '../theme/useVibeTheme';

// The shared page frame. Width tiers:
//   narrow — 24rem, the focused single-column feel (question flows keep this)
//   wide   — 80rem, the desktop-scale surfaces (Gardens wall, Profile sheet)
// Screens that show a question keep their own vibe tinting and do NOT use the
// shell; everything here resets to the home-base palette.
const WIDTHS = {
  narrow: 'max-w-sm',
  wide: 'max-w-7xl',
};

export default function PageShell({ title, backTo = '/', width = 'narrow', actions = null, children }) {
  const navigate = useNavigate();
  useVibeTheme();
  const cap = WIDTHS[width] || WIDTHS.narrow;
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <header className="pt-8 pb-4 px-6">
        <div className={`${cap} mx-auto w-full flex justify-between items-center`}>
          <button
            onClick={() => navigate(backTo)}
            className="text-sub hover:text-ink transition-colors text-sm font-rounded font-semibold"
            aria-label="Go back"
          >
            ← back
          </button>
          <h1 className="text-2xl font-rounded font-semibold tracking-wide text-deep">{title}</h1>
          <div className="w-12 flex justify-end">{actions || <span aria-hidden="true" />}</div>
        </div>
      </header>
      <main className="flex-1 px-6 pb-8 overflow-auto">
        <div className={`${cap} mx-auto w-full`}>{children}</div>
      </main>
    </div>
  );
}
