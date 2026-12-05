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
Evite conflitos de horários

## ⚙️ Funcionalidades Iniciais (MVP)
Cadastro de clientes e profissionais
Cadastro de serviços
Visualização de agenda semanal
Agendamento de horários
Cancelamento de agendamentos

## 🛠️ Tecnologias (proposta inicial)

(Pode ser ajustado conforme evolução do projeto)

Backend: Node.js
Frontend: HTML, CSS, JavaScript
Banco de Dados: MySQL
Versionamento: Git e GitHub

## Execução local

Copie `.env.example` para `src/API/.env` e preencha as credenciais locais. Para iniciar os serviços com Docker Compose, execute na raiz:

```sh
docker compose --env-file src/API/.env -f infra/compose.yaml up --build
```

Para instalar as dependências ou executar os comandos de desenvolvimento da API, entre em `src/API/` antes de usar npm. Os comandos e os passos para configurar o banco de testes estão em [docs/TESTES.md](docs/TESTES.md).

## 🤝 Contribuição

As diretrizes de contribuição estão descritas em [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## 📌 Observações

Este README representa a versão inicial do projeto, podendo sofrer alterações conforme o avanço das etapas de desenvolvimento e refinamento dos requisitos.

## Integrantes do projeto

- Davi Nicolas de Paula Kolcenti: [@davikolcenti](https://github.com/davikolcenti)
- José Augusto Rennan Rodrigues Abreu: [@EIJARRA](https://github.com/EIJARRA)
- Kauê César Gonçalves: [@Euaks](https://github.com/Euaks)
- Pedro Vinícius Lima Silva: [@PedroVinLS](https://github.com/PedroVinLS)
- Pedro Henrique Oliveira Soares [@Pepe2hd](https://github.com/Pepe2hd)
