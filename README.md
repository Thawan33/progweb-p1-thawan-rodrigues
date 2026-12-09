# PrazoZero — Organizador Acadêmico

**Projeto:** Programação Web — UEPB · 2026.2
**Aluno:** Thawan Rodrigues Gomes
**Professor:** Rodrigo Alves Costa

## Sobre o projeto

O **PrazoZero** é uma aplicação web desenvolvida para auxiliar estudantes na organização da vida acadêmica.

A aplicação permite cadastrar disciplinas, registrar trabalhos, provas e seminários, acompanhar prazos e controlar o andamento das atividades.

O projeto utiliza uma arquitetura fullstack, com frontend independente e API REST responsável pelas regras de negócio e persistência dos dados.

## Aplicação em produção

- **Frontend:** https://progweb-p1-thawan-rodrigues-fronten.vercel.app/
- **API REST:** https://prazozero-api.onrender.com
- **Repositório:** https://github.com/Thawan33/progweb-p1-thawan-rodrigues

## Funcionalidades

### Disciplinas
- Cadastrar disciplinas.
- Listar disciplinas cadastradas.
- Consultar uma disciplina pelo identificador.
- Atualizar disciplinas.
- Remover disciplinas.
- Impedir o cadastro de disciplinas com o mesmo nome e período.
- Impedir a remoção de disciplinas que possuem atividades vinculadas.

### Atividades
- Cadastrar atividades vinculadas a disciplinas.
- Listar atividades cadastradas.
- Consultar uma atividade pelo identificador.
- Atualizar atividades.
- Remover atividades.
- Filtrar atividades por disciplina.
- Controlar o status da atividade.

Os tipos de atividade permitidos são:
- `TRABALHO`
- `PROVA`
- `SEMINARIO`

Os status disponíveis são:
- `PENDENTE`
- `EM_ANDAMENTO`
- `CONCLUIDA`

### Interface
- Formulários para cadastro e edição.
- Tabelas para visualização dos registros.
- Estados de carregamento, erro, vazio e sucesso.
- Mensagens de retorno para as operações.
- Comunicação centralizada com a API.

## Tecnologias utilizadas

### Backend
- Node.js 22 ou superior.
- Express 5.
- SQLite (`node:sqlite`).
- CORS.
- JavaScript com módulos ES.

### Frontend
- HTML5.
- CSS3.
- Bootstrap 5.
- JavaScript Vanilla (ES Modules).
- Live Server para execução local.

## Estrutura do projeto

```text
progweb-p1-thawan-rodrigues/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── db.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── TESTES.md
├── frontend/
│   ├── css/
│   ├── js/
│   │   ├── services/
│   │   ├── state/
│   │   ├── ui/
│   │   ├── api.js
│   │   ├── config.js
│   │   └── main.js
│   ├── index.html
│   └── TELAS.md
├── s1/
├── s2/
├── s3/
├── s4/
├── MODELAGEM.md
└── README.md
```

## Como executar o projeto

### 1. Pré-requisitos

Instale:
- Node.js 22 ou superior.
- npm.
- Visual Studio Code.
- Extensão Live Server do VS Code.

Confira as versões:

```powershell
node -v
npm -v
```

### 2. Configurar o backend

No terminal, entre na pasta do backend:

```powershell
cd backend
```

Instale as dependências:

```powershell
npm install
```

Crie o arquivo de configuração local:

```powershell
Copy-Item .env.example .env
```

O arquivo `.env` utiliza as seguintes configurações:

```env
PORT=3000
DB_FILE=banco.db
CORS_ORIGIN=http://localhost:5500,http://127.0.0.1:5500
```

### 3. Iniciar o backend

Ainda dentro da pasta `backend`, execute:

Para desenvolvimento:

```powershell
npm run dev
```

Para execução normal:

```powershell
npm start
```

A API ficará disponível em:

```text
http://localhost:3000
```

Para verificar se está funcionando, acesse:

```text
http://localhost:3000/
```

A API deverá retornar informações sobre o projeto e suas rotas.

### 4. Iniciar o frontend

Abra a pasta `frontend` no Visual Studio Code.

1. Abra o arquivo `index.html`.
2. Clique com o botão direito no arquivo.
3. Selecione **Open with Live Server**.

O frontend será disponibilizado pelo Live Server, normalmente em:

```text
http://127.0.0.1:5500
```

O endereço da API é configurado em:

```text
frontend/js/config.js
```

Configuração atual:

