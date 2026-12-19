import { parseBlocks } from './parse';
import { tryChoices } from './tryChoices';

const make = (answer: string) =>
  parseBlocks(`:::try Q?\n- **A.** 60\n- **B.** $120$\n- **C.** 295\n- **D.** 170\nanswer: ${answer}\nWhy.\n:::`.split('\n'))[0] as never;

describe('tryChoices', () => {
  it('reads a letter key', () => expect(tryChoices(make('C — because'))?.correct).toBe(2));
  it('matches a value key to a choice', () => expect(tryChoices(make('$120$'))?.correct).toBe(1));
  it('compares money and percents by value', () => {
    const t = parseBlocks(':::try Q?\n- **A.** \\$21.68\n- **B.** 25%\n- **C.** \\$30.00\n- **D.** 75%\nanswer: \\$30\n:::'.split('\n'))[0] as never;
    expect(tryChoices(t)?.correct).toBe(2);
  });
  it('returns null when the value matches nothing', () => expect(tryChoices(make('$121$'))).toBeNull());
  it('ignores Try-its without lettered choices', () => {
    const t = parseBlocks(':::try Q?\nanswer: $5$\n:::'.split('\n'))[0] as never;
    expect(tryChoices(t)).toBeNull();
  });
});
