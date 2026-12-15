import { expect, test } from '@playwright/test';
import parceiros from '../src/data/parceiros-oficiais.json' with { type: 'json' };
import artigos from '../src/data/artigos.json' with { type: 'json' };

test('parceiros exibe o diretório e links seguros das marcas', async ({ page }) => {
  await page.goto('/parceiros');
  await expect(page.locator('.support-entry h3')).toHaveText(parceiros.map((p) => p.nome));
  const marcas = page.locator('.partner-directory a');
  await expect(marcas).toHaveCount(3);
  for (const marca of await marcas.all()) {
    await expect(marca).toHaveAttribute('href', /^https:\/\//);
    await expect(marca).toHaveAttribute('target', '_blank');
    await expect(marca).toHaveAttribute('rel', /\bnoopener\b/);
  }
});

test('contato rejeita e-mail inválido e mantém WhatsApp acessível', async ({ page }) => {
  await page.goto('/contato');
  const form = page.locator('form.contact-form');
  await form.getByLabel('Nome').fill('Teste');
  await form.getByLabel('E-mail').fill('sem-arroba');
  await form.getByLabel('Assunto').selectOption({ label: 'Outra dúvida' });
  await form.getByLabel('Mensagem').fill('Teste local');
  await form.getByRole('button', { name: 'Preparar e-mail' }).click();
  await expect(form.getByLabel('E-mail')).toBeFocused();
  await expect(form.getByRole('link')).toHaveCount(0);
  const whatsapp = page.getByRole('link', { name: /Conversar no WhatsApp/ }).first();
  await expect(whatsapp).toBeVisible();
  await expect(whatsapp).toHaveAttribute('href', /^https:\/\/wa\.me\/55\d+\?text=.+/);
});

test.describe('leitura sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('todos os artigos preservam o link para a publicação original', async ({ page }) => {
    for (const artigo of artigos) {
      await page.goto('/' + artigo.slug);
      const link = page.getByRole('link', { name: /Ler publicação original/ });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', artigo.source);
    }
  });
});
