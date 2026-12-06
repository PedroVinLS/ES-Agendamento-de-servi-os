# Plataforma de Agendamento de Serviços

## 📌 Descrição do Projeto

Este projeto tem como objetivo desenvolver uma plataforma de agendamento de serviços, voltada para negócios como barbearias, estúdios ou prestadores de serviços em geral.

A aplicação permitirá que clientes escolham serviços, visualizem horários disponíveis e realizem agendamentos, enquanto os profissionais poderão gerenciar sua agenda semanal de forma organizada e eficiente.

Este projeto está sendo desenvolvido como parte da disciplina de Engenharia de Software, seguindo boas práticas de organização, versionamento e evolução incremental.

## 🎯 Objetivo

Criar um sistema que:

Facilite o agendamento de serviços por clientes
Permita o gerenciamento de horários por profissionais
Garanta consistência e integridade dos dados de agenda
Evite conflitos de horários.

## ⚙️ Funcionalidades Iniciais
### Cliente	
Criar uma conta e autenticar-se	
Pesquisar serviços	
Consultar informações dos serviço
Agendar horários disponíveis	
Consultar seus agendamentos	

### Prestador
Prestador de serviço
Criar uma conta e autenticar-se
Cadastrar serviços
Consultar seus serviços
Administrar sua agenda
Consultar os agendamentos recebidos

## 🛠️ Tecnologias (proposta inicial)
Componente	          Tecnologia
Frontend	            HTML5, CSS e JavaScript
Backend	              Node.js e Express
Banco de dados	      MariaDB
ORM	                  Sequelize
Autenticação	        JSON Web Token (JWT) e bcrypt
Containerização	      Docker e Docker Compose
Testes	              node:test
Controle de versão	  Git e GitHub
Qualidade de código	  ESLint e Prettier
Integração contínua	  GitHub Actions

## Execução local

### Passo 1 — Preparar as variáveis de ambiente
Na raiz do projeto: cp .env.example .env
Depois, editar o .env, substituindo os valores de exemplo pelas configurações necessárias.

### Passo 2 — Iniciar a aplicação
docker compose up --build -d
O Compose configura três serviços: banco de dados, API e frontend. A inicialização da API também executa as migrações do banco antes de iniciar o servidor.

### Passo 3 — Acessar o sistema
Serviço	Endereço local
Frontend	http://127.0.0.1:5500
API	http://127.0.0.1:3000
Verificação de saúde da API	http://127.0.0.1:3000/health
A página inicial do frontend redireciona para a tela de autenticação.

### Passo 4 — Consultar o funcionamento
docker compose ps
Para acompanhar os registros da API:
docker compose logs -f api

### Passo 5 — Encerrar a execução
docker compose down

Para instalar as dependências ou executar os comandos de desenvolvimento da API, entre em `src/API/` antes de usar npm. Os comandos e os passos para configurar o banco de testes estão em [docs/TESTES.md](docs/TESTES.md).


## 🗂️ Organização dos arquivos 
ES-Agendamento-de-servicos/
│
├── .github/
│   └── workflows/
│       ├── cd.yml
│       ├── qualidade.yml
│       └── verificacao.yml
│
├── docs/
│   ├── apresentacoes/
│   ├── contrato/
│   │   ├── exemplos/
│   │   │   ├── agenda/
│   │   │   ├── autenticacao/
│   │   │   ├── cliente/
│   │   │   ├── prestador/
│   │   │   ├── servico/
│   │   │   └── usuario/
│   │   └── operacoes.md
│   │
│   ├── diagrams/
│   │   ├── Wireframe/
│   │   ├── prototipos-finais/
│   │   └── prototypes/
│   │
│   ├── ARQUITETURA.md
│   ├── CONTRIBUTING.md
│   ├── DESCOBERTA.md
│   ├── ITERACOES.md
│   ├── PROCESSO.md
│   ├── PROJETO.md
│   ├── PROMPTS.md
│   ├── REQUISITOS.md
│   └── TESTES.md
│
├── infra/
│   ├── Dockerfile
│   ├── Dockerfile.dockerignore
│   ├── compose.yaml
│   └── nginx.conf
│
├── src/
│   ├── API/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── migrations/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── tests/
│   │   ├── validators/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── setup-db.js
│   │   ├── package.json
│   │   └── package-lock.json
│   │
│   └── frontend/
│       ├── css/
│       ├── html/
│       └── js/
│
├── .env.example
├── .gitignore
├── index.html
├── LICENSE.md
└── README.md
## 🤝 Contribuição

