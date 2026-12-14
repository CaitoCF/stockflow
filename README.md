# StockFlow

Sistema web para gerenciamento de clientes, produtos, unidades de medida e pedidos, com dashboard de indicadores.

## Funcionalidades

- Autenticação de usuários.
- Cadastro e gerenciamento de clientes, produtos e unidades de medida.
- Criação e edição de pedidos com múltiplos itens, status e data do pedido.
- Cálculo automático dos subtotais e do total dos pedidos.
- Pesquisa de pedidos por cliente, produto, status e outros dados.
- Dashboard com faturamento, ticket médio, pedidos, clientes, produtos e gráficos.

## Tecnologias

**Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Axios e Recharts.

**Backend:** NestJS, TypeScript, TypeORM, PostgreSQL, JWT e class-validator.

## Requisitos

- Node.js e npm.
- PostgreSQL.

## Como executar

### 1. Criar o banco de dados

No PostgreSQL, execute:

```sql
CREATE USER stockflow_user WITH PASSWORD 'stockflow_local';
CREATE DATABASE stockflow OWNER stockflow_user;
```

As credenciais acima são para desenvolvimento local.

### 2. Configurar e iniciar o backend

Na pasta `backend`, crie o arquivo `.env` com os dados de conexão usados pelo `data-source.ts` e pela configuração do NestJS. Exemplo, caso o projeto utilize essas chaves:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=stockflow_user
DB_PASSWORD=stockflow_local
DB_DATABASE=stockflow
```

Instale as dependências, aplique as migrations e inicie a API:

```bash
npm install
npm run migration:run
npm run start:dev
```

O backend NestJS fica disponível, por padrão, em `http://localhost:3000`.

### 3. Configurar e iniciar o frontend

Em outro terminal, na pasta `frontend`, crie o arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

Instale as dependências e inicie o Vite:

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite, normalmente `http://localhost:5173`.

### 4. Primeiro acesso

Abra `/cadastro` para criar um usuário e, em seguida, entre em `/login`.

## Banco de dados

O schema é gerenciado por migrations do TypeORM. Execute `npm run migration:run` sempre que houver migrations pendentes. Não é necessário criar as tabelas manualmente.

Principais entidades: `User`, `Client`, `UnitOfMeasure`, `Product`, `Order` e `OrderItem`.
