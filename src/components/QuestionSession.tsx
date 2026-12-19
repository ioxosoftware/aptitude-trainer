import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { getPassageFor, getQuestion } from '../data/bank';
import { TOPIC_LABELS, SKILL_LABELS, type AttemptMode, type Question } from '../data/types';
import { choiceFromKey, useKeys } from '../hooks/useKeys';
import { useStore } from '../store/useStore';
import { ChoiceList } from './ChoiceList';
import { Feedback } from './Feedback';
import { MathText } from './MathText';
import { PassageView } from './PassageView';
import { QuestionTimer } from './QuestionTimer';
import { Button, Card, LinkButton, Pill, pct, secs } from './ui';

export const TARGET_MS = { math: 84_000, reading: 85_000 } as const;

interface Result {
  id: string;
  correct: boolean;
  ms: number;
}

export function QuestionSession({ ids, mode, title }: { ids: string[]; mode: AttemptMode; title: string }) {
  const questions = useMemo(() => ids.map(getQuestion).filter((q): q is Question => !!q), [ids]);
  const recordAttempt = useStore((s) => s.recordAttempt);
  const tagError = useStore((s) => s.tagError);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [stoppedAt, setStoppedAt] = useState<number | undefined>();
  const [attemptAt, setAttemptAt] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [showPassage, setShowPassage] = useState(true);
  const topRef = useRef<HTMLDivElement>(null);

  const q = questions[idx];
  const done = idx >= questions.length;
  const passage = q?.section === 'reading' ? getPassageFor(q.id) : undefined;

  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'start' });
  }, [idx]);

  function check() {
    if (!q || revealed || chosen === null) return;
    const now = Date.now();
    const at = new Date(now).toISOString();
    const correct = chosen === q.answer;
    recordAttempt({ questionId: q.id, correct, chosen, ms: now - startedAt, at, mode });
    setResults((r) => [...r, { id: q.id, correct, ms: now - startedAt }]);
    setAttemptAt(at);
    setStoppedAt(now);
    setRevealed(true);
  }

  function next() {
    setIdx((i) => i + 1);
    setChosen(null);
    setRevealed(false);
    setStoppedAt(undefined);
    setStartedAt(Date.now());
  }

  useKeys((e) => {
    if (done) return;
    const c = choiceFromKey(e.key);
    if (c !== null && !revealed) setChosen(c);
    else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (revealed) next();
      else check();
    }
  });

  if (!questions.length) {
    return (
      <Card>
        <p>No questions match. Try another topic or difficulty.</p>
        <LinkButton to="/practice" className="mt-3" variant="secondary">Back to practice</LinkButton>
      </Card>
    );
  }

  if (done) {
    const correct = results.filter((r) => r.correct).length;
    const avg = results.reduce((s, r) => s + r.ms, 0) / Math.max(1, results.length);
    const misses = results.filter((r) => !r.correct);
    return (
      <div className="space-y-4">
        <Card>
          <h2 className="text-xl font-bold">{title} — done</h2>
          <p className="mt-2 text-3xl font-bold">
            {correct}/{results.length} <span className="text-lg font-medium text-muted-foreground">({pct(correct / Math.max(1, results.length))})</span>
          </p>
          <p className="text-sm text-muted-foreground">Average {secs(avg)} per question (target ~{Math.round(TARGET_MS.math / 1000)}s)</p>
          {misses.length > 0 && <p className="mt-2 text-sm">{misses.length} missed question{misses.length > 1 ? 's were' : ' was'} added to your review queue.</p>}
        </Card>
        <div className="grid grid-cols-2 gap-2">
          <LinkButton to="/practice" variant="secondary">Practice menu</LinkButton>
          <LinkButton to="/">Today</LinkButton>
        </div>
      </div>
    );
  }

  const target = TARGET_MS[q.section];
  const tag = q.section === 'math' ? TOPIC_LABELS[q.topic] : SKILL_LABELS[q.skill];

  const questionBlock = (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          {idx + 1} / {questions.length}
        </span>
        <div className="flex items-center gap-2">
          <Pill tone="blue">{tag}</Pill>
          <QuestionTimer startedAt={startedAt} targetMs={target} stopped={stoppedAt} />
        </div>
      </div>
      <div className="mb-4 text-lg leading-relaxed" data-testid="prompt">
        <MathText text={q.prompt} />
      </div>
      <ChoiceList choices={q.choices} selected={chosen} reveal={revealed ? q.answer : undefined} onSelect={(i) => !revealed && setChosen(i)} disabled={revealed} />
      {revealed && (
        <Feedback key={q.id} question={q} chosen={chosen} onErrorType={(t) => tagError(q.id, attemptAt, t)} />
      )}
      <div className="sticky bottom-20 mt-4 md:bottom-4 lg:static">
        {revealed ? (
          <Button className="w-full shadow-lg" onClick={next}>
            {idx + 1 === questions.length ? 'See results' : 'Next question'} <ArrowRightIcon aria-hidden />
          </Button>
        ) : (
          <Button className="w-full shadow-lg" onClick={check} disabled={chosen === null}>
            Check answer
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div ref={topRef} className="scroll-mt-4">
      {passage ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6">
          <Card className="md:sticky md:top-4 md:max-h-[calc(100vh-2rem)] md:overflow-y-auto lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:p-6">
            <button
              type="button"
              className="mb-2 text-sm font-medium text-foreground md:hidden"
              onClick={() => setShowPassage((s) => !s)}
              aria-expanded={showPassage}
            >
              {showPassage ? 'Hide passage' : 'Show passage'} {showPassage ? <ChevronUpIcon className="inline size-4" aria-hidden /> : <ChevronDownIcon className="inline size-4" aria-hidden />}
            </button>
            <div className={`${showPassage ? 'block' : 'hidden'} max-h-[45vh] overflow-y-auto md:block md:max-h-none`}>
              <PassageView passage={passage} highlight={revealed ? (q as { evidence: string }).evidence : undefined} />
            </div>
          </Card>
          <Card>{questionBlock}</Card>
        </div>
      ) : (
        <Card className="mx-auto max-w-3xl lg:p-6">{questionBlock}</Card>
      )}
      <p className="mx-auto mt-3 hidden max-w-3xl text-center text-xs text-muted-foreground lg:block dark:text-muted-foreground">
        Keys: <kbd className="font-mono">1–4</kbd> / <kbd className="font-mono">A–D</kbd> choose · <kbd className="font-mono">Enter</kbd> check, then next
      </p>
    </div>
  );
}
