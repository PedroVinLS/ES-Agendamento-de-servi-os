# Estratégia de Testes — ES-Agendamento-de-serviços

**Documento de estratégia e evidências de teste**  
**Referência:** capítulos 11 — Verificação e validação; e 12 — Testes automatizados e integração contínua, do material de Engenharia de Software da UFT.  
**Atualizado em:** 03/12/2026.

## 1. Objetivo

Este documento descreve o que é verificado no sistema de agendamento de serviços, os níveis de teste utilizados, o ambiente necessário, os casos automatizados, as verificações que permanecem manuais e os critérios para considerar uma rodada de testes concluída.

A estratégia diferencia **verificação** — conferir se o software atende ao comportamento especificado — de **validação** — avaliar se o sistema atende às necessidades de quem o utiliza. Os testes automatizados fornecem evidências de verificação, mas não substituem a avaliação de utilidade e a aceitação com usuários ou responsáveis pelo produto.

## 2. Escopo e abordagem

A suíte atual concentra-se na API, nas regras de autenticação e autorização, nas regras de cadastro de prestadores, no agendamento de serviços e na persistência de dados.

A estratégia utiliza os seguintes níveis:

| Nível                | Como é aplicado no projeto                                                                                       | Limite da evidência                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Unidade              | Testes de funções, validadores e controllers com dependências simuladas por mocks.                               | Não comprova, por si só, a comunicação com o banco real ou com a interface.                 |
| Integração HTTP      | Inicializa o Express em uma porta local e envia requisições HTTP às rotas; os models são simulados.              | Confere o encadeamento HTTP, rotas, middleware e controllers, mas não a persistência real.  |
| Integração com banco | Utiliza Sequelize e MariaDB de teste para criar, consultar, atualizar, excluir registros e verificar restrições. | Confere models e banco, mas não percorre toda a API HTTP até o banco em uma única execução. |
| Sistema              | Fluxo completo da aplicação, incluindo interface e serviços reais.                                               | Ainda não há teste automatizado ponta a ponta documentado para esse nível.                  |
| Aceitação            | Avaliação dos fluxos e critérios com uma pessoa representante do uso ou responsável pelo produto.                | Pendente de execução e registro nesta versão do documento.                                  |

### 2.1 Preparar, agir e conferir

Os testes automatizados seguem a estrutura de preparar a situação e os dados, agir chamando a unidade ou executando a requisição e conferir o resultado com asserções. Os dados usados nos testes são sintéticos e fictícios. Os testes de banco utilizam uma base exclusiva e transações com rollback quando aplicável.

### 2.2 O que esta suíte procura verificar

- Autenticação por credenciais e validação de tokens JWT.
- Autorização de clientes e prestadores para cadastrar, consultar, atualizar e excluir informações.
- Validação dos dados de serviços oferecidos por prestadores.
- Regras de disponibilidade e conflito de horários de agendamento.
- Comunicação HTTP das rotas de serviço com middleware e controllers.
- Persistência, relacionamentos, chaves estrangeiras e restrições do MariaDB.

## 3. Ambiente de testes

| Item                                     | Configuração                                                                 |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| Linguagem/runtime                        | Node.js; o workflow de CI utiliza Node.js 26.                                |
| Gerenciador de pacotes                   | npm.                                                                         |
| Executor de testes                       | `node:test`, nativo do Node.js.                                              |
| Asserções e mocks                        | `node:assert/strict` e recursos de mock do `node:test`.                      |
| ORM e driver                             | Sequelize e `mysql2`.                                                        |
| Banco utilizado nos testes de integração | Servidor MariaDB, com conexão configurada pelo dialeto `mysql` do Sequelize. |
| Banco exclusivo de testes                | `sistema_servicos_test`.                                                     |
| Usuário de teste no CI                   | `sistema_test`, conectado em `127.0.0.1`.                                    |
| Porta padrão do banco                    | `3306`.                                                                      |
| Configuração local                       | Arquivo `.env.test`, separado das configurações de desenvolvimento.          |

