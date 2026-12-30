# ELNY Português

App gratuito para aprender português do começo, com explicações simples e exemplos do dia a dia.
Faz parte do portal [ELNY Educação](https://elnyeducacao.com.br/), com o ELNY Matemática e o ELNY Informática.

**Acesse:** https://elnyeducacao.com.br/portugues/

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
| 2. Morfologia (23 assuntos: partes da palavra, prefixo e sufixo, união de palavras, dez classes, substantivo, adjetivo, pronome, artigo, numeral, advérbio, preposição, conjunção, verbo em cinco aulas, vozes verbais, interjeição e revisão) | ✅ |
| 3. Sintaxe | em breve |
| 4. Semântica | em breve |
| 5. Estilística | em breve |

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | Página única |
| `css/app.css` | Visual, com modo claro e escuro |
| `js/motor.js` | Motor de exercícios, progresso, erros, desafio e diagnóstico (objeto `PT`) |
| `js/recursos.js` | Recursos interativos: contar sons, separar sílabas, achar a sílaba forte, decidir o acento, montar palavras, descobrir a classe, trocar a palavra de ligação, conjugar na linha do tempo, ver a mesma cena dita de outro jeito |
| `js/modulo1.js` | Módulo 1: Fonologia |
| `js/modulo2.js` | Módulo 2: Morfologia |
| `js/app.js` | Telas e lista de módulos (`TRILHA`) |

Para criar outro módulo: copie a estrutura do `modulo1.js`, inclua o script no `index.html` antes do `app.js` e aumente o `?v=`.
Exercícios novos entram sempre no fim do `banco`: a posição é o código que guarda os erros.

## Páginas de aula e Google
Cada aula tem uma página própria, como `/portugues/uso-do-hifen/`, com o texto já escrito nela, para aparecer nas buscas. Essas pastas, o `js/enderecos.js` e o `sitemap.xml` são **gerados**: não edite à mão.

Sempre que criar ou mudar uma aula, ou aumentar o `?v=`, rode na raiz do repositório e publique tudo junto:

```
node ferramentas/gerar-paginas.js
```

Um endereço publicado não muda, mesmo que o nome da aula mude. Os links antigos, com `#`, continuam funcionando.

## Regra de conteúdo
As aulas com fonte oficial mostram no rodapé o nome dela: norma, lei, órgão público ou a academia que cuida da língua. Os endereços ficam neste arquivo. Conhecimento básico pode ficar sem fonte. Dado que precisa de comprovação e não tem fonte sai da aula, e o que estiver errado é corrigido. Não valem como fonte blogs, Wikipédia nem sites de cursos. No código, é o campo `fontes` do assunto (lista `FONTES`, no fim de cada `js/moduloN.js`).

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

### Módulo 2: Morfologia (parte 1)
**Ordem dos assuntos:** a do curso de gramática da professora Pamba.

**Materiais de estudo consultados**
- Professora Pamba: apostilas de Substantivos e de Adjetivo
- Resumos de Formação de palavras, Classes de palavras e Morfologia (parte 1)
- Português: Esquemas e Resumos (formação de palavras, substantivo e adjetivo)

**Fontes oficiais** (consultadas em 28/12/2026)
- Rede e-Tec Brasil, Português Instrumental, aula 8 (radical, prefixo, sufixo, desinência; derivação prefixal, sufixal e parassintética; composição; hibridismo e onomatopeia): https://proedu.rnp.br/bitstream/handle/123456789/602/Aula_08.pdf?sequence=9
- Universidade Federal de Minas Gerais, Faculdade de Letras, material de morfologia (derivação regressiva; lido no trecho da busca): https://grad.letras.ufmg.br/arquivos/monitoria/Aula2_gram_morfologia.pdf
- Universidade Federal de Sergipe, Colégio de Aplicação, roteiro de classes de palavras (as dez classes; tipos de substantivo; a classe depende da frase): https://daffy.ufs.br/uploads/page_attach/path/8822/Roteiro_de_estudos_VI-classes_de_palavras.pdf
- Assembleia Legislativa do Estado de São Paulo, manual, itens 53 a 61 (feminino, gêneros que geram dúvida, plural de compostos e de -ão, aumentativo e diminutivo, superlativo). É anterior ao Acordo Ortográfico: não usar para acento e hífen: https://www.al.sp.gov.br/arquivos/documentacao/estudos-e-manuais/ManualRA.pdf
- Tribunal Regional Federal da 3ª Região, Conexão Emag (plural de adjetivos compostos e cores): https://www.trf3.jus.br/emag/emagconecta/conexaoemag-lingua-portuguesa/concordancia-nominal-ii
- VOLP, Academia Brasileira de Letras (grafia, gênero e plurais): https://www.academia.org.br/nossa-lingua/busca-no-vocabulario

**O que o VOLP mudou nas aulas:** "noitecer" existe, por isso "anoitecer" não serve de exemplo de parassíntese; "couves-flor" e "couves-flores" valem as duas; "champanha" vale nos dois gêneros. Não usar esses casos em exercício de resposta única.

**Básico, sem fonte oficial anotada:** plural das palavras em -r, -z, -m, -l e -s; abreviação e sigla; derivação imprópria; comparativo; posição do adjetivo; locuções adjetivas.

### Módulo 2: Morfologia (parte 2)
**Materiais de estudo consultados**
- Professora Pamba: apostilas de Artigo, Numeral, Advérbio, Preposição e Conjunção
- Professor Noslen: resumo das aulas de Pronomes
- Resumo de Morfologia (parte 1) e tabela comparativa de artigo e preposição

**Fontes oficiais** (consultadas em 29/12/2026)
- Universidade Federal de Sergipe, Colégio de Aplicação, roteiro de classes de palavras (definições, tipos e listas dos oito assuntos): endereço na parte 1
- Conselho Nacional de Justiça, livreto de língua portuguesa, 2015 (artigos; milhão, "avos", meio-dia e meia, reis, papas e séculos; -mente; mais bem; preposições acidentais; em vez de e ao invés de; à medida que; posto que): https://www.cnj.jus.br/wp-content/uploads/conteudo/destaques/arquivo/2015/07/b11cb37beb93ffacb85bd6f45270972a.pdf
- Manual de Comunicação do Senado Federal: este, esse e aquele: https://www12.senado.leg.br/manualdecomunicacao/estilos/este-esse-esta-essa-isto-isso ; onde e em que: https://www12.senado.leg.br/manualdecomunicacao/estilos/onde-em-que ; de o, de ele: https://www12.senado.leg.br/manualdecomunicacao/estilos/de-o-de-ele-de-este
- Tribunal Regional Federal da 3ª Região, Conexão Emag (eu e mim; onde e aonde; aquele; bastante; todo e todo o; ao encontro de e de encontro a; na medida em que e à medida que; e nem): https://www.trf3.jus.br/emag/emagconecta/conexaoemag-lingua-portuguesa
- Tribunal de Justiça de Santa Catarina, Dicas de português (cujo): https://www.tjsc.jus.br/web/servidor/dicas-de-portugues/-/asset_publisher/0rjJEBzj2Oes/content/cujo
- Manual de Redação da Presidência da República, 2ª edição (tratamento e concordância): https://www.planalto.gov.br/ccivil_03/manual/2a_edi%C3%A7%C3%A3o_2002/manual2.htm
- Decreto 9.758/2019 ("senhor" na comunicação com agentes públicos federais): https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d9758.htm
- VOLP, Academia Brasileira de Letras (ordinais)

**O que o VOLP mudou:** "cinquentésimo" e "sessentésimo" existem; não usar como alternativa errada.

**Básico, sem fonte oficial anotada:** as formas lo e no; Vossa Majestade e Vossa Alteza; plural de qualquer; algum depois do nome; mal e mau; sob e sobre; combinação e contração; mas e mais.

### Módulo 2: Morfologia (parte 3)
**Materiais de estudo consultados**
- Resumos de Tempos e modos verbais e de Morfologia (parte 1)
- Português: Esquemas e Resumos (verbo, vozes verbais e interjeição)

**Fontes oficiais** (consultadas em 30/12/2026)
- Conselho Nacional de Justiça, livreto de língua portuguesa, 2015 (conjugações; uso dos tempos e modos; seja, trouxe, quis; futuro do subjuntivo; haver, fazer e verbos de fenômeno; defectivos; infinitivo pessoal; gerundismo; particípios): endereço na parte 2
- Universidade Federal de Sergipe, Colégio de Aplicação, roteiro de classes de palavras (definição de verbo e de interjeição): endereço na parte 1
- Universidade Federal de Minas Gerais, Revista de Estudos da Linguagem (formação tradicional do imperativo e uso de "fala" e "fale" com você): https://periodicos.ufmg.br/index.php/relin/article/download/55112/45567/204719
- Tribunal de Justiça de Santa Catarina, Dicas de português (particípios; tinha chegado): https://www.tjsc.jus.br/web/servidor/dicas-de-portugues/-/asset_publisher/0rjJEBzj2Oes/content/verbo-no-participio
- Tribunal de Justiça de Minas Gerais, Gotas da Língua Portuguesa, n. 40 (futuro do subjuntivo) e n. 60 (dois particípios), lidos no trecho da busca: https://bd.tjmg.jus.br/bitstreams/f2db14ce-75c0-4ab4-b3ef-b7c288538fb3/download ; https://bd-login.tjmg.jus.br/jspui/bitstream/tjmg/6505/1/60%20Verbos%20abundantes.pdf
- Tribunal Regional Federal da 3ª Região, Conexão Emag (ver e vir; prever e intervir): https://www.trf3.jus.br/emag/emagconecta/conexaoemag-lingua-portuguesa/quando-eu-ver-ou-quando-eu-vir
- Tribunal de Justiça de Pernambuco, Revista Conecta (ver, vir, ter, pôr e derivados; têm, vêm, veem, mantém e mantêm): https://portal.tjpe.jus.br/web/revista-conecta-tjpe/-/qual-o-jeito-certo-de-conjugar-o-verbo-ver-e-o-verbo-vir-
- Superior Tribunal de Justiça, dica 16 (passiva com "se" e concordância): https://ead.stj.jus.br/pluginfile.php/105436/mod_resource/content/11/assets/files/2dica-16.pdf
- VOLP, Academia Brasileira de Letras (interjeições e particípios)

**O que o VOLP mudou:** "eba", "oxe" e "vixe" não aparecem na busca; ficaram fora dos exemplos. "Abrido", "escrevido", "fazido", "truxe" e "seje" não têm registro.

**Básico, sem fonte oficial anotada:** passagem da ativa para a passiva com "ser"; vozes reflexiva e recíproca; sê e sede; verbos regulares com troca de letra (fico, fiquei); os cinco verbos em -iar que fogem da regra; tipos de interjeição; ó e oh.
