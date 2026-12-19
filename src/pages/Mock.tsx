import { useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { MATH, PASSAGES } from '../data/bank';
import { createMockSession } from '../lib/mockSession';
import { useStore } from '../store/useStore';
import { Button, Card, LinkButton, PageTitle, pct } from '../components/ui';
import { Link } from 'react-router-dom';

export default function Mock() {
  const active = useStore((s) => s.activeMock);
  const mocks = useStore((s) => s.mocks);
  const setActive = useStore((s) => s.setActiveMock);
  const nav = useNavigate();

  return (
    <div className="space-y-4">
      <PageTitle sub="Full test simulation. No solutions until the end.">Mock exam</PageTitle>
      {active ? (
        <Card className="border-warning/50">
          <p className="font-semibold">You have a mock exam in progress.</p>
          <p className="text-sm text-muted-foreground">The clock kept running while you were away.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <LinkButton to="/mock/run">Resume</LinkButton>
            <Button variant="secondary" onClick={() => confirm('Abandon this mock? It will not be scored.') && setActive(null)}>Abandon</Button>
          </div>
        </Card>
      ) : (
        <Card>
          <ol className="space-y-2 text-sm">
            <li><strong>1. Algebra & Functions</strong> — 33 questions, 46:00. No calculator; use scratch paper.</li>
            <li><strong>2. Break</strong> — up to 10 minutes (you can skip it).</li>
            <li><strong>3. Reading Comprehension</strong> — 36 questions on about 6 passages, 51:00.</li>
          </ol>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Move freely and flag questions within a section; you can't go back to math once reading starts.</li>
            <li>Warnings at 10 and 5 minutes; the section submits itself at 0:00.</li>
            <li>No penalty for guessing — answer everything.</li>
            <li>Desktop keys: 1–4 or A–D answer, F flags, ← → move.</li>
          </ul>
          <Button
            className="mt-4 w-full py-4 text-lg"
            onClick={() => {
              setActive(createMockSession(MATH, PASSAGES, mocks, Date.now()));
              nav('/mock/run');
            }}
          >
            Start mock exam
          </Button>
        </Card>
      )}
      {mocks.length > 0 && (
        <Card>
          <h2 className="mb-2 font-bold">History</h2>
          <ul className="divide-y divide-border">
            {[...mocks].reverse().map((m) => (
              <li key={m.id}>
                <Link to={`/mock/results/${m.id}`} className="flex min-h-12 items-center justify-between py-2">
                  <span className="text-sm">{new Date(m.at).toLocaleDateString()}</span>
                  <span className="text-sm">
                    Math <strong>{pct(m.mathCorrect / m.mathTotal)}</strong> · Reading <strong>{pct(m.readingCorrect / m.readingTotal)}</strong> <ChevronRightIcon className="inline size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
