// @ts-check
const { test, expect } = require('@playwright/test');

// ─── ETAPA 3: Exclusão dos Registros Inseridos no Teste ──────────────────────
// Ordem: exclui livros primeiro (FK), depois autores

test.describe('Etapa 3 - Exclusão', () => {

  // ── LIVROS (excluir antes dos autores por causa da FK) ───────────────────

  test('3.1 - Deve excluir o livro "Dom Casmurro E2E - Editado"', async ({ page }) => {
    await page.goto('/livros');

    // Linha da tabela que contém o título do livro
    const linha = page.locator('tr').filter({ hasText: 'Dom Casmurro E2E - Editado' });

    // O formulário de delete usa method DELETE via POST + @method('DELETE') no Laravel
    // O botão de excluir está dentro de um form na mesma linha
    await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();

    // Confirma diálogo se houver
    page.on('dialog', async (dialog) => await dialog.accept());

    await expect(page.locator('text=Dom Casmurro E2E - Editado')).not.toBeVisible({ timeout: 8000 });
  });

  test('3.2 - Deve excluir o livro "O Cortiço E2E"', async ({ page }) => {
    await page.goto('/livros');

    const linha = page.locator('tr').filter({ hasText: 'O Cortiço E2E' });
    await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();

    page.on('dialog', async (dialog) => await dialog.accept());

    await expect(page.locator('text=O Cortiço E2E')).not.toBeVisible({ timeout: 8000 });
  });

  // ── AUTORES ──────────────────────────────────────────────────────────────

  test('3.3 - Deve excluir o autor "Machado de Assis E2E - Editado"', async ({ page }) => {
    await page.goto('/autores');

    const linha = page.locator('tr').filter({ hasText: 'Machado de Assis E2E - Editado' });
    await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();

    page.on('dialog', async (dialog) => await dialog.accept());

    await expect(page.locator('text=Machado de Assis E2E - Editado')).not.toBeVisible({ timeout: 8000 });
  });

  test('3.4 - Deve excluir o autor "Aluísio Azevedo E2E"', async ({ page }) => {
    await page.goto('/autores');

    const linha = page.locator('tr').filter({ hasText: 'Aluísio Azevedo E2E' });
    await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();

    page.on('dialog', async (dialog) => await dialog.accept());

    await expect(page.locator('text=Aluísio Azevedo E2E')).not.toBeVisible({ timeout: 8000 });
  });

  // ── VERIFICAÇÃO FINAL ─────────────────────────────────────────────────────

  test('3.5 - Confirma que todos os registros E2E foram removidos', async ({ page }) => {
    await page.goto('/livros');
    await expect(page.locator('text=E2E')).not.toBeVisible();

    await page.goto('/autores');
    await expect(page.locator('text=E2E')).not.toBeVisible();
  });

});
