# Testes E2E — Sistema de Biblioteca

Testes ponta a ponta com **Playwright** cobrindo as operações de Autores e Livros.

## Pré-requisito

A aplicação deve estar rodando em `http://localhost:8000`.

```bash
# Na raiz do projeto
docker compose up -d
```

## Como rodar os testes

### Opção A — Localmente

```bash
cd tests-e2e
npm install
npx playwright install chromium
npm test
```

### Opção B — Via Docker

```bash
# Na raiz do projeto (com a aplicação já no ar)
docker compose --profile testes up playwright
```

### Ver relatório HTML

```bash
cd tests-e2e
npm run test:report
```

## Estrutura dos testes

```
tests-e2e/
├── specs/
│   ├── 01-listagem-insercao.spec.js   # Etapa 1: listagem e inserção de autores e livros
│   ├── 02-edicao.spec.js              # Etapa 2: edição de autores e livros
│   └── 03-exclusao.spec.js            # Etapa 3: exclusão dos registros criados
├── playwright.config.js
└── package.json
```

## Observação sobre a Etapa 3

Os livros são excluídos **antes** dos autores para respeitar a chave estrangeira (`autor_id`) do banco.

## Grupo

- Lívya Carvalho
- Enzo Oliveira
- Nathan Massamb

