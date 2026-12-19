import { expect, test } from '@playwright/test';

test('course: open a lesson, mark sections read, progress persists', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Course' })).toBeVisible();
  await page.getByRole('link', { name: 'Start lesson' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'How the aptitude test works' })).toBeVisible();

  await page.getByRole('button', { name: 'Mark section as read' }).first().click();
  await expect(page.getByText(/min · 1 of \d+ sections read/)).toBeVisible();

  // unmark from the contents list, then mark again
  await page.getByRole('button', { name: 'Marked as read. Tap to unmark' }).first().click();
  await expect(page.getByText(/min · 0 of \d+ sections read/)).toBeVisible();
  await page.getByRole('button', { name: 'Mark section as read' }).first().click();

  await page.reload();
  await expect(page.getByText(/min · 1 of \d+ sections read/)).toBeVisible();

  await page.getByRole('button', { name: 'Mark whole lesson as read' }).click();
  await expect(page.getByText('✓ Lesson complete')).toBeVisible();

  await page.goto('/');
  await expect(page.getByText(/1 of \d+ lessons done/)).toBeVisible();
  await expect(page.getByText('Up next')).toBeVisible();
});
