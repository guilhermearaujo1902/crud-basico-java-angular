# Backend — Produto API

API REST em Spring Boot + JPA + PostgreSQL.

## Como rodar

1. Crie o banco `produto_db` no PostgreSQL local (pelo pgAdmin)
2. Confira usuário/senha em `src/main/resources/application.properties`
3. Nesta pasta: `mvn spring-boot:run`

API: `http://localhost:8080/api/produtos`

## Classes principais

- `model/Produto.java` — entidade JPA (tabela `produto`)
- `repository/ProdutoRepository.java` — acesso ao banco
- `service/ProdutoService.java` — lógica do CRUD
- `controller/ProdutoController.java` — endpoints HTTP