As variáveis de ambiente usadas pela configuração incluem `DB_NAME`, `DB_USER`, `DB_PASS_DEV`, `DB_HOST_DEV`, `DB_PORT` e `DB_DIALECT`. O segredo JWT também deve ser exclusivo para testes. **Não coloque senhas ou segredos neste documento, em commits ou em evidências públicas.**

O arquivo `config/config.js` carrega o arquivo indicado por `ENV_FILE` e exporta a configuração `development`. O arquivo `src/API/.sequelizerc` aponta o Sequelize CLI para essa configuração. Por isso, no workflow, `--env development` seleciona o bloco de configuração, enquanto `ENV_FILE=.env.test` faz esse bloco receber os valores do ambiente de testes. O nome `development` é o nome do bloco de configuração do CLI; não significa que o banco de desenvolvimento deva ser usado.

**Regra de segurança:** os testes de integração com banco devem apontar somente para `sistema_servicos_test`. Nunca configure `.env.test` com o banco de desenvolvimento ou de produção.

## 4. Casos de teste automatizados e rastreabilidade

Os identificadores abaixo agrupam os comportamentos por objetivo e apontam o arquivo que contém os testes. Os casos individuais estão listados sob cada grupo. O código automatiza a preparação, a ação e as asserções; o resultado real e a pessoa executora devem ser registrados na evidência de cada rodada, não presumidos a partir da existência do teste.

**Rastreabilidade com requisitos:** os IDs `TC-*` deste documento são identificadores internos da estratégia. Os arquivos de requisitos e seus critérios formais de aceitação não foram analisados nesta etapa; por isso, ainda não é possível associar cada caso a um ID real de história ou critério (`HU`, `CA` etc.). Os resultados esperados abaixo descrevem as expectativas verificadas pelas asserções existentes. Antes de considerar a estratégia totalmente rastreável, a equipe deve conferir essas expectativas contra os requisitos aprovados e registrar os IDs correspondentes. Não foram inventados IDs de requisitos.

### TC-01 — Autenticação e JWT

**Tipo:** unidade. **Arquivo:** `tests/autenticacao.test.js`. **Quantidade:** 7 cenários.

| ID      | Preparação e ação                                                      | Resultado esperado                                                         |
| ------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| TC-01.1 | Simular usuário existente e informar e-mail e senha corretos no login. | HTTP 200, token JWT válido e dados do usuário sem expor a senha.           |
| TC-01.2 | Simular usuário com hash de senha diferente da senha informada.        | HTTP 401 e nenhum token na resposta.                                       |
| TC-01.3 | Enviar corpo de login sem os campos necessários.                       | HTTP 400.                                                                  |
| TC-01.4 | Invocar o middleware sem cabeçalho de autorização.                     | HTTP 401 e a função de continuação não é chamada.                          |
| TC-01.5 | Enviar token inválido ao middleware.                                   | HTTP 401 e a função de continuação não é chamada.                          |
| TC-01.6 | Enviar token JWT expirado.                                             | HTTP 401.                                                                  |
| TC-01.7 | Enviar token válido e simular a localização do usuário no model.       | Middleware permite continuar e associa o usuário autenticado à requisição. |

### TC-02 — Permissão de cadastro de serviço

**Tipo:** unidade. **Arquivo:** `tests/permissaoServico.test.js`. **Quantidade:** 5 cenários.

| ID      | Preparação e ação                                               | Resultado esperado   |
| ------- | --------------------------------------------------------------- | -------------------- |
| TC-02.1 | Informar usuário autenticado e identificador solicitado iguais. | Permissão concedida. |
| TC-02.2 | Informar identificador de outro usuário.                        | Permissão negada.    |
| TC-02.3 | Invocar a regra sem usuário autenticado.                        | Permissão negada.    |
| TC-02.4 | Informar identidade inválida.                                   | Permissão negada.    |
| TC-02.5 | Informar identificador solicitado com tipo inválido.            | Permissão negada.    |

