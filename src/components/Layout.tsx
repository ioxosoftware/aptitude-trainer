import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { SearchIcon } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { LESSONS, TOTAL_SECTIONS } from '@/content/lessons';
import { sectionKey } from '@/lib/lessons/parse';
import { daysUntil } from '@/lib/stats';
import { cn } from '@/lib/utils';
import { NAV_ITEMS, isActive } from '@/components/nav-items';
import { ThemeToggle } from '@/components/theme-toggle';
import { BrandMark } from '@/components/ui/brand-mark';
import { buttonVariants } from '@/components/ui/button';
import { ProgressBar } from './Progress';

// Loaded on first open so the palette (Base UI dialog + lesson index search) stays out of the initial bundle.
const CommandMenu = lazy(() => import('@/components/command-menu').then((m) => ({ default: m.CommandMenu })));

function NavLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main" className="stagger-children space-y-0.5">
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            to={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'group/nav relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-200',
              active ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-1/2 left-0 h-4 w-1 -translate-y-1/2 rounded-r-full bg-foreground transition-all duration-200',
                active ? 'opacity-100' : 'opacity-0 group-hover/nav:opacity-40',
              )}
            />
            <Icon
              className={cn('size-4 shrink-0 transition-colors', active ? 'text-foreground' : 'text-sidebar-foreground/50 group-hover/nav:text-sidebar-foreground/80')}
              aria-hidden
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarProgress() {
  const read = useStore((s) => s.readSections);
  const testDate = useStore((s) => s.settings.testDate);
  const done = LESSONS.reduce((n, l) => n + l.sections.filter((s) => read[sectionKey(l.id, s.id)]).length, 0);
  const left = daysUntil(testDate);
  const frac = done / Math.max(1, TOTAL_SECTIONS);
  return (
    <div className="space-y-2.5 rounded-lg border border-sidebar-border bg-background/40 p-3 text-xs">
      <div>
        <p className="mb-1.5 flex justify-between font-medium text-sidebar-foreground">
          <span>Course</span>
          <span className="tabular-nums text-muted-foreground">{Math.round(frac * 100)}%</span>
        </p>
        <ProgressBar value={frac} label="Course progress" />
        <p className="mt-1.5 text-muted-foreground tabular-nums">
          {done} of {TOTAL_SECTIONS} sections read
        </p>
      </div>
      <p className="border-t border-sidebar-border pt-2 text-muted-foreground">
        {left === null ? (
          <Link to="/more" className="underline underline-offset-4 hover:text-foreground">
            Set your test date
          </Link>
        ) : left >= 0 ? (
          <>
            <span className="text-base font-semibold text-foreground tabular-nums">{left}</span> day{left === 1 ? '' : 's'} to the test
          </>
        ) : (
          'Test date has passed'
        )}
      </p>
    </div>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const inExam = pathname.startsWith('/mock/run');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdLoaded, setCmdLoaded] = useState(false);
  useEffect(() => {
    if (cmdOpen) setCmdLoaded(true);
  }, [cmdOpen]);

  // ⌘K / Ctrl+K opens the command palette from anywhere (not during a timed exam).
  useEffect(() => {
    if (inExam) return;
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inExam]);

  const section = NAV_ITEMS.find((n) => isActive(pathname, n.href))?.label ?? '';

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main-content"
        className="sr-only top-4 left-4 z-[60] rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>

      {!inExam && (
        <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground lg:flex">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-foreground/[0.04] to-transparent" />
          <div className="relative px-4 py-4">
            <BrandMark href="/" />
          </div>
          <div className="relative px-3 pb-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex w-full items-center gap-2 rounded-lg border border-sidebar-border bg-background/40 px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-background/70 hover:text-foreground"
            >
              <SearchIcon className="size-4 shrink-0" aria-hidden />
              <span className="flex-1 text-left">Search…</span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[0.65rem]">⌘K</kbd>
            </button>
          </div>
          <div className="relative flex-1 overflow-y-auto px-3">
            <NavLinks pathname={pathname} />
          </div>
          <div className="relative flex flex-col gap-3 border-t border-sidebar-border p-3">
            <SidebarProgress />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {!inExam && (
          <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-background/80 px-4 py-2.5 backdrop-blur lg:hidden">
            <div className="flex min-w-0 items-center gap-2">
              <BrandMark href="/" className="text-sm" />
              {section && <span className="truncate text-sm text-muted-foreground">/ {section}</span>}
            </div>
            <div className="flex items-center gap-0.5">
              <button type="button" aria-label="Search" onClick={() => setCmdOpen(true)} className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}>
                <SearchIcon />
              </button>
              <ThemeToggle />
            </div>
          </header>
        )}

        {cmdLoaded && (
          <Suspense fallback={null}>
            <CommandMenu open={cmdOpen} onOpenChange={setCmdOpen} />
          </Suspense>
        )}

        <main id="main-content" className={cn('mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 pt-4 md:px-6 lg:px-8 lg:pt-8', inExam ? 'pb-6' : 'pb-28 lg:pb-10')}>
          {/* Re-keying on the route gives each page a soft fade-in on navigation. */}
          <div key={pathname} className="animate-in duration-500 fade-in">
            <Outlet />
          </div>
        </main>
      </div>

      {!inExam && (
        <nav aria-label="Main" className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t bg-background/90 backdrop-blur lg:hidden">
          <ul className="grid grid-cols-5">
            {NAV_ITEMS.map((n) => {
              const active = isActive(pathname, n.href);
              const Icon = n.icon;
              return (
                <li key={n.href}>
                  <Link
                    to={n.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors',
                      active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span className={cn('flex h-7 w-12 items-center justify-center rounded-full transition-colors', active && 'bg-accent')}>
                      <Icon className="size-[1.15rem]" aria-hidden />
                    </span>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
