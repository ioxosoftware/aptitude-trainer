import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { Dialog } from '@base-ui/react/dialog';
import { BookTextIcon, ChartSplineIcon, CornerDownLeftIcon, SearchIcon, SunMoonIcon, TimerIcon, ZapIcon, RotateCcwIcon } from 'lucide-react';
import { NAV_ITEMS } from '@/components/nav-items';
import { LESSONS } from '@/content/lessons';
import { UNITS } from '@/content/units';
import { cn } from '@/lib/utils';

type Item = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
};

const plain = (t: string) => t.replace(/\$([^$]*)\$/g, (_, m: string) => m.replace(/\\[a-z]+/g, '').replace(/[{}]/g, ''));

// The palette body lives inside the Dialog popup, which unmounts on close, so state resets on every open.
function Palette({ close }: { close: () => void }) {
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const items = useMemo<Item[]>(() => {
    const nav = NAV_ITEMS.map((n) => ({ id: `go:${n.href}`, label: n.label, group: 'Go to', icon: n.icon, run: () => navigate(n.href) }));
    const unitTitle = new Map(UNITS.map((u) => [u.id, u.title]));
    const lessons = LESSONS.map((l) => ({
      id: `lesson:${l.id}`,
      label: l.title,
      hint: `${unitTitle.get(l.unit) ?? ''} · ${l.sections.map((s) => plain(s.title)).join(' · ')}`,
      group: 'Lessons',
      icon: BookTextIcon,
      run: () => navigate(`/learn/${l.id}`),
    }));
    const actions: Item[] = [
      { id: 'a:warmup', label: 'Start 5-minute warmup', group: 'Actions', icon: ZapIcon, run: () => navigate('/warmup') },
      { id: 'a:review', label: 'Review my misses', group: 'Actions', icon: RotateCcwIcon, run: () => navigate('/review') },
      { id: 'a:mock', label: 'Full mock exam', group: 'Actions', icon: TimerIcon, run: () => navigate('/mock') },
      { id: 'a:graph', label: 'Graphing tool', hint: 'Plot equations with sliders', group: 'Actions', icon: ChartSplineIcon, run: () => navigate('/graph') },
      { id: 'a:theme', label: 'Toggle light / dark theme', group: 'Actions', icon: SunMoonIcon, run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark') },
    ];
    return [...nav, ...actions, ...lessons];
  }, [navigate, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.filter((i) => i.group !== 'Lessons').concat(items.filter((i) => i.group === 'Lessons').slice(0, 6));
    const words = q.split(/\s+/);
    return items.filter((i) => words.every((w) => `${i.label} ${i.hint ?? ''} ${i.group}`.toLowerCase().includes(w))).slice(0, 40);
  }, [items, query]);

  const activeIndex = filtered.length ? Math.min(active, filtered.length - 1) : 0;

  function choose(item: Item | undefined) {
    if (!item) return;
    close();
    item.run();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((activeIndex + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((activeIndex - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(filtered[activeIndex]);
    }
  }

  const groups = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, Item[]>();
    for (const item of filtered) {
      if (!map.has(item.group)) {
        map.set(item.group, []);
        order.push(item.group);
      }
      map.get(item.group)!.push(item);
    }
    return order.map((g) => ({ group: g, items: map.get(g)! }));
  }, [filtered]);

  return (
    <div onKeyDown={onKeyDown}>
      <Dialog.Title className="sr-only">Command menu</Dialog.Title>
      <div className="flex items-center gap-2.5 border-b px-4">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          placeholder="Search lessons, pages and actions…"
          className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          aria-label="Command menu search"
        />
      </div>

      <div className="max-h-[52vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matches.</p>
        ) : (
          groups.map(({ group, items: groupItems }) => (
            <div key={group} className="mb-1 last:mb-0">
              <p className="px-2 py-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">{group}</p>
              {groupItems.map((item) => {
                const idx = filtered.indexOf(item);
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseMove={() => setActive(idx)}
                    onClick={() => choose(item)}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                      isActive ? 'bg-accent text-accent-foreground' : 'text-foreground/80',
                    )}
                  >
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{item.label}</span>
                      {item.hint && <span className="block truncate text-xs text-muted-foreground">{item.hint}</span>}
                    </span>
                    {isActive && <CornerDownLeftIcon className="size-3.5 text-muted-foreground" aria-hidden />}
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>

      <div className="hidden items-center gap-3 border-t px-3 py-2 text-[0.7rem] text-muted-foreground sm:flex">
        <span className="flex items-center gap-1">
          <kbd className="rounded border bg-muted px-1 py-0.5 font-mono">↑</kbd>
          <kbd className="rounded border bg-muted px-1 py-0.5 font-mono">↓</kbd>
          navigate
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded border bg-muted px-1 py-0.5 font-mono">↵</kbd>
          select
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded border bg-muted px-1 py-0.5 font-mono">esc</kbd>
          close
        </span>
      </div>
    </div>
  );
}

export function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-[12vh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg transition-all duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Palette close={() => onOpenChange(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
