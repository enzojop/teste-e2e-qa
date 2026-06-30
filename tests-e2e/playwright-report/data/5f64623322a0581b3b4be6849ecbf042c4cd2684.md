# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 03-exclusao.spec.js >> Etapa 3 - Exclusão >> 3.3 - Deve excluir o autor "Machado de Assis E2E - Editado"
- Location: specs\03-exclusao.spec.js:40:3

# Error details

```
Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:8000/autores
Call log:
  - navigating to "http://localhost:8000/autores", waiting until "load"

```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | // ─── ETAPA 3: Exclusão dos Registros Inseridos no Teste ──────────────────────
  5  | // Ordem: exclui livros primeiro (FK), depois autores
  6  | 
  7  | test.describe('Etapa 3 - Exclusão', () => {
  8  | 
  9  |   // ── LIVROS (excluir antes dos autores por causa da FK) ───────────────────
  10 | 
  11 |   test('3.1 - Deve excluir o livro "Dom Casmurro E2E - Editado"', async ({ page }) => {
  12 |     await page.goto('/livros');
  13 | 
  14 |     // Linha da tabela que contém o título do livro
  15 |     const linha = page.locator('tr').filter({ hasText: 'Dom Casmurro E2E - Editado' });
  16 | 
  17 |     // O formulário de delete usa method DELETE via POST + @method('DELETE') no Laravel
  18 |     // O botão de excluir está dentro de um form na mesma linha
  19 |     await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();
  20 | 
  21 |     // Confirma diálogo se houver
  22 |     page.on('dialog', async (dialog) => await dialog.accept());
  23 | 
  24 |     await expect(page.locator('text=Dom Casmurro E2E - Editado')).not.toBeVisible({ timeout: 8000 });
  25 |   });
  26 | 
  27 |   test('3.2 - Deve excluir o livro "O Cortiço E2E"', async ({ page }) => {
  28 |     await page.goto('/livros');
  29 | 
  30 |     const linha = page.locator('tr').filter({ hasText: 'O Cortiço E2E' });
  31 |     await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();
  32 | 
  33 |     page.on('dialog', async (dialog) => await dialog.accept());
  34 | 
  35 |     await expect(page.locator('text=O Cortiço E2E')).not.toBeVisible({ timeout: 8000 });
  36 |   });
  37 | 
  38 |   // ── AUTORES ──────────────────────────────────────────────────────────────
  39 | 
  40 |   test('3.3 - Deve excluir o autor "Machado de Assis E2E - Editado"', async ({ page }) => {
> 41 |     await page.goto('/autores');
     |                ^ Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:8000/autores
  42 | 
  43 |     const linha = page.locator('tr').filter({ hasText: 'Machado de Assis E2E - Editado' });
  44 |     await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();
  45 | 
  46 |     page.on('dialog', async (dialog) => await dialog.accept());
  47 | 
  48 |     await expect(page.locator('text=Machado de Assis E2E - Editado')).not.toBeVisible({ timeout: 8000 });
  49 |   });
  50 | 
  51 |   test('3.4 - Deve excluir o autor "Aluísio Azevedo E2E"', async ({ page }) => {
  52 |     await page.goto('/autores');
  53 | 
  54 |     const linha = page.locator('tr').filter({ hasText: 'Aluísio Azevedo E2E' });
  55 |     await linha.locator('button[type="submit"], a:has-text("Excluir"), a:has-text("Delete"), form button').click();
  56 | 
  57 |     page.on('dialog', async (dialog) => await dialog.accept());
  58 | 
  59 |     await expect(page.locator('text=Aluísio Azevedo E2E')).not.toBeVisible({ timeout: 8000 });
  60 |   });
  61 | 
  62 |   // ── VERIFICAÇÃO FINAL ─────────────────────────────────────────────────────
  63 | 
  64 |   test('3.5 - Confirma que todos os registros E2E foram removidos', async ({ page }) => {
  65 |     await page.goto('/livros');
  66 |     await expect(page.locator('text=E2E')).not.toBeVisible();
  67 | 
  68 |     await page.goto('/autores');
  69 |     await expect(page.locator('text=E2E')).not.toBeVisible();
  70 |   });
  71 | 
  72 | });
  73 | 
```