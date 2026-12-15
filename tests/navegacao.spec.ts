import { expect, test } from '@playwright/test';
import paginas from '../src/data/paginas.json' with { type: 'json' };
import artigos from '../src/data/artigos.json' with { type: 'json' };

for (const rota of ['/', ...[...paginas, ...artigos].map(({ slug }) => '/' + slug)]) {
  test('conteúdo e largura em ' + rota, async ({ page }) => {
    const erros: string[] = [];
    page.on('pageerror', (erro) => erros.push(erro.message));
    const resposta = await page.goto(rota);
    expect(resposta?.status()).toBe(200);
    const titulo = page.locator('h1');
    await expect(titulo).toHaveCount(1);
    await expect(titulo).toBeVisible();
    await expect(titulo).toHaveText(/\S/);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(0);
    expect(erros).toEqual([]);
  });
}

test('busca sem acentos, filtro combinado e limpeza', async ({ page }) => {
  await page.goto('/videosedicas');
  const titulos = page.locator('.journal-card h3');
  await expect(titulos).toHaveCount(artigos.length);
  await page.getByRole('searchbox').fill('dossie');
  await expect(titulos).toHaveText([/DOSSIÊ/]);
  await page.getByRole('button', { name: 'Ciclismo', exact: true }).click();
  await expect(titulos).toHaveCount(0);
  await page.getByRole('button', { name: 'Limpar filtros' }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(titulos).toHaveCount(artigos.length);
});

test('galeria permite voltar à última foto e devolve o foco com Escape', async ({ page }) => {
  await page.goto('/videosedicas');
  const fotos = page.getByRole('button', { name: /^Ampliar foto/ });
  const total = await fotos.count();
  expect(total).toBeGreaterThan(1);
  await fotos.first().click();
  const dialogo = page.getByRole('dialog', { name: 'Fotos da equipe' });
  await expect(dialogo).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(dialogo).toContainText(total + ' / ' + total);
  await page.keyboard.press('ArrowRight');
  await expect(dialogo).toContainText('1 / ' + total);
  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
  await expect(fotos.first()).toBeFocused();
});

test('contato codifica o rascunho e o invalida após edição', async ({ page }) => {
  await page.goto('/contato');
  const form = page.locator('form.contact-form');
  await form.getByLabel('Nome').fill('João');
  await form.getByLabel('E-mail').fill('teste+site@example.com');
  await form.getByLabel('Assunto').selectOption({ label: 'Outra dúvida' });
  const mensagem = form.getByLabel('Mensagem');
  await mensagem.fill('Corrida & natação? #1');
  await form.getByRole('button', { name: 'Preparar e-mail' }).click();
  const link = form.getByRole('link', { name: /Abrir e-mail/ });
  await expect(link).toHaveAttribute('href', /^mailto:/);
  const url = new URL((await link.getAttribute('href'))!);
  expect(url.searchParams.get('subject')).toBe('Outra dúvida');
  expect(url.searchParams.get('body')).toBe(
    'Nome: João\nE-mail: teste+site@example.com\n\nCorrida & natação? #1',
  );
  await mensagem.fill('Outra mensagem');
  await expect(link).toHaveCount(0);
});

test('manifesto ganha opacidade ao rolar e permanece legível com movimento reduzido', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const palavra = page.locator('[data-word-reveal] span').first();
  await expect(palavra).toHaveCSS('opacity', '0.24');
  await palavra.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(palavra).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(palavra).toHaveCSS('opacity', '0.24');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(palavra).toHaveCSS('opacity', '1');
});
