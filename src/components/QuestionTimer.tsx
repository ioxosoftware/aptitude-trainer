import { useNow } from '../hooks/useNow';
import { formatClock } from '../lib/dates';

/** Subtle per-question stopwatch that turns amber past the target pace. */
export function QuestionTimer({ startedAt, targetMs, stopped }: { startedAt: number; targetMs: number; stopped?: number }) {
  const now = useNow(1000);
  const elapsed = (stopped ?? now) - startedAt;
  const over = elapsed > targetMs;
  return (
    <span
      className={`font-mono text-sm tabular-nums ${over ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500'}`}
      title={`Target pace ${Math.round(targetMs / 1000)}s`}
    >
      ⏱ {formatClock(elapsed)}
    </span>
  );
}
