/**
 * App-level helpers over the standard shadcn (base-nova / Base UI) components in ./ui/.
 * Pages use these so touch sizing stays consistent: 44px targets on phones, standard sizes on desktop.
 */
import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button as UIButton, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
const VARIANT: Record<Variant, 'default' | 'secondary' | 'ghost' | 'destructive' | 'outline'> = {
  primary: 'default',
  secondary: 'outline',
  ghost: 'ghost',
  danger: 'destructive',
  outline: 'outline',
};
const TOUCH = 'h-11 px-4 text-sm md:h-9';

export function Card({ children, className = '', ...rest }: ComponentProps<'div'>) {
  return (
    <div className={cn('rounded-xl border border-border/70 bg-card p-4 text-card-foreground shadow-xs', className)} {...rest}>
      {children}
    </div>
  );
}

export function Button({ variant = 'primary', className, ...rest }: Omit<ComponentProps<typeof UIButton>, 'variant'> & { variant?: Variant }) {
  return <UIButton variant={VARIANT[variant]} size="lg" className={cn(TOUCH, className)} {...rest} />;
}

export function LinkButton({ to, children, variant = 'primary', className }: { to: string; children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <Link to={to} className={cn(buttonVariants({ variant: VARIANT[variant], size: 'lg' }), TOUCH, className)}>
      {children}
    </Link>
  );
}

/** Page title in the standard PageHeader style (accepts rich text in the description). */
export function PageTitle({ children, sub, actions }: { children: ReactNode; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="animate-rise mb-5 flex flex-wrap items-start justify-between gap-3 border-b pb-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-[1.7rem]">{children}</h1>
        {sub && <p className="max-w-2xl text-sm text-pretty text-muted-foreground">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

type Tone = 'slate' | 'green' | 'red' | 'amber' | 'blue';
const TONE: Record<Tone, string> = {
  slate: '',
  blue: '',
  green: 'bg-success/12 text-success',
  red: 'bg-error/12 text-error',
  amber: 'bg-warning/15 text-warning',
};
export function Pill({ children, tone = 'slate' }: { children: ReactNode; tone?: Tone }) {
  return (
    <Badge variant={tone === 'blue' ? 'outline' : 'secondary'} className={TONE[tone]}>
      {children}
    </Badge>
  );
}

export const pct = (x: number | null | undefined) => (x == null ? '—' : `${Math.round(x * 100)}%`);
export const secs = (ms: number | null | undefined) => (ms == null ? '—' : `${Math.round(ms / 1000)}s`);
