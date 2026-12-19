import katex from 'katex';
import { useMemo, useState } from 'react';
import type { Block } from '../lib/lessons/parse';
import { MathText } from './MathText';
import { ChoiceList } from './ChoiceList';
import { tryChoices } from '../lib/lessons/tryChoices';

function DisplayMath({ tex }: { tex: string }) {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: false, displayMode: true }), [tex]);
  return <div className="my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
}

function TryIt({ block }: { block: Extract<Block, { type: 'try' }> }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const mc = useMemo(() => tryChoices(block), [block]);
  const answered = mc ? chosen !== null : open;
  return (
    <div className="rounded-xl border-2 border-dashed border-border p-3">
      <p className="mb-1 text-xs font-bold tracking-wide text-foreground uppercase">Try it</p>
      <MathText text={block.prompt} className="block text-lg" />
      {(mc ? mc.rest : block.body).length > 0 && (
        <div className="mt-2">
          <LessonBlocks blocks={mc ? mc.rest : block.body} />
        </div>
      )}
      {mc && (
        <div className="mt-3">
          <ChoiceList choices={mc.choices} selected={chosen} reveal={chosen !== null ? mc.correct : undefined} onSelect={(i) => chosen === null && setChosen(i)} disabled={chosen !== null} />
        </div>
      )}
      {answered ? (
        <div className="mt-3 space-y-2 border-t border-border pt-3" aria-live="polite">
          {mc && (
            <p className={`font-bold ${chosen === mc.correct ? 'text-success' : 'text-error'}`}>
              {chosen === mc.correct ? 'Correct!' : `Not quite. The answer is ${'ABCD'[mc.correct]}.`}
            </p>
          )}
          {!mc && (
            <p className="font-semibold">
              Answer: <MathText text={block.answer} />
            </p>
          )}
          <LessonBlocks blocks={block.blocks} />
          <button
            type="button"
            className="text-sm text-muted-foreground underline dark:text-muted-foreground"
            onClick={() => {
              setOpen(false);
              setChosen(null);
            }}
          >
            {mc ? 'Try again' : 'Hide answer'}
          </button>
        </div>
      ) : (
        !mc && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-3 min-h-11 w-full rounded-lg bg-accent font-semibold text-foreground hover:bg-accent"
          >
            Work it out, then show answer
          </button>
        )
      )}
    </div>
  );
}

export function LessonBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-3 leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}><MathText text={b.text} /></p>;
          case 'ul':
            return (
              <ul key={i} className="list-disc space-y-1 pl-6">
                {b.items.map((t, j) => <li key={j}><MathText text={t} /></li>)}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i} className="list-decimal space-y-1 pl-6">
                {b.items.map((t, j) => <li key={j}><MathText text={t} /></li>)}
              </ol>
            );
          case 'math':
            return <DisplayMath key={i} tex={b.tex} />;
          case 'tip':
            return (
              <div key={i} className="rounded-xl bg-warning/10 p-3">
                <MathText text={b.text} />
              </div>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      {b.head.map((h, j) => <th key={j} className="px-2 py-1.5 font-semibold"><MathText text={h} /></th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-border">
                        {r.map((c, k) => <td key={k} className="px-2 py-1.5 align-top"><MathText text={c} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'example':
            return (
              <div key={i} className="rounded-xl bg-muted p-3">
                <p className="mb-2 font-semibold">
                  <span className="mr-1 text-xs font-bold tracking-wide text-muted-foreground uppercase dark:text-muted-foreground">Example</span>{' '}
                  <MathText text={b.title} />
                </p>
                <LessonBlocks blocks={b.blocks} />
              </div>
            );
          case 'try':
            return <TryIt key={i} block={b} />;
        }
      })}
    </div>
  );
}