```javascript
// O único arquivo que sabe onde a API mora.
const hostname = window.location.hostname;

const ambienteLocal =
  hostname === 'localhost' ||
  hostname === '127.0.0.1';

export const API_URL = ambienteLocal
  ? 'http://localhost:3000'
  : 'https://prazozero-api.onrender.com';
```

Para executar localmente, mantenha o backend e o frontend em funcionamento simultaneamente.

## API REST

A API utiliza JSON para receber e retornar dados.

### Rota inicial

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Verifica o funcionamento da API |

### Disciplinas

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/disciplinas` | Lista todas as disciplinas |
| GET | `/disciplinas/:id` | Busca uma disciplina pelo ID |
| POST | `/disciplinas` | Cadastra uma disciplina |
| PUT | `/disciplinas/:id` | Atualiza uma disciplina |
| DELETE | `/disciplinas/:id` | Remove uma disciplina |

Exemplo de cadastro:

```json
{
  "nome": "Programação Web",
  "professor": "João",
  "periodo": "2026.2"
}
```

### Atividades

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/atividades` | Lista todas as atividades |
| GET | `/atividades?disciplinaId=1` | Filtra atividades por disciplina |
| GET | `/atividades/:id` | Busca uma atividade pelo ID |
| POST | `/atividades` | Cadastra uma atividade |
| PUT | `/atividades/:id` | Atualiza uma atividade |
| DELETE | `/atividades/:id` | Remove uma atividade |

Exemplo de cadastro:

```json
{
  "titulo": "Projeto CRUD",
  "tipo": "TRABALHO",
  "dataPrazo": "2026-12-20",
  "status": "PENDENTE",
  "disciplinaId": 1
}
```

### Respostas e validações

A API utiliza códigos HTTP para indicar o resultado das operações, incluindo:

- `200` — operação realizada com sucesso.
- `201` — registro criado.
- `204` — registro removido.
- `400` — dados inválidos.
- `404` — recurso ou rota não encontrado.
- `409` — conflito com uma regra de negócio.
- `422` — referência de disciplina inválida.

## Banco de dados

A aplicação utiliza SQLite para persistência local.

O banco é inicializado automaticamente pelo backend, por meio de `backend/src/db.js`.

As tabelas implementadas são:

- `disciplinas`
- `atividades`

A relação entre elas é de um para muitos: uma disciplina pode possuir várias atividades, e cada atividade pertence a uma disciplina.

O arquivo do banco é definido pela variável `DB_FILE` e, na configuração padrão, chama-se `banco.db`.

O banco local e o arquivo `.env` são ignorados pelo Git.

### Dados iniciais

Quando o banco é criado vazio, o backend insere automaticamente dados fictícios de demonstração: duas disciplinas e três atividades.

Essa inicialização utiliza uma transação SQL e só acontece quando não existem disciplinas cadastradas.

**Observação sobre o Render:** na instância gratuita, o sistema de arquivos pode ser temporário. Assim, os dados SQLite podem ser perdidos em reinicializações ou novos deploys. O seed permite recriar os dados de demonstração quando o banco estiver vazio.

## Organização e arquitetura

O backend está organizado em camadas:

- `routes/`: definição das rotas HTTP.
- `controllers/`: tratamento das requisições e respostas.
- `services/`: regras de negócio.
- `models/`: operações de persistência.
- `middleware/`: funcionalidades intermediárias da aplicação.
- `utils/`: utilitários compartilhados.

No frontend:

- `services/`: preparação dos dados e comunicação com a API.
- `state/`: gerenciamento do estado da aplicação.
- `ui/`: renderização e eventos das interfaces.
- `main.js`: integração entre os componentes da aplicação.
- `config.js`: configuração do endereço da API.

A separação de responsabilidades busca facilitar a manutenção e a evolução do sistema.

## Documentação complementar

- [MODELAGEM.md](MODELAGEM.md) — modelagem e relacionamentos do domínio.
- [frontend/TELAS.md](frontend/TELAS.md) — documentação dos estados e testes das telas.
- [backend/TESTES.md](backend/TESTES.md) — registro de testes da API.

**Observação:** a modelagem conceitual também apresenta as entidades Etapa e Entrega. Elas fazem parte da evolução planejada do domínio, mas não estão implementadas na versão atual do sistema.

## Contexto acadêmico

Projeto desenvolvido como atividade prática da disciplina de Programação Web, no curso de Ciência da Computação da Universidade Estadual da Paraíba (UEPB), durante o período letivo 2026.2.
