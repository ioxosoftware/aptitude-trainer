import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

// The Aptitude Trainer wordmark lockup (same pattern as the other ioxosoftware apps).
export function BrandMark({ href, className }: { href?: string; className?: string }) {
  const content = (
    <span className={cn('inline-flex items-center gap-2 font-semibold tracking-tight', className)}>
      <span
        aria-hidden
        className="inline-flex size-6 items-center justify-center rounded-md bg-primary text-[0.7rem] font-bold text-primary-foreground"
      >
        AT
      </span>
      Aptitude Trainer
    </span>
  );
  if (href) {
    return (
      <Link to={href} className="inline-flex rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        {content}
      </Link>
    );
  }
  return content;
}
