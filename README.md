# QuimiPort — API de Gestão de Cargas Químicas

## Sobre o projeto

O **QuimiPort** é uma API REST desenvolvida como parte do Tech Challenge da Pós-Tech FIAP em Full Stack Development. O projeto tem como objetivo auxiliar no gerenciamento de produtos químicos e cargas químicas em contexto portuário, aplicando regras de negócio relacionadas à segurança, documentação e controle operacional.

A aplicação busca centralizar as informações dos produtos e das cargas, permitindo o gerenciamento dos dados e o controle das operações conforme as regras definidas para o domínio.

## Objetivos

- Gerenciar produtos químicos.
- Cadastrar e consultar cargas químicas.
- Associar cargas aos respectivos produtos.
- Controlar quantidade, unidade, origem, destino e responsável técnico.
- Validar a documentação necessária para liberação.
- Controlar os status das cargas.
- Implementar operações de bloqueio, liberação e cancelamento.
- Garantir a persistência dos dados.
- Aplicar uma arquitetura organizada em camadas.
- Desenvolver testes automatizados.

## Tecnologias utilizadas

- **Node.js:** ambiente de execução.
- **TypeScript:** linguagem de desenvolvimento.
- **Fastify:** framework da API. Foi escolhido pela validação de entrada com Zod, pelo Swagger no mesmo processo e pelo log de requisição já integrado. A API obrigatória desta fase é REST.
- **PostgreSQL:** banco relacional. A carga referencia produto, responsável técnico e documentos por chave estrangeira, e o status da carga é um enum com transições controladas pela aplicação.
- **TypeORM:** mapeamento objeto-relacional.
- **pg:** driver de conexão com PostgreSQL.
- **Zod:** validação de dados.
- **JWT (`@fastify/jwt`):** token de acesso. Expira em 30 minutos e carrega o perfil do usuário.
- **bcryptjs:** hash da senha. A senha não fica em texto puro e não volta nas respostas.
- **Vitest:** testes automatizados.
- **tsx:** execução do TypeScript durante o desenvolvimento.
- **tsup:** compilação da aplicação.
- **ESLint:** análise estática do código.
- **Prettier:** formatação do código.
- **dotenv:** gerenciamento de variáveis de ambiente.

## Estrutura do projeto

```text
QUIMIPORT-TECH-CHALLENGE/
├── backend/
│   ├── src/
│   │   ├── application/
│   │   ├── domain/
│   │   ├── env/
│   │   ├── infrastructure/
│   │   ├── interfaces/
│   │   ├── shared/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   ├── Dockerfile
│   ├── package.json
│   ├── script.sql
│   ├── seed.sql
│   ├── tsconfig.json
│   └── vitest.config.ts
├── frontend/
├── docs/
├── .env
├── .env.example
├── docker-compose.yml
├── prometheus.yml
├── .github/workflows/ci.yml
└── README.md
```

## Arquitetura

O projeto está organizado em camadas, separando as responsabilidades de domínio, aplicação, infraestrutura e interfaces, com o objetivo de facilitar a manutenção e a evolução do sistema.

- **Domain:** concentra as entidades, os conceitos e as regras de negócio do domínio de cargas químicas.
- **Application:** organiza os casos de uso e a coordenação das operações da aplicação.
- **Infrastructure:** reúne os componentes relacionados à infraestrutura, incluindo o acesso aos dados.
- **Interfaces:** contém controllers, DTOs e componentes relacionados à comunicação com a aplicação e ao tratamento de erros.
- **Shared:** reúne recursos compartilhados entre diferentes partes do sistema.
- **Tests:** contém os testes automatizados.
- **Docs:** armazena a documentação complementar.
- **app.ts:** arquivo relacionado à configuração da aplicação.
- **server.ts:** arquivo de inicialização do servidor.

## Regras de negócio

### Produtos químicos

- O produto deve possuir nome e classificação de risco válidos.
- Produtos inativos não podem ser associados a novas cargas.
- Os dados devem ser validados antes de serem persistidos.

### Cargas químicas

