import { expect, test } from '@playwright/test';

for (const rota of ['/', '/treinamento', '/rota-inexistente-teste-teclado']) {
  test(`primeiro Tab oferece um atalho que leva o foco ao conteúdo em ${rota}`, async ({
    page,
  }) => {
    await page.goto(rota);
    const atalho = page.getByRole('link', { name: 'Pular para o conteúdo' });
    const conteudo = page.getByRole('main');

    await page.keyboard.press('Tab');
    await expect(atalho).toBeFocused();
    await expect(atalho).toBeInViewport();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/#conteudo$/);
    await expect(conteudo).toBeFocused();
  });
}

test('desktop fecha o submenu com Escape, devolve o foco e permite navegar', async ({
  page,
  viewport,
}) => {
  test.skip((viewport?.width ?? 0) < 1200, 'Menu desktop a partir de 1200 px');
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Menu principal', exact: true });
  const treinamento = menu.getByText('Treinamento', { exact: true });
  const modalidades = menu.getByRole('link', { name: 'Modalidades', exact: true });

  for (const controle of [
    page.getByRole('link', { name: 'Pular para o conteúdo' }),
    page.getByRole('link', { name: 'Manocchio Team — início' }),
    menu.getByRole('link', { name: 'Início', exact: true }),
    treinamento,
  ]) {
    await page.keyboard.press('Tab');
    await expect(controle).toBeFocused();
  }
  await expect(modalidades).toBeHidden();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(modalidades).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(modalidades).toBeHidden();
  await expect(treinamento).toBeFocused();

  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await expect(modalidades).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/treinamento');
});

test('celular mantém o foco no menu, fecha com Escape e permite navegar', async ({
  page,
  viewport,
}) => {
  test.skip((viewport?.width ?? Infinity) > 767, 'Fluxo do cabeçalho em celular');
  await page.goto('/');
  const abrir = page.getByRole('button', { name: 'Abrir menu', exact: true });
  const dialogo = page.getByRole('dialog', { name: 'Navegação' });
  const fechar = dialogo.getByRole('button', { name: 'Fechar menu' });
  const ultimo = dialogo.getByRole('link', { name: 'Falar com a equipe' });
  const menu = dialogo.getByRole('navigation', { name: 'Menu principal móvel' });
  const treinamento = menu.getByText('Treinamento', { exact: true });
  const modalidades = menu.getByRole('link', { name: 'Modalidades', exact: true });

  for (const controle of [
    page.getByRole('link', { name: 'Pular para o conteúdo' }),
    page.getByRole('link', { name: 'Manocchio Team — início' }),
    page.getByRole('banner').getByRole('link', { name: 'Falar pelo WhatsApp' }),
    abrir,
  ]) {
    await page.keyboard.press('Tab');
    await expect(controle).toBeFocused();
  }
  await expect(abrir).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(dialogo).toBeVisible();
  await expect(fechar).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(ultimo).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(fechar).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(menu.getByRole('link', { name: 'Início', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(treinamento).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(modalidades).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialogo).toBeVisible();
  await expect(modalidades).toBeHidden();
  await expect(treinamento).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
  await expect(abrir).toHaveAttribute('aria-expanded', 'false');
  await expect(abrir).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(fechar).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(treinamento).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(modalidades).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/treinamento');
  await expect(dialogo).toBeHidden();
});

test('rota inexistente retorna 404 e oferece volta ao início pelo teclado', async ({ page }) => {
  const resposta = await page.goto('/rota-inexistente-teste-teclado');
  expect(resposta?.status()).toBe(404);
  const conteudo = page.getByRole('main');
  await expect(
    conteudo.getByRole('heading', { level: 1, name: 'Fora do percurso.' }),
  ).toBeVisible();

  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(conteudo.getByRole('link', { name: 'Voltar ao início' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/');
});
