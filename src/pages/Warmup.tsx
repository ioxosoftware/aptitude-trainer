import { useEffect, useRef, useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { makeWarmupItem, WARMUP_MS, type WarmupItem } from '../lib/warmup';
import { formatClock } from '../lib/dates';
import { useNow } from '../hooks/useNow';
import { choiceFromKey, useKeys } from '../hooks/useKeys';
import { useStore } from '../store/useStore';
import { MathText } from '../components/MathText';
import { Button, Card, LinkButton, PageTitle } from '../components/ui';

export default function Warmup() {
  const warmups = useStore((s) => s.warmups);
  const recordWarmup = useStore((s) => s.recordWarmup);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [item, setItem] = useState<WarmupItem>(() => makeWarmupItem());
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [flash, setFlash] = useState<{ ok: boolean; answer: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const saved = useRef(false);
  const now = useNow(250);
  const left = startedAt ? WARMUP_MS - (now - startedAt) : WARMUP_MS;

  useEffect(() => {
    if (startedAt && left <= 0 && !finished) setFinished(true);
  }, [left, startedAt, finished]);
  useEffect(() => {
    if (finished && !saved.current && score.total > 0) {
      saved.current = true;
      recordWarmup(score.correct, score.total);
    }
  }, [finished, score, recordWarmup]);

  function answer(i: number) {
    if (!startedAt || finished || flash) return;
    const ok = i === item.answer;
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    setFlash({ ok, answer: item.choices[item.answer] });
    setTimeout(() => {
      setFlash(null);
      setItem(makeWarmupItem());
    }, ok ? 300 : 1200);
  }

  useKeys((e) => {
    const c = choiceFromKey(e.key);
    if (c !== null) answer(c);
  });

  const recent = [...warmups].slice(-7).reverse();

  if (!startedAt || finished) {
    return (
      <div className="space-y-4">
        <PageTitle sub="Rapid-fire, no calculator. Answer as many as you can in 5 minutes.">Warmup</PageTitle>
        {finished && (
          <Card>
            <p className="text-sm text-muted-foreground">Time! Your score</p>
            <p className="text-4xl font-bold">
              {score.correct}<span className="text-xl text-muted-foreground"> / {score.total}</span>
            </p>
          </Card>
        )}
        <Button
          className="w-full py-4 text-lg"
          onClick={() => {
            saved.current = false;
            setScore({ correct: 0, total: 0 });
            setFinished(false);
            setItem(makeWarmupItem());
            setStartedAt(Date.now());
          }}
        >
          {finished ? 'Go again' : 'Start 5-minute warmup'}
        </Button>
        {recent.length > 0 && (
          <Card>
            <h2 className="mb-2 font-bold">Best score per day</h2>
            <ul className="divide-y divide-border text-sm">
              {recent.map((w) => (
                <li key={w.day} className="flex justify-between py-2">
                  <span>{w.day}</span>
                  <span className="font-semibold">{w.correct} correct of {w.total}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
        <LinkButton to="/practice" variant="secondary" className="w-full">Back</LinkButton>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-2xl font-bold tabular-nums" aria-label="time left">{formatClock(left)}</span>
        <span className="flex items-center gap-1 text-lg font-semibold tabular-nums"><CheckIcon className="size-5 text-success" aria-hidden /> {score.correct} / {score.total}</span>
      </div>
      <Card className="py-8 text-center text-3xl">
        <MathText text={item.prompt} />
      </Card>
      <div className="grid grid-cols-2 gap-3">
        {item.choices.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => answer(i)}
            className={`min-h-20 rounded-2xl text-2xl ring-1 transition ${
 flash && i === item.answer ? 'bg-success/10 ring-success' : 'bg-card ring-border'
            }`}
          >
            <MathText text={c} />
          </button>
        ))}
      </div>
      <p className={`h-6 text-center font-semibold ${flash?.ok ? 'text-success' : 'text-error'}`} aria-live="polite">
        {flash ? (flash.ok ? 'Correct' : 'Not quite') : ''}
      </p>
    </div>
  );
}
