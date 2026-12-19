import { Fragment } from 'react';
import type { Passage } from '../data/types';

/** Shows a passage with numbered paragraphs; optionally highlights the evidence substring. */
export function PassageView({ passage, highlight }: { passage: Passage; highlight?: string }) {
  const paragraphs = passage.text.split(/\n\n+/);
  return (
    <article className="space-y-3 leading-relaxed" aria-label={`Passage: ${passage.title}`}>
      <h2 className="text-lg font-bold">{passage.title}</h2>
      {paragraphs.map((para, i) => {
        const idx = highlight ? para.indexOf(highlight) : -1;
        return (
          <p key={i} className="flex gap-2">
            <span className="mt-0.5 shrink-0 text-xs font-semibold text-muted-foreground" aria-hidden>
              {i + 1}
            </span>
            <span>
              {idx >= 0 ? (
                <Fragment>
                  {para.slice(0, idx)}
                  <mark className="evidence" ref={(el) => el?.scrollIntoView({ block: 'center', behavior: 'smooth' })}>
                    {highlight}
                  </mark>
                  {para.slice(idx + highlight!.length)}
                </Fragment>
              ) : (
                para
              )}
            </span>
          </p>
        );
      })}
    </article>
  );
}
