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
As aulas com fonte oficial mostram no rodapé o nome dela: norma, lei, órgão público ou a academia que cuida da língua. Os endereços ficam neste arquivo. Conhecimento básico pode ficar sem fonte. Dado que precisa de comprovação e não tem fonte sai da aula, e o que estiver errado é corrigido. Não valem como fonte blogs, Wikipédia nem sites de cursos. No código, é o campo `fontes` do assunto (lista `FONTES`, no fim do `js/modulo1.js`).

O VOLP confirma a grafia, mas não a regra: regra de escrita precisa do Acordo, de manual ou de gramática de órgão oficial. Antes de usar uma forma errada como alternativa, conferir no VOLP se ela não existe com outro sentido.

## Materiais e fontes por módulo
Explicações, exemplos e exercícios foram escritos para este app. Os materiais de estudo serviram para levantar os assuntos e conferir o conteúdo; nenhum trecho deles foi copiado.

### Módulo 1: Fonologia
**Ordem dos assuntos:** a do curso de gramática da professora Pamba. O assunto "Uso do hífen" foi acrescentado no fim.

**Materiais de estudo consultados**
- Professora Pamba: apostilas de Fonema e letra, Divisão silábica, Sílaba tônica, Ortografia, Uso dos porquês, Notações léxicas e Acentuação gráfica
- Professor Noslen: Fonética e Fonologia; Acentuação
- Resumos de Ortografia e de Acentuação gráfica e hífen
- Português: Esquemas e Resumos (fonologia e hífen)

**Fontes oficiais** (consultadas em 25 a 28/12/2026)
- Acordo Ortográfico da Língua Portuguesa, Decreto 6.583/2008 (alfabeto, h, vogais átonas, verbos em -ear, -oar, -uar, -uir, -air e -oer, acentuação, trema, hífen, apóstrofo e divisão silábica): https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/D6583.htm
- Decreto 7.875/2012 (fim da transição do Acordo em 31/12/2015): http://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/decreto/d7875.htm
- VOLP, Academia Brasileira de Letras (grafia das palavras): https://www.academia.org.br/nossa-lingua/busca-no-vocabulario
- Formulário Ortográfico, Academia Brasileira de Letras (Bahia com h; verbos em -oar, -uar e -uir). É anterior ao Acordo: usar só no que o Acordo não mudou: https://www.academia.org.br/nossa-lingua/formulario-ortografico
- Manual de redação do Governo de Santa Catarina, item 4.13 (nomes em -são, -ção e -ssão; s ou z; g ou j; x ou ch; ç): https://www.sea.sc.gov.br/wp-content/uploads/2021/01/Suplemento-e-manual-de-redacao-SC.pdf
- Manual de Redação Oficial do Poder Executivo do Rio Grande do Sul, 2024, Quadro 7 (verbo e nome: nd-ns, rt-rs, pel-puls, ced-cess, gred-gress, prim-press, tir-ssão, ter-ç), verbos em -uar e -uir e regras de s, z, g, j e x, com exceções (-oso; -ês e -ez; -isar e -izar; catequizar, batizar, hipnotizar, sintetizar; recauchutar): https://apers.rs.gov.br/upload/arquivos/202401/26090139-2024-manual-de-redacao-oficial-do-poder-executivo-do-rs-176p.pdf
- Guia Gramatical e Ortográfico da Língua Portuguesa, Tribunal de Contas do Paraná, 2014, item 4.22 (ter e -tenção; -nder e -nsão; -oso, -ês, -ez; x depois de ditongo, en- e me-, com exceções): https://www.tce.pr.gov.br/lumis/portal/file/fileDownload.jsp?fileId=8A9149429769916001977955E67F3CFA
- Tribunal de Contas de Goiás, Verbos terminados em -ear (quando entra o i): https://portal.tce.go.gov.br/documents/20181/91188/007%20-%20Verbos%20terminados%20em%20EAR/33c302d3-f672-43a0-b6ba-a07c9f922762
- Tribunal de Justiça de Minas Gerais, Gotas da Língua Portuguesa, lição 52 (frear segue passear): https://bd.tjmg.jus.br/server/api/core/bitstreams/637d5a29-0386-4835-be19-87b5aeb38ee1/content
- Manual de Redação da Presidência da República, 2ª edição (homônimos e parônimos; listas de e ou i, o ou u): https://portaldalegislacao.presidencia.gov.br/ccivil_03/manual/2a_edi%C3%A7%C3%A3o_2002/manual2.htm
- Manual de Comunicação do Senado Federal, porquês: https://www12.senado.leg.br/manualdecomunicacao/estilos/por-que-por-que-porque-porque
- Manual de Comunicação do Senado Federal, acentuação: https://www12.senado.leg.br/manualdecomunicacao/estilos/acentuacao
- Tribunal Regional Federal da 3ª Região, Conexão Emag (pronúncia de recorde, rubrica, gratuito, Nobel, ruim e ínterim): https://www.trf3.jus.br/emag/emagconecta/conexaoemag-lingua-portuguesa/prosodia-e-silabada-definicoes-e-exemplos

**Conferidos ponto a ponto em 28/12/2026:** "S ou Z", "G, J, Ç, X e CH", "E ou I, O ou U" e "H e os finais -são, -ção, -ssão". Formas trocadas que existem no VOLP com outro sentido: mezinha (remédio), guaxe (ave), alizar (guarnição de madeira). Sem rodapé, por serem conteúdo básico sem fonte anotada: Letra e som, Vogal, semivogal e consoante e Sílaba tônica.