### TC-03 — Controller de prestador

**Tipo:** unidade. **Arquivo:** `tests/prestadorController.test.js`. **Quantidade:** 10 cenários.

| ID       | Preparação e ação                                                             | Resultado esperado                                       |
| -------- | ----------------------------------------------------------------------------- | -------------------------------------------------------- |
| TC-03.1  | Tentar cadastrar prestador com preço inválido.                                | HTTP 400 e nenhuma consulta ao model de cliente.         |
| TC-03.2  | Tentar cadastrar prestador sem nome do serviço.                               | HTTP 400 e nenhuma consulta ao model de cliente.         |
| TC-03.3  | Simular usuário que já possui perfil de cliente e tentar cadastrar prestador. | HTTP 409.                                                |
| TC-03.4  | Simular ausência de perfil de cliente e enviar dados válidos.                 | HTTP 201 e dados esperados enviados ao model de criação. |
| TC-03.5  | Tentar cadastrar sem identidade autenticada.                                  | HTTP 401 e nenhuma consulta ao banco simulado.           |
| TC-03.6  | Tentar cadastrar prestador em nome de outro usuário.                          | HTTP 403 e nenhuma consulta ao banco simulado.           |
| TC-03.7  | Tentar atualizar prestador pertencente a outro usuário.                       | HTTP 403 e atualização não executada.                    |
| TC-03.8  | Atualizar dados do próprio prestador.                                         | HTTP 200 e dados de atualização enviados ao model.       |
| TC-03.9  | Tentar excluir prestador pertencente a outro usuário.                         | HTTP 403 e exclusão não executada.                       |
| TC-03.10 | Excluir o próprio cadastro de prestador.                                      | HTTP 200 e exclusão executada.                           |

### TC-04 — Controller de serviço e agendamento

**Tipo:** unidade. **Arquivo:** `tests/servicoController.test.js`. **Quantidade:** 19 cenários.

| ID       | Preparação e ação                                                                                                    | Resultado esperado                                                                                                      |
| -------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| TC-04.1  | Cliente tenta agendar horário já ocupado pelo prestador.                                                             | HTTP 409 e serviço não criado.                                                                                          |
| TC-04.2  | Cliente tenta agendar horário já ocupado pelo próprio cliente.                                                       | HTTP 409 e serviço não criado.                                                                                          |
| TC-04.3  | Cliente agenda com prestador e horário disponíveis.                                                                  | HTTP 201 e serviço criado com os identificadores dos perfis autenticados.                                               |
| TC-04.4  | Tentar criar serviço apontando para agenda inexistente.                                                              | HTTP 404 e consultas/criação posteriores não executadas.                                                                |
| TC-04.5  | Tentar atualizar serviço cuja agenda não existe.                                                                     | HTTP 404.                                                                                                               |
| TC-04.6  | Atualizar horário para um período ocupado pelo prestador.                                                            | HTTP 409 e agenda não atualizada.                                                                                       |
| TC-04.7  | Atualizar horário para um período ocupado pelo cliente.                                                              | HTTP 409 e agenda não atualizada.                                                                                       |
| TC-04.8  | Atualizar somente o endereço do atendimento.                                                                         | HTTP 200 e somente o endereço é atualizado.                                                                             |
| TC-04.9  | Agendar quando as consultas não encontram conflito, enviando também um identificador de cliente adulterado no corpo. | HTTP 201; o controller usa o cliente e o prestador associados à identidade autenticada, não o identificador adulterado. |
| TC-04.10 | Atualizar o horário de um serviço sem conflito com outros registros.                                                 | HTTP 200; a busca de conflitos exclui o próprio serviço da verificação.                                                 |
| TC-04.11 | Usuário com perfil de prestador tenta criar agendamento.                                                             | HTTP 403 e criação não executada.                                                                                       |
| TC-04.12 | Cliente tenta consultar serviço pertencente a outro cliente.                                                         | HTTP 403.                                                                                                               |
| TC-04.13 | Prestador tenta consultar serviço pertencente a outro prestador.                                                     | HTTP 403.                                                                                                               |
| TC-04.14 | Cliente tenta atualizar serviço de outro cliente.                                                                    | HTTP 403 e agenda não é atualizada.                                                                                     |
| TC-04.15 | Prestador tenta atualizar serviço de outro prestador.                                                                | HTTP 403 e agenda não é atualizada.                                                                                     |
| TC-04.16 | Cliente tenta excluir serviço de outro cliente.                                                                      | HTTP 403 e exclusão não executada.                                                                                      |
| TC-04.17 | Prestador tenta excluir serviço de outro prestador.                                                                  | HTTP 403 e exclusão não executada.                                                                                      |
| TC-04.18 | Usuário sem perfil de cliente ou prestador tenta listar serviços.                                                    | HTTP 403 e listagem não executada.                                                                                      |
| TC-04.19 | Usuário com perfis conflitantes de cliente e prestador tenta listar serviços.                                        | HTTP 403 e listagem não executada.                                                                                      |