- Toda carga deve estar associada a um produto válido e ativo.
- A quantidade deve ser maior que zero.
- O responsável técnico deve ser informado.
- A liberação depende do atendimento aos requisitos documentais obrigatórios.
- Cargas bloqueadas não podem seguir para movimentação.
- Cargas canceladas não podem ser liberadas.
- Uma carga em inspeção não pode ser finalizada sem passar por liberada e depois por movimentação.
- As alterações de status devem respeitar as transições permitidas pelas regras de negócio.

### Status das cargas

Os status previstos para o gerenciamento das cargas químicas são:

- Registrada
- Em análise
- Em inspeção
- Liberada
- Bloqueada
- Em movimentação
- Finalizada
- Cancelada

Na API esses status são `REGISTERED`, `UNDER_ANALYSIS`, `UNDER_INSPECTION`, `RELEASED`, `BLOCKED`, `IN_TRANSIT`, `COMPLETED` e `CANCELED`. A carga nasce `REGISTERED`. A tabela de transições permitidas e proibidas está em [`docs/06-diagramas/fluxo-status-carga/README.md`](docs/06-diagramas/fluxo-status-carga/README.md).

## O que já existia e o que entrou nesta fase

A Fase 2 entregou a API de produtos químicos e cargas químicas: cadastro, consulta, inativação, registro de carga, mudança de status, bloqueio, liberação, cancelamento, persistência em PostgreSQL, Docker, Swagger, testes automatizados e a pipeline. As regras de status dessa fase continuam valendo, e a API continua responsável por validá-las.

A Fase 3 acrescenta os perfis administrador, operador e despachante, a autenticação e a autorização. Não há cadastro público de administrador: o primeiro usuário entra pelo `backend/seed.sql`. O login de desenvolvimento é `admin` e a senha é `admin123`. A senha fica armazenada com hash bcrypt. O token é JWT, expira em 30 minutos e leva o perfil `ADMINISTRATOR`, `OPERATOR` ou `DISPATCHER`.

Fora das rotas de autenticação, toda rota exige um usuário autenticado. Sem token, ou com token inválido ou expirado, a resposta é `401`. A consulta (`GET`) de produtos e de cargas aceita administrador, operador e despachante. O cadastro e a alteração (`POST`, `PUT` e `PATCH`) de produtos e de cargas aceitam administrador ou operador. Um despachante nessas rotas recebe `403`. Esses códigos também estão descritos no Swagger.

O cadastro, a edição e a exclusão de operador são exclusivos do administrador. O cadastro, a edição e a exclusão de despachante aceitam administrador ou operador. A edição e a exclusão de um administrador são exclusivas desse perfil. A listagem dos três perfis exige apenas um usuário autenticado.

Os caminhos ficam em inglês, no mesmo padrão de `chemical-product` e `inactivate`. A paginação usa `page` e `limit`. O corpo usa `name`, `email`, `login` e `password`.

A interface em React desta fase fica em `frontend/`. A API fica em `backend/`.

## Endpoints da API

### Administradores

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/administrator/authenticate` | Autenticar administrador e receber o token de acesso. O token expira em 30 minutos |
| GET | `/administrator` | Listar administradores. `page` começa em 1 e `limit` em 10. A senha não é retornada |
| PUT | `/administrator/:id` | Atualizar nome e e-mail de um administrador. Somente administrador. A senha não é alterada nem retornada |
| DELETE | `/administrator/:id` | Excluir um administrador. Somente administrador |

### Operadores

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/operator` | Cadastrar operador. Somente administrador. A senha não é retornada |
| GET | `/operator` | Listar operadores. `page` começa em 1 e `limit` em 10. `login` filtra pelo login. A senha não é retornada |
| PUT | `/operator/:id` | Atualizar nome e e-mail de um operador. Somente administrador. A senha é opcional e não é retornada |
| DELETE | `/operator/:id` | Excluir um operador. Somente administrador |
| POST | `/operator/authenticate` | Autenticar operador e receber o token de acesso. O token expira em 30 minutos |

