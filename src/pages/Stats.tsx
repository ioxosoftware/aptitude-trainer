import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, LabelList, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getQuestion } from '../data/bank';
import { SKILL_LABELS, TOPIC_LABELS } from '../data/types';
import { chartColors, useDark } from '../hooks/useDark';
import { errorTally, statsBySkill, statsByTopic, studyStreak, type AreaStat } from '../lib/stats';
import { useStore } from '../store/useStore';
import { Card, PageTitle, pct, secs } from '../components/ui';
import { ERROR_LABELS } from '../components/Feedback';

function AreaChart({ rows, labels }: { rows: AreaStat[]; labels: Record<string, string> }) {
  const dark = useDark();
  const c = chartColors(dark);
  const data = rows.map((r) => ({
    name: labels[r.key],
    accuracy: r.accuracy == null ? 0 : Math.round(r.accuracy * 100),
    label: r.accuracy == null ? 'not yet' : `${Math.round(r.accuracy * 100)}%`,
    attempts: r.attempts,
    avg: secs(r.avgMs),
  }));
  return (
    <>
      <div style={{ height: rows.length * 34 + 30 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 48, top: 4, bottom: 4 }} barCategoryGap={6}>
            <CartesianGrid horizontal={false} stroke={c.grid} />
            <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: c.text, fontSize: 12 }} stroke={c.grid} />
            <YAxis type="category" dataKey="name" width={130} tick={{ fill: c.text, fontSize: 12 }} stroke={c.grid} />
            <Tooltip
              cursor={{ fill: dark ? '#ffffff10' : '#00000008' }}
              contentStyle={{ background: c.surface, border: `1px solid ${c.grid}`, borderRadius: 8 }}
              formatter={(_v, _n, p) => [`${p.payload.label} of ${p.payload.attempts} · avg ${p.payload.avg}`, 'Accuracy']}
            />
            <Bar dataKey="accuracy" fill={c.s1} radius={[0, 4, 4, 0]} isAnimationActive={false}>
              <LabelList dataKey="label" position="right" style={{ fill: c.text, fontSize: 12 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-slate-500">Table view</summary>
        <table className="mt-2 w-full text-left">
          <thead><tr className="text-slate-500"><th className="font-medium">Area</th><th className="font-medium">Accuracy</th><th className="font-medium">Tried</th><th className="font-medium">Avg time</th></tr></thead>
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

function MockHistory() {
  const mocks = useStore((s) => s.mocks);
  const c = chartColors(useDark());
  if (!mocks.length) return <p className="text-sm text-slate-500">Take a mock exam to start the chart.</p>;
  const data = mocks.map((m, i) => ({
    name: `#${i + 1}`,
    Math: Math.round((m.mathCorrect / m.mathTotal) * 100),
    Reading: Math.round((m.readingCorrect / Math.max(1, m.readingTotal)) * 100),
    date: new Date(m.at).toLocaleDateString(),
  }));
  return (
    <>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: -16, right: 16, top: 8, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke={c.grid} />
            <XAxis dataKey="name" tick={{ fill: c.text, fontSize: 12 }} stroke={c.grid} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: c.text, fontSize: 12 }} stroke={c.grid} />
            <Tooltip contentStyle={{ background: c.surface, border: `1px solid ${c.grid}`, borderRadius: 8 }} formatter={(v) => `${v}%`} labelFormatter={(l, p) => `${l} · ${p?.[0]?.payload.date ?? ''}`} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="Math" stroke={c.s1} strokeWidth={2} dot={{ r: 4 }} isAnimationActive={false} />
            <Line type="monotone" dataKey="Reading" stroke={c.s2} strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-slate-500">Table view</summary>
        <table className="mt-2 w-full text-left">
          <thead><tr className="text-slate-500"><th className="font-medium">Mock</th><th className="font-medium">Date</th><th className="font-medium">Math</th><th className="font-medium">Reading</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.name} className="border-t border-slate-200 dark:border-slate-800"><td className="py-1">{d.name}</td><td>{d.date}</td><td>{d.Math}%</td><td>{d.Reading}%</td></tr>)}</tbody>
        </table>
      </details>
    </>
  );
}

export default function Stats() {
  const attempts = useStore((s) => s.attempts);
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
        <MockHistory />
      </Card>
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
