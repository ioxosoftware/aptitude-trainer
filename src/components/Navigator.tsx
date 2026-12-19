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
              i === current ? 'ring-2 ring-blue-600' : 'ring-slate-300 dark:ring-slate-700'
            } ${answered ? 'bg-blue-700 text-white' : 'bg-white dark:bg-slate-900'}`}
          >
            {i + 1}
            {isFlag && <span className="absolute -top-1 -right-1 text-xs" aria-hidden>🚩</span>}
          </button>
        );
      })}
    </div>
  );
}
