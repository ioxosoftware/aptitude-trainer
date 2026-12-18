import { makeWarmupItem } from './warmup';
import { mulberry32 } from './random';
import { choiceNumbers } from './verify/numeric';
import { latexToAscii } from './verify/latex';
import { evaluate } from 'mathjs';

describe('warmup generator', () => {
  it('always produces 4 distinct choices with the right answer', () => {
    const rng = mulberry32(42);
    for (let i = 0; i < 500; i++) {
      const item = makeWarmupItem(rng);
      expect(item.choices).toHaveLength(4);
      expect(new Set(item.choices).size).toBe(4);
      // independently evaluate the prompt
      let src = latexToAscii(item.prompt).replace(/ of /, ' * ');
      const ifm = src.match(/^If x = (-?\d+)\s*,\s*then (.*?)\s*=\s*$/);
      let scope: Record<string, number> = {};
      if (ifm) {
        scope = { x: Number(ifm[1]) };
        src = ifm[2].replace(/(\d)x/, '$1*x');
      }
      if (/^\d+ \* \d+$/.test(src) && item.prompt.includes('\\%')) src = src.replace(' * ', '/100 * ');
      const expected = Number(evaluate(src, scope));
      const got = choiceNumbers(item.choices[item.answer]);
      expect(got && Math.abs(got[0] - expected) < 1e-9, `${item.prompt} -> ${item.choices[item.answer]} (want ${expected})`).toBe(true);
    }
  });
});
