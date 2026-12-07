import { test, type Page } from '@playwright/test';

// Captures the README screenshots. Runs in CI and is uploaded as an artifact.
const shots: { name: string; selector: string; settle: number }[] = [
  { name: 'hero', selector: '#top', settle: 2200 },
  { name: 'sound', selector: '#sound', settle: 1200 },
  { name: 'tactics', selector: '#tactics', settle: 1200 },
  { name: 'penalty', selector: '.penalty', settle: 1200 },
  { name: 'player-one', selector: '#player-one', settle: 1500 },
  { name: 'full-time', selector: '#full-time', settle: 1200 },
];

async function jump(page: Page, selector: string) {
  await page.evaluate((sel) => {
    const el = document.querySelector<HTMLElement>(sel);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 20);
  }, selector);
}

async function begin(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /continue silent/i }).click({ timeout: 20_000 });
  await page.mouse.move(1000, 80);
  await page.waitForTimeout(1800);
}

test('capture desktop screenshots', async ({ page }) => {
  await begin(page);
  for (const s of shots) {
    await jump(page, s.selector);
    await page.waitForTimeout(s.settle);
    await page.screenshot({ path: `docs/screenshots/${s.name}.png` });
  }
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('capture mobile screenshots', async ({ page }) => {
    await begin(page);
    for (const s of shots.slice(0, 5)) {
      await jump(page, s.selector);
      await page.waitForTimeout(1000);
      await page.screenshot({ path: `docs/screenshots/mobile-${s.name}.png` });
    }
  });
});
