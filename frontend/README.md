# Frontend — CRUD de Produto (Angular)

Interface simples em Angular para consumir a API Spring.

## Como rodar

1. Backend e Postgres já devem estar no ar
2. Nesta pasta:

```bash
npm install
npm start
```

Abra: `http://localhost:4200`

## Estrutura

```
src/app/
├── interfaces/          → formatos dos dados (Produto)
├── services/            → chamadas HTTP para a API
├── components/
│   ├── produto-lista/   → listar e excluir
│   └── produto-form/    → criar e editar
├── app.routes.ts        → rotas
└── app.*                → layout (menu + router-outlet)
```

## Rotas

| URL                    | Tela              |
|------------------------|-------------------|
| `/produtos`            | Lista             |
| `/produtos/novo`       | Formulário criar  |
| `/produtos/editar/:id` | Formulário editar |
