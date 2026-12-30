import { expect, test, type Locator } from '@playwright/test';

// Cards-link de Modalidades e de Planos (src/components/Cartoes.module.css): em repouso
// todos são iguais; no hover ou no foco, só o card em questão ganha a camada verde-claro.
const VERDE_CLARO = 'rgb(23, 69, 45)';
const opacidadeDaCamada = (cards: Locator) =>
  cards.evaluateAll((els) => els.map((e) => getComputedStyle(e, '::before').opacity));

test.use({ reducedMotion: 'reduce' });

test('modalidades: nenhum card destacado em repouso e só o card sob o mouse muda', async ({
  page,
}) => {
  await page.goto('/');
  const cards = page.locator('#treinos ul a');
  await expect(cards).toHaveCount(4);
  expect(await cards.first().evaluate((e) => getComputedStyle(e, '::before').backgroundColor)).toBe(
    VERDE_CLARO,
  );
  expect(await opacidadeDaCamada(cards)).toEqual(['0', '0', '0', '0']);

  await cards.nth(2).hover();
  await expect.poll(() => opacidadeDaCamada(cards)).toEqual(['0', '0', '1', '0']);

  await page.mouse.move(0, 0);
  await cards.nth(1).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(cards.nth(0)).toBeFocused();
  await expect.poll(() => opacidadeDaCamada(cards)).toEqual(['1', '0', '0', '0']);
});

test('planos: Básico e Prime são cards-link para as modalidades, com hover e foco', async ({
  page,
}) => {
  await page.goto('/');
  const secao = page.locator('#planos');
  const basico = secao.getByRole('link', { name: 'Escolher modalidade para o plano Básico' });
  const prime = secao.getByRole('link', { name: 'Escolher modalidade para o plano Prime' });
  await expect(basico).toHaveAttribute('href', '#treinos');
  await expect(prime).toHaveAttribute('href', '#treinos');
  await expect(basico).toContainText('Essencial');
  await expect(prime).toContainText('Recomendado');

  const cards = secao.locator('ul a');
  const [alturaBasico, alturaPrime] = await cards.evaluateAll((els) =>
    els.map((e) => Math.round(e.getBoundingClientRect().height)),
  );
  expect(alturaBasico).toBe(alturaPrime);
  expect(await opacidadeDaCamada(cards)).toEqual(['0', '0']);

  await prime.hover();
  await expect.poll(() => opacidadeDaCamada(cards)).toEqual(['0', '1']);

  await page.mouse.move(0, 0);
  await prime.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(basico).toBeFocused();
  await expect.poll(() => opacidadeDaCamada(cards)).toEqual(['1', '0']);

  await basico.click();
  await expect(page).toHaveURL(/#treinos$/);
});