### Despachantes

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/dispatcher` | Cadastrar despachante. Administrador ou operador. A senha não é retornada |
| GET | `/dispatcher` | Listar despachantes. `page` começa em 1 e `limit` em 10. `login` filtra pelo login. A senha não é retornada |
| PUT | `/dispatcher/:id` | Atualizar nome e e-mail de um despachante. Administrador ou operador. A senha é opcional e não é retornada |
| DELETE | `/dispatcher/:id` | Excluir um despachante. Administrador ou operador |
| POST | `/dispatcher/authenticate` | Autenticar despachante e receber o token de acesso. O token expira em 30 minutos |

### Produtos químicos

A consulta aceita administrador, operador ou despachante. O cadastro, a atualização e a inativação aceitam administrador ou operador.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/chemical-product` | Cadastrar produto químico. Administrador ou operador |
| GET | `/chemical-product` | Listar produtos químicos. Administrador, operador ou despachante |
| GET | `/chemical-product/:id` | Consultar produto por ID. Administrador, operador ou despachante |
| PUT | `/chemical-product/:id` | Atualizar produto químico. Administrador ou operador |
| PATCH | `/chemical-product/:id/inactivate` | Inativar produto químico. Administrador ou operador |

### Cargas químicas

A consulta aceita administrador, operador ou despachante. O registro e as mudanças de status aceitam administrador ou operador.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/chemical-cargo` | Cadastrar carga química. Administrador ou operador |
| GET | `/chemical-cargo` | Listar cargas químicas. Administrador, operador ou despachante |
| GET | `/chemical-cargo/:id` | Consultar carga por ID. Administrador, operador ou despachante |
| PATCH | `/chemical-cargo/:id/status` | Atualizar status da carga. Administrador ou operador |
| PATCH | `/chemical-cargo/:id/block` | Bloquear carga. Administrador ou operador |
| PATCH | `/chemical-cargo/:id/release` | Liberar carga. Administrador ou operador |
| PATCH | `/chemical-cargo/:id/cancel` | Cancelar carga. Administrador ou operador |

## Banco de dados

O projeto utiliza PostgreSQL como banco de dados relacional, com TypeORM e o driver `pg` para integração com a aplicação.

O arquivo `backend/script.sql` cria as tabelas `chemical_product`, `technical_responsible`, `chemical_cargo`, `cargo_document`, `administrator`, `operator` e `dispatcher`, com as chaves estrangeiras da carga para o produto e para o responsável técnico, e do documento para a carga. O status do produto e o status da carga são enums no banco. O arquivo `backend/seed.sql` insere um produto ativo, um responsável técnico, uma carga em inspeção com documento válido e o primeiro administrador. Não há cadastro público de administrador: esse usuário inicial entra só pelo seed. O login de desenvolvimento é `admin` e a senha é `admin123`. A senha fica armazenada com hash bcrypt e não aparece nas respostas da API.

## Instalação e execução

### Pré-requisitos

- Node.js instalado.
- npm.
- PostgreSQL configurado e acessível pela aplicação.

### 1. Clonar o repositório

```bash
git clone git@github.com:Grupo-13-Tech-Challenge/quimiport-tech-challenge.git
cd quimiport-tech-challenge
```

### 2. Instalar as dependências da API

```bash
cd backend
npm install
```

### 3. Configurar as variáveis de ambiente

Na raiz do repositório, copie `.env.example` para `.env`. O Compose lê esse arquivo, e a API também o encontra ao rodar dentro de `backend/`. A aplicação lê:

| Variável | Uso |
|---|---|
| `NODE_ENV` | `development`, `production` ou `test`. O padrão é `development`. |
| `PORT` | Porta HTTP da API. No exemplo, `3000`. |
| `DATABASE_USER` | Usuário do PostgreSQL. |
| `DATABASE_PASSWORD` | Senha do PostgreSQL. |
| `DATABASE_HOST` | No Compose, o serviço usa `postgres`. Na máquina, use `localhost`. |
| `DATABASE_NAME` | Nome do banco. No exemplo, `quimiport`. |
| `DATABASE_PORT` | No Compose, `5432`. Na máquina, a porta publicada é `5433`. |
| `JWT_SECRET` | Chave usada para assinar o token de acesso. O token expira em 30 minutos. No exemplo, um valor só de desenvolvimento. |

O arquivo `.env` não entra no Git. O exemplo traz só os valores de desenvolvimento.

### 4. Executar em desenvolvimento

```bash
npm run start:dev
```

Execute esse comando dentro de `backend/`. Ele utiliza `tsx watch` para iniciar o servidor e acompanhar alterações nos arquivos durante o desenvolvimento.

### 5. Gerar o build

```bash
npm run build
```

O comando utiliza `tsup` para gerar os arquivos compilados no diretório `build/`.

### 6. Executar a aplicação compilada

```bash
npm start
```

Execute esse comando dentro de `backend/`, após gerar o build e confirmar que o arquivo `backend/build/server.js` foi produzido corretamente.

## Testes automatizados

O projeto utiliza Vitest para executar os testes automatizados.

### Executar os testes

```bash
cd backend
npm test
```

### Executar os testes em modo de acompanhamento

```bash
npm run test:watch
```

### Gerar relatório de cobertura

```bash
npm run test:coverage
```

Os testes devem validar os principais comportamentos e regras de negócio da aplicação, incluindo:

- Cadastro e validação de produtos químicos.
- Validação de campos obrigatórios.
- Cadastro de cargas químicas.
- Impedimento de associação com produtos inativos.
- Validação de quantidade maior que zero.
- Requisitos documentais para liberação.
- Atualização de status.
- Transições permitidas e proibidas.
- Bloqueio e cancelamento de cargas.
- Autenticação de administrador, operador e despachante.
- Hash da senha e ausência da senha nas listagens.
- Expiração do token em 30 minutos.
- Autorização por perfil, incluindo `401` sem token e `403` quando o perfil não pode alterar o recurso.

A cobertura efetiva depende dos testes implementados no diretório `backend/tests/`. Os comandos de teste, lint e formatação rodam dentro de `backend/`.

## Qualidade e padronização do código

O projeto utiliza ESLint e Prettier para auxiliar na qualidade e na padronização do código.

### Executar o ESLint

```bash
npm run lint
```

### Formatar os arquivos

```bash
npm run format
```

O comando de formatação pode alterar os arquivos abrangidos pela configuração do Prettier.

## Documentação da API

Com a API no ar, o Swagger fica em [http://localhost:3000/docs](http://localhost:3000/docs). Ele lista os endpoints, os corpos, os exemplos e os códigos de erro. As regras de status estão em [`docs/06-diagramas/fluxo-status-carga/README.md`](docs/06-diagramas/fluxo-status-carga/README.md).

O Fastify registra cada requisição. Cadastro de produto, inativação, registro de carga, mudança de status, liberação, bloqueio e cancelamento também geram uma linha de log depois que a operação é gravada.

## Docker

Para subir o projeto basta o Docker. Não é preciso instalar Node.js nem PostgreSQL na máquina.

O `backend/Dockerfile` gera a imagem da API. O `docker-compose.yml`, na raiz, sobe a API, o PostgreSQL, o Prometheus e o Grafana. Na primeira criação do volume, o Postgres executa `backend/script.sql` e `backend/seed.sql`.

```bash
cp .env.example .env
docker compose up -d --build
```

A API fica em [http://localhost:3000](http://localhost:3000) e a documentação em [http://localhost:3000/docs](http://localhost:3000/docs). O Prometheus usa a porta `9090` e o Grafana a porta `3001`.

```bash
docker compose down
```

## Integração contínua

O workflow `.github/workflows/ci.yml` roda em push para `develop` e `master`, e em pull request. O job `Install, build and test` entra em `backend/`, instala as dependências, faz o typecheck, gera o build e executa os testes. O job `Docker build and compose` continua na raiz: valida o Compose, sobe a API com o Postgres e consulta `/docs`. Não há deploy nesta fase.

## Vídeo demonstrativo

O vídeo da Fase 2 está em [Google Drive](https://drive.google.com/drive/folders/1VSUcNVkowS6I7AOsMVqYrRp7nT8MbnbF?hl=pt-br).

## Equipe

- **Bruno Pioltini Paiva** — RM375998
- **Ebert de Carvalho Rodrigues Neto** — RM375253
- **Leandro Cavalcanti de Souza Lima** — RM376777
- **Milena Porto Coyado** — RM377078
- **Vinicius Silva Santos** — RM375576

## Instituição

**FIAP — Pós Tech**  
**Curso:** Full Stack Development  
**Tech Challenge:** Fase 3