### TC-05 — Validação dos dados do prestador

**Tipo:** unidade. **Arquivo:** `tests/servicoPrestadorValidator.test.js`. **Quantidade:** 9 cenários.

| ID      | Preparação e ação                               | Resultado esperado                    |
| ------- | ----------------------------------------------- | ------------------------------------- |
| TC-05.1 | Validar nome de serviço e preço válidos.        | Dados aceitos e lista de erros vazia. |
| TC-05.2 | Informar preço mínimo de R$ 0,01.               | Dados aceitos.                        |
| TC-05.3 | Informar nome vazio.                            | Dados recusados.                      |
| TC-05.4 | Informar nome com 151 caracteres.               | Dados recusados.                      |
| TC-05.5 | Informar preço igual a zero.                    | Dados recusados.                      |
| TC-05.6 | Informar preço negativo.                        | Dados recusados.                      |
| TC-05.7 | Informar preço com mais de duas casas decimais. | Dados recusados.                      |
| TC-05.8 | Informar preço acima do limite do banco.        | Dados recusados.                      |
| TC-05.9 | Invocar validador com dados ausentes (`null`).  | Dados recusados.                      |

### TC-06 — Rotas HTTP de serviço

**Tipo:** integração HTTP com models simulados. **Arquivo:** `tests/servicoRoutes.integration.test.js`. **Quantidade:** 4 cenários.

| ID      | Preparação e ação                                                    | Resultado esperado |
| ------- | -------------------------------------------------------------------- | ------------------ |
| TC-06.1 | Enviar `GET /servico` sem token.                                     | HTTP 401.          |
| TC-06.2 | Enviar `GET /servico` com token inválido.                            | HTTP 401.          |
| TC-06.3 | Enviar `GET /servico` com token válido de cliente e perfil simulado. | HTTP 200.          |
| TC-06.4 | Enviar `POST /servico` com token de prestador e corpo JSON.          | HTTP 403.          |

O teste inicializa um servidor Express real em porta dinâmica e realiza chamadas com `fetch`. Os models `Usuario`, `Cliente`, `Prestador` e `Servico` são simulados. Portanto, este arquivo verifica o encadeamento HTTP, as rotas e a autenticação/autorização, mas não a persistência em MariaDB.

### TC-07 — Persistência e relacionamentos no MariaDB

**Tipo:** integração com banco real. **Arquivo:** `tests/database.integration.test.js`. **Quantidade:** 1 cenário composto.

| ID      | Preparação e ação                                                                                                                                                                    | Resultado esperado                                                                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TC-07.1 | Conectar ao banco exclusivo de teste; criar usuários, cliente, prestador e agenda; criar um serviço; consultá-lo com seus relacionamentos; atualizar a descrição; excluir o serviço. | Registros criados e relacionamentos recuperados corretamente; descrição atualizada; serviço não encontrado após exclusão; transação revertida ao final. |

