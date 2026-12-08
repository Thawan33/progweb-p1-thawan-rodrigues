# PrazoZero — Documentação das telas

## 1. Disciplinas

A tela de disciplinas possui quatro estados:

- **Carregando:** exibido enquanto a aplicação consulta `GET /disciplinas`.
- **Erro:** exibido quando a API não responde ou retorna erro. O botão "Tentar novamente" refaz a consulta.
- **Vazio:** exibido quando não existem disciplinas cadastradas.
- **Sucesso:** exibe a tabela com as disciplinas cadastradas e permite editar ou remover registros.

### Como testar

1. Estado vazio: inicie a aplicação sem disciplinas cadastradas.
2. Estado sucesso: cadastre uma disciplina.
3. Estado carregando: atualize a página e observe a consulta.
4. Estado erro: desligue temporariamente o backend e atualize a página.

### Regra de negócio

Tente cadastrar duas disciplinas com o mesmo nome e período. A API deve rejeitar a duplicidade com HTTP 409.

## 2. Atividades

A tela de atividades também possui quatro estados:

- **Carregando:** exibido durante a consulta de `GET /atividades`.
- **Erro:** exibido quando ocorre falha na comunicação ou erro retornado pela API.
- **Vazio:** exibido quando não existem atividades cadastradas.
- **Sucesso:** exibe a tabela de atividades, com título, tipo, prazo, status e disciplina relacionada.

### Como testar

1. Estado vazio: inicie a aplicação sem atividades cadastradas.
2. Estado sucesso: cadastre uma atividade vinculada a uma disciplina.
3. Estado carregando: atualize a página e observe a consulta.
4. Estado erro: desligue temporariamente o backend e atualize a página.

### Regras de negócio

- O título, tipo, prazo e disciplina são obrigatórios.
- Os tipos permitidos são `TRABALHO`, `PROVA` e `SEMINARIO`.
- A disciplina informada precisa existir.

Para testar os erros:

- Envie um tipo inválido pela API para receber HTTP 400.
- Envie um `disciplinaId` inexistente pela API para receber HTTP 422.

## 3. Comunicação com a API

A comunicação é centralizada em `frontend/js/api.js`.

O endereço da API é definido em `frontend/js/config.js`.

As responsabilidades estão separadas em:

- `services/`: regras de preparação e chamadas da API.
- `state/`: armazenamento e atualização do estado.
- `ui/`: renderização e eventos das telas.
- `main.js`: integração entre serviços, estados e interfaces.

Os dados recebidos da API são inseridos na interface usando `textContent` e elementos DOM, evitando inserir conteúdo externo com `innerHTML`.
