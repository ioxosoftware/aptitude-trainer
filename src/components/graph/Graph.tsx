import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { ExternalLinkIcon, EyeIcon, EyeOffIcon, MinusIcon, PlusIcon, RotateCcwIcon, Table2Icon, Trash2Icon, MaximizeIcon } from 'lucide-react';
import { compile, curveFn, scopeOf, type Item, type Model } from '@/lib/graph/model';
import { evaluate } from '@/lib/graph/expr';
import { coincident, keyPoints, nice, type KeyPoint } from '@/lib/graph/analysis';
import { DEFAULT_VIEW, fitAspect, niceStep, pan, zoom, type View } from '@/lib/graph/view';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface GraphProps {
  /** Desmos-style lines, e.g. ["y = a(x - h)^2 + k", "a = 1; range=-3..3; step=0.5"] */
  lines: string[];
  title?: string;
  view?: View;
  /** compact = lesson embed; tall = standalone page */
  size?: 'compact' | 'tall';
  /** called with the current lines whenever the learner edits them */
  onLinesChange?: (lines: string[]) => void;
  /** shows an "Open in graphing tool" button (lesson embeds) */
  onOpenFull?: (lines: string[]) => void;
}

const COLORS = ['var(--graph-1)', 'var(--graph-2)', 'var(--graph-3)'];
const plotted = (it: Item) => it.kind === 'curve' || it.kind === 'ineq' || it.kind === 'xineq' || it.kind === 'vline' || it.kind === 'point';

/** Colour + dash for the n-th plotted item (validated hues 1–3, then ink with dashes). */
function stroke(n: number): { color: string; dash?: string } {
  if (n < 3) return { color: COLORS[n] };
  return { color: 'var(--foreground)', dash: ['6 4', '2 4', '10 4 2 4'][(n - 3) % 3] };
}

const KIND_LABEL: Record<KeyPoint['kind'], string> = {
  root: 'x-intercept',
  'y-intercept': 'y-intercept',
  max: 'maximum',
  min: 'minimum',
  intersection: 'intersection',
};

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

