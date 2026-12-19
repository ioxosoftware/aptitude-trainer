import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MATH, PASSAGES } from '../data/bank';
import { MATH_TOPICS, TOPIC_LABELS, type MathTopic } from '../data/types';
import { dueCards } from '../lib/leitner';
import { useStore } from '../store/useStore';
import { Button, Card, LinkButton, PageTitle } from '../components/ui';

export default function Practice() {
  const nav = useNavigate();
  const reviews = useStore((s) => s.reviews);
  const due = useMemo(() => dueCards(reviews, new Date()).length, [reviews]);
  const [topic, setTopic] = useState<MathTopic | 'mixed'>('mixed');
  const [difficulty, setDifficulty] = useState<'any' | '1' | '2' | '3'>('any');
  const [count, setCount] = useState(10);
  const counts = useMemo(() => Object.fromEntries(MATH_TOPICS.map((t) => [t, MATH.filter((q) => q.topic === t).length])), []);

  return (
    <div className="space-y-4">
      <PageTitle sub="Test yourself once you have read the lessons. Every answer comes with a worked solution.">Practice</PageTitle>

      <LinkButton to="/mock" variant="secondary" className="w-full py-4">⏱ Full timed mock exam (46 + 51 min)</LinkButton>
      <div className="grid gap-3 sm:grid-cols-3">
        <LinkButton to="/warmup" variant="secondary" className="py-4">⚡ 5-min warmup</LinkButton>
        <LinkButton to="/reading" variant="secondary" className="py-4">📖 Reading passage</LinkButton>
        <LinkButton to="/review" variant="secondary" className="py-4">
          ↻ Review misses {due > 0 && <span className="rounded-full bg-red-600 px-2 text-xs text-white">{due}</span>}
        </LinkButton>
      </div>

      <Card>
        <h2 className="mb-3 text-lg font-bold">Math topic drill</h2>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            nav(`/drill?topic=${topic}&difficulty=${difficulty}&count=${count}`);
          }}
        >
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Topic</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {(['mixed', ...MATH_TOPICS] as const).map((t) => (
                <label
                  key={t}
                  className={`flex min-h-12 cursor-pointer items-center justify-between rounded-xl px-3 ring-1 ${
                    topic === t ? 'bg-blue-50 ring-2 ring-blue-600 dark:bg-blue-950' : 'ring-slate-300 dark:ring-slate-700'
                  }`}
                >
                  <span>
                    <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                    {t === 'mixed' ? 'Mixed (all topics)' : TOPIC_LABELS[t]}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{t === 'mixed' ? MATH.length : counts[t]} q</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-semibold">
              Difficulty
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as typeof difficulty)} className="mt-1 block min-h-12 w-full rounded-xl bg-white px-3 ring-1 ring-slate-300 dark:bg-slate-900 dark:ring-slate-700">
                <option value="any">Any</option>
                <option value="1">1 — easier</option>
                <option value="2">2 — test level</option>
                <option value="3">3 — harder</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              Questions
              <select value={count} onChange={(e) => setCount(Number(e.target.value))} className="mt-1 block min-h-12 w-full rounded-xl bg-white px-3 ring-1 ring-slate-300 dark:bg-slate-900 dark:ring-slate-700">
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>
          </div>
          <Button type="submit" className="w-full">Start drill</Button>
        </form>
      </Card>
      <p className="text-center text-xs text-slate-500">
        Bank: {MATH.length} math questions · {PASSAGES.length} reading passages
      </p>
    </div>
  );
}
