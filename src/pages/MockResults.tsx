import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPassageFor, getQuestion } from '../data/bank';
import { TOPIC_LABELS, SKILL_LABELS, type Question } from '../data/types';
import { useStore } from '../store/useStore';
import { MathText } from '../components/MathText';
import { ChoiceList } from '../components/ChoiceList';
import { PassageView } from '../components/PassageView';
import { Card, LinkButton, PageTitle, pct, secs } from '../components/ui';
import { formatClock } from '../lib/dates';

function Breakdown({ ids, answers, label }: { ids: string[]; answers: Record<string, number | null>; label: (q: Question) => string }) {
  const groups = new Map<string, { c: number; n: number }>();
  for (const id of ids) {
    const q = getQuestion(id);
    if (!q) continue;
    const k = label(q);
    const g = groups.get(k) ?? { c: 0, n: 0 };
    g.n++;
    if (answers[id] === q.answer) g.c++;
    groups.set(k, g);
  }
  return (
    <ul className="space-y-1 text-sm">
      {[...groups.entries()].sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n).map(([k, g]) => (
        <li key={k} className="flex justify-between gap-2">
          <span>{k}</span>
          <span className={g.c / g.n < 0.6 ? 'font-semibold text-red-700 dark:text-red-400' : ''}>{g.c}/{g.n}</span>
        </li>
      ))}
    </ul>
  );
}

function Missed({ id, chosen, ms }: { id: string; chosen: number | null; ms: number }) {
  const [open, setOpen] = useState(false);
  const q = getQuestion(id)!;
  const passage = q.section === 'reading' ? getPassageFor(id) : undefined;
  return (
    <li className="py-2">
      <button type="button" className="flex w-full items-start justify-between gap-2 text-left" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <MathText text={q.prompt} className="line-clamp-2 flex-1" />
        <span className="shrink-0 text-xs text-slate-500">{secs(ms)} {open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="mt-3 space-y-3">
          {passage && (
            <details className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
              <summary className="cursor-pointer text-sm font-medium">Show passage with evidence</summary>
              <div className="mt-2"><PassageView passage={passage} highlight={q.section === 'reading' ? q.evidence : undefined} /></div>
            </details>
          )}
          <ChoiceList choices={q.choices} selected={chosen} reveal={q.answer} onSelect={() => {}} disabled />
          <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
            <MathText text={q.section === 'math' ? q.solution : q.explanation} />
          </div>
          {q.section === 'math' && q.speedTip && <p className="text-sm text-amber-800 dark:text-amber-300">💡 <MathText text={q.speedTip} /></p>}
        </div>
      )}
    </li>
  );
}

export default function MockResults() {
  const { id } = useParams();
  const m = useStore((s) => s.mocks.find((x) => x.id === id));
  if (!m) return <p>Mock not found.</p>;
  const missed = (ids: string[]) => ids.filter((x) => m.answers[x] !== getQuestion(x)?.answer);
  const avg = (ids: string[]) => ids.reduce((s, x) => s + (m.timeSpent[x] ?? 0), 0) / Math.max(1, ids.length);

  return (
    <div className="space-y-4">
      <PageTitle sub={new Date(m.at).toLocaleString()}>Mock results</PageTitle>
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-sm text-slate-500">Algebra & Functions</p>
          <p className="text-3xl font-bold" data-testid="math-score">{m.mathCorrect}/{m.mathTotal}</p>
          <p className="text-sm">{pct(m.mathCorrect / m.mathTotal)} · {formatClock(m.mathMs)} used · {secs(avg(m.mathIds))}/q</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Reading</p>
          <p className="text-3xl font-bold" data-testid="reading-score">{m.readingCorrect}/{m.readingTotal}</p>
          <p className="text-sm">{pct(m.readingCorrect / Math.max(1, m.readingTotal))} · {formatClock(m.readingMs)} used · {secs(avg(m.readingIds))}/q</p>
        </Card>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <h2 className="mb-2 font-bold">Math by topic</h2>
          <Breakdown ids={m.mathIds} answers={m.answers} label={(q) => (q.section === 'math' ? TOPIC_LABELS[q.topic] : '')} />
        </Card>
        <Card>
          <h2 className="mb-2 font-bold">Reading by skill</h2>
          <Breakdown ids={m.readingIds} answers={m.answers} label={(q) => (q.section === 'reading' ? SKILL_LABELS[q.skill] : '')} />
        </Card>
      </div>
      <Card>
        <h2 className="mb-1 font-bold">Time per question</h2>
        <p className="mb-2 text-xs text-slate-500">Bars past the line took longer than the ~85 s target pace. Red = missed.</p>
        <div className="flex h-24 items-end gap-px" aria-hidden>
          {[...m.mathIds, ...m.readingIds].map((x) => {
            const ms = m.timeSpent[x] ?? 0;
            const ok = m.answers[x] === getQuestion(x)?.answer;
            return <div key={x} title={`${secs(ms)}`} className={`flex-1 ${ok ? 'bg-blue-600' : 'bg-red-500'}`} style={{ height: `${Math.min(100, (ms / 170_000) * 100)}%` }} />;
          })}
        </div>
        <div className="relative -mt-12 border-t border-dashed border-slate-400" aria-hidden />
        <div className="mt-12" />
      </Card>
      {(['math', 'reading'] as const).map((sec) => {
        const ids = missed(sec === 'math' ? m.mathIds : m.readingIds);
        return (
          <Card key={sec}>
            <h2 className="font-bold">Missed {sec} questions ({ids.length})</h2>
            <p className="text-xs text-slate-500">Tap to see the solution. These are now in your review queue.</p>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {ids.map((x) => <Missed key={x} id={x} chosen={m.answers[x] ?? null} ms={m.timeSpent[x] ?? 0} />)}
            </ul>
          </Card>
        );
      })}
      <LinkButton to="/" className="w-full">Back to Today</LinkButton>
    </div>
  );
}
