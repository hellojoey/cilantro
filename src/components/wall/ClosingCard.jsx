import React from 'react';
import { Link } from 'react-router-dom';
import { CARD, LIFT, ENTER, enterDelay } from './wallStyle';

// "close to closing" — a garden the user is already deep into.
//
// Every number here is literal: `percent` and `done`/`total` come from
// wallData.gardenProgress (which counts a rooted garden's root at both ends of
// the ratio). The pull line only appears when it is TRUE — `rootWaiting` means
// this garden actually has a root question and the root is unanswered. Rootless
// gardens get the plain remaining-count instead of a promise about a root.
export default function ClosingCard({ entry, index = 0 }) {
  const { garden, percent, done, total, rootWaiting } = entry;
  const remaining = Math.max(total - done, 0);

  return (
    <Link
      to={`/gardens/${garden.id}`}
      style={enterDelay(index)}
      className={`${CARD} ${LIFT} ${ENTER} block p-4 lg:p-6`}
      aria-label={`${garden.name} — ${percent}% explored, ${done} of ${total} answered`}
    >
      <div className="flex items-start gap-3 lg:gap-4">
        <span
          className="w-12 h-12 lg:w-14 lg:h-14 shrink-0 rounded-2xl grid place-items-center text-2xl lg:text-3xl"
          style={{ backgroundColor: garden.color + '26' }}
          aria-hidden="true"
        >
          {garden.icon}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-rounded font-bold text-ink text-base lg:text-lg leading-tight retint">
            {garden.name}
          </h3>
          <p className="text-[11px] lg:text-xs text-sub leading-snug retint mt-1">
            {garden.description}
          </p>
        </div>
        {/* The headline number. Split across two lines so the reader gets the
            literal claim — "82% explored" — not a bare figure. */}
        <span className="shrink-0 text-right">
          <span className="block text-2xl lg:text-3xl font-rounded font-extrabold text-deep retint tabular-nums leading-none">
            {percent}%
          </span>
          <span className="block text-[10px] uppercase tracking-[0.14em] text-sub font-rounded font-bold retint mt-1">
            explored
          </span>
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div
          className="flex-1 h-2 bg-soft rounded-full overflow-hidden retint"
          role="progressbar"
          aria-valuenow={done}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${garden.name} progress`}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${percent}%`, backgroundColor: garden.color }}
          />
        </div>
        <span className="text-xs text-sub retint tabular-nums shrink-0">
          {done}/{total}
        </span>
      </div>

      <p className="mt-3 text-xs text-sub retint">
        {rootWaiting
          ? 'the root question is waiting'
          : `${remaining} ${remaining === 1 ? 'question' : 'questions'} left`}
      </p>
    </Link>
  );
}
