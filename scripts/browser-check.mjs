import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
await mkdir('test-results', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    assert.equal(await page.locator('h1').count(), 1);
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `overflow ${width}`,
    );
    const missing = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.map((l) => l.getAttribute('href')).filter((h) => !document.querySelector(h)),
      );
    assert.deepEqual(missing, []);
    await page.screenshot({ path: `test-results/home-${width}.png` });
    if (width < 1200) {
      const open = page.getByRole('button', { name: 'Abrir menu' });
      await open.click();
      await page.waitForTimeout(450);
      assert.ok(await page.getByRole('dialog').isVisible());
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab');
        assert.ok(await page.evaluate(() => !!document.activeElement.closest('dialog')));
      }
      await page.screenshot({ path: `test-results/menu-${width}.png` });
      await page.keyboard.press('Escape');
      assert.ok(await open.evaluate((el) => el === document.activeElement));
      assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      await open.click();
      await page
        .getByRole('dialog')
        .getByRole('link', { name: /Planos/ })
        .click();
      await page.waitForTimeout(700);
      assert.ok(!(await page.getByRole('dialog').isVisible()));
    }
    for (const section of await page.locator('main section').all()) {
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(650);
    }
    const broken = await page
      .locator('img')
      .evaluateAll((imgs) =>
        imgs
          .filter(
            (i) =>
              getComputedStyle(i).display !== 'none' &&
              i.getBoundingClientRect().width > 0 &&
              !i.naturalWidth,
          )
          .map((i) => i.src),
      );
    assert.deepEqual(broken, []);
    await page.locator('#locais').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    if (width === 1440) {
      await page.locator('[data-local="1"] a').focus();
      assert.equal(await page.locator('[data-previa="1"]').evaluate((el) => el.style.opacity), '1');
    }
    await page.screenshot({ path: `test-results/locais-${width}.png` });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);
    assert.equal(
      await page.locator('.hero-title').evaluate((el) => getComputedStyle(el).animationName),
      'none',
    );
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
    console.log(`PASS ${width}px: anchors, images, layout, reduced motion, keyboard`);
  }
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://localhost:3000');
  assert.ok(await page.locator('h1').isVisible());
  assert.equal(
    await page.locator('#apresentacao h2').evaluate((el) => getComputedStyle(el).opacity),
    '1',
  );
  await context.close();
  assert.deepEqual(errors, []);
  console.log('PASS no JavaScript content and no browser errors');
} finally {
  await browser.close();
}
