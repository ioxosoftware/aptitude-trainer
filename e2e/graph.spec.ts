import { expect, test } from '@playwright/test';

test('graph: edit equations, see errors, drag a slider, persist', async ({ page }) => {
  await page.goto('/graph');
  const graph = page.getByRole('img', { name: /Graph of/ });
  await expect(graph).toBeVisible();
  await expect(graph).toHaveAttribute('aria-label', /y = 2x \+ 1/);

  // typing a broken expression shows an error; fixing it clears it
  const first = page.getByRole('textbox', { name: 'Expression 1' });
  await first.fill('y = 2x +');
  await expect(page.getByText('Expression ended early')).toBeVisible();
  await first.fill('y = 3x - 2');
  await expect(page.getByText('Expression ended early')).toHaveCount(0);
  await expect(graph).toHaveAttribute('aria-label', /y = 3x - 2/);

  // dragging a slider rewrites its line (Desmos-style)
  await page.getByRole('slider', { name: 'Slider a' }).fill('2.5');
  await expect(page.getByRole('textbox', { name: 'Expression 3' })).toHaveValue('a = 2.5');

  // values table
  await page.getByRole('button', { name: 'Values' }).click();
  await expect(page.getByRole('cell', { name: '-2' }).first()).toBeVisible();

  // persisted across reloads
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Expression 1' })).toHaveValue('y = 3x - 2');
});
