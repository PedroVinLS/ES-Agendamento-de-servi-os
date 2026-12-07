# Plataforma de Agendamento de Serviços

## 📌 Descrição do Projeto

Este projeto tem como objetivo desenvolver uma plataforma de agendamento de serviços, voltada para negócios como barbearias, estúdios ou prestadores de serviços em geral.

A aplicação permite que clientes escolham serviços, visualizem horários disponíveis e realizem agendamentos, enquanto os profissionais poderão gerenciar sua agenda semanal de forma organizada e eficiente.

Este projeto está sendo desenvolvido como parte da disciplina de Engenharia de Software, seguindo boas práticas de organização, versionamento e evolução incremental.

## 🌐 Acesso à Aplicação

A plataforma está disponível para acesso público:

Frontend: https://es-agendamento-de-servi-os-n88u.onrender.com

O endereço da API, destinado à comunicação técnica com o frontend, é:

API: https://es-agendamento-de-servi-os.onrender.com

## 🎯 Objetivo

Criar um sistema que:

- Facilite o agendamento de serviços por clientes.
- Permita o gerenciamento de horários por profissionais.
- Garanta consistência e integridade dos dados de agenda.
- Evite conflitos de horários.

## ⚙️ Funcionalidades Iniciais

### Cliente

- Criar uma conta e autenticar-se
- Pesquisar serviços
- Consultar informações dos serviços
- Agendar horários disponíveis
- Consultar seus agendamentos

### Prestador

- Criar uma conta e autenticar-se
- Cadastrar serviços
- Consultar seus serviços
- Administrar sua agenda
- Consultar os agendamentos recebidos

## 🛠️ Tecnologias Utilizadas

| Componente          | Tecnologia                      |
| ------------------- | ------------------------------- |
| Frontend            | HTML5, CSS e JavaScript         |
| Backend             | Node.js e Express               |
| Banco de dados      | MySQL 8.4                       |
| ORM                 | Sequelize                       |
| Autenticação        | JSON Web Token (JWT) e bcryptjs |
| Containerização     | Docker e Docker Compose         |
| Testes              | node:test                       |
| Controle de versão  | Git e GitHub                    |
| Qualidade de código | ESLint e Prettier               |
| Integração contínua | GitHub Actions                  |

## 🚀 Execução Local

### Passo 1 — Preparar as variáveis de ambiente

Na raiz do projeto, execute:

```bash
cp .env.example src/API/.env
```

Depois, edite o arquivo `src/API/.env`, substituindo os valores de exemplo pelas configurações necessárias.

Para a execução local, configure principalmente as senhas do banco de dados e a chave `JWT_SECRET`. Utilize uma chave secreta forte, com pelo menos 32 caracteres.

### Passo 2 — Iniciar a aplicação

Na raiz do projeto, execute:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml up --build -d
```

O Docker Compose configura três serviços:

- Banco de dados MySQL.
- API.
- Frontend.

A inicialização da API também executa as migrações do banco de dados antes de iniciar o servidor.

### Passo 3 — Acessar o sistema

| Serviço                     | Endereço local                                               |
| --------------------------- | ------------------------------------------------------------ |
| Frontend                    | [http://127.0.0.1:5500](http://127.0.0.1:5500)               |
| API                         | [http://127.0.0.1:3000](http://127.0.0.1:3000)               |
| Verificação de saúde da API | [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health) |

A página inicial do frontend redireciona para a tela de autenticação.

### Passo 4 — Consultar o funcionamento

Para verificar os serviços em execução:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml ps
```