O teste confere também se o nome do banco, o usuário e o host correspondem à configuração de teste esperada. Se `ENV_FILE` não for `.env.test`, o teste é ignorado (`skip`).

### TC-08 — Restrições e integridade do MariaDB

**Tipo:** integração com banco real. **Arquivo:** `tests/database.constraints.integration.test.js`. **Quantidade:** 6 cenários individuais.

| ID      | Preparação e ação                                         | Resultado esperado                                    |
| ------- | --------------------------------------------------------- | ----------------------------------------------------- |
| TC-08.1 | Tentar inserir prestador associado a usuário inexistente. | Banco rejeita a inserção por integridade referencial. |
| TC-08.2 | Tentar inserir prestador com preço `0.00`.                | Banco rejeita a inserção.                             |
| TC-08.3 | Tentar inserir prestador com avaliação `6`.               | Banco rejeita a inserção.                             |
| TC-08.4 | Tentar inserir serviço com cliente inexistente.           | Banco rejeita a inserção por integridade referencial. |
| TC-08.5 | Tentar inserir serviço com prestador inexistente.         | Banco rejeita a inserção por integridade referencial. |
| TC-08.6 | Tentar inserir serviço com agenda inexistente.            | Banco rejeita a inserção por integridade referencial. |

Os cenários usam dados sintéticos e uma transação revertida ao final. O arquivo é ignorado quando `ENV_FILE` não é `.env.test`.

### 4.1 Resumo da suíte automatizada

| Grupo     | Arquivo                                          | Cenários individuais |
| --------- | ------------------------------------------------ | -------------------: |
| TC-01     | `tests/autenticacao.test.js`                     |                    7 |
| TC-02     | `tests/permissaoServico.test.js`                 |                    5 |
| TC-03     | `tests/prestadorController.test.js`              |                   10 |
| TC-04     | `tests/servicoController.test.js`                |                   19 |
| TC-05     | `tests/servicoPrestadorValidator.test.js`        |                    9 |
| TC-06     | `tests/servicoRoutes.integration.test.js`        |                    4 |
| TC-07     | `tests/database.integration.test.js`             |                    1 |
| TC-08     | `tests/database.constraints.integration.test.js` |                    6 |
| **Total** | **8 arquivos**                                   |               **61** |

O Node Test Runner também contabiliza os dois testes-pai que agrupam os subtestes de TC-06 e TC-08. Por isso, o documento anterior registra 63 itens no relatório do executor: 61 cenários individuais mais 2 testes-pai de agrupamento. Essa diferença de contagem não representa dois cenários funcionais adicionais.

## 5. Casos de sistema e aceitação ainda não automatizados

Os casos a seguir são uma proposta de roteiro para completar a verificação do fluxo do ponto de vista de quem usa a aplicação. São cenários planejados, não resultados observados. Devem ser ajustados aos critérios de aceitação documentados pelo projeto antes da execução.

| ID    | Preparo                                                                                                          | Passos                                                                                                              | Resultado esperado                                                                                                             | Resultado real / situação                                                                              |
| ----- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| TM-01 | Cliente de teste cadastrado; prestador com serviço e horário disponível; aplicação e banco de teste em execução. | Entrar como cliente, localizar o prestador, selecionar horário disponível e confirmar o agendamento pela aplicação. | Agendamento concluído, confirmação apresentada e registro persistido.                                                          | Não executado nesta revisão. Registrar evidência, executor e commit após a sessão.                     |
| TM-02 | Cliente e prestador de teste; horário já ocupado por outro serviço.                                              | Tentar reservar o mesmo horário pela aplicação.                                                                     | Agendamento recusado com mensagem compreensível; nenhum registro duplicado é criado.                                           | Não executado nesta revisão.                                                                           |
| TM-03 | Dois clientes de teste e um serviço pertencente ao primeiro cliente.                                             | Autenticar como segundo cliente e tentar consultar, alterar ou excluir o serviço do primeiro.                       | A operação não é autorizada e os dados do outro cliente não são expostos.                                                      | Não executado nesta revisão.                                                                           |
| TM-04 | Build identificada e uma pessoa que represente o perfil de usuário, fora da equipe de desenvolvimento.           | Entregar uma tarefa descrita como objetivo — por exemplo, agendar um serviço — e observar sem orientar os cliques.  | Registrar dúvidas, hesitações, erros e necessidades novas; classificar cada observação como defeito ou necessidade de produto. | Não executado nesta revisão.                                                                           |
| TM-05 | API e MariaDB de teste configurados; dados sintéticos preparados.                                                | Percorrer o fluxo pela API HTTP real, sem mocks, criando e consultando um serviço.                                  | Resposta HTTP coerente com o contrato e registro persistido no banco de teste.                                                 | Não executado nesta revisão; não há atualmente um teste automatizado que una HTTP real e MariaDB real. |

