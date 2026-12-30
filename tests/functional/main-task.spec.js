import { test, expect } from '@playwright/test';

async function tabTo(page, locator) {
  for (let i = 0; i < 80; i += 1) {
    if (await locator.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('not reachable by keyboard');
}

test('add a gap, take a starter deck and drill it using only the keyboard', async ({ page }) => {
  await page.route('https://openrouter.ai/**', (r) => r.fulfill({ json: { data: [] }, headers: { 'access-control-allow-origin': '*' } })); // tabbing may pass the assistant
  await page.clock.install({ time: new Date(2027, 0, 15, 9, 0, 0) });
  await page.goto('./#/');
  await tabTo(page, page.getByRole('button', { name: 'Add a gap' }));
  await page.keyboard.press('Enter');
  await tabTo(page, page.getByLabel('Skill'));
  await page.keyboard.type('SQL');
  await page.keyboard.press('Enter');
  const choose = page.getByLabel('Or start from 15 ready cards');
  await tabTo(page, choose);
  await page.keyboard.type('SQL');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('heading', { name: 'SQL', level: 1 })).toBeVisible();
  await tabTo(page, page.getByRole('link', { name: 'Drill', exact: true }));
  await page.keyboard.press('Enter');
  await tabTo(page, page.getByRole('button', { name: 'Start' }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('10 to go.')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: /3 Good tomorrow/ })).toBeVisible();
  await page.keyboard.press('3');
  await expect(page.getByText('9 to go.')).toBeVisible();
  await page.keyboard.press('u');
  await expect(page.getByText('10 to go.')).toBeVisible();
  await page.keyboard.press('Space');
  await page.keyboard.press('3');
  await expect(page.getByText('9 to go.')).toBeVisible();
  // Ten minutes pass: the current card is finished, then the summary shows.
  await page.clock.fastForward('11:00');
  await page.keyboard.press('Space');
  await page.keyboard.press('4');
  await expect(page.getByRole('heading', { name: 'Time for a break' })).toBeVisible();
  await tabTo(page, page.getByRole('button', { name: 'Two more minutes' }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('8 to go.')).toBeVisible();
});
