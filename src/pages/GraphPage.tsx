import { useState } from 'react';
import Graph from '@/components/graph/Graph';
import { PageTitle } from '@/components/ui';

export const GRAPH_KEY = 'aptitude-trainer:graph';
const KEY = GRAPH_KEY;
const START = ['y = 2x + 1', 'y = a(x - h)^2 + k', 'a = 1; range=-3..3; step=0.5', 'h = 2; range=-6..6; step=0.5', 'k = -3; range=-8..8; step=0.5'];

function load(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return Array.isArray(v) && v.every((x) => typeof x === 'string') ? v : START;
  } catch {
    return START;
  }
}

export default function GraphPage() {
  const [lines] = useState(load);
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle sub="Type an equation to graph it. Letters other than x and y become sliders. Tap a grey dot for intercepts, turning points and intersections.">
        Graph
      </PageTitle>
      <Graph lines={lines} size="tall" onLinesChange={(l) => localStorage.setItem(KEY, JSON.stringify(l))} />
      <div className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        <p><code className="font-mono text-foreground">y = 3x - 2</code> or just <code className="font-mono text-foreground">3x - 2</code>: a line</p>
        <p><code className="font-mono text-foreground">f(x) = x^2</code> then <code className="font-mono text-foreground">f(x - 3) + 1</code>: named functions</p>
        <p><code className="font-mono text-foreground">y &lt; -x + 4</code>: shaded inequality (dashed edge = strict)</p>
        <p><code className="font-mono text-foreground">x = 2</code>, <code className="font-mono text-foreground">(3, 5)</code>, <code className="font-mono text-foreground">|x - 4|</code>, <code className="font-mono text-foreground">sqrt(x)</code>, <code className="font-mono text-foreground">2^x</code></p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">The real test has no calculator or graphing tool. Use this to understand the shapes, then practise by hand.</p>
    </div>
  );
}
