import { useMemo, useState } from 'react';
import { dueCards } from '../lib/leitner';
import { useStore } from '../store/useStore';
import { getPassageFor } from '../data/bank';
import { QuestionSession } from '../components/QuestionSession';
import { Button, Card, LinkButton, PageTitle } from '../components/ui';
import { errorTally } from '../lib/stats';
import { ERROR_LABELS } from '../components/Feedback';

export default function Review() {
  const reviews = useStore((s) => s.reviews);
  const attempts = useStore((s) => s.attempts);
  const [started, setStarted] = useState<string[] | null>(null);
  const due = useMemo(() => {
    // Group reading questions by passage so the passage is read once.
    const cards = dueCards(reviews, new Date());
    return cards.map((c) => c.questionId).sort((a, b) => (getPassageFor(a)?.id ?? '').localeCompare(getPassageFor(b)?.id ?? ''));
  }, [reviews]);
  const active = Object.values(reviews).filter((c) => !c.retired);
  const retired = Object.values(reviews).filter((c) => c.retired).length;
  const tally = errorTally(attempts);

  if (started) return <QuestionSession ids={started} mode="review" title="Review" />;

  return (
    <div className="space-y-4">
      <PageTitle sub="Missed questions come back after 1, 3, 7 and 14 days. Two correct in a row at 14 days retires them.">Review my misses</PageTitle>
      <Card>
        <p className="text-3xl font-bold">{due.length}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">due today · {active.length} in the queue · {retired} retired</p>
        <Button className="mt-4 w-full" disabled={!due.length} onClick={() => setStarted(due.slice(0, 30))}>
          {due.length ? `Review ${Math.min(30, due.length)} now` : 'Nothing due — nice!'}
        </Button>
      </Card>
      {tally.length > 0 && (
        <Card>
          <h2 className="mb-2 font-bold">Your mistake patterns</h2>
          <p className="mb-3 text-sm">
            You make <strong>{ERROR_LABELS[tally[0].type].toLowerCase()}</strong> mistakes {Math.round(tally[0].share * 100)}% of the time you tag a miss.
          </p>
          <ul className="space-y-1 text-sm">
            {tally.map((t) => (
              <li key={t.type} className="flex items-center gap-2">
                <span className="w-32 shrink-0">{ERROR_LABELS[t.type]}</span>
                <span className="h-3 rounded bg-blue-600" style={{ width: `${Math.max(4, t.share * 100)}%` }} />
                <span className="text-slate-500">{t.count}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <LinkButton to="/practice" variant="secondary" className="w-full">Back to practice</LinkButton>
    </div>
  );
}
