import React, { useMemo, useState } from 'react';
import { useCilantro } from '../context/CilantroContext';
import { gardens, questions } from '../data/questions';
import { getQuestionMeta } from '../data/questionMeta';
import {
  topicIndex,
  yourTopicStats,
  closeToClosing,
  filterWall,
  gardenProgress,
} from '../utils/wallData';
import { joinedFromBank } from '../utils/gardenCoverage';
import PageShell from './PageShell';
import Shelf from './wall/Shelf';
import WallSearch from './wall/WallSearch';
import ClosingCard from './wall/ClosingCard';
import GardenTile from './wall/GardenTile';
import TopicTile from './wall/TopicTile';

// Gardens — the discovery wall.
//
// Three shelves, one search field:
//   1. close to closing — gardens already ≥40% explored and not yet finished
//   2. the gardens      — every garden as key art
//   3. explore by topic — the busiest tags in the bank, as a masonry grid
//
// All the arithmetic lives in utils/wallData.js (pure, covered by
// scripts/test-wall-data.mjs); this file only arranges it. Every displayed
// number is derived from the data — no invented streaks, no claimed stances.

// How far into a garden counts as "close to closing" (fraction, inclusive).
const CLOSING_THRESHOLD = 0.4;

// The bank carries 775 distinct tags. The wall is a shop window, not the index,
// so it shows the busiest few.
const TOPIC_LIMIT = 30;

export default function Gardens() {
  const { getGardenCoverage, answers } = useCilantro();
  const [query, setQuery] = useState('');

  // The bank never changes at runtime, so the topic index is computed once.
  const topics = useMemo(
    () => topicIndex(questions, getQuestionMeta).slice(0, TOPIC_LIMIT),
    []
  );

  const stats = useMemo(() => yourTopicStats(answers, getQuestionMeta), [answers]);

  const progressById = useMemo(() => {
    const map = {};
    for (const g of gardens) map[g.id] = gardenProgress(g, getGardenCoverage(g.id));
    return map;
  }, [getGardenCoverage]);

  const closing = useMemo(
    () => closeToClosing(gardens, getGardenCoverage, CLOSING_THRESHOLD),
    [getGardenCoverage]
  );

  // Each garden's reach into the bank, by shared topic tag. Kept separate from
  // progressById: this count is context, never part of a garden's percentage.
  const joinedById = useMemo(() => {
    const map = {};
    for (const g of gardens) map[g.id] = joinedFromBank(g, questions, getQuestionMeta, answers);
    return map;
  }, [answers]);

  // One query, every shelf.
  const filtered = useMemo(() => filterWall(query, gardens, topics), [query, topics]);
  const visibleGardenIds = useMemo(
    () => new Set(filtered.gardens.map((g) => g.id)),
    [filtered]
  );
  const visibleClosing = closing.filter((c) => visibleGardenIds.has(c.garden.id));

  const resultLabel = filtered.active
    ? `${filtered.gardens.length} ${filtered.gardens.length === 1 ? 'garden' : 'gardens'}, ` +
      `${filtered.topics.length} ${filtered.topics.length === 1 ? 'topic' : 'topics'}`
    : '';

  return (
    <PageShell title="gardens" backTo="/" width="wide">
      <p className="text-center text-sub mb-6 retint">
        pick a garden, or follow a topic wherever it leads
      </p>

      <WallSearch value={query} onChange={setQuery} resultLabel={resultLabel} />

      {filtered.empty ? (
        <p className="text-center text-sub retint mt-16 mb-10">
          nothing here matches “{query.trim()}” — try a different word
        </p>
      ) : (
        <>
          {/* ── Shelf 1: the tease. Omitted entirely when empty. ── */}
          {visibleClosing.length > 0 && (
            <Shelf
              title="close to closing"
              note={filtered.active ? null : 'you are already deep in these'}
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleClosing.map((entry, i) => (
                  <ClosingCard key={entry.garden.id} entry={entry} index={i} />
                ))}
              </div>
            </Shelf>
          )}

          {/* ── Shelf 2: every garden, as key art. ── */}
          {filtered.gardens.length > 0 && (
            <Shelf title="the gardens">
              <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
                {filtered.gardens.map((garden, i) => (
                  <GardenTile
                    key={garden.id}
                    garden={garden}
                    progress={progressById[garden.id] || gardenProgress(garden, null)}
                    joined={joinedById[garden.id] || null}
                    index={i}
                  />
                ))}
              </div>
            </Shelf>
          )}

          {/* ── Shelf 3: the masonry topic wall. ──
              CSS multi-column rather than a row-span grid: paired with
              hash-picked tile heights it gives a real Pinterest stagger with no
              grid holes, and it degrades to two honest columns at 375px. */}
          {filtered.topics.length > 0 && (
            <Shelf
              title="explore by topic"
              note={
                filtered.active ? null : `the ${filtered.topics.length} busiest in the bank`
              }
            >
              <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-3">
                {filtered.topics.map((topic, i) => (
                  <TopicTile key={topic.tag} topic={topic} stats={stats[topic.tag]} index={i} />
                ))}
              </div>
            </Shelf>
          )}
        </>
      )}
    </PageShell>
  );
}
