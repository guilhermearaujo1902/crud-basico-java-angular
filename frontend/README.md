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

## Arquivos importantes

- `src/app/models/produto.ts` — formato dos dados
- `src/app/services/produto.service.ts` — chamadas HTTP
- `src/app/app.ts` / `app.html` — formulário + tabela (CRUD na mesma tela)
