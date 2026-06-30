// @ts-check
const { test, expect } = require('@playwright/test');

// ─── ETAPA 1: Acesso, Listagem e Inserção de Registros ───────────────────────
// Fluxo: Autor → Livro (livro depende de autor existente)

test.describe('Etapa 1 - Listagem e Inserção', () => {

  // ── AUTORES ──────────────────────────────────────────────────────────────

  test('1.1 - Deve acessar a listagem de autores', async ({ page }) => {
    await page.goto('/autores');
    await expect(page.locator('table')).toBeVisible();
    await expect(page.locator('a:has-text("Cadastrar novo Autor")')).toBeVisible();
  });

  test('1.2 - Deve inserir um novo autor', async ({ page }) => {
    await page.goto('/autores/create');

    await page.fill('input[name="nome"]',           'Machado de Assis E2E');
    await page.fill('input[name="nacionalidade"]',  'Brasileiro');
    await page.fill('input[name="data_nascimento"]','1839-06-21');

    await page.click('button[type="submit"]');

    // Após salvar redireciona para /autores com sucesso
    await expect(page).toHaveURL(/autores/);
    await expect(page.locator('text=Machado de Assis E2E')).toBeVisible();
  });

  test('1.3 - Deve inserir um segundo autor', async ({ page }) => {
    await page.goto('/autores/create');

    await page.fill('input[name="nome"]',           'Aluísio Azevedo E2E');
    await page.fill('input[name="nacionalidade"]',  'Brasileiro');
    await page.fill('input[name="data_nascimento"]','1857-04-14');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/autores/);
    await expect(page.locator('text=Aluísio Azevedo E2E')).toBeVisible();
  });

  // ── LIVROS ───────────────────────────────────────────────────────────────

  test('1.4 - Deve acessar a listagem de livros', async ({ page }) => {
    await page.goto('/livros');
    await expect(page.locator('table')).toBeVisible();
    await expect(page.locator('a:has-text("Cadastrar Novo Livro")')).toBeVisible();
  });

  test('1.5 - Deve inserir um novo livro', async ({ page }) => {
    await page.goto('/livros/create');

    await page.fill('input[name="titulo"]',         'Dom Casmurro E2E');
    await page.fill('input[name="isbn"]',           '978-85-0001-001-1');
    await page.fill('input[name="data_publicacao"]','1899-01-01');

    // Seleciona o autor pelo nome visível no select
    await page.selectOption('select[name="autor_id"]', { label: /Machado de Assis E2E/ });

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/livros/);
    await expect(page.locator('text=Dom Casmurro E2E')).toBeVisible();
  });

  test('1.6 - Deve inserir um segundo livro', async ({ page }) => {
    await page.goto('/livros/create');

    await page.fill('input[name="titulo"]',         'O Cortiço E2E');
    await page.fill('input[name="isbn"]',           '978-85-0002-002-2');
    await page.fill('input[name="data_publicacao"]','1890-01-01');

    await page.selectOption('select[name="autor_id"]', { label: /Aluísio Azevedo E2E/ });

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/livros/);
    await expect(page.locator('text=O Cortiço E2E')).toBeVisible();
  });

});
