import React from 'react';

// One horizontal band of the wall — a titled section with an optional quiet
// note on the right. Shelves are omitted by the caller when they have nothing
// in them; Shelf itself never invents a header for an empty row.
export default function Shelf({ title, note, children }) {
  return (
    <section className="mt-10 first:mt-8" aria-label={title}>
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <h2 className="text-lg lg:text-xl font-rounded font-bold text-deep retint">{title}</h2>
        {note && <p className="text-xs text-sub retint shrink-0">{note}</p>}
      </div>
      {children}
    </section>
  );
}
