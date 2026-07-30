import React from 'react';

// The one search field at the top of the wall. Filters every shelf live —
// gardens by name/description, topics by tag name (see utils/wallData
// filterWall). Controlled by Gardens; no internal state, no debounce (the
// filtered sets are a few hundred items at most).
export default function WallSearch({ value, onChange, resultLabel }) {
  return (
    <div className="relative">
      <label htmlFor="wall-search" className="sr-only">
        Search gardens and topics
      </label>
      <span
        className="absolute left-4 top-1/2 -translate-y-1/2 text-sub retint pointer-events-none"
        aria-hidden="true"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-5.2-5.2M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </span>
      {/* The global :focus-visible outline in index.css is this field's focus
          indicator — deliberately not suppressed. */}
      <input
        id="wall-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="search values, questions, topics…"
        autoComplete="off"
        className="w-full bg-card border-2 border-ink rounded-chunk shadow-chunk-sm retint
                   pl-12 pr-4 py-3.5 text-ink placeholder:text-sub font-rounded"
      />
      {/* Live region so the result count reaches screen readers as you type. */}
      <p className="sr-only" role="status" aria-live="polite">
        {resultLabel}
      </p>
    </div>
  );
}
