import { parseBlocks, parseLesson, slugify } from './parse';

const sample = `---
id: lin-1
title: Solving equations
unit: linear
order: 1
minutes: 10
practice: linear
---
Intro text with $x$.

## The balance idea
An equation is a balance.
Second line of the same paragraph.

- one
- two
  continued

| Rule | Example |
| --- | --- |
| $a^m a^n = a^{m+n}$ | $x^2 x^3 = x^5$ |

$$3x + 5 = 20$$

> **Tip:** check your answer.

:::example Solve $3x+5=20$
Subtract 5: $3x = 15$.
:::

## Checking answers
:::try What is $x$ if $2x - 3 = 11$?
answer: $x = 7$
verify: {"kind":"solveLinear","equation":"2x-3=11"}
Add 3, divide by 2.
:::
`;

describe('lesson parser', () => {
  const l = parseLesson(sample);
  it('reads frontmatter', () => {
    expect(l).toMatchObject({ id: 'lin-1', unit: 'linear', order: 1, minutes: 10, practice: 'linear' });
  });
  it('splits ## sections with slug ids', () => {
    expect(l.sections.map((s) => s.id)).toEqual(['the-balance-idea', 'checking-answers']);
    expect(l.intro).toEqual([{ type: 'p', text: 'Intro text with $x$.' }]);
  });
  it('parses block types', () => {
    const types = l.sections[0].blocks.map((b) => b.type);
    expect(types).toEqual(['p', 'ul', 'table', 'math', 'tip', 'example']);
    expect(l.sections[0].blocks[1]).toEqual({ type: 'ul', items: ['one', 'two continued'] });
  });
  it('parses try blocks with answer and verify', () => {
    const t = l.sections[1].blocks[0];
    expect(t).toMatchObject({ type: 'try', answer: '$x = 7$', verify: { kind: 'solveLinear' } });
  });
  it('lines before answer: belong to the question', () => {
    const l2 = parseLesson(sample.replace(':::try What is $x$ if $2x - 3 = 11$?\n', ':::try Pick one\nA. one\n\nB. two\n'));
    const t = l2.sections[1].blocks[0];
    expect(t.type === 'try' && t.body.length).toBe(2);
  });
  it('parses graph blocks', () => {
    const b = parseBlocks(':::graph Moving a parabola\ny = a(x - h)^2 + k\na = 1; range=-3..3\nwindow: -10..10, -5..15\n:::'.split('\n'))[0];
    expect(b).toEqual({ type: 'graph', title: 'Moving a parabola', lines: ['y = a(x - h)^2 + k', 'a = 1; range=-3..3'], window: 'window: -10..10, -5..15' });
  });
  it('rejects broken files', () => {
    expect(() => parseLesson('no frontmatter')).toThrow();
    expect(() => parseLesson(sample.replace('answer: $x = 7$', ''))).toThrow(/answer/);
  });
  it('slugify keeps letters from math', () => {
    expect(slugify('Why $x^2$ matters!')).toBe('why-x-2-matters');
    expect(slugify('Finding $f^{-1}(a)$ fast')).toBe('finding-f-1-a-fast');
  });
});