Para acompanhar os registros da API:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml logs -f api
```

### Passo 5 — Encerrar a execução

Para encerrar os serviços:

```bash
docker compose --env-file src/API/.env -f infra/compose.yaml down
```

Para instalar as dependências ou executar os comandos de desenvolvimento da API, entre em `src/API/` antes de usar npm.

Os comandos e os passos para configurar o banco de testes estão documentados em [docs/TESTES.md](docs/TESTES.md).

## 🤝 Contribuição

As diretrizes de contribuição estão descritas em [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

As contribuições são organizadas em branches e integradas à branch main por meio de pull requests, após revisão de outro integrante, conforme as diretrizes do projeto.

## 📚 Documentação do Projeto

| Documento / Artefato         | Localização                                           | Descrição                                                                                       | Responsáveis |
| ---------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------ |
| Arquitetura                  | `docs/ARQUITETURA.md`                                 | Apresenta a arquitetura do sistema, a divisão de responsabilidades e as decisões arquiteturais. | Equipe ES    |
| Descoberta do problema       | `docs/DESCOBERTA.md`                                  | Registra o problema, as partes interessadas, as personas e as fontes consultadas.               | Equipe ES    |
| Requisitos                   | `docs/REQUISITOS.md`                                  | Reúne os requisitos funcionais, não funcionais, regras de negócio e backlog.                    | Equipe ES    |
| Projeto                      | `docs/PROJETO.md`                                     | Documenta o modelo de domínio, o modelo de dados e as decisões de projeto.                      | Equipe ES    |
| Processo de desenvolvimento  | `docs/PROCESSO.md`                                    | Descreve o processo adotado, as iterações e a definição de pronto.                              | Equipe ES    |
| Iterações                    | `docs/ITERACOES.md`                                   | Registra o planejamento, os resultados e as retrospectivas das iterações.                       | Equipe ES    |
| Testes                       | `docs/TESTES.md`                                      | Apresenta a estratégia de testes, os níveis de teste, os comandos e as evidências de execução.  | Equipe ES    |
| Operação do sistema          | `docs/OPERACAO.md`                                    | Documenta os procedimentos de configuração, implantação, execução e manutenção da aplicação.    | Equipe ES    |
| Contribuição                 | `docs/CONTRIBUTING.md`                                | Define as convenções de branches, commits e pull requests.                                      | Equipe ES    |
| Prompts utilizados           | `docs/PROMPTS.md`                                     | Registra os prompts utilizados como apoio durante o desenvolvimento.                            | Equipe ES    |
| Contrato de operações da API | `docs/contrato/operacoes.md`                          | Descreve as operações da API, métodos HTTP, entradas, regras e respostas esperadas.             | Equipe ES    |
| Diagramas                    | `docs/diagrams/`                                      | Reúne diagramas de domínio, dados, estados e outros modelos do sistema.                         | Equipe ES    |
| Apresentações                | `docs/apresentacoes/`                                 | Armazena os materiais de apresentação do projeto.                                               | Equipe ES    |
| Wireframe                    | `docs/diagrams/Wireframe/Wireframe.png`               | Apresenta a estrutura visual inicial das interfaces.                                            | Equipe ES    |
| Protótipo final              | `docs/diagrams/prototipos-finais/Protótipo_final.png` | Apresenta as referências visuais finais das interfaces.                                         | Equipe ES    |

## 👥 Integrantes

| Integrante                          | GitHub                                           |
| ----------------------------------- | ------------------------------------------------ |
| Davi Nicolas de Paula Kolcenti      | [@davikolcenti](https://github.com/davikolcenti) |
| José Augusto Rennan Rodrigues Abreu | [@EIJARRA](https://github.com/EIJARRA)           |
| Kauê César Gonçalves                | [@Euaks](https://github.com/Euaks)               |
| Pedro Vinícius Lima Silva           | [@PedroVinLS](https://github.com/PedroVinLS)     |
| Pedro Henrique Oliveira Soares      | [@Pepe2hd](https://github.com/Pepe2hd)           |

## 📌 Observações

Este README reúne as principais informações sobre o projeto, incluindo sua proposta, funcionalidades, tecnologias utilizadas, instruções de execução e documentação técnica. Seu conteúdo poderá ser atualizado conforme a evolução e manutenção da plataforma.
