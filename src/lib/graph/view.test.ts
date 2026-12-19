import { fitAspect, niceStep, parseWindow, zoom } from './view';

describe('graph view', () => {
  it('chooses 1-2-5 steps', () => {
    expect(niceStep(20)).toBe(2);
    expect(niceStep(200)).toBe(20);
    expect(niceStep(4)).toBe(0.5);
  });
  it('parses windows', () => {
    expect(parseWindow('window: -5..5, -2..20')).toEqual({ x0: -5, x1: 5, y0: -2, y1: 20 });
    expect(parseWindow('nonsense')).toBeNull();
  });
  it('zooms around a point and keeps square units', () => {
    expect(zoom({ x0: -10, x1: 10, y0: -10, y1: 10 }, 0.5, 2, 0)).toEqual({ x0: -4, x1: 6, y0: -5, y1: 5 });
    const v = fitAspect({ x0: -10, x1: 10, y0: -10, y1: 10 }, 400, 200);
    expect(v.y1 - v.y0).toBeCloseTo(10);
  });
});
