import { expect, test } from '@playwright/test';

test('desktop lesson: sidebar contents, keyboard read-marking, persisted', async ({ page }) => {
  await page.goto('/learn/linear-1');
  await expect(page.locator('section').first()).toBeVisible();
  const toc = page.getByRole('navigation', { name: 'Lesson contents' });
  await expect(toc).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main' }).first()).toBeVisible();

  // mark the first section with the keyboard; it should advance to the next section
  await page.locator('body').click({ position: { x: 5, y: 5 } });
  await page.keyboard.press('m');
  await expect(page.getByText(/^1 of \d+ sections read$/).first()).toBeVisible();
  await expect(toc.getByRole('link', { name: /2\./ })).toHaveAttribute('aria-current', 'location');

  // J then M marks the third section
  await page.keyboard.press('j');
  await page.keyboard.press('m');
  await expect(page.getByText(/^2 of \d+ sections read$/).first()).toBeVisible();
  const toggles = toc.getByRole('button');
  await expect(toggles.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(toggles.nth(1)).toHaveAttribute('aria-pressed', 'false');
  await expect(toggles.nth(2)).toHaveAttribute('aria-pressed', 'true');

  // unmark from the sidebar, then reload: state persists
  await toggles.nth(2).click();
  await page.reload();
  await expect(page.getByText(/^1 of \d+ sections read$/).first()).toBeVisible();

  // ] goes to the next lesson (once the lesson body has loaded)
  await expect(page.locator('section').first()).toBeVisible();
  await page.keyboard.press(']');
  await expect(page).toHaveURL(/\/learn\/linear-2$/);
});
