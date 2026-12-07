import { test, expect, type Page } from '@playwright/test';

async function open(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  await page.goto('/');
  return errors;
}

async function start(page: Page) {
  await page.getByRole('button', { name: /press start/i }).click({ timeout: 20_000 });
  await expect(page.getByRole('heading', { level: 1, name: 'Kizito Kayizzi' })).toBeVisible();
  await expect(page.locator('.loader')).toHaveCount(0, { timeout: 10_000 });
}

async function jump(page: Page, id: string) {
  await page.evaluate((sel) => {
    const el = document.querySelector<HTMLElement>(sel);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40);
  }, id);
  await page.waitForTimeout(500);
}

test('loads, starts and renders every section without errors', async ({ page }) => {
  const errors = await open(page);
  await expect(page.locator('.loader-count')).toBeVisible();
  await start(page);
  for (const id of ['#sound', '#tactics', '#player-one', '#full-time']) {
    await expect(page.locator(id)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test('pressing start unlocks the first achievement', async ({ page }) => {
  await open(page);
  await start(page);
  await expect(page.locator('.toast', { hasText: 'Insert Coin' })).toBeVisible();
});

test('drum machine toggles steps and plays', async ({ page }) => {
  const errors = await open(page);
  await start(page);
  await jump(page, '#sound');
  const step = page.getByRole('button', { name: 'KICK step 2' });
  await expect(step).toHaveAttribute('aria-pressed', 'false');
  await step.click();
  await expect(step).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Stop', exact: true })).toBeVisible();
  await expect(page.locator('.step.now').first()).toBeVisible({ timeout: 5_000 });
  await page.getByRole('button', { name: 'Stop', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('tactics board shows the hovered player', async ({ page }) => {
  await open(page);
  await start(page);
  await jump(page, '#tactics');
  await page.getByRole('button', { name: /GK number 1, Terraform/ }).focus();
  await expect(page.locator('.card h3')).toHaveText('Terraform');
});

test('penalty shootout runs to full time', async ({ page }) => {
  const errors = await open(page);
  await start(page);
  await jump(page, '.penalty');
  const zones = ['top left', 'top middle', 'top right', 'bottom left', 'bottom right'];
  for (let i = 0; i < 5; i++) {
    await page.getByRole('button', { name: `Shoot ${zones[i]}` }).click({ timeout: 15_000 });
    await expect(page.getByTestId('shots')).toHaveText(`${i + 1}/5`, { timeout: 5_000 });
  }
  await expect(page.locator('.penalty h3')).toHaveText('FULL TIME');
  await expect(page.getByRole('button', { name: /replay|again/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test('the konami code unlocks a secret', async ({ page }) => {
  await open(page);
  await start(page);
  for (const k of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) {
    await page.keyboard.press(k);
  }
  await expect(page.locator('.toast', { hasText: 'Old School' })).toBeVisible();
});

test('reaching the footer unlocks Final Whistle and raises the level', async ({ page }) => {
  await open(page);
  await start(page);
  const before = Number(await page.getByTestId('level').textContent());
  await jump(page, '#full-time');
  await page.waitForTimeout(800);
  await expect(page.locator('.toast', { hasText: 'Final Whistle' })).toBeVisible();
  expect(Number(await page.getByTestId('level').textContent())).toBeGreaterThan(before);
});
