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
      <p className={`text-lg font-bold ${correct ? 'text-success' : 'text-error'}`}>
        {correct ? 'Correct!' : chosen === null ? `Time's up — the answer is ${'ABCD'[question.answer]}` : `Not quite — the answer is ${'ABCD'[question.answer]}`}
      </p>
      <div className="rounded-xl bg-muted p-3 leading-relaxed">
        <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {question.section === 'math' ? 'Worked solution' : 'Why'}
        </h3>
        <MathText text={question.section === 'math' ? question.solution : question.explanation} />
      </div>
      {question.section === 'math' && question.speedTip && (
        <div className="rounded-xl bg-warning/10 p-3 leading-relaxed">
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-warning">Speed tip</h3>
          <MathText text={question.speedTip} />
        </div>
      )}
      {!correct && onErrorType && (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">What went wrong? (optional)</p>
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
 tagged === t ? 'bg-primary text-primary-foreground ring-ring' : 'ring-border'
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
        className="text-sm text-muted-foreground underline decoration-dotted disabled:cursor-not-allowed"
      >
        Explain differently (coming later)
      </button>
    </section>
  );
}

export { ERROR_LABELS };
