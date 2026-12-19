import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

// A single metric tile (label + big value + optional hint). Replaces the
// repeated `rounded-lg border p-4` blocks on Dashboard, Deals, and Invoices.
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border/70 bg-card p-4 shadow-xs',
        'transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md',
        className,
      )}
    >
      {/* faint wash that lifts on hover */}
      <div className="pointer-events-none absolute inset-x-0 -top-16 h-24 bg-gradient-to-b from-foreground/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        {Icon && (
          <span className="flex size-7 items-center justify-center rounded-lg bg-foreground/[0.06] text-foreground/70 transition-colors group-hover:text-foreground">
            <Icon className="size-4" aria-hidden />
          </span>
        )}
      </div>
      <p className="relative mt-2 text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
      {hint && <p className="relative mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
