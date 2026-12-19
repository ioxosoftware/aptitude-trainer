import { MathText } from './MathText';
import { CheckIcon, XIcon } from 'lucide-react';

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
        let tone = 'bg-card ring-border hover:ring-ring';
        if (reveal !== undefined) {
          if (i === reveal) tone = 'bg-success/10 ring-success';
          else if (isSel) tone = 'bg-error/10 ring-error';
          else tone = 'bg-card ring-border opacity-70';
        } else if (isSel) tone = 'bg-accent ring-ring ring-2';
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
 isSel ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                }`}
              >
                {'ABCD'[i]}
              </span>
              <MathText text={c} className="flex-1" />
              {reveal !== undefined && i === reveal && <CheckIcon className="size-4 shrink-0 text-success" aria-label="correct answer" />}
              {reveal !== undefined && isSel && i !== reveal && <XIcon className="size-4 shrink-0 text-error" aria-label="your answer, incorrect" />}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
