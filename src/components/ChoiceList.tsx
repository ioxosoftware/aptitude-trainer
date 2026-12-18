import { MathText } from './MathText';

interface Props {
  choices: readonly string[];
  selected: number | null;
  /** When set, shows right/wrong colouring for this answer key. */
  reveal?: number;
  onSelect: (i: number) => void;
  disabled?: boolean;
}

export function ChoiceList({ choices, selected, reveal, onSelect, disabled }: Props) {
  return (
    <ol className="grid gap-2" aria-label="Answer choices">
      {choices.map((c, i) => {
        const isSel = selected === i;
        let tone = 'bg-white ring-slate-300 hover:ring-blue-500 dark:bg-slate-900 dark:ring-slate-700';
        if (reveal !== undefined) {
          if (i === reveal) tone = 'bg-green-50 ring-green-600 dark:bg-green-950 dark:ring-green-500';
          else if (isSel) tone = 'bg-red-50 ring-red-600 dark:bg-red-950 dark:ring-red-500';
          else tone = 'bg-white ring-slate-200 opacity-70 dark:bg-slate-900 dark:ring-slate-800';
        } else if (isSel) tone = 'bg-blue-50 ring-blue-600 ring-2 dark:bg-blue-950 dark:ring-blue-400';
        return (
          <li key={i}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelect(i)}
              aria-pressed={isSel}
              className={`flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-2 text-left ring-1 transition ${tone}`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isSel ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {'ABCD'[i]}
              </span>
              <MathText text={c} className="flex-1" />
              {reveal !== undefined && i === reveal && <span aria-label="correct answer">✓</span>}
              {reveal !== undefined && isSel && i !== reveal && <span aria-label="your answer, incorrect">✗</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
