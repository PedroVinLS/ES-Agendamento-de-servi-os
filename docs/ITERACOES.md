## 1. Período: 26/10/2026 até 29/10/2026

**Fatia horizontal:** HU-01.1  
**Valor em pontos:** 6  
**MoSCoW:** Importante  
**Necessário para demonstração?:** Sim  
**Total concluído:** 4/7

| Tarefas a serem feitas                                   | Responsável(is)             | Data de início | Artefatos gerados                                                                 | Data de finalização |
| -------------------------------------------------------- | --------------------------- | -------------: | --------------------------------------------------------------------------------- | ------------------: |
| Criação da interface do agendamento (frontend)           | Davi Kolcenti               |     28/10/2026 | `Wireframe.png`, `Protótipo_final.png`, `agenda.css`, `agenda.html`, `PROMPTS.md` |           1/11/2026 |
| Criar a estrutura de dados da agenda (backend)           | José Augusto                |     28/10/2026 | `AgendaService.js` e `Agenda.js`                                                  |          28/10/2026 |
| Registrar horários disponíveis do prestador (backend)    | Pedro Henrique              |     28/10/2026 | `DisponibilidadeService.js` e `DisponibilidadeValidator.js`                       |          28/10/2026 |
| Criar o banco de dados e a sua API (banco de dados)      | Pedro Vinícius e Kauê César |     26/10/2026 | `banco.sql`, Pasta API: 8 arquivos                                                |          02/11/2026 |
| Salvar e recuperar informações do banco (banco de dados) | Pedro Vinícius e Kauê César |     27/10/2026 | —                                                                                 |                   — |
| Verificação da funcionalidade do agendamento             | Todos                       |     28/10/2026 | —                                                                                 |                   — |
| Verificação de integridade do banco de dados             | Todos                       |     28/10/2026 | —                                                                                 |                   — |

## 2. Período: 02/11/2026 até 08/11/2026

**Fatia horizontal:** HU-01.2  
**Valor em pontos:** 3  
**MoSCoW:** Obrigatório  
**Necessário para demonstração?:** Sim  
**Total concluído:** 7/8

| Tarefas a serem feitas                                   | Responsável(is)             | Data de início | Artefatos gerados                                                                                                              | Data de finalização |
| -------------------------------------------------------- | --------------------------- | -------------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------: |
| Salvar e recuperar informações do banco (banco de dados) | Pedro Vinícius e Kauê César |     27/10/2026 | Nenhum, resultados positivos                                                                                                   |          08/11/2026 |
| Verificação da funcionalidade do agendamento             | Todos                       |     28/10/2026 | —                                                                                                                              |                   — |
| Verificação de integridade do banco de dados             | Todos                       |     28/10/2026 | Nenhum, resultados positivos                                                                                                   |          08/11/2026 |
| Criação do Docker                                        | Kauê César                  |     04/11/2026 | Arquivos `.dockerignore`, `Dockerfile`, `compose.yaml`                                                                         |          08/11/2026 |
| Endpoint para registrar o perfil                         | Pedro Vinícius              |     03/11/2026 | Pasta `routes` contendo todas as possíveis rotas previstas e os endpoints necessários para acessá-las                          |          04/11/2026 |
| Regras de negócio e validações (backend)                 | José Augusto                |     04/11/2026 | Código JavaScript de validação de CPF/CNPJ, mensagens de erro atualizadas e testes realizados. Branch: `feat/hu012-validacoes` |          04/11/2026 |
| Integração com a API e tratamento de erros (backend)     | Pedro Henrique              |     04/11/2026 | Código JavaScript de integração com a API, tratamento de erros e respostas, falhas de conexão e tempo limite. `api.js`         |          04/11/2026 |
| Interface para seleção do perfil (frontend)              | Davi Kolcenti               |     02/11/2026 | `autenticação.js`, `autenticação.html`, `autenticação.css`, `seleção-papel.html`, `cadastro.css`, `cadastro.js`                |          08/11/2026 |
| Criação e implementação CA/CD                            | Kauê César Gonçalves        |     10/11/2026 | `.github/workflows/verificacao.yml`                                                                                            |        Em andamento |

## 3. Período: 08/11/2026 até 15/11/2026

**Fatia horizontal:** HU-02.1  
**Valor em pontos:** 8  
**MoSCoW:** Obrigatório  
**Necessário para demonstração?:** Sim  
**Total concluído:** 2/5

| Tarefas a serem feitas                                                                                                                                             | Responsável(is) | Data de início | Artefatos gerados                                                                                                                                                                                                                                                                                | Data de finalização |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- | -------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------: |
| Verificação da funcionalidade do agendamento                                                                                                                       | Todos           |     28/10/2026 | Nenhuma                                                                                                                                                                                                                                                                                          |           4/12/2026 |
| Criação da interface de registro de serviços                                                                                                                       | Davi Kolcenti   |     11/11/2026 | `criacao-servico.css`, `criacao-servico.js`, `criacao-servico.html`                                                                                                                                                                                                                              |          11/11/2026 |
| Implementar o cadastro no backend, criar a operação de registro, validações e controle de permissão                                                                | José Augusto    |     19/11/2026 | Implementação da API de autenticação JWT, middleware de segurança, cadastro autenticado de prestadores, validação de serviços e preços, controle de permissões, ajuste de migração do banco, testes automatizados (34 aprovados), teste de integração com MariaDB e Pull Request #7 para revisão |          19/11/2026 |
| Integrar a interface de cadastro de serviços com a API e o backend, implementar a listagem dos serviços cadastrados pelo prestador e realizar testes de integração | Pedro Henrique  |              — | —                                                                                                                                                                                                                                                                                                |                   — |
| Adicionar rotas conforme a necessidade das aplicações                                                                                                              | Pedro Vinícius  |     10/11/2026 | —                                                                                                                                                                                                                                                                                                |                   — |

## 4. Período: 19/11/2026 até 28/11/2026

**Fatia horizontal:** Fatia Final  
**Valor em pontos:** 6  
**MoSCoW:** Obrigatório  
**Necessário para demonstração?:** Sim  
**Total concluído:** 3/6

| Tarefas a serem feitas                          | Responsável(is) | Data de início | Artefatos gerados                                                                                                 | Data de finalização |
| ----------------------------------------------- | --------------- | -------------: | ----------------------------------------------------------------------------------------------------------------- | ------------------: |
| Estudo da integração das rotas                  | Pedro Henrique  |     24/11/2026 | Estudo das rotas da API, documentação do contrato (`operacoes.md`), exemplos JSON e atualização do `.env.example` |               25/11 |
| Implementação das rotas                         | José Augusto    |     24/11/2026 | Integração do frontend com a API REST e ajustes nas associações dos models                                        |               25/11 |
| Finalização da criação das interfaces           | Davi Kolcenti   |     19/11/2026 | Arquivos finais das pastas CSS, HTML e JS                                                                         |               22/11 |
| Teste de integração e automatização automáticos | Kauê César      |              — | —                                                                                                                 |                   — |
| Criação, ajustes e manutenção das rotas da API  | Pedro Vinícius  |              — | —                                                                                                                 |                   — |
| Validação e verificação final                   | Todos           |              — | —                                                                                                                 |                   — |

---
