import { lazy, Suspense, useMemo } from 'react';
import { getQuestion } from '../data/bank';
import { SKILL_LABELS, TOPIC_LABELS } from '../data/types';
import { chartColors, useDark } from '../hooks/useDark';
import { errorTally, statsBySkill, statsByTopic, studyStreak, type AreaStat } from '../lib/stats';
import { useStore } from '../store/useStore';
import { Card, PageTitle, pct, secs } from '../components/ui';
import { ERROR_LABELS } from '../components/Feedback';

function AreaChart({ rows, labels }: { rows: AreaStat[]; labels: Record<string, string> }) {
  const c = chartColors(useDark());
  return (
    <>
      <ul className="space-y-2" aria-label="Accuracy by area">
        {rows.map((r) => (
          <li key={r.key} className="grid grid-cols-[8.5rem_1fr_3.5rem] items-center gap-2 text-sm" title={`${pct(r.accuracy)} of ${r.attempts} · avg ${secs(r.avgMs)}`}>
            <span className="leading-tight text-slate-700 dark:text-slate-300">{labels[r.key]}</span>
            <span className="relative h-4 rounded bg-slate-100 dark:bg-slate-800">
              {r.accuracy != null && (
                <span className="absolute inset-y-0 left-0 rounded" style={{ width: `${Math.max(2, r.accuracy * 100)}%`, background: c.s1 }} />
              )}
            </span>
            <span className="text-right tabular-nums text-slate-700 dark:text-slate-300">{r.accuracy == null ? 'not yet' : pct(r.accuracy)}</span>
          </li>
        ))}
      </ul>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-slate-600 dark:text-slate-400">Table view</summary>
        <table className="mt-2 w-full text-left">
          <thead><tr className="text-slate-600 dark:text-slate-400"><th className="font-medium">Area</th><th className="font-medium">Accuracy</th><th className="font-medium">Tried</th><th className="font-medium">Avg time</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-t border-slate-200 dark:border-slate-800">
                <td className="py-1">{labels[r.key]}</td><td>{pct(r.accuracy)}</td><td>{r.attempts}</td><td>{secs(r.avgMs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}

const MockHistory = lazy(() => import('../components/MockHistoryChart'));

export default function Stats() {
  const attempts = useStore((s) => s.attempts);
  const mockCount = useStore((s) => s.mocks.length);
  const topic = useMemo(() => Object.values(statsByTopic(attempts, getQuestion)), [attempts]);
  const skill = useMemo(() => Object.values(statsBySkill(attempts, getQuestion)), [attempts]);
  const tally = useMemo(() => errorTally(attempts), [attempts]);
  const streak = studyStreak(attempts);
  const scored = attempts.filter((a) => a.mode !== 'warmup');
  const overall = scored.length ? scored.filter((a) => a.correct).length / scored.length : null;

  return (
    <div className="space-y-4">
      <PageTitle>Stats</PageTitle>
      <div className="grid grid-cols-3 gap-3">
        <Card><p className="text-xs text-slate-500">Study streak</p><p className="text-2xl font-bold">{streak} <span className="text-sm font-normal">day{streak === 1 ? '' : 's'}</span></p></Card>
        <Card><p className="text-xs text-slate-500">Questions</p><p className="text-2xl font-bold">{scored.length}</p></Card>
        <Card><p className="text-xs text-slate-500">Accuracy</p><p className="text-2xl font-bold">{pct(overall)}</p></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
      <Card>
        <h2 className="mb-2 font-bold">Math accuracy by topic</h2>
        <AreaChart rows={topic} labels={TOPIC_LABELS} />
      </Card>
      <Card>
        <h2 className="mb-2 font-bold">Reading accuracy by skill</h2>
        <AreaChart rows={skill} labels={SKILL_LABELS} />
      </Card>
      <Card>
        <h2 className="mb-2 font-bold">Mock exam scores</h2>
        {mockCount ? <Suspense fallback={<p className="h-56 text-sm text-slate-500">Loading chart…</p>}><MockHistory /></Suspense> : <p className="text-sm text-slate-600 dark:text-slate-400">Take a mock exam to start the chart.</p>}
      </Card>
      </div>
      {tally.length > 0 && (
        <Card>
          <h2 className="mb-2 font-bold">Mistake types</h2>
          <ul className="text-sm">
            {tally.map((t) => <li key={t.type} className="flex justify-between border-t border-slate-200 py-1 first:border-0 dark:border-slate-800"><span>{ERROR_LABELS[t.type]}</span><span>{t.count} ({Math.round(t.share * 100)}%)</span></li>)}
          </ul>
        </Card>
      )}
    </div>
  );
}