As diretrizes de contribuição estão descritas em [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## Documentação e integrantes
## 📚 Documentação do projeto

| Documento / Artefato | Localização | Descrição | Responsáveis |
|---|---|---|---|
| Arquitetura | [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Apresenta a arquitetura do sistema, a divisão de responsabilidades e as decisões arquiteturais. | Equipe ES |
| Descoberta do problema | [`docs/DESCOBERTA.md`](docs/DESCOBERTA.md) | Registra o problema, as partes interessadas, as personas e as fontes consultadas. | Equipe ES |
| Requisitos | [`docs/REQUISITOS.md`](docs/REQUISITOS.md) | Reúne os requisitos funcionais, não funcionais, regras de negócio e backlog. | Equipe ES |
| Projeto | [`docs/PROJETO.md`](docs/PROJETO.md) | Documenta o modelo de domínio, o modelo de dados e as decisões de projeto. | Equipe ES |
| Processo de desenvolvimento | [`docs/PROCESSO.md`](docs/PROCESSO.md) | Descreve o processo adotado, as iterações e a definição de pronto. | Equipe ES |
| Iterações | [`docs/ITERACOES.md`](docs/ITERACOES.md) | Registra o planejamento, os resultados e as retrospectivas das iterações. | Equipe ES |
| Testes | [`docs/TESTES.md`](docs/TESTES.md) | Apresenta a estratégia de testes, os níveis de teste, os comandos e as evidências de execução. | Equipe ES |
| Contribuição | [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) | Define as convenções de branches, commits e pull requests. | Equipe ES |
| Prompts utilizados | [`docs/PROMPTS.md`](docs/PROMPTS.md) | Registra os prompts utilizados como apoio durante o desenvolvimento. | Equipe ES |
| Contrato de operações da API | [`docs/contrato/operacoes.md`](docs/contrato/operacoes.md) | Descreve as operações da API, métodos HTTP, entradas, regras e respostas esperadas. | Equipe ES |
| Diagramas | [`docs/diagrams/`](docs/diagrams/) | Reúne diagramas de domínio, dados, estados e outros modelos do sistema. | Equipe ES |
| Apresentações | [`docs/apresentacoes/`](docs/apresentacoes/) | Armazena os materiais de apresentação do projeto. | Equipe ES |
| Protótipos e wireframes | [`docs/diagrams/`](docs/diagrams/) | Reúne referências visuais e protótipos das interfaces. | Equipe ES |

## 👥 Integrantes

| Integrante | GitHub |
|---|---|
| Davi Nicolas de Paula Kolcenti | [@davikolcenti](https://github.com/davikolcenti) |
| José Augusto Rennan Rodrigues Abreu | [@EIJARRA](https://github.com/EIJARRA) |
| Kauê César Gonçalves | [@Euaks](https://github.com/Euaks) |
| Pedro Vinícius Lima Silva | [@PedroVinLS](https://github.com/PedroVinLS) |
| Pedro Henrique Oliveira Soares | [@Pepe2hd](https://github.com/Pepe2hd) |

A documentação e o desenvolvimento são realizados de forma colaborativa pela equipe. As contribuições são organizadas em branches e integradas ao `main` por meio de pull requests, após revisão de outro integrante, conforme as diretrizes de contribuição do projeto.

## 📌 Observações

Este README representa a versão inicial do projeto, podendo sofrer alterações conforme o avanço das etapas de desenvolvimento e refinamento dos requisitos.

## Integrantes do projeto

- Davi Nicolas de Paula Kolcenti: [@davikolcenti](https://github.com/davikolcenti)
- José Augusto Rennan Rodrigues Abreu: [@EIJARRA](https://github.com/EIJARRA)
- Kauê César Gonçalves: [@Euaks](https://github.com/Euaks)
- Pedro Vinícius Lima Silva: [@PedroVinLS](https://github.com/PedroVinLS)
- Pedro Henrique Oliveira Soares [@Pepe2hd](https://github.com/Pepe2hd)