Para cada execução manual, registrar: identificador do caso, data, build/commit testado, ambiente, executor, resultado esperado, resultado real, evidência e estado. Os estados permitidos são **Aprovado**, **Falhou**, **Bloqueado** e **Não executado**. Um caso bloqueado não equivale a aprovado.

## 6. O que fica fora da automação nesta etapa

| Omissão                                                         | Motivo                                                                                                               | Risco aceito / consequência                                                                                                             |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Testes visuais da interface no navegador                        | A suíte apresentada está concentrada nos testes Node.js da API e dos seus componentes.                               | Problemas de apresentação, navegação, responsividade ou interação visual podem não ser detectados.                                      |
| Fluxo ponta a ponta com HTTP real e MariaDB real no mesmo teste | O teste HTTP usa mocks nos models; os testes de banco exercitam models e SQL diretamente.                            | Pode existir falha na ligação entre configuração HTTP, controllers, models e banco que não seja reproduzida por esses testes separados. |
| Desempenho, carga e concorrência em escala                      | Não há ferramenta nem cenário de carga configurado no workflow apresentado.                                          | O comportamento sob muitos usuários ou agendamentos simultâneos não está medido.                                                        |
| Testes de invasão e análise de segurança abrangente             | Os testes atuais verificam autenticação e regras funcionais de autorização, não uma avaliação de segurança completa. | Vulnerabilidades fora dos cenários funcionais podem permanecer.                                                                         |
| Teste de utilidade e aceitação com usuários/responsáveis        | Exige observação de pessoas usando o sistema e registro de sua avaliação.                                            | A aprovação técnica não garante que o fluxo atenda às necessidades reais.                                                               |

Essas omissões são limites conhecidos da estratégia, não evidência de que os comportamentos estejam corretos. Os riscos devem ser reavaliados quando o escopo, os requisitos ou a etapa do projeto mudarem.

## 7. Comandos de execução

Os comandos npm e Sequelize abaixo devem ser executados dentro de `src/API/`. O arquivo `.env.test` também deve ficar nessa pasta. Para configurar o ambiente local, copie o modelo da raiz com `cp ../../.env.example .env` e preencha os valores apropriados; não use credenciais de produção.

| Objetivo                                                                                              | Comando                                                                             |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Instalar dependências a partir do lockfile                                                            | `npm ci`                                                                            |
| Executar a suíte completa, incluindo testes de banco habilitados pelo ambiente de teste               | `env ENV_FILE=.env.test npm test`                                                   |
| Executar somente o teste CRUD de integração com MariaDB                                               | `npm run test:integration`                                                          |
| Executar especificamente as restrições do MariaDB                                                     | `env ENV_FILE=.env.test node --test tests/database.constraints.integration.test.js` |
| Executar a suíte com relatório de cobertura                                                           | `env ENV_FILE=.env.test node --test --experimental-test-coverage`                   |
| Verificar estilo com ESLint                                                                           | `npm run lint`                                                                      |
| Verificar formatação com Prettier                                                                     | `npm run format:check`                                                              |
| Aplicar migrations localmente ao banco de teste, depois de configurar `.env.test` e iniciar o MariaDB | `env ENV_FILE=.env.test npx sequelize-cli db:migrate --env development`             |

