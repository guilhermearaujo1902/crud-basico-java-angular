# CRUD Básico de Produto

Projeto **didático** para aprender o fluxo completo de um CRUD:

**Angular (frontend)** ↔ **Spring Boot + JPA (backend)** ↔ **PostgreSQL (banco local)**

Sem Lombok, sem autenticação, sem camadas extras. O objetivo é enxergar claramente cada peça.

---

## O que este projeto faz?

Cadastro simples de **Produto** com 5 atributos:

| Atributo     | Tipo     | Exemplo              |
|--------------|----------|----------------------|
| nome         | texto    | Caderno universitário|
| descricao    | texto    | 200 folhas, capa dura|
| preco        | decimal  | 29.90                |
| quantidade   | inteiro  | 50                   |
| categoria    | texto    | Papelaria            |

Operações do CRUD:

- **C**reate → criar produto
- **R**ead → listar / buscar
- **U**pdate → editar
- **D**elete → excluir

---

## Estrutura das pastas

```
crud-basico-java-angular/
├── backend/                 → API Java Spring Boot
│   └── src/main/java/.../
│       ├── model/           → Entidade Produto (JPA)
│       ├── repository/      → Acesso ao banco
│       ├── service/         → Regras / orquestração
│       └── controller/      → Endpoints HTTP (/api/produtos)
├── frontend/                → App Angular
│   └── src/app/
│       ├── interfaces/      → Interface Produto
│       ├── services/        → Chamadas HTTP para a API
│       ├── components/      → Telas (lista e formulário)
│       ├── app.routes.ts    → Rotas
│       └── app.*            → Layout (menu + router-outlet)
└── README.md
```

Fluxo resumido:

1. O aluno preenche o formulário no Angular
2. O Angular chama `http://localhost:8080/api/produtos`
3. O Controller Spring recebe a requisição
4. O Service usa o Repository
5. O JPA grava/lê no PostgreSQL local

---

## Pré-requisitos

- **Java 21** e **Maven** (ou IDE tipo IntelliJ / VS Code com extensão Java)
- **Node.js** e **npm** (para o Angular)
- **PostgreSQL** instalado localmente
- **pgAdmin** (para criar/gerenciar o banco)

---

## Como rodar (passo a passo)

### 1) Preparar o banco no pgAdmin

1. Abra o **pgAdmin** e conecte no seu servidor PostgreSQL local.
2. Crie um banco chamado **`produto_db`** (botão direito em Databases → Create → Database).
3. Confira se o usuário e a senha batem com o arquivo  
   `backend/src/main/resources/application.properties`  
   (padrão do projeto: usuário `postgres`, senha `postgres`, porta `5432`).

Se a senha do seu Postgres for outra, altere só o `application.properties`.

### 2) Subir o backend (Spring)

```bash
cd backend
mvn spring-boot:run
```

A API fica em: `http://localhost:8080/api/produtos`

A tabela `produto` é criada automaticamente pelo Hibernate (`spring.jpa.hibernate.ddl-auto=update`).  
Depois você pode ver essa tabela no pgAdmin, dentro de `produto_db`.

### 3) Subir o frontend (Angular)

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

Abra: `http://localhost:4200`

---

## Endpoints da API (para testar no navegador ou Postman)

| Método | URL                      | Ação              |
|--------|--------------------------|-------------------|
| GET    | `/api/produtos`          | Lista todos       |
| GET    | `/api/produtos/{id}`     | Busca um          |
| POST   | `/api/produtos`          | Cria              |
| PUT    | `/api/produtos/{id}`     | Atualiza          |
| DELETE | `/api/produtos/{id}`     | Exclui            |

Exemplo de JSON para criar (POST):

```json
{
  "nome": "Caderno",
  "descricao": "200 folhas",
  "preco": 29.90,
  "quantidade": 50,
  "categoria": "Papelaria"
}
```

---

## Camadas do Spring (ideia central)

| Camada       | Responsabilidade                         |
|--------------|------------------------------------------|
| Controller   | Recebe HTTP e devolve JSON               |
| Service      | Organiza a lógica                        |
| Repository   | Fala com o banco (via JPA)               |
| Model/Entity | Representa a tabela `produto`            |

No Angular:

| Peça         | Responsabilidade                         |
|--------------|------------------------------------------|
| `Produto` (interface) | Formato dos dados                 |
| `ProdutoService` | Chama a API com `HttpClient`         |
| `ProdutoListaComponent` | Lista e exclui                  |
| `ProdutoFormComponent`  | Cria e edita                    |
| `app.routes.ts`  | Define as rotas da aplicação         |

---

## Configuração do banco

Arquivo: `backend/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/produto_db
spring.datasource.username=postgres
spring.datasource.password=postgres
```

Ajuste `username` e `password` para os mesmos valores do seu PostgreSQL local / pgAdmin.

---

## Dicas para alunos

1. Rode **Postgres (já instalado) → Spring → Angular**, nessa ordem.
2. No pgAdmin, confirme que o banco `produto_db` existe antes de iniciar o Spring.
3. Se a tela mostrar erro ao carregar, confira se o backend está na porta **8080**.
4. Olhe o console do Spring: com `show-sql=true` você vê o SQL gerado pelo JPA.
5. Getters/Setters estão escritos na mão de propósito (sem Lombok), para você ver o mapeamento.
6. O `@CrossOrigin` no Controller libera o Angular (`localhost:4200`) a chamar a API.

Bom estudo!
