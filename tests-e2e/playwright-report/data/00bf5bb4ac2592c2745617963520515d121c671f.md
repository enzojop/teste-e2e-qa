# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 01-listagem-insercao.spec.js >> Etapa 1 - Listagem e Inserção >> 1.3 - Deve inserir um segundo autor
- Location: specs\01-listagem-insercao.spec.js:31:3

# Error details

```
Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:8000/autores/create
Call log:
  - navigating to "http://localhost:8000/autores/create", waiting until "load"

```

# Test source

```ts
  1  | // @ts-check
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | // ─── ETAPA 1: Acesso, Listagem e Inserção de Registros ───────────────────────
  5  | // Fluxo: Autor → Livro (livro depende de autor existente)
  6  | 
  7  | test.describe('Etapa 1 - Listagem e Inserção', () => {
  8  | 
  9  |   // ── AUTORES ──────────────────────────────────────────────────────────────
  10 | 
  11 |   test('1.1 - Deve acessar a listagem de autores', async ({ page }) => {
  12 |     await page.goto('/autores');
  13 |     await expect(page.locator('table')).toBeVisible();
  14 |     await expect(page.locator('a:has-text("Cadastrar novo Autor")')).toBeVisible();
  15 |   });
  16 | 
  17 |   test('1.2 - Deve inserir um novo autor', async ({ page }) => {
  18 |     await page.goto('/autores/create');
  19 | 
  20 |     await page.fill('input[name="nome"]',           'Machado de Assis E2E');
  21 |     await page.fill('input[name="nacionalidade"]',  'Brasileiro');
  22 |     await page.fill('input[name="data_nascimento"]','1839-06-21');
  23 | 
  24 |     await page.click('button[type="submit"]');
  25 | 
  26 |     // Após salvar redireciona para /autores com sucesso
  27 |     await expect(page).toHaveURL(/autores/);
  28 |     await expect(page.locator('text=Machado de Assis E2E')).toBeVisible();
  29 |   });
  30 | 
  31 |   test('1.3 - Deve inserir um segundo autor', async ({ page }) => {
> 32 |     await page.goto('/autores/create');
     |                ^ Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:8000/autores/create
  33 | 
  34 |     await page.fill('input[name="nome"]',           'Aluísio Azevedo E2E');
  35 |     await page.fill('input[name="nacionalidade"]',  'Brasileiro');
  36 |     await page.fill('input[name="data_nascimento"]','1857-04-14');
  37 | 
  38 |     await page.click('button[type="submit"]');
  39 | 
  40 |     await expect(page).toHaveURL(/autores/);
  41 |     await expect(page.locator('text=Aluísio Azevedo E2E')).toBeVisible();
  42 |   });
  43 | 
  44 |   // ── LIVROS ───────────────────────────────────────────────────────────────
  45 | 
  46 |   test('1.4 - Deve acessar a listagem de livros', async ({ page }) => {
  47 |     await page.goto('/livros');
  48 |     await expect(page.locator('table')).toBeVisible();
  49 |     await expect(page.locator('a:has-text("Cadastrar Novo Livro")')).toBeVisible();
  50 |   });
  51 | 
  52 |   test('1.5 - Deve inserir um novo livro', async ({ page }) => {
  53 |     await page.goto('/livros/create');
  54 | 
  55 |     await page.fill('input[name="titulo"]',         'Dom Casmurro E2E');
  56 |     await page.fill('input[name="isbn"]',           '978-85-0001-001-1');
  57 |     await page.fill('input[name="data_publicacao"]','1899-01-01');
  58 | 
  59 |     // Seleciona o autor pelo nome visível no select
  60 |     await page.selectOption('select[name="autor_id"]', { label: /Machado de Assis E2E/ });
  61 | 
  62 |     await page.click('button[type="submit"]');
  63 | 
  64 |     await expect(page).toHaveURL(/livros/);
  65 |     await expect(page.locator('text=Dom Casmurro E2E')).toBeVisible();
  66 |   });
  67 | 
  68 |   test('1.6 - Deve inserir um segundo livro', async ({ page }) => {
  69 |     await page.goto('/livros/create');
  70 | 
  71 |     await page.fill('input[name="titulo"]',         'O Cortiço E2E');
  72 |     await page.fill('input[name="isbn"]',           '978-85-0002-002-2');
  73 |     await page.fill('input[name="data_publicacao"]','1890-01-01');
  74 | 
  75 |     await page.selectOption('select[name="autor_id"]', { label: /Aluísio Azevedo E2E/ });
  76 | 
  77 |     await page.click('button[type="submit"]');
  78 | 
  79 |     await expect(page).toHaveURL(/livros/);
  80 |     await expect(page.locator('text=O Cortiço E2E')).toBeVisible();
  81 |   });
  82 | 
  83 | });
  84 | 
```