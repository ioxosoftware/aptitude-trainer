import { useNow } from '../hooks/useNow';
import { TimerIcon } from 'lucide-react';
import { formatClock } from '../lib/dates';

/** Subtle per-question stopwatch that turns amber past the target pace. */
export function QuestionTimer({ startedAt, targetMs, stopped }: { startedAt: number; targetMs: number; stopped?: number }) {
  const now = useNow(1000);
  const elapsed = (stopped ?? now) - startedAt;
  const over = elapsed > targetMs;
  return (
    <span
      className={`font-mono text-sm tabular-nums ${over ? 'text-warning' : 'text-muted-foreground'}`}
      title={`Target pace ${Math.round(targetMs / 1000)}s`}
    >
      <TimerIcon className="mr-1 inline size-3.5 align-[-2px]" aria-hidden />{formatClock(elapsed)}
    </span>
  );
}
