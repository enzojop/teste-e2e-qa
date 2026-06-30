# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 02-edicao.spec.js >> Etapa 2 - Edição >> 2.1 - Deve editar o autor "Machado de Assis E2E"
- Location: specs\02-edicao.spec.js:10:3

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
  4  | // ─── ETAPA 2: Edição de Registros ────────────────────────────────────────────
  5  | 
  6  | test.describe('Etapa 2 - Edição', () => {
  7  | 
  8  |   // ── AUTORES ──────────────────────────────────────────────────────────────
  9  | 
  10 |   test('2.1 - Deve editar o autor "Machado de Assis E2E"', async ({ page }) => {
> 11 |     await page.goto('/autores');
     |                ^ Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:8000/autores
  12 | 
  13 |     // Na listagem, o nome é um link para /autores/edit/{id}
  14 |     await page.locator('a', { hasText: 'Machado de Assis E2E' }).click();
  15 | 
  16 |     await expect(page).toHaveURL(/autores\/edit/);
  17 | 
  18 |     // Edita o campo nome
  19 |     const inputNome = page.locator('input[name="nome"]');
  20 |     await inputNome.clear();
  21 |     await inputNome.fill('Machado de Assis E2E - Editado');
  22 | 
  23 |     await page.click('button[type="submit"]');
  24 | 
  25 |     await expect(page).toHaveURL(/autores/);
  26 |     await expect(page.locator('text=Machado de Assis E2E - Editado')).toBeVisible();
  27 |   });
  28 | 
  29 |   test('2.2 - Deve editar o autor "Aluísio Azevedo E2E"', async ({ page }) => {
  30 |     await page.goto('/autores');
  31 | 
  32 |     await page.locator('a', { hasText: 'Aluísio Azevedo E2E' }).click();
  33 | 
  34 |     await expect(page).toHaveURL(/autores\/edit/);
  35 | 
  36 |     const inputNacionalidade = page.locator('input[name="nacionalidade"]');
  37 |     await inputNacionalidade.clear();
  38 |     await inputNacionalidade.fill('Brasileiro (atualizado)');
  39 | 
  40 |     await page.click('button[type="submit"]');
  41 | 
  42 |     await expect(page).toHaveURL(/autores/);
  43 |   });
  44 | 
  45 |   // ── LIVROS ───────────────────────────────────────────────────────────────
  46 | 
  47 |   test('2.3 - Deve editar o livro "Dom Casmurro E2E"', async ({ page }) => {
  48 |     await page.goto('/livros');
  49 | 
  50 |     // Na listagem, o título é um link para /livros/edit/{id}
  51 |     await page.locator('a', { hasText: 'Dom Casmurro E2E' }).click();
  52 | 
  53 |     await expect(page).toHaveURL(/livros\/edit/);
  54 | 
  55 |     const inputTitulo = page.locator('input[name="titulo"]');
  56 |     await inputTitulo.clear();
  57 |     await inputTitulo.fill('Dom Casmurro E2E - Editado');
  58 | 
  59 |     await page.click('button[type="submit"]');
  60 | 
  61 |     await expect(page).toHaveURL(/livros/);
  62 |     await expect(page.locator('text=Dom Casmurro E2E - Editado')).toBeVisible();
  63 |   });
  64 | 
  65 |   test('2.4 - Deve editar o livro "O Cortiço E2E"', async ({ page }) => {
  66 |     await page.goto('/livros');
  67 | 
  68 |     await page.locator('a', { hasText: 'O Cortiço E2E' }).click();
  69 | 
  70 |     await expect(page).toHaveURL(/livros\/edit/);
  71 | 
  72 |     const inputIsbn = page.locator('input[name="isbn"]');
  73 |     await inputIsbn.clear();
  74 |     await inputIsbn.fill('978-85-0002-999-9');
  75 | 
  76 |     await page.click('button[type="submit"]');
  77 | 
  78 |     await expect(page).toHaveURL(/livros/);
  79 |   });
  80 | 
  81 | });
  82 | 
```