import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { chartColors, useDark } from '../hooks/useDark';
import { useStore } from '../store/useStore';

export default function MockHistory() {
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

