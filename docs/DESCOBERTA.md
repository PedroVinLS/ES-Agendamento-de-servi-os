# Descoberta do problema

## Problema

Muitos prestadores de serviços realizam seus agendamentos de forma manual e descentralizada, o que pode causar conflitos de horários, agendamentos duplicados e dificuldades na organização da agenda. Dessa forma, existe a necessidade de centralizar e organizar esse processo de maneira mais eficiente.
[Fontes: N1]

## Partes interessadas

| Parte                     | Categoria       | Interesse                                  | Poder | Contato     |
| ------------------------- | --------------- | ------------------------------------------ | ----- | ----------- |
| Estabelecimento comercial | Criar e manejar | Criar sem esforço manual                   | Alto  | irrelevante |
| Usuário público           | usuário comum   | poder usar os serviços dos estabelcimentos | Baixo | irrelevante |

### Persona

Kauê, aluno que vivendo de auxílios do governo.

- Contexto: 4º período, estudante em Palmas, vai ao câmpus
  duas vezes por semana. [Fonte: entrevista E4, E5, E6]
- Objetivo: contratar serviços com preço consideravel.
  [Fonte: entrevista E4, E5, E6]
- Dificuldade atual: problema com a encanação.
  [Fonte: entrevista E4, E5, E6]
- Condição de uso: acessa pelo celular, com conexão instável no trajeto.
  [Fonte: observação O1, 2026-08-26]
- O que ele não precisa: de agilidade no processo. [Fonte: entrevista E4, E5, E6]

Mario, o encanador

- Contexto: Encanador, com poucos clientes, começou a
  trabalhar recentemente em Palmas. [Fonte: entrevista E1, E2, E3]
- Objetivo: conseguir novos clientes fiéis e novas oportunidades.
  [Fonte: entrevista E1, E2, E3]
- Dificuldade atual: começou a trabalhar recentemente,
  e possui poucos clientes.
  [Fonte: entrevista E1, E2, E3]
- Condição de uso: acessa pelo celular, com conexão instável no trajeto.
  [Fonte: observação O1, 2026-08-26]
- O que ele não precisa: velocidade de upload. [Fonte: entrevista E1, E2, E3]

## Fontes consultadas

- N1: reunião às 02-09-2026.
- E1: entrevista, prestador de serviço, 2026-09-08, 20 min, conduzida por Pedro Silva.
- O1: observação, prestador de serviço, 2026-09-08, 30 min.
- E2: entrevista, prestador de serviço, 2026-09-09, 15 min, conduzida por José Abreu.
- E3: entrevista, prestador de serviço, 2026-09-10, 25 min, conduzida por Pedro Soares.
- E4: entrevista, usuário público, 2026-09-11, 20 min, conduzida por Kauê Gonçalves.
- E5: entrevista, usuário público, 2026-09-11, 20 min, conduzida por Kauê Gonçalves.
- E6: entrevista, usuário público, 2026-09-11, 15 min, conduzida por Davi Kolcenti.

## Necessidades levantadas

| Id  | Necessidade                                   | Parte                | Fonte | Situação   |
| --- | --------------------------------------------- | -------------------- | ----- | ---------- |
| N1  | Notificações via WhatsApp                     | Prestador de serviço | E1    | Confirmada |
| N2  | Agenda                                        | Prestador de serviço | E1    | Confirmada |
| N3  | Acesso as informações do cliente              | Prestador de serviço | E1    | Confirmada |
| N4  | Tag de priorização                            | Prestador de serviço | E2    | Confirmada |
| N5  | Definição de localização                      | Prestador de serviço | E3    | Confirmada |
| N6  | Relação de materiais necessários              | Prestador de serviço | E3    | Confirmada |
| N7  | Agilidade na comunicação                      | Usuário público      | E4    | Confirmada |
| N8  | Acesso as informações do prestador de serviço | Usuário público      | E4    | Confirmada |

## Escopo

- Conectar o site à internet geral.
- Conectar o comércio ao usuário.
- Permitir varios usuários usarem o site ao mesmo tempo.
- Resolver problemas de agendamento.
- Resolver problemas de busca de comércio.

### Fora de escopo nesta versão

- Implementação de transações entre usuário-comércio. Motivo: A transação será feita só pelo estabelecimento.
- Implementação de sistema de criptografia para a segurança dos dados do cliente. Motivo: Não desejamos nos submeter à LGPD.
- Implementação da aba de relação de materiais. Motivo: Exige tratamento de uma variedade de materiais.

## Produto mínimo viável

- O site está conectado com a internet.
- Estabelecimentos podem registrar seus negócios no site.
- Usuário podem contactar e marcar horário com o negócio.

## Riscos iniciais

| Id  | Risco                                          | Prob. | Impacto | Resposta | Ação e responsável                                          |
| --- | ---------------------------------------------- | ----- | ------- | -------- | ----------------------------------------------------------- |
| R1  | Falha no envio de notificações via WhatsApp    | Médio | Médio   | Mitigar  | Implementar fallback (notificação interna) – Dev Backend    |
| R2  | Baixo desempenho na comunicação (acima de 10s) | Alto  | Alto    | Mitigar  | Otimização de requisições e testes de carga – Dev FullStack |

## Histórico de revisão

- 2026-09-03: versão inicial
- 2026-09-07: versão parcial.
- 2026-09-11: versão parcialmente final.
- 2026-09-14: versão final.
- 2026-09-14: formatando alguns textos.
