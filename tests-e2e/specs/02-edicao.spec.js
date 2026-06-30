// @ts-check
const { test, expect } = require('@playwright/test');

// ─── ETAPA 2: Edição de Registros ────────────────────────────────────────────

test.describe('Etapa 2 - Edição', () => {

  // ── AUTORES ──────────────────────────────────────────────────────────────

  test('2.1 - Deve editar o autor "Machado de Assis E2E"', async ({ page }) => {
    await page.goto('/autores');

    // Na listagem, o nome é um link para /autores/edit/{id}
    await page.locator('a', { hasText: 'Machado de Assis E2E' }).click();

    await expect(page).toHaveURL(/autores\/edit/);

    // Edita o campo nome
    const inputNome = page.locator('input[name="nome"]');
    await inputNome.clear();
    await inputNome.fill('Machado de Assis E2E - Editado');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/autores/);
    await expect(page.locator('text=Machado de Assis E2E - Editado')).toBeVisible();
  });

  test('2.2 - Deve editar o autor "Aluísio Azevedo E2E"', async ({ page }) => {
    await page.goto('/autores');

    await page.locator('a', { hasText: 'Aluísio Azevedo E2E' }).click();

    await expect(page).toHaveURL(/autores\/edit/);

    const inputNacionalidade = page.locator('input[name="nacionalidade"]');
    await inputNacionalidade.clear();
    await inputNacionalidade.fill('Brasileiro (atualizado)');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/autores/);
  });

  // ── LIVROS ───────────────────────────────────────────────────────────────

  test('2.3 - Deve editar o livro "Dom Casmurro E2E"', async ({ page }) => {
    await page.goto('/livros');

    // Na listagem, o título é um link para /livros/edit/{id}
    await page.locator('a', { hasText: 'Dom Casmurro E2E' }).click();

    await expect(page).toHaveURL(/livros\/edit/);

    const inputTitulo = page.locator('input[name="titulo"]');
    await inputTitulo.clear();
    await inputTitulo.fill('Dom Casmurro E2E - Editado');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/livros/);
    await expect(page.locator('text=Dom Casmurro E2E - Editado')).toBeVisible();
  });

  test('2.4 - Deve editar o livro "O Cortiço E2E"', async ({ page }) => {
    await page.goto('/livros');

    await page.locator('a', { hasText: 'O Cortiço E2E' }).click();

    await expect(page).toHaveURL(/livros\/edit/);

    const inputIsbn = page.locator('input[name="isbn"]');
    await inputIsbn.clear();
    await inputIsbn.fill('978-85-0002-999-9');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/livros/);
  });

});
