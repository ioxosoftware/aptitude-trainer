export interface View {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export const DEFAULT_VIEW: View = { x0: -10, x1: 10, y0: -10, y1: 10 };

/** 1, 2, 5 × 10^n step giving roughly `target` grid lines across `span`. */
export function niceStep(span: number, target = 8): number {
  const raw = span / target;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}

/** Parse "window: -10..10, -5..15" (x range, then y range). */
export function parseWindow(s: string): View | null {
  const m = s.match(/(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)/);
  if (!m) return null;
  const [x0, x1, y0, y1] = m.slice(1).map(Number);
  return x1 > x0 && y1 > y0 ? { x0, x1, y0, y1 } : null;
}

/** Keep the y-range at the same scale as x for a given pixel aspect, centred on the current middle. */
export function fitAspect(v: View, width: number, height: number): View {
  const xs = (v.x1 - v.x0) / width;
  const ys = (v.y1 - v.y0) / height;
  if (Math.abs(xs - ys) / xs < 0.02) return v;
  const cy = (v.y0 + v.y1) / 2;
  const half = (xs * height) / 2;
  return { ...v, y0: cy - half, y1: cy + half };
}

export function zoom(v: View, factor: number, cx = (v.x0 + v.x1) / 2, cy = (v.y0 + v.y1) / 2): View {
  return { x0: cx + (v.x0 - cx) * factor, x1: cx + (v.x1 - cx) * factor, y0: cy + (v.y0 - cy) * factor, y1: cy + (v.y1 - cy) * factor };
}

export function pan(v: View, dx: number, dy: number): View {
  return { x0: v.x0 + dx, x1: v.x1 + dx, y0: v.y0 + dy, y1: v.y1 + dy };
}
