/**
 * Convert the LaTeX-ish strings used in question choices into plain expressions
 * that mathjs can parse. Deliberately small: it handles the notation the bank uses.
 */

function replaceBraced(src: string, cmd: string, args: number, build: (a: string[]) => string): string {
  let out = src;
  for (;;) {
    const i = out.indexOf(cmd);
    if (i < 0) return out;
    let j = i + cmd.length;
    const parts: string[] = [];
    for (let k = 0; k < args; k++) {
      while (out[j] === ' ') j++;
      if (out[j] !== '{') {
        // single-token argument, e.g. \sqrt2 or \frac12
        parts.push(out[j] ?? '');
        j++;
        continue;
      }
      let depth = 0;
      const start = j;
      for (; j < out.length; j++) {
        if (out[j] === '{') depth++;
        else if (out[j] === '}') {
          depth--;
          if (depth === 0) break;
        }
      }
      parts.push(out.slice(start + 1, j));
      j++;
    }
    out = out.slice(0, i) + build(parts) + out.slice(j);
  }
}

export function latexToAscii(input: string): string {
  let s = input.trim();
  s = s.replace(/(\d)\{,\}(\d{3})/g, '$1$2'); // KaTeX thousands separator 1{,}600
  s = s.replace(/\$/g, ' ');
  s = s.replace(/\\\$/g, '');
  s = s.replace(/\\(left|right|displaystyle|,|;|!|quad)/g, '');
  s = s.replace(/\\text\{([^}]*)\}/g, ' $1 ');
  s = s.replace(/\\mathrm\{([^}]*)\}/g, ' $1 ');
  s = s.replace(/\\[dt]?frac/g, '\\frac');
  // a whole number written right before a numeric fraction is a mixed number: 5\frac{7}{8} = 5 + 7/8
  s = s.replace(/(\d+)\s*\\frac\{(\d+)\}\{(\d+)\}/g, '(($1)+($2)/($3))');
  s = replaceBraced(s, '\\frac', 2, ([a, b]) => `((${a})/(${b}))`);
  // nth roots: \sqrt[3]{x} -> nthRoot(x, 3); a leading space keeps "3x\sqrt{2}" from becoming one symbol "xsqrt"
  s = s.replace(/\\sqrt\[(\d+)\]\s*\{/g, (_m, n: string) => ` \\nthroot${n}{`);
  for (let k = 0; k < 20 && /\\nthroot\d+/.test(s); k++) {
    const m = s.match(/\\nthroot(\d+)/)!;
    s = replaceBraced(s, `\\nthroot${m[1]}`, 1, ([a]) => ` nthRoot(${a}, ${m[1]})`);
  }
  s = replaceBraced(s, '\\sqrt', 1, ([a]) => ` sqrt(${a})`);
  s = s.replace(/\^\{([^{}]*)\}/g, '^($1)');
  s = s.replace(/\\(cdot|times)/g, '*');
  s = s.replace(/\\div/g, '/');
  s = s.replace(/\\pm/g, '±');
  s = s.replace(/\\(leq|le)\b/g, '<=').replace(/\\(geq|ge)\b/g, '>=');
  s = s.replace(/≤/g, '<=').replace(/≥/g, '>=');
  s = s.replace(/\\%/g, '').replace(/%/g, '');
  s = s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
  s = s.replace(/[{}]/g, (c) => (c === '{' ? '(' : ')'));
  s = s.replace(/\\/g, '');
  // thousands separators: 1,200 -> 1200 (comma followed by exactly three digits and no more)
  s = s.replace(/(\d),(\d{3})(?!\d)/g, '$1$2');
  return s.replace(/\s+/g, ' ').trim();
}

/** Insert explicit multiplication where mathjs would otherwise see a function call. */
export function explicitMultiply(expr: string): string {
  const FUNCS = new Set(['sqrt', 'nthRoot', 'abs', 'max', 'min', 'sign', 'round', 'floor', 'ceil']);
  return expr.replace(/([a-zA-Z]+|[0-9)])\s*\(/g, (m, tok: string) => {
    if (FUNCS.has(tok)) return m;
    return `${tok}*(`;
  });
}
