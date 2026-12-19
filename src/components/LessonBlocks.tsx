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
    <div className="rounded-xl border-2 border-dashed border-blue-300 p-3 dark:border-blue-800">
      <p className="mb-1 text-xs font-bold tracking-wide text-blue-700 uppercase dark:text-blue-300">Try it</p>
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
        <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 dark:border-slate-700" aria-live="polite">
          {mc && (
            <p className={`font-bold ${chosen === mc.correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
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
            className="text-sm text-slate-600 underline dark:text-slate-400"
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
            className="mt-3 min-h-11 w-full rounded-lg bg-blue-50 font-semibold text-blue-800 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-200"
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
              <div key={i} className="rounded-xl bg-amber-50 p-3 dark:bg-amber-950/40">
                <MathText text={b.text} />
              </div>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-slate-300 dark:border-slate-600">
                      {b.head.map((h, j) => <th key={j} className="px-2 py-1.5 font-semibold"><MathText text={h} /></th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-slate-200 dark:border-slate-800">
                        {r.map((c, k) => <td key={k} className="px-2 py-1.5 align-top"><MathText text={c} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'example':
            return (
              <div key={i} className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                <p className="mb-2 font-semibold">
                  <span className="mr-1 text-xs font-bold tracking-wide text-slate-600 uppercase dark:text-slate-400">Example</span>{' '}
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
