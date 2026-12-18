import { useState } from 'react';
import { ERROR_TYPES, type ErrorType, type Question } from '../data/types';
import { noopTutor } from '../lib/tutor';
import { MathText } from './MathText';

const ERROR_LABELS: Record<ErrorType, string> = {
  setup: 'Set it up wrong',
  arithmetic: 'Arithmetic slip',
  sign: 'Sign error',
  factoring: 'Factoring',
  misread: 'Misread it',
  timing: 'Ran out of time',
  guess: 'Guessed',
};

interface Props {
  question: Question;
  chosen: number | null;
  onErrorType?: (t: ErrorType) => void;
}

export function Feedback({ question, chosen, onErrorType }: Props) {
  const correct = chosen === question.answer;
  const [tagged, setTagged] = useState<ErrorType | null>(null);
  const errorTypes = question.section === 'reading' ? (['misread', 'timing', 'guess'] as ErrorType[]) : ERROR_TYPES;
  return (
    <section aria-live="polite" className="mt-4 space-y-3">
      <p className={`text-lg font-bold ${correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
        {correct ? 'Correct!' : chosen === null ? `Time's up — the answer is ${'ABCD'[question.answer]}` : `Not quite — the answer is ${'ABCD'[question.answer]}`}
      </p>
      <div className="rounded-xl bg-slate-100 p-3 leading-relaxed dark:bg-slate-800">
        <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          {question.section === 'math' ? 'Worked solution' : 'Why'}
        </h3>
        <MathText text={question.section === 'math' ? question.solution : question.explanation} />
      </div>
      {question.section === 'math' && question.speedTip && (
        <div className="rounded-xl bg-amber-50 p-3 leading-relaxed dark:bg-amber-950/40">
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">Speed tip</h3>
          <MathText text={question.speedTip} />
        </div>
      )}
      {!correct && onErrorType && (
        <div>
          <p className="mb-2 text-sm text-slate-600 dark:text-slate-400">What went wrong? (optional)</p>
          <div className="flex flex-wrap gap-2">
            {errorTypes.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTagged(t);
                  onErrorType(t);
                }}
                aria-pressed={tagged === t}
                className={`min-h-10 rounded-full px-3 text-sm ring-1 ${
                  tagged === t ? 'bg-blue-700 text-white ring-blue-700' : 'ring-slate-300 dark:ring-slate-700'
                }`}
              >
                {ERROR_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        disabled={!noopTutor.available}
        title="AI tutor coming in a later version"
        className="text-sm text-slate-400 underline decoration-dotted disabled:cursor-not-allowed"
      >
        Explain differently (coming later)
      </button>
    </section>
  );
}

export { ERROR_LABELS };
