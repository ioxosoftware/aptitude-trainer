import { renderMathText } from './MathText';

describe('renderMathText', () => {
  it('keeps trailing punctuation with inline math', () => {
    const html = renderMathText('all over $2a$." Done');
    expect(html).toMatch(/white-space:nowrap.*katex.*\.&quot;|white-space:nowrap.*katex.*\."/s);
    expect(html.endsWith(' Done')).toBe(true);
  });
  it('renders bold and literal dollars', () => {
    expect(renderMathText('**Cost** is \\$5')).toBe('<strong>Cost</strong> is $5');
  });
});