**Atenção ao comando `npm run test:integration`:** o script definido em `src/API/package.json` executa somente `tests/database.integration.test.js`. Ele não executa `tests/database.constraints.integration.test.js`. Para executar os dois grupos de integração e os demais testes, utilize a suíte completa com `env ENV_FILE=.env.test npm test`.

Os testes de banco verificam se estão conectados ao banco de teste e são ignorados quando `ENV_FILE` não aponta para `.env.test`. Antes de executar localmente, confirme que `src/API/.env.test` existe, contém configurações de teste válidas e aponta exclusivamente para `sistema_servicos_test`. Não publique seu conteúdo.

## 8. Integração contínua — GitHub Actions

O workflow versionado está em `.github/workflows/verificacao.yml` e tem o nome `verificacao`.

### 8.1 Gatilhos

- `pull_request` direcionado à branch `main`.
- `push` para `main` ou `feat/testes-automatizados-integracao`.

Um push diretamente para `docs/testes-capitulos-11-12` não está listado no gatilho `push`. Um Pull Request dessa branch para `main`, entretanto, corresponde ao gatilho `pull_request`.

### 8.2 Ambiente e etapas

O job `testes` executa em `ubuntu-24.04`, com limite de 20 minutos e variável global `ENV_FILE=.env.test`. As etapas npm e Sequelize usam `src/API/` como diretório de trabalho; o arquivo de ambiente de teste também é criado nessa pasta.

1. Baixar o código com `actions/checkout@v7`.
2. Configurar Node.js 26 com `actions/setup-node@v7` e cache npm.
3. Instalar dependências com `npm ci` em `src/API/`.
4. Instalar e iniciar MariaDB, aguardando o serviço responder.
5. Criar o banco `sistema_servicos_test` e o usuário exclusivo `sistema_test`.
6. Criar `src/API/.env.test` no ambiente efêmero do workflow com configurações e segredo exclusivos de CI.
7. Executar as migrations com `npx sequelize-cli db:migrate --env development` em `src/API/`.
8. Verificar formatação com `npm run format:check`.
9. Verificar estilo com `npm run lint`.
10. Executar a suíte com `npm test`, desde que as etapas necessárias de instalação, banco, ambiente e migrations tenham sido concluídas com sucesso.

As verificações de Prettier e ESLint possuem condição `always()` combinada com a instalação bem-sucedida das dependências. Assim, elas podem ser executadas mesmo se uma etapa posterior falhar. A etapa de testes automatizados depende também do sucesso da inicialização do MariaDB, criação do banco, criação do ambiente e migrations.

### 8.3 Interpretação do resultado

- **Verde:** todas as etapas exigidas para o job terminaram com sucesso naquela execução.
- **Vermelho:** pelo menos uma etapa falhou. O log da etapa deve ser consultado para identificar a causa.
- Uma verificação vermelha demonstra que o workflow identificou uma falha; **não significa que a integração contínua foi aprovada**.
- O YAML comprova que existe workflow para Pull Requests, mas não comprova que a proteção da branch `main` esteja configurada para exigir o status check. Essa exigência deve ser conferida separadamente nas regras/configurações do repositório.

O documento anterior registrava 11 erros do ESLint e apontamentos de formatação do Prettier em 57 arquivos. Esses apontamentos foram mantidos como problemas conhecidos e não foram corrigidos nesta atividade de documentação. Como o registro é anterior, execute novamente `npm run lint` e `npm run format:check` para confirmar o estado atual. Não altere código de produção para ocultar falhas detectadas; registre os achados e encaminhe-os aos responsáveis pelo código.

## 9. Histórico de execução e cobertura

O documento anterior registra uma execução local em **25/11/2026** na qual o Node Test Runner reportou **63 testes, 63 aprovados e nenhuma falha**. Essa é uma evidência histórica daquela execução e não deve ser interpretada como resultado de uma nova rodada na branch atual. O relatório contabiliza também os dois testes-pai que agrupam subtestes, conforme explicado na seção 4.1.

