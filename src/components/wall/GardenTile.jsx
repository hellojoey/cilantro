import React from 'react';
import { Link } from 'react-router-dom';
import { CARD, LIFT, ENTER, enterDelay, TINTS } from './wallStyle';
import { hashPick } from '../../utils/wallData';
import { joinedLabel } from '../../utils/gardenCoverage';

// A garden as key art — the streaming-service hero tile.
//
// The "art" is built from what the garden already carries: its emoji icon (once
// big and legible in the corner, once oversized and washed out as a background
// plate) plus its identity color on the icon chip and progress fill. The tile
// body itself is tinted with an accent-token wash picked by FNV hash of the
// garden id, because palette families are root-scoped and cannot be applied
// per-tile (see wallStyle.js).
//
// Coverage is shown only once the garden is started, and the percent comes
// straight from wallData.gardenProgress — no rounding into a false 100%.
//
// `joined` (optional) is the tag-join into the question bank. It is shown as a
// separate, quieter line BELOW the progress copy on purpose: those questions are
// the garden's territory, not part of the arc the percent measures.
export default function GardenTile({ garden, progress, joined = null, index = 0 }) {
  const tint = TINTS[hashPick(`garden:${garden.id}`, TINTS.length)];
  const { percent, done, total, started, complete } = progress;
  const joinedLine = joinedLabel(joined, { short: true });

  return (
    <Link
      to={`/gardens/${garden.id}`}
      style={enterDelay(index)}
      className={`${CARD} ${LIFT} ${ENTER} ${tint} relative overflow-hidden
                  flex flex-col p-4 lg:p-5 min-h-[188px] lg:min-h-[232px]`}
      aria-label={
        started
          ? `Explore the ${garden.name} garden — ${percent}% explored`
          : `Explore the ${garden.name} garden`
      }
    >
      {/* Oversized ghost icon: the tile's "cover art". Purely decorative. */}
      <span
        className="absolute -right-4 -bottom-6 text-[5.5rem] lg:text-[9rem] leading-none
                   opacity-[0.09] select-none pointer-events-none"
        aria-hidden="true"
      >
        {garden.icon}
      </span>

      <span
        className="w-11 h-11 lg:w-12 lg:h-12 rounded-2xl grid place-items-center text-2xl shrink-0 relative"
        style={{ backgroundColor: garden.color + '26' }}
        aria-hidden="true"
      >
        {garden.icon}
      </span>

      <h3 className="mt-3 font-rounded font-bold text-ink text-lg lg:text-2xl leading-tight retint relative">
        {garden.name}
      </h3>
      <p className="mt-1.5 text-[11px] lg:text-sm text-sub leading-snug retint relative">
        {garden.description}
      </p>

      <div className="mt-auto pt-4 relative">
        {started ? (
          <>
            <div
              className="h-1.5 bg-soft rounded-full overflow-hidden retint"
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
            <p className="mt-2 text-xs font-rounded font-semibold text-deep retint tabular-nums">
              {complete ? `finished · ${done}/${total}` : `${percent}% explored`}
            </p>
          </>
        ) : (
          <p className="text-xs font-rounded font-semibold text-deep retint">
            {total > 0 ? `${total} to explore` : 'open the garden'}
          </p>
        )}
        {joinedLine && (
          <p className="mt-1 text-[10px] leading-snug text-sub opacity-70 retint tabular-nums">
            {joinedLine}
          </p>
        )}
      </div>
    </Link>
  );
}
