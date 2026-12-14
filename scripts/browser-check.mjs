// Com o servidor rodando: TEST_BASE_URL=http://127.0.0.1:3001 node scripts/browser-check.mjs
import { chromium, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = (process.env.TEST_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const url = (path = '') => `${base}/${path}`;
const modalidadesComPrecos = [
  ['Triathlon e duathlon online', 'tri-online'],
  ['Triathlon e duathlon presencial', 'planospresenciais'],
  ['Corrida online', 'corrida-online'],
  ['Corrida presencial', 'corrida'],
  ['Natação', 'natacao'],
  ['Ciclismo', 'ciclismo'],
];

function enderecoDaSecao(endereco) {
  const destino = new URL(endereco, url());
  return `${destino.origin}${destino.pathname.replace(/\/$/, '')}${destino.hash}`;
}

async function verificarDestinoDePrecos(page, rota) {
  await expect.poll(() => enderecoDaSecao(page.url())).toBe(enderecoDaSecao(url(`${rota}#planos`)));
  const secao = page.locator('#planos');
  await expect(
    secao.getByRole('heading', { name: 'Planos e valores', exact: true }),
  ).toBeInViewport();
  return secao;
}

async function verificarAtalhoDePrecos(page, menu) {
  await menu.locator('summary').filter({ hasText: 'Treinamento' }).click();
  await menu.getByRole('link', { name: 'Planos e valores', exact: true }).click();
  const indice = await verificarDestinoDePrecos(page, 'treinamento');
  for (const [nome, rota] of modalidadesComPrecos) {
    const link = indice.getByRole('link', { name: nome, exact: true });
    await expect
      .poll(async () => enderecoDaSecao(await link.getAttribute('href')))
      .toBe(enderecoDaSecao(url(`${rota}#planos`)));
  }
  await indice.getByRole('link', { name: 'Triathlon e duathlon online', exact: true }).click();
  const precos = await verificarDestinoDePrecos(page, 'tri-online');
  await expect(
    precos.getByRole('heading', { name: 'Triathlon Básico Online', exact: true }),
  ).toBeVisible();
  await expect(precos).toContainText(/R\$\s*430,00/);
}

async function verificarCatalogos(page) {
  const grades = {
    'tri-online': [
      ['Triathlon Básico Online', 430, 8, 40, 60],
      ['Triathlon Prime Online', 560, 8, 39, 60],
      ['Duathlon Básico Online', 370, 8, 42, 60],
      ['Duathlon Prime Online', 510, 8, 41, 60],
    ],
    'corrida-online': [
      ['Corrida Básico Online', 275, 9, 46, 60],
      ['Corrida Prime Online', 390, 9, 45, 60],
      ['Corrida Coach Manocchio', 780, 9, 47, 60],
    ],
    ciclismo: [
      ['Ciclismo Básico', 350, 15, 79, 60],
      ['Ciclismo Prime', 450, 15, 80, 60],
    ],
    planospresenciais: [
      ['Triathlon Básico', 490, 3, 31, 60],
      ['Triathlon Prime', 590, 3, 32, 60],
      ['Duathlon Básico', 440, 3, 33, 60],
      ['Duathlon Prime', 550, 3, 50, 60],
      ['Triathlon Básico Parceiro', 450, 2, 5],
      ['Triathlon Prime Parceiro', 560, 2, 6],
      ['Duathlon Enjoy Parceiro', 285, 2, 4],
      ['Duathlon Aquático Básico Parceiro', 380, 2, 11],
      ['Duathlon Aquático Prime Parceiro', 510, 2, 49],
    ],
    corrida: [
      ['Corrida Enjoy', 220, 1, 27, 60],
      ['Corrida Básico Presencial', 315, 1, 28, 60],
      ['Corrida Prime Presencial', 420, 1, 30, 60],
      ['Corrida Coach Manocchio Presencial', 780, 1, 29],
    ],
    natacao: [
      ['Natação Enjoy Parceiro', 230, 2, 38],
      ['Natação Básico Parceiro', 280, 2, 10],
      ['Natação Prime Parceiro', 380, 2, 68],
    ],
  };

  for (const [rota, planos] of Object.entries(grades)) {
    await page.goto(url(`${rota}#planos`), { waitUntil: 'networkidle' });
    const secao = await verificarDestinoDePrecos(page, rota);
    await expect(secao.getByRole('link', { name: /^Contratar / })).toHaveCount(planos.length);
    for (const [nome, mensalidade, grade, id, adesao] of planos) {
      const item = secao
        .locator('li')
        .filter({ has: page.getByRole('heading', { name: nome, exact: true }) });
      const link = item.getByRole('link', { name: `Contratar ${nome}`, exact: true });
      const endereco = `https://assina106867.superlogica.net/clients/areadocliente/publico/onestepcheckout?id=${grade}&url=&idplano=${id}`;
      await expect(link).toHaveAttribute('href', endereco);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /(^|\s)noopener(\s|$)/);

      await expect(item).toContainText(new RegExp(`R\\$\\s*${mensalidade},00\\s*/\\s*mês`));
      if (adesao === undefined) {
        await expect(item).not.toContainText(/adesão/i);
      } else {
        await expect(item).toContainText(new RegExp(`adesão de R\\$\\s*${adesao},00`, 'i'));
      }
    }
  }

  const outrosFormatos = page
    .locator('#planos')
    .getByRole('link', { name: 'Inscrição oficial de natação' });
  await expect(outrosFormatos).toHaveAttribute('href', 'https://bit.ly/MTTNAT23');
  await expect(outrosFormatos).toHaveAttribute('target', '_blank');
}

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
    await page.goto(url(), { waitUntil: 'networkidle' });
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
      await verificarAtalhoDePrecos(page, page.getByRole('dialog').getByRole('navigation'));
      await expect(page.getByRole('dialog')).toBeHidden();
    } else {
      const menu = page.getByRole('navigation', { name: 'Menu principal', exact: true });
      const treinamento = menu.locator('summary').filter({ hasText: 'Treinamento' });
      const atalho = menu.getByRole('link', { name: 'Planos e valores', exact: true });
      await treinamento.focus();
      await page.keyboard.press('Enter');
      await expect(atalho).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(atalho).toBeHidden();
      await expect(treinamento).toBeFocused();
      await verificarAtalhoDePrecos(page, menu);
    }
    await page.goto(url(), { waitUntil: 'networkidle' });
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
  const precos = await browser.newPage();
  await verificarCatalogos(precos);
  await precos.close();
  console.log('PASS 25 planos: mensalidades, adesões e links de contratação');
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(url());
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
