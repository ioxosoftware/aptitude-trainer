import katex from 'katex';
import 'katex/dist/katex.min.css';
import { memo, useMemo } from 'react';

/** Renders text with inline $...$ KaTeX. `\$` is a literal dollar sign. */
export function renderMathText(src: string): string {
  const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const DOLLAR = '\u0000';
  const s = src.replace(/\\\$/g, DOLLAR);
  const parts = s.split('$');
  // Keep punctuation that directly follows inline math on the same line as the math.
  const glue: string[] = parts.map(() => '');
  for (let i = 1; i < parts.length; i += 2) {
    const m = parts[i + 1]?.match(/^[.,;:!?)"'”’]+/);
    if (m) {
      glue[i] = m[0];
      parts[i + 1] = parts[i + 1].slice(m[0].length);
    }
  }
  return parts
    .map((part, i) => {
      if (i % 2 === 0)
        return escapeHtml(part.replace(new RegExp(DOLLAR, 'g'), '$'))
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, '$1<em>$2</em>')
          .replace(/\n/g, '<br/>');
      try {
        const html = katex.renderToString(part.replace(new RegExp(DOLLAR, 'g'), '\\$'), { throwOnError: false, output: 'html' });
        return glue[i] ? `<span style="white-space:nowrap">${html}${escapeHtml(glue[i])}</span>` : html;
      } catch {
        return escapeHtml(part);
      }
    })
    .join('');
}

export const MathText = memo(function MathText({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => renderMathText(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
});
