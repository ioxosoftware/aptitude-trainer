export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
      <div className="h-full rounded-full bg-green-600 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

/** ○ not started, ◐ in progress, ✓ done */
export function StatusDot({ read, total }: { read: number; total: number }) {
  if (total > 0 && read >= total)
    return <span aria-label="done" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">✓</span>;
  if (read > 0)
    return <span aria-label="in progress" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-green-600 text-[10px] font-bold text-green-700 dark:text-green-400">{read}/{total}</span>;
  return <span aria-label="not started" className="h-7 w-7 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600" />;
}
