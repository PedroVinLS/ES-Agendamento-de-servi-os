Este documento orienta a pessoa responsável por configurar, implantar e manter o ServiceOne, mesmo que não tenha participado de seu desenvolvimento. Os procedimentos propostos para operação futura estão identificados como tais; não representam atividades já realizadas pela equipe.

## 1. Onde roda

O ServiceOne é uma aplicação web que permite a clientes buscar e agendar serviços e a prestadores cadastrar serviços e administrar sua agenda. Sua arquitetura separa a interface, a API REST e o banco de dados relacional, conforme [ARQUITETURA.md](ARQUITETURA.md).

| Componente                             | Ambiente local                                                    | Ambiente público (produção acadêmica)                                                                                            |
| -------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Frontend (HTML, CSS e JavaScript)      | Nginx em Docker: `http://127.0.0.1:5500`                          | [Frontend no Render](https://es-agendamento-de-servi-os-n88u.onrender.com)                                                       |
| Backend (Node.js, Express e Sequelize) | Docker: `http://127.0.0.1:3000`                                   | [API no Render](https://es-agendamento-de-servi-os.onrender.com)                                                                 |
| Banco de dados                         | MySQL 8.4; serviço `mysql`; porta interna 3306 e porta local 3307 | Banco relacional acessado pela API. Provedor, instância e dialeto efetivamente implantados não constam da documentação recebida. |
| Imagem da API                          | Construída por `infra/Dockerfile`                                 | Publicada no GitHub Container Registry (GHCR) por GitHub Actions.                                                                |

O Render é a plataforma de hospedagem indicada pelo README, em um modelo de plataforma como serviço (PaaS). Cabe à equipe controlar versões, configuração, segredos, migrações, verificações e recuperação dos dados. Os endereços acima são os registrados no projeto; sua disponibilidade atual e a configuração interna da conta não foram verificadas nesta revisão.

Não há ambiente de homologação separado documentado. O ambiente local e o banco isolado de testes são utilizados para desenvolvimento e verificação, mas não substituem uma homologação com configuração equivalente à produção.

**Responsável pelos alertas:** Equipe ES. Titular e substituto nominais ainda precisam ser designados pela equipe, com acesso aos serviços do Render e ao repositório. Não há escala ou alerta automático comprovado nos arquivos recebidos.

## 2. Configuração

### 2.1 Variáveis de ambiente

O modelo de configuração está em [`.env.example`](../.env.example). Em desenvolvimento, o arquivo efetivo é `src/API/.env`; em produção, os valores devem ser definidos na configuração do provedor. O arquivo `.env`, as credenciais e os tokens não devem ser versionados.

| Variável              | Finalidade                                                             | Referência local / observação                                                        |
| --------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `DB_NAME`             | Nome do banco                                                          | `sistema_servicos`                                                                   |
| `DB_USER`             | Usuário do banco                                                       | Usuário dedicado, diferente de `root` no Compose.                                    |
| `DB_PASS_DEV`         | Senha usada pela conexão da API e pelas migrações de desenvolvimento   | Segredo local; o código de conexão da API também usa esta variável em produção.      |
| `DB_HOST_DEV`         | Host usado pela conexão da API e pelas migrações de desenvolvimento    | `mysql` dentro do Compose; `127.0.0.1` para API executada no host.                   |
| `DB_PASS`             | Senha usada pelo Sequelize CLI no ambiente `production`                | Segredo; deve corresponder ao banco destinado à execução.                            |
| `DB_HOST`             | Host usado pelo Sequelize CLI no ambiente `production`                 | Deve apontar para o mesmo banco utilizado pela API.                                  |
| `DB_PORT`             | Porta do banco                                                         | 3306 dentro do Compose; 3307 no host para o MySQL do Compose.                        |
| `DB_DIALECT`          | Dialeto do Sequelize                                                   | `mysql` no Compose; em produção, informar explicitamente o dialeto do banco efetivo. |
| `MYSQL_ROOT_PASSWORD` | Senha administrativa para inicialização do MySQL no Docker             | Segredo distinto da senha do usuário da aplicação.                                   |
| `PORT`                | Porta de escuta da API                                                 | 3000 por padrão; no Render, respeitar a configuração do serviço.                     |
| `JWT_SECRET`          | Chave de assinatura e verificação dos tokens JWT                       | Segredo forte, com pelo menos 32 caracteres.                                         |
| `ENV_FILE`            | Caminho alternativo do arquivo lido por `dotenv`                       | Opcional; padrão `.env`; nos testes, `.env.test`.                                    |
| `NODE_ENV`            | Ambiente de execução e seleção padrão da configuração do Sequelize CLI | O Dockerfile define `production`; verificar a coerência das configurações.           |

**Atenção à implementação atual:** `src/API/config/database.js` utiliza `DB_HOST_DEV` e `DB_PASS_DEV` independentemente de `NODE_ENV`, enquanto `src/API/config/config.js` utiliza `DB_HOST` e `DB_PASS` para o ambiente `production` do Sequelize CLI. Portanto, até que o código seja unificado, a API e o CLI devem receber configurações coerentes para o mesmo banco em cada ambiente. Não se deve presumir que apenas configurar as variáveis sem o sufixo `_DEV` seja suficiente em produção.

A configuração do frontend também exige atenção: os seis módulos JavaScript em `src/frontend/js/` possuem a constante `API_BASE_URL` apontando para a API pública do Render. O endereço não é definido por uma variável de ambiente do Docker. A lista de origens permitidas pelo CORS está em `src/API/app.js`.

### 2.2 Execução local

Pré-requisitos: Docker com Compose, navegador e uma cópia do repositório. Execute os comandos a partir da raiz do projeto.

```bash
cp .env.example src/API/.env
```

No PowerShell, o equivalente é `Copy-Item .env.example src/API/.env`. Preencha o arquivo com credenciais próprias do ambiente local. Para o Compose atual, use `DB_USER` diferente de `root` (o serviço MySQL cria esse usuário mediante `MYSQL_USER`), `DB_HOST_DEV=mysql`, `DB_HOST=mysql`, `DB_DIALECT=mysql` e as mesmas credenciais em `DB_PASS` e `DB_PASS_DEV` para o usuário da aplicação. O Compose sobrescreve a porta do banco na API para 3306. A senha administrativa deve ser definida em `MYSQL_ROOT_PASSWORD`. Não reutilize segredos de produção.

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml up --build -d
docker compose --env-file src/API/.env -f infra/compose.yaml ps
```

O Compose inicia MySQL, API e frontend. A API aguarda o teste de saúde do MySQL, aplica as migrações de desenvolvimento e executa `npm start`. Esse comando chama `setup-db.js` (criação do banco e migrações, conforme o ambiente do CLI) e, em seguida, `server.js`. Os dados do MySQL persistem no volume `mysql_data`.

Para testar a aplicação inteiramente em ambiente local, altere temporariamente `API_BASE_URL` para `http://127.0.0.1:3000` nos arquivos JavaScript abaixo. Não publique essa alteração como configuração de produção:

- `autenticacao.js`, `cadastro.js`, `tela-principal.js`;
- `criacao-servico.js`, `apresentacao-servico.js`, `agenda.js`.

Abra `http://127.0.0.1:5500`, que redireciona para a autenticação. Use especificamente `127.0.0.1`, pois é uma das origens locais autorizadas no CORS da API. Confira também `http://127.0.0.1:3000/health`.

Para acompanhar a inicialização ou encerrar os serviços:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml logs -f api
docker compose --env-file src/API/.env -f infra/compose.yaml down
```

O comando `down` preserva o volume por padrão. Não utilize `down -v` durante a operação normal, pois ele remove os volumes do projeto, incluindo os dados locais.

## 3. Implantar uma versão

### 3.1 Integração e entrega contínuas

Os workflows existentes estão em `.github/workflows/`:

| Workflow                      | Responsabilidade                                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `verificacao.yml`             | Executa a suíte automatizada da API, em Node.js 26, com MariaDB e banco de teste separado.                                       |
| `qualidade.yml`               | Verifica formatação (Prettier) e estilo (ESLint).                                                                                |
| `cd.yml` (`entrega-continua`) | Após sucesso de `verificacao` originado por push na `main`, constrói a imagem da API usando o commit aprovado e publica no GHCR. |

A imagem da API é publicada como `ghcr.io/pedrovinls/es-agendamento-de-servi-os:latest` e `ghcr.io/pedrovinls/es-agendamento-de-servi-os:sha-<SHA-do-commit>`. O Dockerfile utiliza `node:20-alpine`; a versão de Node.js do pipeline difere da usada na imagem, de modo que a imagem também deve ser conferida antes da implantação.

**A entrega contínua não realiza o deploy no Render.** O próprio workflow informa que a implantação no Render é gerenciada separadamente. Ele também não publica uma imagem do frontend. A associação efetiva do Render a uma imagem, branch ou commit não está registrada no ZIP; deve ser conferida no painel do serviço por um integrante autorizado.

### 3.2 Procedimento de implantação

O procedimento a seguir é o roteiro operacional recomendado para novas versões; não é um registro de implantação passada.

1. Integrar as alterações revisadas à `main` por pull request, seguindo [CONTRIBUTING.md](CONTRIBUTING.md). Conferir o sucesso de `verificacao` e `qualidade` no commit a implantar e a publicação da imagem correspondente. O workflow de entrega verifica `verificacao`, portanto a conferência de `qualidade` também deve ser feita pelo operador.
2. Identificar o commit atualmente em produção e registrar a referência de retorno. Criar uma tag Git anotada sobre o commit aprovado da `main`, seguindo a convenção de versão adotada pela equipe (exemplo: `git tag -a v0.1.0 <SHA-aprovado> -m "Versão ServiceOne"`, seguido de `git push origin v0.1.0`, se essa tag estiver livre). A tag proposta não corresponde a uma versão publicada comprovada no ZIP.
3. Conferir as variáveis e fazer uma cópia de segurança do banco de produção antes de qualquer migração. Examinar os scripts em `src/API/migrations/` e sua compatibilidade com a versão anterior.
4. No painel do Render, conferir a configuração de cada serviço e implantar a API a partir da revisão aprovada, usando a referência imutável `sha-<SHA>` se o serviço estiver configurado para consumir imagens do GHCR, ou o commit correspondente se estiver configurado para implantação pelo repositório. Confirmar que as migrações serão executadas contra o banco correto. O comando padrão da imagem é `npm start`, que executa o setup antes do servidor; não executar migrações em paralelo.
5. Implantar o frontend da mesma revisão, quando houver mudanças, mantendo o endereço público correto da API e a origem permitida no CORS.
6. Executar as verificações da seção 4. Se alguma verificação crítica falhar, investigar e, quando necessário, seguir o procedimento de retorno da seção 5.
7. Registrar a data, o operador, a tag, o SHA, o identificador do deploy, o resultado da verificação, a cópia realizada e eventuais incidentes no histórico deste documento.

Quando o serviço já estiver em uso, preferir um período de menor utilização e comunicar eventual indisponibilidade aos usuários.

## 4. Verificação depois de implantar

### 4.1 Verificação de saúde

A API disponibiliza `GET /health`, implementado em `src/API/app.js`. Essa rota não exige autenticação e tenta estabelecer uma conexão com o banco de dados via Sequelize.

- Produção: `https://es-agendamento-de-servi-os.onrender.com/health`.
- Local: `http://127.0.0.1:3000/health`.

```bash
curl -i https://es-agendamento-de-servi-os.onrender.com/health
```

No PowerShell, pode-se usar `curl.exe` para obter o mesmo comportamento.

| Condição                                    | HTTP | Corpo da resposta                         |
| ------------------------------------------- | ---- | ----------------------------------------- |
| API e banco disponíveis                     | 200  | `{"api":"online","banco":"conectado"}`    |
| API responde, mas o banco está indisponível | 503  | `{"api":"online","banco":"indisponivel"}` |

Se a API não conseguir conectar ao banco durante a inicialização, `server.js` encerra o processo; nesse caso, a rota poderá nem responder. Já `GET /` retorna `{"mensagem":"API funcionando"}`, mas não verifica a conexão com o banco.

**Limitação:** `/health` não informa a tag, o SHA ou a versão implantada. A identificação da versão precisa ser conferida no painel do Render e nos registros de implantação. Também não foram encontrados testes automatizados específicos para `/health`. A inclusão da versão e desses testes permanece pendente em relação ao Capítulo 14 do material didático.

### 4.2 Percurso curto do fluxo principal

Utilizar contas sintéticas autorizadas, preferencialmente em ambiente isolado. Em produção, combinar o uso e a remoção dos registros de teste com a equipe. Não utilizar dados pessoais reais como massa de teste.

| Passo | Ação                                                                       | Resultado esperado                                                                                                                 |
| ----- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Abrir o frontend e acessar a tela de autenticação.                         | Interface carregada, sem erro de comunicação com a API.                                                                            |
| 2     | Entrar com uma conta de prestador de teste.                                | Login concluído e tela correspondente ao papel disponível.                                                                         |
| 3     | Criar ou consultar um serviço de teste.                                    | Serviço apresentado e dados consultáveis após recarregar a página.                                                                 |
| 4     | Entrar como cliente de teste, localizar o serviço e selecionar um horário. | Serviço localizado e agenda exibida.                                                                                               |
| 5     | Confirmar o agendamento e consultar novamente a agenda.                    | Registro persistido e horário apresentado como ocupado.                                                                            |
| 6     | Tentar agendar um horário conflitante em cenário controlado.               | Conflito recusado; a API de serviços prevê HTTP 409 para conflitos de agendamento. Nenhum agendamento conflitante deve ser criado. |

Registrar resultado real, data, executor, ambiente, SHA e evidências. Os casos TM-01, TM-02 e TM-05 em [TESTES.md](TESTES.md) dão suporte a esse roteiro. Eles estão documentados como ainda não executados naquela revisão; esta tabela não comprova sua aprovação em produção.

## 5. Voltar à versão anterior

O retorno (rollback) deve utilizar a referência anterior conhecida e registrada, não a imagem `latest`, que pode ter sido substituída.

1. Registrar a falha, o deploy atual e os logs relevantes; evitar novas implantações enquanto o incidente é analisado.
2. Verificar se a versão que falhou alterou a estrutura do banco de dados ou os dados armazenados. Consultar as migrações aplicadas e a tabela de controle do Sequelize.
3. Caso o esquema permaneça compatível, reimplantar no Render a API a partir do commit ou imagem anterior conhecida, conforme a modalidade de implantação do serviço. Restaurar o frontend da revisão anterior se necessário, preservando a compatibilidade entre ambos.
4. Caso exista uma migração incompatível, interromper escritas e avaliar primeiro a reversão em ambiente isolado. Os scripts `down` do Sequelize podem remover tabelas e dados; não executar `db:migrate:undo` indiscriminadamente em produção. Se a reversão não for segura, restaurar a cópia anterior após avaliar a perda de alterações realizadas desde o backup, ou aplicar uma correção compatível, mediante decisão da equipe.
5. Repetir `/health` e o percurso curto da seção 4. Registrar qual versão voltou ao ar, a causa da falha, o resultado e o período de indisponibilidade.

O repositório recebido não contém histórico de rollback validado nem tags Git de release. A viabilidade do retorno deve ser conferida com os responsáveis pela hospedagem antes da próxima implantação.

## 6. Registro de eventos e tratamento de falhas

O backend registra eventos por meio de `console.log` e `console.error`. Esses registros são acessíveis pela saída do contêiner local e, em produção, devem ser consultados na área de logs da API no Render.

Exemplos de mensagens efetivamente presentes no código, não de ocorrências observadas em produção:

| Mensagem                                   | Interpretação                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| `Conexão com database estabelecida!`       | O servidor conseguiu autenticar a conexão com o banco na inicialização.   |
| `API rodando.`                             | O processo iniciou a escuta HTTP.                                         |
| `Não foi possível conectar ao database.`   | Falha de conexão durante a inicialização; o processo é encerrado.         |
| `Erro ao acessar database:`                | A verificação de saúde falhou ao consultar o banco.                       |
| `JWT_SECRET não configurada corretamente.` | A chave de autenticação está ausente ou não atende ao comprimento mínimo. |
| `Erro ao criar serviço:`                   | Falha durante uma operação de criação de serviço.                         |

Em caso de falha local:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml ps
docker compose --env-file src/API/.env -f infra/compose.yaml logs --tail=100 api
docker compose --env-file src/API/.env -f infra/compose.yaml logs --tail=100 mysql
```

| Sintoma                                    | Procedimento de diagnóstico                                                                                                             |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| API indisponível ou `/health` retorna 503  | Conferir estado e logs do banco, host, porta, dialeto, usuário, senha, permissões e migrações.                                          |
| Erro ao iniciar o MySQL local              | Conferir `MYSQL_ROOT_PASSWORD`, `DB_USER` e `DB_PASS_DEV`. O usuário da aplicação não pode ser `root` na configuração atual do Compose. |
| Frontend abre, mas não carrega dados       | Conferir a constante `API_BASE_URL`, a origem CORS, a aba de rede do navegador e a resposta da API.                                     |
| Login retorna erro de configuração         | Conferir se `JWT_SECRET` está definida e possui pelo menos 32 caracteres.                                                               |
| Token rejeitado após algum tempo           | O JWT expira em uma hora; realizar novo login.                                                                                          |
| Conflito de horário (409)                  | Consultar novamente a agenda e escolher outro horário; não tratar o conflito esperado como indisponibilidade geral.                     |
| Workflow de verificação ou qualidade falha | Consultar o log do job, corrigir em branch e submeter nova revisão; não implantar o commit reprovado.                                   |

Não registrar senhas, JWTs, CPF, CNPJ, contatos ou corpos completos de requisições em tickets ou logs compartilhados. O código atual registra mensagens de exceções e informações sobre presença e comprimento da chave JWT; revisar e sanitizar esses registros antes de compartilhá-los. Não há infraestrutura de logs estruturados, trilha completa de eventos de sucesso ou política de retenção documentada.

## 7. Monitoramento e disponibilidade

A rota `/health` permite verificar a disponibilidade da API e do banco. O Compose possui uma verificação automática de saúde para o MySQL local, mas isso não equivale a monitoramento externo da aplicação em produção.

Como rotina proposta, configurar no provedor ou em monitor externo verificações periódicas de `/health` (por exemplo, a cada cinco minutos), alertando o titular e o substituto designados pela equipe diante de falhas persistentes, HTTP 503 ou ausência de resposta. Também conferir o frontend, pois a API saudável não garante que a interface esteja funcionando. O responsável deve registrar início e fim do incidente, diagnóstico, ação corretiva e resultado da recuperação.

Não há meta quantitativa de disponibilidade, monitoramento externo ativo ou histórico de indisponibilidade comprovados nos arquivos recebidos. Esses itens dependem de validação da equipe. Não foi identificada tarefa agendada de notificações ou manutenção da aplicação; os workflows de CI/CD são disparados por eventos do GitHub, não por uma rotina periódica de operação.

## 8. Cópia de segurança e restauração

O banco relacional é o principal estado persistente do ServiceOne, contendo usuários, clientes, prestadores, agendas e serviços. Não foi identificado armazenamento independente de arquivos enviados por usuários. O código do frontend e da API é versionado no Git; isso não constitui uma cópia dos dados do banco.

### 8.1 Política proposta

- Realizar cópia de segurança antes de cada implantação que possa afetar o banco e, como rotina proposta, diariamente durante a utilização do sistema.
- Para produção, conferir no provedor do banco quais recursos de exportação, retenção e restauração estão disponíveis. Usar ferramenta compatível com o dialeto efetivamente implantado. Guardar cópias em local protegido e separado da instância original, com acesso restrito à equipe autorizada.
- Realizar ao menos uma restauração de teste em banco isolado, medir o tempo, verificar os registros e repetir o percurso curto da seção 4. Definir a retenção, a perda de dados aceitável e o tempo de recuperação com a equipe.

### 8.2 Exemplo de backup e restauração do MySQL local

Com o Compose em execução, em um shell Bash, execute na raiz do projeto. O exemplo usa a configuração do próprio contêiner e evita colocar a senha literalmente no comando. Não corresponde a um backup de produção.

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml exec -T mysql \
  sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction "$MYSQL_DATABASE"' \
  > backup-serviceone.sql
```

Confira se o comando terminou sem erro e se o arquivo não está vazio. Armazene-o fora do repositório, de forma protegida. Para testar a recuperação, utilize um banco novo e vazio na instância **local de teste**, nunca o banco de produção. Por exemplo:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml exec -T mysql \
  sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -e "CREATE DATABASE serviceone_restore_test"'

docker compose --env-file src/API/.env -f infra/compose.yaml exec -T mysql \
  sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot serviceone_restore_test' \
  < backup-serviceone.sql
```

Se o banco de destino já existir, use outro nome para não sobrescrever dados. Confira tabelas, contagens, integridade e, utilizando uma instância isolada da API com credenciais próprias para o banco restaurado, os fluxos principais.
