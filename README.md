# ELNY Português

App gratuito para aprender português do começo, com explicações simples e exemplos do dia a dia.
Faz parte do portal [ELNY Educação](https://lellisjr88.github.io/), com o ELNY Matemática e o ELNY Informática.

**Acesse:** https://lellisjr88.github.io/portugues/

## Como funciona
- **Aprender:** explicação que começa por uma situação comum, um recurso interativo e um exemplo resolvido um passo por vez.
- **Praticar:** 8 exercícios por rodada, do fácil ao difícil, com correção explicada na hora. Dá para responder "Não sei".
- **Desafio:** 15 exercícios de todos os assuntos, com cronômetro e diagnóstico no fim.
- **Meus erros:** o que foi errado ou marcado como "não sei" só sai depois de 2 acertos.

O progresso fica salvo no próprio navegador (chaves `pt-...` do localStorage), sem cadastro.

## Módulos
| Módulo | Situação |
|---|---|
| 1. Fonologia (19 assuntos: letra e som, vogais, encontros, sílabas, ortografia, homônimos, porquês, acentuação e hífen) | ✅ |
| 2. Morfologia | em breve |
| 3. Sintaxe | em breve |
| 4. Semântica | em breve |
| 5. Estilística | em breve |

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | Página única |
| `css/app.css` | Visual, com modo claro e escuro |
| `js/motor.js` | Motor de exercícios, progresso, erros, desafio e diagnóstico (objeto `PT`) |
| `js/recursos.js` | Recursos interativos: contar sons, separar sílabas, achar a sílaba forte, decidir o acento |
| `js/modulo1.js` | Módulo 1: Fonologia |
| `js/app.js` | Telas e lista de módulos (`TRILHA`) |

Para criar outro módulo: copie a estrutura do `modulo1.js`, inclua o script no `index.html` antes do `app.js` e aumente o `?v=`.
Exercícios novos entram sempre no fim do `banco`: a posição é o código que guarda os erros.

## Regra de conteúdo
Só entra em uma aula o que tem **fonte oficial**: norma, lei, órgão público, entidade que mantém o padrão ou o fabricante do produto. Sem fonte oficial, não entra. A fonte e a data da conferência ficam anotadas neste arquivo. As aulas publicadas antes desta regra (27/12/2026) estão sendo conferidas aos poucos.

## Materiais e fontes por módulo
Explicações, exemplos e exercícios foram escritos para este app. Os materiais de estudo serviram para levantar os assuntos e conferir o conteúdo; nenhum trecho deles foi copiado.

### Módulo 1: Fonologia
**Ordem dos assuntos:** a do curso de gramática da professora Pamba. O assunto "Uso do hífen" foi acrescentado no fim.

**Materiais de estudo consultados**
- Professora Pamba: apostilas de Fonema e letra, Divisão silábica, Sílaba tônica, Ortografia, Uso dos porquês, Notações léxicas e Acentuação gráfica
- Professor Noslen: Fonética e Fonologia; Acentuação
- Resumos de Ortografia e de Acentuação gráfica e hífen
- Português: Esquemas e Resumos (fonologia e hífen)

**Fontes públicas de conferência** (consultadas em 25/12/2026)
- Acordo Ortográfico da Língua Portuguesa, Decreto 6.583/2008 (letras, acentuação, trema, hífen, apóstrofo e divisão silábica): https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/D6583.htm
- VOLP, Academia Brasileira de Letras (grafia de palavras que geram dúvida): https://www.academia.org.br/nossa-lingua/busca-no-vocabulario
- Manual de Comunicação do Senado Federal (porquês): https://www12.senado.leg.br/manualdecomunicacao/estilos/por-que-por-que-porque-porque
- Manual de Redação da Presidência da República, 2ª edição (homônimos e parônimos): https://portaldalegislacao.presidencia.gov.br/ccivil_03/manual/2a_edi%C3%A7%C3%A3o_2002/manual2.htm

- Manual de Comunicação do Senado Federal (acentuação): https://www12.senado.leg.br/manualdecomunicacao/estilos/acentuacao
- Tribunal Regional Federal da 3ª Região, Conexão Emag (pronúncia de recorde, rubrica, gratuito, Nobel, ruim e ínterim), consultado em 26 e 27/12/2026: https://www.trf3.jus.br/emag/emagconecta/conexaoemag-lingua-portuguesa/prosodia-e-silabada-definicoes-e-exemplos

**Ainda sem fonte oficial, em conferência:** parte dos exemplos de E/I e O/U e as correspondências entre verbos e nomes em -são, -ção e -ssão que não estavam nos materiais.
