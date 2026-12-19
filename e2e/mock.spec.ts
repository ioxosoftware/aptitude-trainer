import { expect, test } from '@playwright/test';

test('full mock exam: timing, warnings, auto-submit, results, persistence', async ({ page }) => {
  await page.clock.install({ time: new Date('2027-01-10T09:00:00') });
  await page.goto('/mock');
  await page.getByRole('button', { name: 'Start mock exam' }).click();

  // Math section: 46:00 countdown
  await expect(page.getByTestId('countdown')).toHaveText('46:00');
  await page.getByRole('button', { name: /^A/ }).first().click();
  await page.getByRole('button', { name: /^Next/ }).click();
  await page.getByRole('button', { name: /Flag/ }).click();
  await expect(page.getByTestId('pace')).toContainText(/1\/\d+ answered/);

  // 10-minute warning
  await page.clock.fastForward('36:01');
  await expect(page.getByRole('alert')).toContainText('10 minutes left');
  await expect(page.getByTestId('pace')).toContainText('Behind by');

  // auto-submit at 0 → break screen
  await page.clock.fastForward('10:00');
  await expect(page.getByRole('heading', { name: 'Math section complete' })).toBeVisible();
  await page.getByRole('button', { name: 'Start reading section now' }).click();

  // Reading section: 51:00, passage visible
  await expect(page.getByTestId('countdown')).toHaveText('51:00');
  await expect(page.getByRole('article')).toBeVisible();
  await page.getByRole('button', { name: /^B/ }).first().click();

  // Reload mid-section: session survives
  await page.reload();
  await expect(page.getByTestId('pace')).toContainText('1/');

  await page.clock.fastForward('51:01');
  await expect(page.getByRole('heading', { name: 'Mock results' })).toBeVisible();
  await expect(page.getByTestId('math-score')).toHaveText(/\/33$/);
  await expect(page.getByTestId('reading-score')).toHaveText(/\/\d+$/);

  // Results persist and the misses landed in the review queue
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Mock results' })).toBeVisible();
  await page.goto('/mock');
  await expect(page.getByText('History')).toBeVisible();
});

test('drill shows a worked solution and progress survives export/import', async ({ page }) => {
  await page.goto('/drill?topic=mixed&difficulty=any&count=10');
  await page.getByRole('button', { name: /^A/ }).first().click();
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByText(/Worked solution|Why/)).toBeVisible();

  await page.goto('/more');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export JSON' }).click()]);
  const path = await download.path();

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  page.on('dialog', (d) => d.accept());
  await page.getByTestId('import-file').setInputFiles(path!);
  await expect(page.getByRole('status')).toHaveText('Progress restored from backup.');
  await page.goto('/stats');
  await expect(page.getByText('Questions', { exact: true }).locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]')).toContainText('1');
});
