import { FlagIcon } from 'lucide-react';

interface Props {
  ids: string[];
  current: number;
  answers: Record<string, number | null>;
  flagged: string[];
  onJump: (i: number) => void;
  /** Tailwind grid-cols class override, e.g. for a narrow sidebar */
  columns?: string;
}

export function Navigator({ ids, current, answers, flagged, onJump, columns }: Props) {
  return (
    <div className={`grid gap-1.5 ${columns ?? 'grid-cols-6 sm:grid-cols-9 md:grid-cols-11'}`} role="list" aria-label="Question navigator">
      {ids.map((id, i) => {
        const answered = answers[id] != null;
        const isFlag = flagged.includes(id);
        return (
          <button
            key={id}
            type="button"
            role="listitem"
            onClick={() => onJump(i)}
            aria-current={i === current}
            aria-label={`Question ${i + 1}${answered ? ', answered' : ', unanswered'}${isFlag ? ', flagged' : ''}`}
            className={`relative h-11 rounded-lg text-sm font-semibold ring-1 ${
 i === current ? 'ring-2 ring-ring' : 'ring-border'
            } ${answered ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
          >
            {i + 1}
            {isFlag && <FlagIcon className="absolute -top-1.5 -right-1.5 size-3.5 fill-warning text-warning" aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}
