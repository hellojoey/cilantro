import React from 'react';
import { Link } from 'react-router-dom';
import { CARD, LIFT, ENTER, enterDelay, TINTS, TILE_HEIGHTS, TILE_TYPE } from './wallStyle';
import { hashPick } from '../../utils/wallData';

// One topic on the wall. Size, type scale and tint are all picked by FNV hash of
// the tag name (never Math.random), so the wall looks composed rather than
// uniform and looks the SAME on every visit.
//
// Truthfulness: `bankCount` is the number of distinct bank questions carrying
// this tag. The "you" line only renders when the user has actually answered
// something here, and the lean clause only when wallData.yourTopicStats found a
// strict yes/no majority — a tie, or reflections only, says nothing.
export default function TopicTile({ topic, stats, index = 0 }) {
  const { tag, bankCount } = topic;
  // Three independent hashes off the same tag. The salts were chosen by
  // measuring the bucket spread over the wall's real top-30 tags, so the shelf
  // gets an even mix of sizes rather than one dominant shape.
  const tint = TINTS[hashPick(`c:${tag}`, TINTS.length)];
  const height = TILE_HEIGHTS[hashPick(tag, TILE_HEIGHTS.length)];
  const type = TILE_TYPE[hashPick(`type:${tag}`, TILE_TYPE.length)];
  const answered = stats ? stats.answered : 0;
  const lean = stats ? stats.lean : null;

  const yourLine =
    answered > 0
      ? `you: ${answered} answered${lean ? ` · leaning ${lean}` : ''}`
      : null;

  return (
    <Link
      to={`/explore/${encodeURIComponent(tag)}`}
      style={enterDelay(index)}
      className={`${CARD} ${LIFT} ${ENTER} ${tint} ${height}
                  break-inside-avoid mb-3 flex flex-col justify-between p-4`}
      aria-label={
        yourLine
          ? `Explore the ${tag} topic — ${bankCount} questions, ${yourLine}`
          : `Explore the ${tag} topic — ${bankCount} questions`
      }
    >
      <h3 className={`${type} font-rounded font-bold text-ink leading-tight retint break-words`}>
        <span className="text-deep retint">#</span>
        {tag}
      </h3>
      <div className="mt-3">
        <p className="text-xs text-sub retint tabular-nums">
          {bankCount} {bankCount === 1 ? 'question' : 'questions'}
        </p>
        {yourLine && (
          <p className="text-xs font-rounded font-semibold text-deep retint mt-0.5 tabular-nums">
            {yourLine}
          </p>
        )}
      </div>
    </Link>
  );
}