O mesmo documento registrou os seguintes indicadores de cobertura naquela execução:

| Métrica      | Resultado histórico |
| ------------ | ------------------: |
| Linhas       |              66,01% |
| Ramificações |              73,02% |
| Funções      |              50,91% |

Entre os arquivos que apareciam com menor cobertura nesse relatório estavam `usuarioController.js` (18,18%), `clienteController.js` (19,59%), `agendaController.js` (20,73%) e `servicoValidator.js` (32,84%). Esses percentuais são um retrato daquela execução, não uma medição desta revisão.

Não há limite mínimo de cobertura configurado nos scripts de `src/API/package.json`, nem uma etapa específica de cobertura no workflow `verificacao.yml`. A cobertura deve ser usada para localizar código não exercitado e orientar novos casos; um percentual alto, isoladamente, não demonstra que as expectativas dos testes estejam corretas.

## 10. Critérios de saída

Uma rodada de verificação será considerada concluída quando:

1. A suíte automatizada for executada no ambiente correto, com os testes de banco apontando para `sistema_servicos_test`.
2. Os testes previstos terminarem sem falhas não justificadas; casos bloqueados e não executados devem permanecer identificados como tais.
3. As migrations forem aplicadas com sucesso ao banco de teste antes dos testes que dependem dele.
4. ESLint e Prettier estiverem aprovados ou suas falhas estiverem explicitamente registradas e aceitas pelos responsáveis, sem apresentá-las como verificações aprovadas.
5. Os casos manuais de sistema/aceitação necessários à entrega forem executados na build identificada, com resultados e evidências registrados.
6. O workflow do Pull Request para `main` terminar verde. Se o projeto exigir bloqueio automático de integração, a regra da branch deve exigir o status check correspondente.
7. Não houver defeito crítico ou major aberto que impeça o fluxo principal; defeitos aceitos devem ter justificativa e responsável registrados.

**Situação conhecida nesta atualização:** os testes automatizados estão implementados e catalogados; não foi realizada uma nova execução completa como parte da edição deste documento. Os resultados históricos de 25/11/2026 foram preservados como histórico. Os roteiros manuais da seção 5 permanecem não executados nesta revisão. A condição de saída, portanto, só pode ser declarada atendida após nova execução e registro das evidências.

## 11. Registro de execução

### Execução 2 — Suíte completa aprovada

| Campo               | Resultado                         |
| ------------------- | --------------------------------- |
| Data                | 29/11/2026 às 00:58               |
| Branch              | `/testes-integração-`             |
| Commit              | `18fefd1`                         |
| Sistema operacional | CachyOS                           |
| Node.js             | `v26.13.1`                        |
| npm                 | `12.2.3`                          |
| Banco               | `sistema_servicos_test`           |
| Executor            | `Kauê`                            |
| Comando             | `env ENV_FILE=.env.test npm test` |
| Testes reportados   | 63                                |
| Aprovados           | 63                                |
| Falharam            | 0                                 |
| Bloqueados          | 0                                 |
| Ignorados           | 0                                 |

**Resultado:** execução concluída com sucesso. Os testes unitários, de integração HTTP e de integração com MariaDB foram aprovados.

## 12. Referências

- UFT — Engenharia de Software, **Capítulo 11: Verificação e validação**: <https://jacksongomesbr.github.io/uft-cc-es/chapters/11-verificacao-e-validacao.html>.
- UFT — Engenharia de Software, **Capítulo 12: Testes automatizados e integração contínua**: <https://jacksongomesbr.github.io/uft-cc-es/chapters/12-testes-automatizados-e-integracao-continua.html>.
- Configuração e evidências específicas do projeto: `src/API/package.json`, `.github/workflows/verificacao.yml`, `src/API/.sequelizerc`, `src/API/config/config.js`, `src/API/config/database.js` e arquivos da pasta `src/API/tests/`.
