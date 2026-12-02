[README_Hemobanco_API.md](https://github.com/user-attachments/files/35718695/README_Hemobanco_API.md)
# Hemobase — API e Banco de Dados

Backend do projeto **Hemobase**, desenvolvido como Trabalho de Conclusão de Curso (TCC). A aplicação disponibiliza uma API REST para gerenciar doadores, endereços, instituições, colaboradores, doações e situações de bloqueio.

## Tecnologias

- Node.js (18 ou superior)
- Express
- Knex.js — migrations e acesso ao banco
- SQLite — ambiente local
- PostgreSQL — ambiente de produção (Render)
- Swagger UI — documentação interativa da API

## Funcionalidades da API

- Cadastro, consulta, atualização e exclusão de doadores
- Gerenciamento de endereços
- Consulta de instituições e colaboradores
- Registro e consulta de doações
- Consulta de tipos sanguíneos e tipos de doação
- Gerenciamento de situações e tipos de bloqueio
- Endpoint de verificação de saúde (`/health`)
- Documentação da API com Swagger

## Estrutura principal

```text
src/
├── app.js
├── server.js
├── controllers/       # Regras de controle das requisições
├── database/
│   ├── migrations/    # Criação e alteração das tabelas
│   ├── seeds/        # Dados iniciais de referência
│   └── connection.js
├── docs/              # Configuração Swagger/OpenAPI
├── models/            # Acesso e operações sobre os dados
└── routes/            # Rotas da API
knexfile.js           # Configuração SQLite/PostgreSQL
```

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Instalação e execução local

Clone o repositório e entre na pasta do projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd <PASTA_DO_BACKEND>
npm install
```

Crie/atualize as tabelas e execute os dados de referência:

```bash
npx knex migrate:latest
npx knex seed:run
```

Inicie a API em modo de desenvolvimento:

```bash
npm run dev
```

Por padrão, a API fica disponível em:

- `http://localhost:3000`
- Verificação: `http://localhost:3000/health`

Para iniciar sem o Nodemon:

```bash
npm start
```

## Banco de dados

A configuração utiliza:

- **Desenvolvimento:** SQLite, armazenado em `src/database/database.sqlite`
- **Produção:** PostgreSQL

O banco é estruturado por migrations do Knex. O seed atual inicializa dados de referência, como tipos sanguíneos, tipos de doação, tipos de bloqueio e instituição, conforme a configuração do projeto. Ele não deve ser considerado um conjunto de cadastros reais de doadores ou doações.

> Em ambiente local, execute migrations e seeds antes de iniciar o uso do sistema.

## Variáveis de ambiente

Para produção, configure as variáveis necessárias para a conexão PostgreSQL:

| Variável | Finalidade |
|---|---|
| `NODE_ENV` | Use `production` para ativar a configuração de produção |
| `DATABASE_URL` | URL de conexão do PostgreSQL, recomendada no Render |
| `FRONTEND_URL` | URL do frontend permitida pelo CORS; aceita mais de uma origem separada por vírgula |

Caso não utilize `DATABASE_URL`, a configuração também permite informar `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` e, opcionalmente, `DB_SSL`.

## Deploy no Render

Crie um **Web Service** apontando para este repositório.

- **Build Command:** `npm install && NODE_ENV=production npx knex migrate:latest`
- **Start Command:** `npm start`

Configure `DATABASE_URL` com a URL interna do banco PostgreSQL e `FRONTEND_URL` com o endereço publicado do frontend.

## Integração com o frontend

O frontend Hemobanco consome esta API. Em desenvolvimento, o backend utiliza a porta `3000`. Em produção, configure no frontend a URL pública da API por meio de `VITE_API_URL`.

## Licença

Este projeto foi desenvolvido para fins acadêmicos. Consulte o responsável pelo repositório antes de reutilizar ou distribuir o código.