export function Graph({ lines: initial, title, view: initialView, size = 'compact', onLinesChange, onOpenFull }: GraphProps) {
  const [lines, setLines] = useState<string[]>(initial);
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [wrapRef, width] = useWidth<HTMLDivElement>();
  const height = size === 'tall' ? Math.min(560, Math.round(width * 0.75)) : Math.min(380, Math.round(width * 0.7));
  // An authored window is kept exactly (axes may have different scales, as in Desmos);
  // the default view keeps square units.
  const startView = useMemo(() => (initialView ? initialView : fitAspect(DEFAULT_VIEW, width, height)), [initialView, width, height]);
  const [view, setView] = useState<View>(startView);
  const [trace, setTrace] = useState<{ x: number; y: number; n: number } | null>(null);
  const [picked, setPicked] = useState<KeyPoint | null>(null);
  const [showTable, setShowTable] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragged = useRef(false);

  // keep square units when the container resizes
  useEffect(() => {
    if (!initialView) setView((v) => fitAspect(v, width, height));
  }, [width, height, initialView]);

  const model: Model = useMemo(() => compile(lines, overrides), [lines, overrides]);
  const scope = scopeOf(model);

  // plotted items get a stable colour slot by order of appearance
  const slots = useMemo(() => {
    const m = new Map<number, number>();
    let n = 0;
    for (const it of model.items) if (plotted(it)) m.set(it.id, n++);
    return m;
  }, [model]);

  const visible = (it: Item) => plotted(it) && !hidden.has(it.id) && !it.opts.hidden;
  const curves = model.items.filter((it) => (it.kind === 'curve' || it.kind === 'ineq') && visible(it));
  const curveFns = curves.map((it) => curveFn(model, it)!);

  const sx = (x: number) => ((x - view.x0) / (view.x1 - view.x0)) * width;
  const sy = (y: number) => height - ((y - view.y0) / (view.y1 - view.y0)) * height;
  const wx = (px: number) => view.x0 + (px / width) * (view.x1 - view.x0);
  const wy = (py: number) => view.y0 + ((height - py) / height) * (view.y1 - view.y0);

  function pathFor(f: (x: number) => number): string {
    const n = Math.ceil(width / 1.5);
    const limit = (view.y1 - view.y0) * 4;
    let d = '';
    let pen = false;
    let prev = NaN;
    for (let i = 0; i <= n; i++) {
      const x = view.x0 + ((view.x1 - view.x0) * i) / n;
      const y = f(x);
      const ok = Number.isFinite(y) && Math.abs(y - (view.y0 + view.y1) / 2) < limit;
      const jump = pen && Math.abs(y - prev) > (view.y1 - view.y0) * 1.5; // asymptote: lift the pen
      if (!ok || jump) pen = false;
      if (ok) {
        d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
        pen = true;
      }
      prev = y;
    }
    return d;
  }

  const keys = useMemo(
    () =>
      keyPoints(curveFns, view.x0, view.x1).filter((p) => p.y >= view.y0 && p.y <= view.y1),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [model, view, hidden],
  );

  // curves that lie exactly on top of each other (e.g. a system with infinitely many solutions)
  const same = useMemo(
    () => coincident(curveFns, view.x0, view.x1),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [model, view, hidden],
  );

  function update(next: string[]) {
    setLines(next);
    onLinesChange?.(next);
  }

  // ---- pointer: trace (hover/tap), pan (drag), pinch zoom ----
  function local(e: RPointerEvent) {
    const r = (e.currentTarget as SVGElement).getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * width, y: ((e.clientY - r.top) / r.height) * height };
  }
  function nearestCurve(px: number, py: number) {
    const x = wx(px);
    let best: { x: number; y: number; n: number; d: number } | null = null;
    curves.forEach((it, i) => {
      const y = curveFns[i](x);
      if (!Number.isFinite(y)) return;
      const d = Math.abs(sy(y) - py);
      if (!best || d < best.d) best = { x, y, n: slots.get(it.id) ?? 0, d };
    });
    return best as { x: number; y: number; n: number; d: number } | null;
  }
  function onPointerDown(e: RPointerEvent<SVGSVGElement>) {
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
    dragged.current = false;
  }
  function onPointerMove(e: RPointerEvent<SVGSVGElement>) {
    const p = local(e);
    const prev = pointers.current.get(e.pointerId);
    if (prev) {
      if (pointers.current.size === 2) {
        const [a, b] = [...pointers.current.values()];
        const other = a === prev ? b : a;
        const before = Math.hypot(prev.x - other.x, prev.y - other.y);
        const after = Math.hypot(p.x - other.x, p.y - other.y);
        if (before > 0 && after > 0) setView((v) => zoom(v, before / after, wx((p.x + other.x) / 2), wy((p.y + other.y) / 2)));
        dragged.current = true;
      } else if (Math.hypot(p.x - prev.x, p.y - prev.y) > 2 || dragged.current) {
        const dx = ((prev.x - p.x) / width) * (view.x1 - view.x0);
        const dy = ((p.y - prev.y) / height) * (view.y1 - view.y0);
        setView((v) => pan(v, dx, dy));
        dragged.current = true;
        setTrace(null);
      }
      pointers.current.set(e.pointerId, p);
      if (dragged.current) return;
    }
    if (e.pointerType === 'mouse' || prev) {
      const near = nearestCurve(p.x, p.y);
      setTrace(near && near.d < 40 ? near : null);
    }
  }
  function onPointerUp(e: RPointerEvent<SVGSVGElement>) {
    const p = local(e);
    pointers.current.delete(e.pointerId);
    if (dragged.current) return;
    // tap: pick a key point if one is close, otherwise trace
    const hit = keys.find((k) => Math.hypot(sx(k.x) - p.x, sy(k.y) - p.y) < 16);
    setPicked(hit ?? null);
    if (!hit && e.pointerType !== 'mouse') {
      const near = nearestCurve(p.x, p.y);
      setTrace(near && near.d < 40 ? near : null);
    }
  }
  function onWheel(e: React.WheelEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    const py = ((e.clientY - r.top) / r.height) * height;
    setView((v) => zoom(v, e.deltaY > 0 ? 1.15 : 1 / 1.15, wx(px), wy(py)));
  }
  // wheel zoom without scrolling the page: needs a non-passive listener
  const svgRef = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const stop = (e: WheelEvent) => e.preventDefault();
    el.addEventListener('wheel', stop, { passive: false });
    return () => el.removeEventListener('wheel', stop);
  }, []);

  function onKey(e: React.KeyboardEvent) {
    const sxw = (view.x1 - view.x0) / 10;
    const syh = (view.y1 - view.y0) / 10;
    const k = e.key;
    if (k === 'ArrowLeft') setView((v) => pan(v, -sxw, 0));
    else if (k === 'ArrowRight') setView((v) => pan(v, sxw, 0));
    else if (k === 'ArrowUp') setView((v) => pan(v, 0, syh));
    else if (k === 'ArrowDown') setView((v) => pan(v, 0, -syh));
    else if (k === '+' || k === '=') setView((v) => zoom(v, 1 / 1.25));
    else if (k === '-' || k === '_') setView((v) => zoom(v, 1.25));
    else return;
    e.preventDefault();
    e.stopPropagation();
  }

  // ---- grid ----
  const step = niceStep(view.x1 - view.x0, width < 420 ? 6 : 10);
  const stepY = niceStep(view.y1 - view.y0, Math.max(4, Math.round(((width < 420 ? 6 : 10) * height) / width)));
  const gx: number[] = [];
  for (let x = Math.ceil(view.x0 / step) * step; x <= view.x1; x += step) gx.push(Math.round(x / step) * step);
  const gy: number[] = [];
  for (let y = Math.ceil(view.y0 / stepY) * stepY; y <= view.y1; y += stepY) gy.push(Math.round(y / stepY) * stepY);
  const ax = Math.min(Math.max(sx(0), 0), width); // y-axis screen x (clamped to edge)
  const ay = Math.min(Math.max(sy(0), 0), height);
  const fmt = (v: number) => (Math.abs(v) < 1e-9 ? '0' : nice(v));
  const yLabelRoom = Math.max(...gy.map((y) => fmt(y).length), 1) * 6.5 + 6;

  // description for screen readers
  const desc = model.items
    .filter((it) => visible(it))
    .map((it) => it.src.split(';')[0].trim())
    .join('; ');

  return (
    <figure className="not-prose overflow-hidden rounded-xl border border-border/70 bg-card shadow-xs" aria-label={title ? `Graph: ${title}` : 'Interactive graph'}>
      {title && <figcaption className="border-b px-3 py-2 text-sm font-medium">{title}</figcaption>}
      <div ref={wrapRef} className="relative">
        <svg
          ref={svgRef}
          role="img"
          aria-label={`Graph of ${desc || 'nothing yet'}. Drag to move, scroll or pinch to zoom, arrow keys pan, plus and minus zoom.`}
          tabIndex={0}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block touch-none select-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setTrace(null)}
          onWheel={onWheel}
          onKeyDown={onKey}
        >
          {/* grid */}
          <g stroke="var(--border)" strokeWidth={1}>
            {gx.map((x) => <line key={`gx${x}`} x1={sx(x)} x2={sx(x)} y1={0} y2={height} />)}
            {gy.map((y) => <line key={`gy${y}`} y1={sy(y)} y2={sy(y)} x1={0} x2={width} />)}
          </g>
          {/* axes */}
          <g stroke="var(--muted-foreground)" strokeWidth={1.25}>
            {sy(0) >= 0 && sy(0) <= height && <line x1={0} x2={width} y1={sy(0)} y2={sy(0)} />}
            {sx(0) >= 0 && sx(0) <= width && <line y1={0} y2={height} x1={sx(0)} x2={sx(0)} />}
          </g>
          <g fill="var(--muted-foreground)" fontSize={11} className="tabular-nums">
            {gx.filter((x) => x !== 0 && sx(x) > 14 && sx(x) < width - 14).map((x) => (
              <text key={`lx${x}`} x={sx(x)} y={Math.min(ay + 14, height - 4)} textAnchor="middle">
                {fmt(x)}
              </text>
            ))}
            {gy.filter((y) => y !== 0 && sy(y) > 10 && sy(y) < height - 8).map((y) => (
              <text key={`ly${y}`} x={Math.max(ax - 5, yLabelRoom)} y={sy(y) + 4} textAnchor="end">
                {fmt(y)}
              </text>
            ))}
          </g>

          {/* shaded inequalities */}
          {model.items.map((it) => {
            if (it.kind !== 'ineq' || !visible(it)) return null;
            const f = curveFn(model, it)!;
            const s = stroke(slots.get(it.id) ?? 0);
            const above = it.op === '>' || it.op === '>=';
            const edge = above ? 0 : height;
            const d = pathFor(f);
            if (!d) return null;
            const firstX = d.match(/^M([\d.-]+)/)?.[1] ?? '0';
            const lastX = d.match(/L([\d.-]+),[\d.-]+$/)?.[1] ?? String(width);
            return (
              <g key={`in${it.id}`}>
                <path d={`${d}L${lastX},${edge}L${firstX},${edge}Z`} fill={s.color} opacity={0.14} />
                <path d={d} fill="none" stroke={s.color} strokeWidth={2.25} strokeDasharray={it.op.length === 1 ? '7 5' : undefined} />
              </g>
            );
          })}

          {/* shaded vertical half-planes: x < c, x >= c */}
          {model.items.map((it) => {
            if (it.kind !== 'xineq' || !visible(it)) return null;
            const c = evaluate(it.node, scope, model.fns);
            if (!Number.isFinite(c)) return null;
            const s = stroke(slots.get(it.id) ?? 0);
            const X = Math.min(Math.max(sx(c), -1), width + 1);
            const right = it.op === '>' || it.op === '>=';
            return (
              <g key={`xi${it.id}`}>
                <rect x={right ? X : 0} y={0} width={right ? Math.max(0, width - X) : Math.max(0, X)} height={height} fill={s.color} opacity={0.14} />
                <line x1={X} x2={X} y1={0} y2={height} stroke={s.color} strokeWidth={2.25} strokeDasharray={it.op.length === 1 ? '7 5' : undefined} />
              </g>
            );
          })}

          {/* curves */}
          {model.items.map((it) => {
            if (it.kind !== 'curve' || !visible(it)) return null;
            const s = stroke(slots.get(it.id) ?? 0);
            return <path key={`c${it.id}`} d={pathFor(curveFn(model, it)!)} fill="none" stroke={s.color} strokeWidth={2.5} strokeDasharray={it.opts.dashed ? '7 5' : s.dash} strokeLinejoin="round" strokeLinecap="round" />;
          })}

          {/* vertical lines */}
          {model.items.map((it) => {
            if (it.kind !== 'vline' || !visible(it)) return null;
            const s = stroke(slots.get(it.id) ?? 0);
            const x = evaluate(it.node, scope, model.fns);
            return Number.isFinite(x) ? <line key={`v${it.id}`} x1={sx(x)} x2={sx(x)} y1={0} y2={height} stroke={s.color} strokeWidth={2.5} strokeDasharray={it.opts.dashed ? '7 5' : s.dash} /> : null;
          })}

          {/* key points */}
          {keys.map((k, i) => (
            <circle key={`k${i}`} cx={sx(k.x)} cy={sy(k.y)} r={picked === k ? 5.5 : 4} fill="var(--card)" stroke="var(--muted-foreground)" strokeWidth={1.5} />
          ))}

          {/* authored points */}
          {model.items.map((it) => {
            if (it.kind !== 'point' || !visible(it)) return null;
            const x = evaluate(it.x, scope, model.fns);
            const y = evaluate(it.y, scope, model.fns);
            if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
            const s = stroke(slots.get(it.id) ?? 0);
            return (
              <g key={`p${it.id}`}>
                <circle cx={sx(x)} cy={sy(y)} r={5.5} fill={s.color} stroke="var(--card)" strokeWidth={2} />
                <text x={sx(x) + 8} y={sy(y) - 8} fontSize={12} fill="var(--foreground)" className="tabular-nums" paintOrder="stroke" stroke="var(--card)" strokeWidth={3}>
                  {it.opts.label ? `${it.opts.label} ` : ''}({fmt(x)}, {fmt(y)})
                </text>
              </g>
            );
          })}

          {/* trace */}
          {trace && (
            <g pointerEvents="none">
              <circle cx={sx(trace.x)} cy={sy(trace.y)} r={5} fill={stroke(trace.n).color} stroke="var(--card)" strokeWidth={2} />
              <text x={Math.min(sx(trace.x) + 9, width - 90)} y={Math.max(sy(trace.y) - 10, 14)} fontSize={12} fill="var(--foreground)" className="tabular-nums" paintOrder="stroke" stroke="var(--card)" strokeWidth={3}>
                ({fmt(trace.x)}, {fmt(trace.y)})
              </text>
            </g>
          )}
          {picked && (
            <g pointerEvents="none">
              <text x={Math.min(sx(picked.x) + 9, width - 150)} y={Math.max(sy(picked.y) - 10, 14)} fontSize={12} fill="var(--foreground)" className="tabular-nums" paintOrder="stroke" stroke="var(--card)" strokeWidth={3}>
                {KIND_LABEL[picked.kind]} ({fmt(picked.x)}, {fmt(picked.y)})
              </text>
            </g>
          )}
        </svg>

        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button type="button" aria-label="Zoom in" onClick={() => setView((v) => zoom(v, 1 / 1.25))} className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'bg-card/90')}>
            <PlusIcon />
          </button>
          <button type="button" aria-label="Zoom out" onClick={() => setView((v) => zoom(v, 1.25))} className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'bg-card/90')}>
            <MinusIcon />
          </button>
          <button type="button" aria-label="Reset view" onClick={() => setView(startView)} className={cn(buttonVariants({ variant: 'outline', size: 'icon-sm' }), 'bg-card/90')}>
            <MaximizeIcon />
          </button>
        </div>
      </div>

      {same.length > 0 && (
        <p role="status" className="border-t bg-muted/40 px-3 py-2 text-sm">
          {same.map(([i, j]) => `Curves ${(slots.get(curves[i].id) ?? 0) + 1} and ${(slots.get(curves[j].id) ?? 0) + 1}`).join('; ')} are the same line: they share every point, so there are infinitely many solutions.
        </p>
      )}

      {/* expression list */}
      <ol className="divide-y border-t" aria-label="Expressions">
        {model.items.map((it, i) => {
          const n = slots.get(it.id);
          const s = n === undefined ? null : stroke(n);
          const isHidden = hidden.has(it.id) || !!it.opts.hidden;
          const slider = it.kind === 'slider' ? model.sliders[it.name] : null;
          return (
            <li key={i} className="flex items-start gap-2 px-2 py-1.5">
              {s ? (
                <button
                  type="button"
                  aria-label={isHidden ? 'Show on graph' : 'Hide from graph'}
                  aria-pressed={!isHidden}
                  onClick={() => setHidden((h) => { const next = new Set(h); if (next.has(it.id)) next.delete(it.id); else next.add(it.id); return next; })}
                  className="mt-1.5 flex size-7 shrink-0 items-center justify-center rounded-full border"
                  style={{ background: isHidden ? 'transparent' : s.color, borderColor: s.color }}
                >
                  {isHidden ? <EyeOffIcon className="size-3.5 text-muted-foreground" /> : <EyeIcon className="size-3.5 text-white" />}
                </button>
              ) : (
                <span className="mt-1.5 flex size-7 shrink-0 items-center justify-center text-xs text-muted-foreground tabular-nums">{i + 1}</span>
              )}
              <div className="min-w-0 flex-1">
                <input
                  value={it.src.split(';')[0]}
                  onChange={(e) => {
                    const rest = it.src.includes(';') ? it.src.slice(it.src.indexOf(';')) : '';
                    const next = [...lines];
                    next[i] = e.target.value + rest;
                    if (it.kind === 'slider') setOverrides(({ [it.name]: _drop, ...o }) => o);
                    update(next);
                  }}
                  aria-label={`Expression ${i + 1}`}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  placeholder="e.g. y = 2x + 1"
                  className="h-9 w-full rounded-md bg-transparent px-2 font-mono text-sm outline-none focus-visible:bg-muted"
                />
                {it.kind === 'error' && <p className="px-2 pb-1 text-xs text-error">{it.message}</p>}
                {slider && (
                  <div className="flex items-center gap-2 px-2 pb-1">
                    <span className="w-10 text-xs text-muted-foreground tabular-nums">{slider.min}</span>
                    <input
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={slider.value}
                      aria-label={`Slider ${it.kind === 'slider' ? it.name : ''}`}
                      onChange={(e) => {
                        // like Desmos: dragging rewrites the line's value, keeping its options (range, step…)
                        const rest = it.src.includes(';') ? it.src.slice(it.src.indexOf(';')) : '';
                        const next = [...lines];
                        next[i] = `${(it as { name: string }).name} = ${nice(Number(e.target.value))}${rest}`;
                        update(next);
                      }}
                      className="flex-1 accent-foreground"
                    />
                    <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">{slider.max}</span>
                    <span className="w-12 text-right font-mono text-sm tabular-nums">{nice(slider.value)}</span>
                  </div>
                )}
              </div>
              <button type="button" aria-label={`Delete expression ${i + 1}`} onClick={() => update(lines.filter((_, j) => j !== i))} className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'mt-1 text-muted-foreground')}>
                <Trash2Icon />
              </button>
            </li>
          );
        })}
        {/* automatic sliders for letters that aren't defined */}
        {Object.entries(model.sliders)
          .filter(([, s]) => s.auto)
          .map(([name, s]) => (
            <li key={`auto-${name}`} className="flex items-center gap-2 px-2 py-2">
              <span className="flex size-7 shrink-0 items-center justify-center font-mono text-sm">{name}</span>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} aria-label={`Slider ${name}`} onChange={(e) => setOverrides((o) => ({ ...o, [name]: Number(e.target.value) }))} className="flex-1 accent-foreground" />
              <span className="w-12 text-right font-mono text-sm tabular-nums">{nice(s.value)}</span>
            </li>
          ))}
      </ol>

      <div className="flex flex-wrap items-center gap-1 border-t bg-muted/40 px-2 py-1.5">
        <button type="button" onClick={() => update([...lines, ''])} className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
          <PlusIcon /> Add
        </button>
        <button type="button" onClick={() => setShowTable((t) => !t)} aria-expanded={showTable} className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
          <Table2Icon /> Values
        </button>
        <button
          type="button"
          onClick={() => {
            update(initial);
            setOverrides({});
            setHidden(new Set());
            setView(startView);
            setPicked(null);
          }}
          className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
        >
          <RotateCcwIcon /> Reset
        </button>
        {onOpenFull && (
          <button type="button" onClick={() => onOpenFull(lines)} className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
            <ExternalLinkIcon /> Open in graphing tool
          </button>
        )}
        <span className="ml-auto hidden text-xs text-muted-foreground lg:inline">Drag to move · scroll or pinch to zoom · tap a dot</span>
      </div>

      {showTable && curves.length > 0 && (
        <div className="overflow-x-auto border-t p-2">
          <table className="w-full text-right text-sm tabular-nums">
            <thead>
              <tr className="text-muted-foreground">
                <th className="px-2 py-1 text-left font-medium">x</th>
                {curves.map((it) => (
                  <th key={it.id} className="px-2 py-1 font-mono font-medium" style={{ color: stroke(slots.get(it.id) ?? 0).color }}>
                    {it.kind === 'curve' && it.name ? `${it.name}(x)` : `y${curves.length > 1 ? (slots.get(it.id) ?? 0) + 1 : ''}`}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 9 }, (_, i) => Math.round((view.x0 + view.x1) / 2 / step) * step + (i - 4) * step).map((x) => (
                <tr key={x} className="border-t">
                  <td className="px-2 py-1 text-left">{fmt(x)}</td>
                  {curveFns.map((f, j) => (
                    <td key={j} className="px-2 py-1">{Number.isFinite(f(x)) ? fmt(f(x)) : '—'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}

export default Graph;
