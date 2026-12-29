/* Módulo 2 — Morfologia (parte 1 de 3: formação de palavras, dez classes, substantivo e adjetivo)
   Cada exercício do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para lembrar]
   Acrescente exercícios novos sempre NO FIM do banco: a posição é o código usado para guardar os erros.
   Textos, exemplos e exercícios escritos para este app. Fontes de conferência: ver README.md. */
'use strict';
{
const { pick, ce, tab, linhas, resumo, embaralhar } = PT;
const b = x => `<b>${x}</b>`;
const Cap = x => x[0].toUpperCase() + x.slice(1);

// ================= 1. AS PARTES DA PALAVRA =================
const MONTA1 = [
  { base: 'feliz', d: 'quem está contente.', pre: ['in'], suf: ['mente'], r: { 'in|': ['infeliz', 'que não é feliz. O <b>in-</b> nega.'], '|mente': ['felizmente', 'por sorte, com felicidade. O <b>-mente</b> mostra o modo.'], 'in|mente': ['infelizmente', 'por azar, com tristeza. Os dois pedaços agem juntos: um nega, o outro mostra o modo.'] } },
  { base: 'leal', d: 'quem é fiel.', pre: ['des'], suf: ['dade', 'mente'], r: { 'des|': ['desleal', 'que não é leal. O <b>des-</b> nega.'], '|dade': ['lealdade', 'a qualidade de quem é leal. O <b>-dade</b> dá nome à qualidade.'], '|mente': ['lealmente', 'de modo leal.'], 'des|dade': ['deslealdade', 'a falta de lealdade.'], 'des|mente': ['deslealmente', 'de modo desleal.'] } },
  { base: 'útil', d: 'que serve para algo.', pre: ['in'], suf: ['idade'], r: { 'in|': ['inútil', 'que não serve para nada.'], '|idade': ['utilidade', 'a qualidade do que é útil. O acento some, porque a sílaba forte mudou de lugar.'], 'in|idade': ['inutilidade', 'a falta de utilidade.'] } },
  { base: 'legal', d: 'que está de acordo com a lei.', pre: ['i'], suf: ['idade', 'izar'], r: { 'i|': ['ilegal', 'contra a lei. Antes de l, o <b>in-</b> vira <b>i-</b>.'], '|idade': ['legalidade', 'a qualidade do que é legal.'], '|izar': ['legalizar', 'tornar legal. O <b>-izar</b> forma verbo.'], 'i|idade': ['ilegalidade', 'a condição do que é ilegal.'], 'i|izar': ['ilegalizar', 'tornar ilegal.'] } },
  { base: 'dente', d: 'cada peça dura da boca.', pre: [], suf: ['ista', 'ada'], r: { '|ista': ['dentista', 'quem cuida dos dentes. O <b>-ista</b> dá nome a quem trabalha com algo.'], '|ada': ['dentada', 'golpe ou marca de dente.'] } },
  { base: 'ler', d: 'entender o que está escrito.', pre: ['re'], suf: [], r: { 're|': ['reler', 'ler de novo. O <b>re-</b> repete.'] } }
];
const partes = {
  id: 'partes', nome: 'As partes da palavra',
  texto: `<h3>Comece aqui: a rua dos livros</h3>
    <p>Imagine uma rua com três placas: <b>Livraria</b>, <b>Livreiro antigo</b> e <b>Livrinhos infantis</b>. Mesmo sem entrar, você sabe que todas têm a ver com <b>livro</b>. Como sabe? Há um pedaço que se repete:</p>
    ${linhas([['<mark>livr</mark>-o', 'o objeto'], ['<mark>livr</mark>-aria', 'a loja'], ['<mark>livr</mark>-eiro', 'quem vende'], ['<mark>livr</mark>-inho', 'o livro pequeno']])}
    <p>As palavras são montadas com peças. Quem conhece as peças entende até palavras que nunca viu.</p>
    <h3>1. O radical: a peça do sentido</h3>
    <p><b>Radical</b> é o pedaço que guarda o sentido principal. Em livro, livraria e livreiro, o radical é <b>livr-</b>.</p>
    <p>Palavras com o mesmo radical formam uma <b>família</b>. O nome técnico é <b>palavras cognatas</b>.</p>
    <p>Cuidado: não basta ser parecido. <b>Livrar</b> também começa com "livr", mas quer dizer soltar, e é da família de <b>livre</b>. O sentido é outro, então a família é outra.</p>
    <h3>2. O prefixo: vem antes</h3>
    <p><b>Prefixo</b> é a peça que entra <b>antes</b> do radical e muda o sentido.</p>
    ${tab(['Prefixo', 'Ideia', 'Exemplo'], [['<b>in-, im-, i-</b>', 'não', 'infeliz, impossível, ilegal'], ['<b>des-</b>', 'não, ou desfazer', 'desleal, desligar'], ['<b>re-</b>', 'de novo', 'reler, refazer'], ['<b>pré-</b>', 'antes', 'pré-escolar']])}
    <h3>3. O sufixo: vem depois</h3>
    <p><b>Sufixo</b> é a peça que entra <b>depois</b> do radical e forma outra palavra.</p>
    ${tab(['Sufixo', 'Ideia', 'Exemplo'], [['<b>-eiro, -ista</b>', 'quem trabalha com', 'pedreiro, dentista'], ['<b>-aria</b>', 'lugar, loja', 'padaria, livraria'], ['<b>-dade, -eza</b>', 'nome de qualidade', 'lealdade, tristeza'], ['<b>-mente</b>', 'modo', 'felizmente']])}
    <h3>4. O final que só ajusta</h3>
    <p>Compare: menin<b>o</b>, menin<b>a</b>, menino<b>s</b>. Não surgiu outra palavra. É a mesma, ajustada para feminino ou para mais de um. Essa peça se chama <b>desinência</b>.</p>
    <p>Nos verbos ela mostra quem faz e quando: eu canto, nós canta<b>mos</b>.</p>
    <p>A diferença é esta: o <b>sufixo</b> cria outra palavra (pedra, pedreiro); a <b>desinência</b> só ajusta a mesma (pedra, pedras).</p>
    <h3>5. A vogal que liga o verbo</h3>
    <p>Em cant<b>a</b>r, vend<b>e</b>r e part<b>i</b>r, a vogal antes do <b>r</b> mostra o grupo do verbo. É a <b>vogal temática</b>. Ela volta a aparecer nas aulas de verbo.</p>
    <h3>Primitiva e derivada</h3>
    <p><b>Primitiva</b> é a palavra que não veio de outra do português: pedra, flor, dente. <b>Derivada</b> é a que nasceu dela: pedreiro, florista, dentista.</p>
    <h3>Desmontando uma palavra</h3>
    ${linhas([['deslealdades', 'a palavra inteira'], ['<mark>leal</mark>', 'o radical: a ideia de ser fiel'], ['<mark>des</mark>lealdades', 'o prefixo, que nega'], ['desleal<mark>dade</mark>s', 'o sufixo, que dá nome à qualidade'], ['deslealdade<mark>s</mark>', 'a desinência: mais de uma']])}
    ${resumo('radical guarda o sentido; prefixo vem antes; sufixo vem depois e cria outra palavra; desinência só ajusta (feminino, plural, pessoa do verbo). Palavras com o mesmo radical e sentido ligado são da mesma família.')}`,
  banco: [
    [1, 'Qual pedaço se repete em <b>pedra, pedreiro, pedrada</b> e guarda o sentido?', 'pedr-', [['-eiro', 'Esse pedaço só aparece em pedreiro.'], ['-ada', 'Esse pedaço só aparece em pedrada.'], ['pe-', 'É só o começo da sílaba: sozinho não guarda o sentido de pedra.']], ['Escreva as três uma embaixo da outra.', 'O pedaço comum é <mark>pedr-</mark>: é o radical.']],
    [1, 'Em <b>infeliz</b>, qual é o prefixo?', 'in-', [['feliz', 'Esse é o centro do sentido.'], ['-iz', 'Faz parte de feliz, e está no fim. Prefixo vem antes.'], ['infe-', 'O corte está errado: a palavra que sobra precisa ser feliz.']], ['Ache a palavra de dentro: feliz.', 'O que veio antes dela é o prefixo: <mark>in-</mark>.', 'Ele nega: infeliz é quem não é feliz.']],
    [1, 'O que quer dizer o <b>re-</b> de <b>refazer</b> e <b>reler</b>?', 'De novo', [['Contra', 'Contra é a ideia de anti-, como em antirrugas.'], ['Não', 'Quem nega é in- ou des-.'], ['Antes', 'Antes é a ideia de pré-, como em pré-escolar.']], ['Refazer é fazer outra vez.', 'Reler é ler outra vez.', 'O re- repete a ação.']],
    ce(1, 'Em <b>sapataria</b>, o pedaço <b>-aria</b> é um sufixo.', true, ['A palavra de origem é sapato; o radical é sapat-.', 'O -aria vem depois dele e indica lugar.', 'Peça que vem depois e cria outra palavra é sufixo.']),
    [2, 'Qual palavra <b>não</b> é da família de <b>terra</b>?', 'terror', [['terreno', 'É um pedaço de terra: mesma família.'], ['enterrar', 'É pôr embaixo da terra: mesma família.'], ['terrestre', 'É o que é da Terra: mesma família.']], ['Olhe o sentido, e não só as letras.', 'Terreno, enterrar e terrestre falam de terra.', '<mark>Terror</mark> é medo: a semelhança é só na escrita.'], 'família exige letras parecidas e sentido ligado.'],
    [2, 'Em <b>gatas</b>, o que o <b>-s</b> faz?', 'Mostra que é mais de uma', [['Cria uma palavra nova', 'Gata e gatas são a mesma palavra, uma no singular e outra no plural.'], ['Mostra que é feminino', 'Quem mostra isso é o a.'], ['Guarda o sentido principal', 'O sentido está em gat-.']], ['gat-: o radical.', '-a: feminino.', '-s: plural. É uma desinência, que só ajusta a palavra.']],
    [2, 'Em qual opção as duas palavras têm sufixo?', 'florista, tristeza', [['reler, desligar', 'As duas têm prefixo: re- e des-.'], ['florista, reler', 'Reler tem prefixo, e não sufixo.'], ['flores, tristeza', 'O -es de flores só marca o plural: é desinência.']], ['flor + -ista: quem trabalha com flores.', 'triste + -eza: o nome do que o triste sente.', 'Nas duas, a peça vem depois e cria outra palavra.']],
    ce(2, '<b>Livrar</b> e <b>livraria</b> são da mesma família, porque começam igual.', false, ['Livraria vem de livro.', 'Livrar é soltar: é da família de livre.', 'O começo é igual, mas o sentido não se liga.']),
    [3, 'Como se desmonta <b>infelicidades</b>?', 'in + felic + idade + s', [['infe + lici + dades', 'Isso não respeita as peças: feliz ficou partido.'], ['in + felicidades', 'Falta separar o sufixo e o plural.'], ['infelic + idades', 'O prefixo in- ficou grudado no radical, e o s no sufixo.']], ['Radical: felic-, de feliz (o z virou c).', 'Prefixo: in-, que nega.', 'Sufixo: -idade, nome da qualidade.', 'Desinência: -s, de plural.'], 'o radical pode mudar uma letra de uma palavra para outra: feliz, felicidade.'],
    [3, 'Qual é a diferença entre <b>casarão</b> e <b>casas</b> em relação a <b>casa</b>?', 'Casarão tem sufixo; casas tem só a marca de plural', [['As duas têm sufixo', 'O -s de casas só indica mais de uma: é desinência.'], ['As duas têm prefixo', 'Nos dois casos a peça vem depois.'], ['Casas tem sufixo; casarão tem só a marca de plural', 'Está trocado: casarão está no singular.']], ['Casas: a mesma palavra, no plural.', 'Casarão: outra palavra, com o sufixo que indica tamanho grande.']]
  ],
  extra(el) { PT.montar(el, 'Monte palavras', 'Junte um pedaço antes, um depois, ou os dois. Veja o que muda no sentido.', MONTA1); }
};

// ================= 2. DERIVAÇÃO =================
const TIPO_D = { p: 'Só prefixo', s: 'Só sufixo', u: 'Prefixo e sufixo, um de cada vez', j: 'Prefixo e sufixo, os dois ao mesmo tempo' };
// [palavra, tipo, base, prefixo, sufixo, palavra do meio, nível]
const DER = [
  ['reler', 'p', 'ler', 're-', '', '', 1], ['refazer', 'p', 'fazer', 're-', '', '', 1], ['desleal', 'p', 'leal', 'des-', '', '', 1], ['ilegal', 'p', 'legal', 'i-', '', '', 1], ['impossível', 'p', 'possível', 'im-', '', '', 1], ['incerto', 'p', 'certo', 'in-', '', '', 1],
  ['livraria', 's', 'livro', '', '-aria', '', 1], ['florista', 's', 'flor', '', '-ista', '', 1], ['tristeza', 's', 'triste', '', '-eza', '', 1], ['chuveiro', 's', 'chuva', '', '-eiro', '', 1], ['lealdade', 's', 'leal', '', '-dade', '', 1], ['certeza', 's', 'certo', '', '-eza', '', 1],
  ['infelizmente', 'u', 'feliz', 'in-', '-mente', 'infeliz', 2], ['deslealdade', 'u', 'leal', 'des-', '-dade', 'desleal', 2], ['ilegalidade', 'u', 'legal', 'i-', '-idade', 'ilegal', 2], ['desigualdade', 'u', 'igual', 'des-', '-dade', 'desigual', 2],
  ['entardecer', 'j', 'tarde', 'en-', '-ecer', '', 2], ['entristecer', 'j', 'triste', 'en-', '-ecer', '', 2], ['envelhecer', 'j', 'velho', 'en-', '-ecer', '', 2], ['empobrecer', 'j', 'pobre', 'em-', '-ecer', '', 2],
  ['inutilidade', 'u', 'útil', 'in-', '-idade', 'inútil', 3], ['incerteza', 'u', 'certo', 'in-', '-eza', 'incerto', 3], ['emagrecer', 'j', 'magro', 'e-', '-ecer', '', 3], ['engavetar', 'j', 'gaveta', 'en-', '-ar', '', 3], ['enriquecer', 'j', 'rico', 'en-', '-ecer', '', 3]
];
const semP = (b0, s) => (b0.replace(/[aeo]$/, '').replace(/c$/, s === '-ecer' ? 'qu' : 'c') + s.slice(1));
const derTipo = nv => {
  const [w, t, base, pre, suf, meio] = pick(DER.filter(x => x[6] === nv));
  const er = { p: suf ? 'Há também um pedaço depois.' : 'Olhe de novo as pontas.', s: pre ? `Há também um pedaço antes: ${pre}.` : '', u: '', j: '' };
  const por = k => k === 'p' ? (t === 's' ? 'Nada entrou antes: o pedaço novo está no fim.' : er.p) : k === 's' ? (t === 'p' ? 'Nada entrou depois: o pedaço novo está no começo.' : er.s)
    : t === 'p' || t === 's' ? 'Entrou um pedaço só.' : k === 'u' ? `Tire só um pedaço: "${semP(base, suf)}" não se usa. Os dois tiveram de entrar juntos.` : `Tire só o fim: sobra "${meio}", que existe. Os pedaços entraram em momentos diferentes.`;
  return { nv, q: `Como se formou ${b(w)}?`, certa: TIPO_D[t], erradas: Object.keys(TIPO_D).filter(k => k !== t).map(k => [TIPO_D[k], por(k)]),
    passos: [`Ache a palavra de dentro: <b>${base}</b>.`, pre && suf ? `Entrou ${pre} antes e ${suf} depois.` : pre ? `Entrou ${pre} antes. Depois, nada.` : `Entrou ${suf} depois. Antes, nada.`,
      ...(t === 'u' ? [`Tire o sufixo: sobra <b>${meio}</b>, que existe. Então foi <mark>um de cada vez</mark>.`] : t === 'j' ? [`Tire o prefixo: "${semP(base, suf)}" não se usa. Então <mark>os dois entraram juntos</mark>.`] : [])], mac: t === 'j' || t === 'u' ? 'tire um pedaço e veja se o que sobra existe.' : undefined };
};
const MONTA2 = [
  { base: 'tarde', d: 'a parte do dia depois do meio-dia.', pre: ['en'], suf: ['ecer'], r: { 'en|ecer': ['entardecer', 'chegar a tarde. Só funciona com os dois pedaços juntos.'] }, n: { 'en|': 'Só com o começo, não forma palavra. Falta o fim.', '|ecer': 'Só com o fim, não forma palavra. Falta o começo.' } },
  { base: 'rico', d: 'que tem muito dinheiro.', pre: ['en'], suf: ['ecer', 'eza'], r: { 'en|ecer': ['enriquecer', 'ficar rico. Os dois pedaços entram juntos. O c vira qu só para manter o som.'], '|eza': ['riqueza', 'o que o rico tem. Aqui bastou o sufixo.'] }, n: { 'en|': 'Só com o começo, não forma palavra. Falta o fim.', '|ecer': 'Só com o fim, não forma palavra. Falta o começo.' } },
  { base: 'velho', d: 'que tem muita idade.', pre: ['en'], suf: ['ecer', 'ice'], r: { 'en|ecer': ['envelhecer', 'ficar velho. Os dois pedaços entram juntos.'], '|ice': ['velhice', 'a fase de quem é velho. Aqui bastou o sufixo.'] }, n: { 'en|': 'Só com o começo, não forma palavra.', '|ecer': 'Falta o começo para formar palavra.' } },
  { base: 'pobre', d: 'que tem pouco dinheiro.', pre: ['em'], suf: ['ecer', 'eza'], r: { 'em|ecer': ['empobrecer', 'ficar pobre. Os dois pedaços entram juntos.'], '|eza': ['pobreza', 'a condição de quem é pobre. Aqui bastou o sufixo.'] }, n: { 'em|': 'Só com o começo, não forma palavra.', '|ecer': 'Falta o começo para formar palavra.' } },
  { base: 'igual', d: 'que não tem diferença.', pre: ['des'], suf: ['dade'], r: { 'des|': ['desigual', 'que não é igual. Existe sozinha.'], '|dade': ['igualdade', 'a condição de ser igual. Também existe sozinha.'], 'des|dade': ['desigualdade', 'a falta de igualdade. Como desigual já existia, os pedaços entraram um de cada vez.'] } },
  { base: 'certo', d: 'que não tem erro.', pre: ['in'], suf: ['eza'], r: { 'in|': ['incerto', 'que não é certo. Existe sozinha.'], '|eza': ['certeza', 'o que sente quem não tem dúvida.'], 'in|eza': ['incerteza', 'a falta de certeza. Como incerto já existia, os pedaços entraram um de cada vez.'] } }
];
const derivacao = {
  id: 'derivacao', nome: 'Palavras com prefixo e sufixo',
  texto: `<h3>Comece aqui: a previsão do tempo</h3>
    <p>"Ao <b>entardecer</b>, tempo <b>instável</b>. <b>Infelizmente</b>, a <b>chuva</b> continua."</p>
    <p>Quase todas essas palavras nasceram de outra: entardecer veio de tarde; infelizmente, de feliz. Formar uma palavra nova a partir de <b>uma</b> palavra que já existe se chama <b>derivação</b>. Vamos ver os jeitos de fazer isso.</p>
    <h3>1. Só com prefixo</h3>
    <p>O pedaço entra antes: <b>re</b>ler, <b>des</b>leal, <b>im</b>possível. É a <b>derivação prefixal</b>.</p>
    <h3>2. Só com sufixo</h3>
    <p>O pedaço entra depois: livr<b>aria</b>, flor<b>ista</b>, trist<b>eza</b>. É a <b>derivação sufixal</b>.</p>
    <h3>3. Com os dois, um de cada vez</h3>
    ${linhas([['feliz', 'a palavra de partida'], ['<b>in</b>feliz', 'entrou o prefixo, e a palavra já existe'], ['infeliz<b>mente</b>', 'entrou o sufixo']])}
    <p>É a <b>derivação prefixal e sufixal</b>.</p>
    <h3>4. Com os dois, ao mesmo tempo</h3>
    ${linhas([['tarde', 'a palavra de partida'], ['entarde?', 'só o começo: não existe'], ['tardecer?', 'só o fim: também não se usa'], ['<b>en</b>tard<b>ecer</b>', 'só funciona com os dois']])}
    <p>É a <b>derivação parassintética</b>, ou <b>parassíntese</b>. O nome assusta, mas o teste é simples.</p>
    <div class="regra"><b>O teste:</b> tire um pedaço de cada vez. Se sobrar uma palavra que existe, foi um de cada vez. Se não sobrar nenhuma, os dois entraram juntos.</div>
    <h3>5. Tirando em vez de pôr</h3>
    <p>Às vezes a palavra nova é <b>menor</b> do que a de partida:</p>
    ${linhas([['pescar: a <b>pesca</b>', 'o verbo perdeu o final e virou nome da ação'], ['ajudar: a <b>ajuda</b>', 'o mesmo caminho'], ['atacar: o <b>ataque</b>', 'o som se mantém; a letra muda para isso']])}
    <p>É a <b>derivação regressiva</b>: a palavra anda para trás, encolhe.</p>
    <p>Como saber quem veio primeiro? Se o nome indica <b>ação</b> (a pesca, a ajuda), ele veio do verbo. Se indica um <b>objeto</b> (a âncora), o verbo é que veio dele: ancorar.</p>
    <h3>6. Sem mexer em nada</h3>
    <p>Compare:</p>
    ${linhas([['Vamos <b>jantar</b> cedo.', 'jantar é uma ação: verbo'], ['O <b>jantar</b> esfriou.', 'o jantar é uma coisa: virou nome']])}
    <p>A palavra não ganhou nem perdeu letra. Só mudou de papel. É a <b>derivação imprópria</b>, também chamada de <b>conversão</b>.</p>
    ${resumo('prefixo antes, sufixo depois. Com os dois, tire um: se a palavra que sobra existe, foi um de cada vez; se não, entraram juntos (parassíntese). Regressiva encolhe o verbo: pescar, pesca. Imprópria só muda o papel: o jantar.')}`,
  banco: [
    [1, 'Qual palavra foi formada <b>só</b> com sufixo?', 'dentista', [['reler', 'O pedaço re- vem antes: é prefixo.'], ['desleal', 'O pedaço des- vem antes: é prefixo.'], ['impossível', 'O pedaço im- vem antes: é prefixo.']], ['Ache a palavra de dentro: dente.', 'Entrou -ista depois.', 'Nada entrou antes: só sufixo.']],
    [1, 'Em <b>O jantar esfriou</b>, a palavra <b>jantar</b> é…', 'o nome da refeição', [['uma ação que alguém vai fazer', 'Seria em "vamos jantar". Aqui há "o" antes: o jantar.'], ['uma palavra com prefixo', 'Não entrou nenhum pedaço.'], ['uma palavra que perdeu letras', 'Ela está inteira: jantar.']], ['Há um <b>o</b> antes: o jantar.', 'Quem esfriou? O jantar. É uma coisa, e não uma ação.', 'A palavra mudou de papel sem mudar de forma: derivação imprópria.']],
    ce(1, 'Em <b>desligar</b>, o pedaço novo entrou antes da palavra.', true, ['A palavra de dentro é ligar.', 'Entrou des- antes.', 'É derivação prefixal.']),
    [2, 'Como nasceu a palavra <b>ajuda</b>, em "preciso de ajuda"?', 'Do verbo ajudar, que perdeu o final', [['De juda, com o prefixo a-', '"Juda" não tem ligação com esse sentido.'], ['De ajuda mais um sufixo', 'Não há pedaço a mais.'], ['Da união de duas palavras', 'Só há uma palavra de partida.']], ['Ajuda é o nome da ação de ajudar.', 'O verbo perdeu o -r final.', 'Palavra que encolhe: derivação regressiva.'], 'nome de ação menor que o verbo: veio do verbo.'],
    [2, 'Por que <b>envelhecer</b> não se formou do mesmo jeito que <b>infelizmente</b>?', 'Porque, em envelhecer, os dois pedaços só funcionam juntos', [['Porque envelhecer só tem sufixo', 'Também há o en- antes: en + velh + ecer.'], ['Porque infelizmente só tem prefixo', 'Também há o -mente depois.'], ['Porque envelhecer é verbo', 'Isso é verdade, mas não é o que separa os dois jeitos de formar.']], ['Tire o fim de infelizmente: sobra infeliz, que existe.', 'Tire um pedaço de envelhecer: não sobra palavra em uso.', 'Logo, em envelhecer os dois entraram ao mesmo tempo: parassíntese.']],
    ce(2, 'Em <b>deslealdade</b>, prefixo e sufixo entraram ao mesmo tempo, porque nenhum dos dois funciona sozinho.', false, ['Tire o sufixo: sobra desleal, que existe.', 'Tire o prefixo: sobra lealdade, que também existe.', 'Então entraram um de cada vez.']),
    [2, 'Em qual frase a palavra destacada mudou de papel, sem mudar de forma?', 'Ela me respondeu com um <b>não</b>.', [['Ela <b>não</b> me respondeu.', 'Aqui não está no papel de sempre: negar o verbo.'], ['Ela é <b>desleal</b>.', 'Aqui entrou um prefixo: a forma mudou.'], ['Ela gosta de <b>pescaria</b>.', 'Aqui entrou um sufixo: a forma mudou.']], ['Em "um não", há um antes: virou nome de uma resposta.', 'A palavra não ganhou nem perdeu letra.', 'É derivação imprópria.']],
    [3, 'Quem veio primeiro em cada par?', 'O verbo em <b>pescar e pesca</b>; o nome em <b>âncora e ancorar</b>', [['O verbo nos dois pares', 'Âncora é um objeto: o verbo ancorar é que veio dela.'], ['O nome nos dois pares', 'A pesca é uma ação: veio do verbo pescar.'], ['O nome em <b>pescar e pesca</b>; o verbo em <b>âncora e ancorar</b>', 'Está trocado.']], ['A pesca é o nome de uma ação: veio do verbo.', 'A âncora é um objeto: já existia, e o verbo veio dela.'], 'nome de ação vem do verbo; nome de objeto dá origem ao verbo.'],
    [3, 'Em qual opção as três palavras foram formadas pelo mesmo jeito?', 'entardecer, envelhecer, empobrecer', [['entardecer, velhice, empobrecer', 'Velhice tem só sufixo.'], ['reler, desleal, certeza', 'Certeza tem sufixo; as outras, prefixo.'], ['pesca, ajuda, livraria', 'Livraria ganhou um sufixo; as outras encolheram.']], ['Tire um pedaço de cada uma: não sobra palavra em uso.', 'Nas três, prefixo e sufixo entraram juntos: parassíntese.']],
    ce(3, 'Em <b>incerteza</b>, os pedaços entraram um de cada vez.', true, ['Tire o prefixo: sobra certeza, que existe.', 'Tire o sufixo: chega-se a incerto, que também existe.', 'Logo, não foi ao mesmo tempo.'])
  ],
  geradores: [derTipo],
  extra(el) { PT.montar(el, 'Faça o teste: um pedaço por vez', 'Junte só o começo, só o fim e depois os dois. O que existe sozinho?', MONTA2); }
};

// ================= 3. COMPOSIÇÃO E OUTROS JEITOS =================
const JEITO = ['Duas palavras, sem perder som', 'Duas palavras, com perda de som', 'Palavra encurtada', 'Letras iniciais', 'Imitação de som'];
// [palavra, jeito, explicação, nível]
const COMP = [
  ['passatempo', 0, 'Passa + tempo: as duas estão inteiras.', 1], ['guarda-chuva', 0, 'Guarda + chuva: as duas estão inteiras.', 1], ['beija-flor', 0, 'Beija + flor: as duas estão inteiras.', 1], ['pontapé', 0, 'Ponta + pé: as duas estão inteiras.', 1], ['girassol', 0, 'Gira + sol: o s dobra só para manter o som. Nada se perdeu.', 2], ['segunda-feira', 0, 'Segunda + feira: as duas estão inteiras.', 2],
  ['planalto', 1, 'Plano + alto: o final de plano sumiu.', 1], ['aguardente', 1, 'Água + ardente: um dos "a" sumiu.', 2], ['vinagre', 1, 'Vinho + acre, que quer dizer azedo: vinho encolheu.', 2], ['embora', 1, 'Em + boa + hora: as três se fundiram.', 3], ['lobisomem', 1, 'Lobo + homem, com mudança nos sons.', 2],
  ['moto', 2, 'Vem de motocicleta.', 1], ['foto', 2, 'Vem de fotografia.', 1], ['pneu', 2, 'Vem de pneumático.', 3], ['quilo', 2, 'Vem de quilograma.', 2],
  ['SUS', 3, 'Sistema Único de Saúde.', 1], ['CPF', 3, 'Cadastro de Pessoas Físicas.', 1], ['ONU', 3, 'Organização das Nações Unidas.', 2],
  ['tique-taque', 4, 'Imita o som do relógio.', 1], ['miau', 4, 'Imita a voz do gato.', 1]
];
const compJeito = nv => {
  const [w, j, por] = pick(COMP.filter(x => x[3] === nv)), nao = ['Aqui não há duas palavras inteiras lado a lado.', 'Aqui não há duas palavras fundidas com perda de som.', 'A palavra não é o começo de outra maior.', 'Ela não foi montada com as letras iniciais de um nome.', 'Ela não imita um barulho.'];
  if (j === 0) nao[1] = 'Nenhum som se perdeu: as duas estão inteiras.'; if (j === 1) nao[0] = 'As palavras não estão inteiras: algum som sumiu ou mudou.';
  return { nv, q: `Como se formou ${b(w)}?`, certa: JEITO[j], erradas: embaralhar(JEITO.map((x, i) => [x, nao[i], i]).filter(x => x[2] !== j)).sort((x, y) => (j < 2 && y[2] < 2 ? 1 : 0) - (j < 2 && x[2] < 2 ? 1 : 0)).map(x => [x[0], x[1]]), passos: ['Procure de onde vem a palavra.', por, `Jeito de formar: <mark>${JEITO[j].toLowerCase()}</mark>.`] };
};
const composicao = {
  id: 'composicao', nome: 'Palavras unidas e outros jeitos',
  texto: `<h3>Comece aqui: o que está na sacola</h3>
    <p>Um <b>guarda-chuva</b>, uma garrafa de <b>vinagre</b> e uma <b>foto</b>. Cada nome nasceu de um jeito: um juntou duas palavras, outro fundiu duas e o último cortou uma ao meio.</p>
    <p>Na aula anterior, a palavra nova vinha de <b>uma</b> só. Agora veremos quando ela vem de <b>duas ou mais</b>. Isso se chama <b>composição</b>.</p>
    <h3>1. Lado a lado: nada se perde</h3>
    ${linhas([['passa + tempo = passatempo', 'as duas inteiras'], ['guarda + chuva = guarda-chuva', 'as duas inteiras, com hífen'], ['gira + sol = girassol', 'o s dobra na escrita só para não soar como z']])}
    <p>É a <b>composição por justaposição</b>. Justapor é pôr lado a lado. O <b>hífen não decide nada</b>: o que importa é ouvir as duas palavras inteiras.</p>
    <h3>2. Fundidas: algum som se perde</h3>
    ${linhas([['plano + alto = planalto', 'o "o" de plano sumiu'], ['água + ardente = aguardente', 'dois "a" viraram um'], ['vinho + acre = vinagre', 'acre quer dizer azedo; vinho encolheu'], ['em + boa + hora = embora', 'três palavras viraram uma']])}
    <p>É a <b>composição por aglutinação</b>. Aglutinar é colar, grudar.</p>
    <div class="regra"><b>O teste:</b> diga as duas palavras separadas. Se elas aparecem inteiras na nova, estão lado a lado. Se falta um som, foram fundidas.</div>
    <h3>Composição ou derivação?</h3>
    <p>Conte as palavras com vida própria. <b>Guarda-chuva</b> tem duas: guarda e chuva. <b>Chuveiro</b> tem uma: chuva; o <b>-eiro</b> não anda sozinho. Duas, composição. Uma mais um pedaço, derivação.</p>
    <h3>Outros jeitos de nascer uma palavra</h3>
    ${tab(['Jeito', 'O que acontece', 'Exemplo'], [['<b>Abreviação</b>', 'a palavra é encurtada e continua valendo como palavra', 'motocicleta: moto; fotografia: foto'], ['<b>Sigla</b>', 'juntam-se as letras iniciais de um nome', 'SUS, CPF'], ['<b>Onomatopeia</b>', 'a palavra imita um som', 'tique-taque, miau'], ['<b>Hibridismo</b>', 'as peças vêm de línguas diferentes', 'televisão: <i>tele</i>, do grego, e <i>visão</i>, do latim']])}
    <p>Não confunda <b>abreviação</b> com <b>abreviatura</b>. "Foto" é uma palavra: você fala "foto". "Dr." é só um modo curto de escrever: você lê "doutor".</p>
    ${resumo('composição une duas ou mais palavras. Inteiras, lado a lado: justaposição. Com perda de som: aglutinação. O hífen não decide. Há ainda palavras encurtadas, siglas e imitações de som.')}`,
  banco: [
    [1, 'Quais palavras formam <b>beija-flor</b>?', 'beija e flor', [['beijo e flora', 'As palavras aparecem inteiras: beija e flor.'], ['bei e jaflor', 'Esses pedaços não são palavras.'], ['só beija, com um sufixo', 'Flor não é sufixo: é uma palavra com vida própria.']], ['Diga devagar: beija, flor.', 'As duas aparecem inteiras, lado a lado.']],
    [1, 'Qual palavra nasceu do corte de uma palavra maior?', 'moto', [['miau', 'Imita a voz do gato.'], ['passatempo', 'Une duas palavras: passa e tempo.'], ['SUS', 'Usa as letras iniciais de um nome.']], ['Moto vem de motocicleta.', 'A palavra foi encurtada: é uma abreviação.']],
    ce(1, 'Em <b>planalto</b>, as duas palavras de origem aparecem inteiras.', false, ['As palavras são plano e alto.', 'O "o" final de plano sumiu.', 'Houve perda de som: aglutinação.']),
    [2, 'O que mostra que <b>passatempo</b> foi formada por justaposição?', 'As duas palavras continuam inteiras', [['Ela não tem hífen', 'O hífen não decide: guarda-chuva tem e é do mesmo tipo.'], ['Ela tem quatro sílabas', 'O tamanho não interfere.'], ['Ela é o nome de uma coisa', 'Aguardente também é, e foi formada por fusão.']], ['passa + tempo: nada se perdeu.', 'Lado a lado e inteiras: justaposição.']],
    [2, 'Qual destas palavras é <b>derivada</b>, e não composta?', 'chuveiro', [['guarda-chuva', 'São duas palavras: guarda e chuva.'], ['girassol', 'São duas palavras: gira e sol.'], ['aguardente', 'São duas palavras: água e ardente.']], ['Conte as palavras com vida própria.', 'Em chuveiro há só uma, chuva, mais o sufixo -eiro.', 'Uma palavra mais um pedaço: derivação.'], 'duas palavras, composição; uma e um pedaço, derivação.'],
    ce(2, '<b>Girassol</b> foi formada por fusão, com perda de som, porque aparece um s a mais.', false, ['As palavras são gira e sol.', 'O s dobrou para manter o som: com um só, ele soaria como z.', 'Nenhum som se perdeu: é justaposição.']),
    [2, 'Qual é a diferença entre <b>foto</b> e <b>Dr.</b>?', 'Foto é uma palavra; Dr. é só um jeito curto de escrever', [['As duas são siglas', 'Sigla usa as iniciais de um nome, como SUS.'], ['Dr. é uma palavra; foto é só um jeito curto de escrever', 'Está trocado: quem lê "Dr." fala "doutor".'], ['Não há diferença', 'Você fala "foto", mas não fala "dr".']], ['Leia em voz alta: "foto" se fala assim mesmo.', '"Dr." se lê "doutor".', 'Foto é abreviação; Dr. é abreviatura.']],
    [3, 'Em qual opção as três palavras têm perda de som?', 'planalto, vinagre, embora', [['planalto, girassol, embora', 'Girassol guarda as duas palavras inteiras.'], ['passatempo, vinagre, aguardente', 'Passatempo guarda as duas palavras inteiras.'], ['pontapé, beija-flor, planalto', 'Pontapé e beija-flor guardam as palavras inteiras.']], ['plano + alto: caiu o "o".', 'vinho + acre: vinho encolheu.', 'em + boa + hora: as três se fundiram.']],
    [3, 'Em <b>televisão</b>, <i>tele</i> vem do grego e <i>visão</i>, do latim. Como se chama essa mistura?', 'Hibridismo', [['Onomatopeia', 'Onomatopeia imita um som.'], ['Abreviação', 'Abreviação é encurtar: a TV, por exemplo, já é outro caso.'], ['Derivação regressiva', 'Nela a palavra encolhe, como em pescar e pesca.']], ['Híbrido é o que mistura origens diferentes.', 'Peças de línguas diferentes na mesma palavra: hibridismo.']],
    ce(3, 'Palavra composta com hífen é sempre do tipo justaposição, e palavra composta sem hífen é sempre do tipo aglutinação.', false, ['Passatempo não tem hífen, e as duas palavras estão inteiras.', 'Então a segunda parte da frase falha.', 'Quem decide é o som: inteiro ou com perda.'])
  ],
  geradores: [compJeito],
  extra(el) { PT.classificar(el, 'Como nasceu esta palavra?', JEITO, COMP.map(([w, j, por]) => [`<b>${w}</b>`, j, por])); }
};

// ================= 4. AS DEZ CLASSES =================
const CL = { sub: 'substantivo', adj: 'adjetivo', art: 'artigo', num: 'numeral', pro: 'pronome', ver: 'verbo', adv: 'advérbio', pre: 'preposição', con: 'conjunção', int: 'interjeição' };
const PQ = { sub: 'dá nome a algo ou alguém.', adj: 'diz como é o substantivo.', art: 'vem antes do substantivo e o apresenta (o, a, um, uma).', num: 'indica quantidade ou ordem.', pro: 'fica no lugar do nome ou aponta para ele.', ver: 'indica ação, estado ou fenômeno e muda conforme a pessoa e o tempo.', adv: 'mostra como, quando, onde ou quanto.', pre: 'liga duas palavras, e a segunda completa a primeira.', con: 'liga frases ou palavras do mesmo tipo.', int: 'solta uma emoção de uma vez.' };
// [frase, classe, por quê, nível]
const CLA = [
  ['A <b>padaria</b> abriu cedo.', 'sub', 'Padaria é o nome de um lugar.', 1], ['O café está <b>quente</b>.', 'adj', 'Quente diz como está o café.', 1], ['Nós <b>compramos</b> pão.', 'ver', 'É uma ação e muda com a pessoa: eu compro, nós compramos.', 1], ['<b>Ela</b> chegou agora.', 'pro', 'Ela fica no lugar do nome da pessoa.', 1], ['Comprei <b>três</b> laranjas.', 'num', 'Três indica quantidade.', 1], ['<b>Ufa!</b> Terminei.', 'int', 'Ufa solta o alívio de uma vez.', 1], ['<b>Os</b> pratos caíram.', 'art', 'A palavra "os" vem antes de "pratos" e apresenta esse nome.', 1], ['O ônibus passou <b>ontem</b>.', 'adv', 'Ontem mostra quando.', 1],
  ['Café <b>com</b> leite.', 'pre', 'A palavra "com" liga "café" a "leite": o segundo completa o primeiro.', 2], ['Liguei, <b>mas</b> ninguém atendeu.', 'con', 'A palavra "mas" liga duas frases e mostra contraste.', 2], ['O <b>azul</b> da parede desbotou.', 'sub', 'Há "o" antes: aqui azul é o nome de uma cor.', 2], ['A parede <b>azul</b> desbotou.', 'adj', 'Azul diz como é a parede.', 2], ['Ela mora <b>longe</b>.', 'adv', 'Longe mostra onde.', 2], ['<b>Meu</b> irmão viajou.', 'pro', 'Meu aponta de quem é o irmão.', 2], ['Fui o <b>segundo</b> da fila.', 'num', 'Segundo indica ordem.', 2], ['Choveu <b>e</b> esfriou.', 'con', 'A palavra "e" liga duas ações.', 2],
  ['O rapaz falou <b>baixo</b>.', 'adv', 'Baixo mostra como ele falou. Se fosse "a moça", continuaria baixo: não varia.', 3], ['O muro <b>baixo</b> caiu.', 'adj', 'Baixo diz como é o muro. No feminino mudaria: parede baixa.', 3], ['O <b>andar</b> dela é leve.', 'sub', 'Há "o" antes: andar virou o nome do jeito de caminhar.', 3], ['<b>Nossa!</b> Que susto.', 'int', 'Aqui não indica posse: solta o espanto.', 3], ['Ele tem <b>muito</b> trabalho.', 'pro', 'Muito acompanha trabalho e varia com ele: muita tarefa. É pronome, e não advérbio.', 3], ['Ele trabalha <b>muito</b>.', 'adv', 'Muito mostra quanto ele trabalha. Não varia: ela trabalha muito.', 3]
];
const PERTO = { sub: ['adj', 'ver', 'pro'], adj: ['sub', 'adv', 'pro'], art: ['pro', 'pre', 'num'], num: ['art', 'adj', 'adv'], pro: ['sub', 'art', 'adj'], ver: ['sub', 'adv', 'adj'], adv: ['adj', 'pre', 'ver'], pre: ['con', 'adv', 'art'], con: ['pre', 'adv', 'pro'], int: ['adv', 'sub', 'ver'] };
const qualClasse = nv => {
  const [f, c, por] = pick(CLA.filter(x => x[3] === nv));
  return { nv, q: `Na frase, a palavra destacada é…<br>${f}`, certa: CL[c], erradas: PERTO[c].map(k => [CL[k], `${Cap(CL[k])}: ${PQ[k]} Não é o papel dela aqui.`]), passos: ['Pergunte o que a palavra faz nesta frase.', por, `É <mark>${CL[c]}</mark>: ${PQ[c]}`] };
};
const FRASES = [
  ['O/art jantar/sub esfriou/ver', { 1: 'Há "o" antes: é o nome da refeição.' }], ['Nós/pro vamos/ver jantar/ver agora/adv', { 2: 'Aqui é uma ação: o que nós vamos fazer.' }],
  ['Nossa!/int O/art bolo/sub queimou/ver', { 0: 'Solta um espanto. Não indica posse.' }], ['Nossa/pro casa/sub é/ver azul/adj', { 0: 'Mostra de quem é a casa.', 2: 'É o verbo ser: eu sou, ela é.' }],
  ['O/art azul/sub acalma/ver', { 1: 'Há "o" antes: é o nome da cor.' }], ['Duas/num crianças/sub brincam/ver de/pre bola/sub', { 3: 'Liga "brincam" a "bola".' }],
  ['Comprei/ver pão/sub e/con leite/sub', { 2: 'Liga duas palavras do mesmo tipo: pão e leite.' }], ['A/art sopa/sub quente/adj queima/ver', {}],
  ['O/art muro/sub baixo/adj caiu/ver', { 2: 'Diz como é o muro.' }], ['Ela/pro falou/ver baixo/adv', { 2: 'Mostra como ela falou. Não vira "baixa".' }]
];
const classes = {
  id: 'classes', nome: 'As dez classes de palavras',
  texto: `<h3>Comece aqui: a caixa de ferramentas</h3>
    <p>Em uma caixa de ferramentas, cada peça tem sua função: uma corta, outra aperta, outra mede. Com as palavras é igual. Umas dão nome, outras indicam ação, outras só ligam.</p>
    <p>Cada grupo de palavras com a mesma função é uma <b>classe</b>. O português tem <b>dez</b>.</p>
    <h3>As dez, em uma frase só</h3>
    <p>"Puxa! Nós compramos dois pães quentes com o troco e voltamos cedo."</p>
    ${linhas([['Puxa!', '<b>interjeição</b>: solta uma emoção'], ['Nós', '<b>pronome</b>: fica no lugar dos nomes das pessoas'], ['compramos', '<b>verbo</b>: indica a ação'], ['dois', '<b>numeral</b>: a quantidade'], ['pães', '<b>substantivo</b>: o nome da coisa'], ['quentes', '<b>adjetivo</b>: como são os pães'], ['com', '<b>preposição</b>: liga "compramos" a "o troco"'], ['o', '<b>artigo</b>: vem antes de "troco" e apresenta esse nome'], ['troco', '<b>substantivo</b>: o nome do dinheiro que sobrou'], ['e', '<b>conjunção</b>: liga as duas ações, comprar e voltar'], ['voltamos', '<b>verbo</b>: a segunda ação'], ['cedo', '<b>advérbio</b>: mostra quando nós voltamos']])}
    <p>São doze palavras e dez classes, porque há dois verbos (compramos, voltamos) e dois substantivos (pães, troco).</p>
    <h3>Em grupos fica mais fácil</h3>
    ${tab(['Grupo', 'Classes'], [['<b>Dá nome</b>', 'substantivo'], ['<b>Acompanha ou substitui o nome</b>', 'artigo, adjetivo, numeral, pronome'], ['<b>Indica ação, estado ou fenômeno</b>', 'verbo'], ['<b>Mostra como, quando, onde, quanto</b>', 'advérbio'], ['<b>Liga</b>', 'preposição, conjunção'], ['<b>Solta emoção</b>', 'interjeição']])}
    <h3>As que mudam e as que não mudam</h3>
    <p>Seis classes mudam de forma, e por isso se chamam <b>variáveis</b>: substantivo, artigo, adjetivo, numeral, pronome e verbo. Veja: o pão quente, <b>os</b> pã<b>es</b> quente<b>s</b>.</p>
    <p>Quatro ficam sempre iguais, as <b>invariáveis</b>: advérbio, preposição, conjunção e interjeição. "Ele chegou cedo", "elas chegaram cedo": cedo não muda.</p>
    <h3>O ponto mais importante</h3>
    <p>A classe <b>não está grudada</b> na palavra. Ela depende da <b>frase</b>.</p>
    ${linhas([['Vamos <b>jantar</b>.', 'uma ação: verbo'], ['O <b>jantar</b> esfriou.', 'o nome da refeição: substantivo'], ['O muro <b>baixo</b> caiu.', 'como é o muro: adjetivo'], ['Ela falou <b>baixo</b>.', 'como ela falou: advérbio']])}
    <p>Por isso, não decore listas. Leia a frase e pergunte: <b>o que esta palavra faz aqui?</b></p>
    <h3>Duas em uma</h3>
    <p>Algumas palavrinhas escondem duas classes. <b>Na</b> é em + a; <b>do</b> é de + o: uma preposição grudada em um artigo.</p>
    ${resumo('são dez classes. Seis variam: substantivo, artigo, adjetivo, numeral, pronome e verbo. Quatro não: advérbio, preposição, conjunção e interjeição. A mesma palavra pode mudar de classe: quem decide é a frase.')}`,
  banco: [
    [1, 'Qual classe dá <b>nome</b> às coisas, às pessoas e aos sentimentos?', 'Substantivo', [['Verbo', 'O verbo indica ação, estado ou fenômeno.'], ['Adjetivo', 'O adjetivo diz como é o que já tem nome.'], ['Preposição', 'A preposição só liga palavras.']], ['Mesa, Ana, saudade: todos são nomes.', 'Quem dá nome é o <mark>substantivo</mark>.']],
    [1, 'Em <b>A menina correu</b>, qual palavra é o verbo?', 'correu', [['menina', 'É o nome de quem fez a ação: substantivo.'], ['A', 'Vem antes de "menina" e apresenta esse nome: artigo.']], ['Pergunte: o que aconteceu? Correu.', 'Muda com a pessoa: eu corri, ela correu. É verbo.']],
    ce(1, 'Uma palavra pertence sempre à mesma classe, em qualquer frase.', false, ['"Vamos jantar": jantar é verbo.', '"O jantar esfriou": jantar é substantivo.', 'A classe depende da frase.'], 'pergunte o que a palavra faz ali.'),
    [2, 'Qual grupo tem só classes que <b>não mudam</b> de forma?', 'advérbio, preposição, conjunção', [['advérbio, artigo, conjunção', 'O artigo muda: o, a, os, as.'], ['preposição, verbo, interjeição', 'O verbo é o que mais muda.'], ['pronome, preposição, conjunção', 'O pronome muda: ele, ela, eles.']], ['As invariáveis são quatro: advérbio, preposição, conjunção e interjeição.', 'Só uma opção tem apenas essas.']],
    [2, 'Em <b>O velho sentou no banco velho</b>, as duas palavras "velho" são…', 'substantivo e adjetivo, nessa ordem', [['dois adjetivos', 'O primeiro nomeia um homem: o velho.'], ['dois substantivos', 'O segundo diz como é o banco.'], ['adjetivo e substantivo, nessa ordem', 'Está trocado.']], ['O velho sentou: há "o" antes, e é ele quem senta. É um nome.', 'Banco velho: diz como é o banco. É adjetivo.']],
    [2, 'Em <b>Gosto de café, mas prefiro chá</b>, quais palavras só fazem ligação?', 'de e mas', [['gosto e prefiro', 'Essas são verbos.'], ['café e chá', 'Essas são nomes: substantivos.'], ['de e café', 'Café é nome, e não ligação.']], ['A palavra "de" liga "gosto" a "café": preposição.', 'A palavra "mas" liga as duas frases: conjunção.']],
    ce(2, 'Em <b>elas chegaram cedo</b>, a palavra <b>cedo</b> não muda para o plural porque é advérbio.', true, ['Cedo mostra quando elas chegaram.', 'Advérbio é invariável: ele chegou cedo, elas chegaram cedo.']),
    [3, 'Em qual frase <b>baixo</b> é advérbio?', 'As crianças falaram baixo.', [['O preço está baixo.', 'Diz como está o preço: adjetivo. Varia: a taxa está baixa.'], ['Prefiro o muro baixo.', 'Diz como é o muro: adjetivo.'], ['Ele toca baixo na banda.', 'Aqui é o nome de um instrumento: substantivo.']], ['Faça o teste: troque por algo feminino ou plural.', '"As crianças falaram baixo": continua baixo.', 'Não varia e mostra o modo de falar: <mark>advérbio</mark>.'], 'adjetivo varia com o nome; advérbio fica parado.'],
    [3, 'A palavra <b>na</b>, em <b>moro na cidade</b>, junta quais classes?', 'preposição e artigo', [['artigo e pronome', 'O "em", que está ali dentro, é preposição.'], ['preposição e conjunção', 'O "a" apresenta cidade: é artigo.'], ['advérbio e artigo', 'O "em" liga moro e cidade: é preposição.']], ['Na = em + a.', 'Em: preposição. A: artigo, que apresenta cidade.']],
    [3, 'Em <b>Ela come muito</b> e <b>Ela tem muita fome</b>, por que uma é "muito" e a outra é "muita"?', 'Porque a primeira acompanha o verbo e a segunda acompanha um nome feminino', [['Porque a segunda frase é mais forte', 'A força da frase não muda a palavra.'], ['Porque "ela" é feminino nas duas', 'Se fosse por isso, as duas seriam "muita".'], ['Porque a primeira está errada', 'As duas estão certas.']], ['Come muito: mostra quanto ela come. Advérbio, não varia.', 'Muita fome: acompanha fome, que é feminino. Pronome, varia.']]
  ],
  geradores: [qualClasse],
  extra(el) { PT.frase(el, 'Descubra a classe', 'Toque em uma palavra da frase e diga o que ela é ali.', CL, PQ, FRASES); }
};

// ================= 5. SUBSTANTIVO: TIPOS =================
// [nome do conjunto, do que é, nível]
const COL = [['cardume', 'peixes', 1], ['enxame', 'abelhas', 1], ['alcateia', 'lobos', 1], ['time', 'jogadores', 1], ['biblioteca', 'livros', 1], ['matilha', 'cães', 2], ['frota', 'ônibus de uma empresa', 2], ['constelação', 'estrelas', 2], ['ramalhete', 'flores', 2], ['elenco', 'atores de uma peça', 2], ['arquipélago', 'ilhas', 3], ['rebanho', 'ovelhas', 3], ['penca', 'bananas', 3], ['arvoredo', 'árvores', 3]];
const coletivo = nv => {
  const [c, d] = pick(COL.filter(x => x[2] === nv));
  return { nv, q: `Que nome se dá a um conjunto de ${b(d)}?`, certa: c, erradas: embaralhar(COL.filter(x => x[0] !== c)).slice(0, 3).map(x => [x[0], `${Cap(x[0])} é um conjunto de ${x[1]}.`]), passos: ['Procure a palavra que, no singular, já indica vários.', `Conjunto de ${d}: <mark>${c}</mark>.`], mac: 'o coletivo fica no singular e vale por muitos.' };
};
// [palavra na frase, 0 concreto 1 abstrato, por quê, nível]
const CA = [
  ['cadeira', 0, 'É uma coisa que existe por si.', 1], ['saudade', 1, 'É um sentimento: só existe em alguém.', 1], ['cachorro', 0, 'É um ser que existe por si.', 1], ['alegria', 1, 'É um sentimento: só existe em alguém.', 1], ['tristeza', 1, 'É um sentimento: só existe em alguém.', 1], ['janela', 0, 'É uma coisa que existe por si.', 1],
  ['fada', 0, 'É imaginária, mas é pensada como um ser inteiro, que existe por si.', 2], ['beleza', 1, 'É uma qualidade: alguém ou algo tem de ser belo.', 2], ['corrida', 1, 'É o nome da ação de correr: alguém tem de correr.', 2], ['honestidade', 1, 'É uma qualidade: alguém tem de ser honesto.', 2], ['fantasma', 0, 'É imaginário, mas é pensado como um ser inteiro.', 2], ['viagem', 1, 'É o nome da ação de viajar: alguém tem de viajar.', 2],
  ['cansaço', 1, 'É um estado: alguém tem de estar cansado.', 3], ['lobisomem', 0, 'É imaginário, mas é pensado como um ser inteiro.', 3], ['chegada', 1, 'É o nome da ação de chegar: alguém tem de chegar.', 3], ['juventude', 1, 'É um estado: alguém tem de ser jovem.', 3]
];
const concAbs = nv => {
  const [w, t, por] = pick(CA.filter(x => x[3] === nv)), N = ['Concreto', 'Abstrato'];
  return { nv, q: `O substantivo ${b(w)} é concreto ou abstrato?`, certa: N[t], erradas: [[N[1 - t], t ? 'Concreto é o ser ou a coisa que existe por si, real ou imaginária.' : 'Abstrato é ação, qualidade, estado ou sentimento, que depende de alguém.']], passos: ['Pergunte: existe sozinho ou precisa de alguém para existir?', por, `É <mark>${N[t].toLowerCase()}</mark>.`] };
};
const subst1 = {
  id: 'subst1', nome: 'Substantivo 1: os tipos',
  texto: `<h3>Comece aqui: sem nomes, nada feito</h3>
    <p>Tente fazer uma lista de compras sem usar nomes. Não dá: <b>arroz</b>, <b>sabão</b>, <b>leite</b>. Tente contar uma saudade sem dizer <b>saudade</b>. A palavra que dá nome é o <b>substantivo</b>.</p>
    <p>Ele dá nome a pessoas, bichos, coisas e lugares, e também a sentimentos, qualidades e ações: <b>Ana, gato, mesa, praia, medo, beleza, corrida</b>.</p>
    <h3>Como reconhecer</h3>
    <p>Veja se cabe <b>o, a, um</b> ou <b>uma</b> antes: <b>a</b> mesa, <b>o</b> medo, <b>uma</b> corrida. Quando qualquer palavra recebe esse "o" e passa a dar nome, ela vira substantivo: <b>o</b> jantar, <b>o</b> azul, um <b>não</b>.</p>
    <h3>1. Comum ou próprio</h3>
    ${linhas([['cidade, rio, menina', '<b>comum</b>: serve para qualquer um da mesma espécie'], ['Jundiaí, Tietê, Beatriz', '<b>próprio</b>: aponta um só; começa com letra maiúscula']])}
    <h3>2. Concreto ou abstrato</h3>
    <p><b>Concreto</b> não quer dizer "que se pode tocar". Quer dizer que o ser <b>existe por si</b>, de verdade ou na imaginação: mesa, vento, fada.</p>
    <p><b>Abstrato</b> é o que <b>precisa de alguém ou de algo</b> para existir. Não há corrida sem quem corra, nem beleza sem algo belo. São nomes de:</p>
    ${tab(['O que nomeia', 'Exemplo'], [['ação', 'corrida, chegada, viagem'], ['qualidade', 'beleza, honestidade'], ['estado', 'cansaço, juventude'], ['sentimento', 'saudade, alegria']])}
    <h3>3. Primitivo ou derivado</h3>
    <p><b>Primitivo</b> não veio de outra palavra do português: pedra, flor. <b>Derivado</b> veio: pedreiro, floricultura.</p>
    <h3>4. Simples ou composto</h3>
    <p><b>Simples</b> tem um radical só: chuva, sol. <b>Composto</b> tem dois ou mais: guarda-chuva, girassol.</p>
    <h3>5. Coletivo</h3>
    <p>É a palavra que, mesmo no <b>singular</b>, indica um conjunto: <b>um cardume</b> são muitos peixes.</p>
    ${tab(['Coletivo', 'Conjunto de'], [['alcateia', 'lobos'], ['cardume', 'peixes'], ['enxame', 'abelhas'], ['matilha', 'cães'], ['arquipélago', 'ilhas'], ['constelação', 'estrelas'], ['elenco', 'atores'], ['frota', 'veículos'], ['ramalhete', 'flores']])}
    <h3>Um nome, vários tipos</h3>
    <p>Os tipos não brigam entre si. <b>Pedreiro</b> é comum, concreto, derivado e simples, tudo ao mesmo tempo. Cada par responde a uma pergunta diferente.</p>
    <p>E a frase pode mudar a resposta:</p>
    ${linhas([['A <b>construção</b> da casa levou um ano.', 'a ação de construir: abstrato'], ['A <b>construção</b> da esquina é azul.', 'o prédio: concreto']])}
    ${resumo('substantivo dá nome. Comum serve para todos; próprio aponta um. Concreto existe por si, até na imaginação; abstrato depende de alguém. Primitivo ou derivado, simples ou composto. Coletivo: um que vale por muitos.')}`,
  banco: [
    [1, 'Qual destas palavras é um substantivo <b>próprio</b>?', 'Recife', [['cidade', 'Serve para qualquer cidade: é comum.'], ['praia', 'Serve para qualquer praia: é comum.'], ['ponte', 'Serve para qualquer ponte: é comum.']], ['Próprio aponta um só e começa com maiúscula.', 'Recife é o nome de uma cidade certa.']],
    [1, 'Em <b>O bolo queimou depressa</b>, qual é o substantivo?', 'bolo', [['queimou', 'Diz o que aconteceu: é verbo.'], ['depressa', 'Mostra como queimou: é advérbio.'], ['O', 'Só apresenta bolo: é artigo.']], ['Procure o nome de alguma coisa.', 'Cabe "o" antes: o bolo.']],
    ce(1, '<b>Cardume</b> está no singular, mas indica vários peixes.', true, ['Um cardume: há "um", é singular.', 'O sentido é de conjunto: é um coletivo.']),
    [2, 'Por que <b>fada</b> é um substantivo concreto?', 'Porque é pensada como um ser que existe por si', [['Porque dá para tocar nela', 'Não é esse o critério: vento também é concreto.'], ['Porque é um sentimento', 'Sentimento é abstrato.'], ['Porque existe de verdade', 'Não precisa existir de verdade: vale também o ser imaginário.']], ['Concreto não é sinônimo de palpável.', 'A fada, na história, é um ser inteiro: não depende de outro para existir.'], 'concreto existe por si, até na imaginação.'],
    [2, 'Em qual opção os dois substantivos são <b>abstratos</b>?', 'coragem, chegada', [['coragem, soldado', 'Soldado é uma pessoa: concreto.'], ['porta, chegada', 'Porta é uma coisa: concreto.'], ['vento, fantasma', 'Os dois são pensados como seres por si: concretos.']], ['Coragem: qualidade de alguém.', 'Chegada: ação de alguém.', 'As duas dependem de alguém para existir.']],
    [2, 'Qual destes substantivos é <b>composto</b>?', 'couve-flor', [['floricultura', 'Tem um radical do português mais um pedaço que não anda sozinho.'], ['florista', 'É flor mais o sufixo -ista: derivado.'], ['flores', 'É flor no plural: simples.']], ['Composto tem mais de uma palavra dentro.', 'Couve + flor: duas palavras com vida própria.']],
    ce(2, 'Em <b>O sim da noiva saiu baixinho</b>, a palavra <b>sim</b> funciona como substantivo.', true, ['Há "o" antes: o sim.', 'Ela dá nome a uma resposta.', 'Saiu do papel de sempre e virou nome.']),
    [3, 'Como se classifica <b>pedreiro</b>?', 'Comum, concreto, derivado e simples', [['Próprio, concreto, derivado e simples', 'Serve para qualquer pedreiro: é comum.'], ['Comum, abstrato, primitivo e simples', 'É uma pessoa: concreto. E veio de pedra: derivado.'], ['Comum, concreto, derivado e composto', 'Só há um radical, pedr-: é simples.']], ['Serve para todos: comum.', 'É uma pessoa: concreto.', 'Veio de pedra: derivado.', 'Tem um radical só: simples.']],
    [3, 'Em qual frase <b>plantação</b> é a <b>ação</b>, e portanto abstrato?', 'A plantação das mudas levou dois dias.', [['O fogo chegou perto da plantação.', 'Aqui é o terreno com as plantas: concreto.'], ['A plantação fica atrás da casa.', 'Aqui é o terreno: concreto.'], ['O boi entrou na plantação.', 'Aqui é o terreno: concreto.']], ['Troque por "o ato de plantar".', '"O ato de plantar as mudas levou dois dias": funciona.', 'Nas outras frases, a troca não faz sentido.']],
    ce(3, 'Todo substantivo coletivo está no plural, porque indica muitos seres.', false, ['A alcateia, um enxame, o elenco: tudo no singular.', 'O sentido é de muitos, mas a palavra é uma só.', 'Há plural quando são vários conjuntos: dois enxames.'])
  ],
  geradores: [coletivo, concAbs],
  extra(el) { PT.classificar(el, 'Existe por si ou depende de alguém?', ['Concreto', 'Abstrato'], CA.map(([w, t, por]) => [`<b>${w}</b>`, t, por])); }
};

// ================= 6. SUBSTANTIVO: GÊNERO, PLURAL E GRAU =================
// [singular, plural, [[errada, por quê]...], regra, nível]
const PLU = [
  ['flor', 'flores', [['flors', 'Depois de r entra -es.'], ['floris', 'O -is é para palavras em -l.']], 'Termina em r: entra <b>-es</b>.', 1], ['luz', 'luzes', [['luzs', 'Depois de z entra -es.'], ['luzis', 'O -is é para palavras em -l.']], 'Termina em z: entra <b>-es</b>.', 1],
  ['homem', 'homens', [['homems', 'O m vira n antes do s.'], ['homes', 'Falta o n.']], 'Termina em m: o m vira <b>-ns</b>.', 1], ['animal', 'animais', [['animals', 'O l sai e entra -is.'], ['animales', 'Isso é espanhol.']], 'Termina em -al: o l sai e entra <b>-is</b>.', 1],
  ['limão', 'limões', [['limãos', 'Limão segue a maioria: -ões.'], ['limães', 'O -ães é de poucas palavras, como pães e cães.']], 'A maioria das palavras em -ão faz <b>-ões</b>.', 1], ['pão', 'pães', [['pãos', 'Pão é do grupo de cães: -ães.'], ['pões', 'Isso é do verbo pôr: tu pões.']], 'Pão é do grupo pequeno que faz <b>-ães</b>.', 1],
  ['mão', 'mãos', [['mães', 'Mães é o plural de mãe.'], ['mões', 'Mão só recebe o s.']], 'Mão só recebe <b>-s</b>: mãos.', 1], ['anel', 'anéis', [['anels', 'O l sai e entra -is.'], ['aneles', 'O l não fica: sai e dá lugar ao -is.']], 'Termina em -el forte: vira <b>-éis</b>, com acento.', 1],
  ['mês', 'meses', [['mêses', 'No plural o acento some.'], ['mês', 'Só não muda quando a última sílaba é fraca, como em lápis.']], 'Termina em s com a última sílaba forte: entra <b>-es</b>, e o acento some.', 2], ['lápis', 'lápis', [['lápises', 'A última sílaba é fraca: a palavra não muda.'], ['lápi', 'O s faz parte da palavra.']], 'Termina em s com a última sílaba fraca: <b>não muda</b>. Um lápis, dois lápis.', 2],
  ['barril', 'barris', [['barrils', 'O l sai antes do s.'], ['barríleis', 'O -eis é para palavras em que o -il é fraco, como fóssil.']], 'Termina em -il forte: o l sai e entra o s: <b>-is</b>.', 2], ['fóssil', 'fósseis', [['fóssils', 'O l não fica antes do s.'], ['fóssis', 'O -is é para quando o -il é forte, como barril.']], 'Termina em -il fraco: vira <b>-eis</b>.', 2],
  ['degrau', 'degraus', [['degrais', 'O -ais é para palavras em -al, com l.'], ['degraues', 'Vogal no fim: só entra o s.']], 'Termina em u, que é vogal: só entra o <b>-s</b>.', 2], ['chapéu', 'chapéus', [['chapéis', 'O -éis é para palavras em -el, com l.'], ['chapéues', 'Vogal no fim: só entra o s.']], 'Termina em u, que é vogal: só entra o <b>-s</b>.', 2],
  ['capitão', 'capitães', [['capitões', 'Capitão é do grupo pequeno: -ães.'], ['capitãos', 'Capitão é do grupo de pães: -ães.']], 'Capitão é do grupo pequeno que faz <b>-ães</b>.', 2], ['irmão', 'irmãos', [['irmões', 'Irmão só recebe o s.'], ['irmães', 'Irmão só recebe o s.']], 'Irmão só recebe <b>-s</b>.', 2],
  ['cidadão', 'cidadãos', [['cidadões', 'Cidadão só recebe o s.'], ['cidadães', 'Cidadão só recebe o s.']], 'Cidadão só recebe <b>-s</b>.', 3], ['órgão', 'órgãos', [['órgões', 'A última sílaba é fraca: só entra o s.'], ['órgães', 'A última sílaba é fraca: só entra o s.']], 'A última sílaba é fraca: só entra o <b>-s</b>.', 3],
  ['bênção', 'bênçãos', [['bênções', 'A última sílaba é fraca: só entra o s.'], ['bênçães', 'A última sílaba é fraca: só entra o s.']], 'A última sílaba é fraca: só entra o <b>-s</b>.', 3], ['escrivão', 'escrivães', [['escrivões', 'Escrivão é do grupo de capitão: -ães.'], ['escrivãos', 'Escrivão é do grupo de capitão: -ães.']], 'Escrivão é do grupo pequeno que faz <b>-ães</b>.', 3],
  ['pãozinho', 'pãezinhos', [['pãozinhos', 'O pão de dentro também vai para o plural.'], ['pãesinhos', 'O z do -zinho fica.']], 'Ponha pão no plural (pães), tire o s e junte <b>-zinhos</b>.', 3], ['caráter', 'caracteres', [['caráteres', 'O plural é irregular: caracteres.'], ['caráters', 'Depois de r entra -es, e aqui a palavra ainda muda por dentro.']], 'O plural é irregular: aparece um c e a sílaba forte muda.', 3]
];
// compostos
const PLC = [
  ['amor-perfeito', 'amores-perfeitos', [['amor-perfeitos', 'Amor é substantivo e também varia.'], ['amores-perfeito', 'Perfeito acompanha amor e também varia.']], 'Amor é nome e perfeito é qualidade: <b>os dois variam</b>.', 1], ['guarda-chuva', 'guarda-chuvas', [['guardas-chuvas', 'Guarda, aqui, é o verbo guardar: não varia.'], ['guardas-chuva', 'Quem varia é o substantivo, chuva.']], 'Guarda é o verbo guardar, e verbo fica parado: <b>só o segundo varia</b>.', 1],
  ['beija-flor', 'beija-flores', [['beijas-flores', 'Beija é verbo: não varia.'], ['beijas-flor', 'Quem varia é o substantivo, flor.']], 'Beija é verbo: <b>só o segundo varia</b>.', 1], ['segunda-feira', 'segundas-feiras', [['segunda-feiras', 'Segunda é numeral e varia.'], ['segundas-feira', 'Feira é substantivo e varia.']], 'Numeral e substantivo variam: <b>os dois</b>.', 2],
  ['obra-prima', 'obras-primas', [['obra-primas', 'Obra é substantivo e varia.'], ['obras-prima', 'Prima acompanha obra e varia também.']], 'As duas partes variam: <b>os dois</b>.', 2], ['pé de moleque', 'pés de moleque', [['pé de moleques', 'Com "de" no meio, varia o primeiro.'], ['pés de moleques', 'Com "de" no meio, só o primeiro varia.']], 'Há "de" no meio: <b>só o primeiro varia</b>.', 2],
  ['pão de ló', 'pães de ló', [['pão de lós', 'Com "de" no meio, varia o primeiro.'], ['pães de lós', 'Com "de" no meio, só o primeiro varia.']], 'Há "de" no meio: <b>só o primeiro varia</b>.', 2], ['guarda-noturno', 'guardas-noturnos', [['guarda-noturnos', 'Aqui guarda é a pessoa, um substantivo: varia.'], ['guardas-noturno', 'Noturno é adjetivo e acompanha guardas.']], 'Aqui guarda é a pessoa que trabalha à noite, e não o verbo: <b>os dois variam</b>.', 3],
  ['vice-prefeito', 'vice-prefeitos', [['vices-prefeitos', 'Vice é um prefixo: não varia.'], ['vices-prefeito', 'Quem varia é prefeito.']], 'Vice é prefixo e fica parado: <b>só o segundo varia</b>.', 3], ['saca-rolhas', 'saca-rolhas', [['sacas-rolhas', 'Saca é verbo: não varia.'], ['saca-rolhases', 'Rolhas já está no plural.']], 'Saca é verbo, e rolhas já está no plural: <b>nada muda</b>. Um saca-rolhas, dois saca-rolhas.', 3]
];
const plural = nv => {
  const c = Math.random() < .35, [s, p, er, por] = pick((c ? PLC : PLU).filter(x => x[4] === nv));
  return { nv, q: `Qual é o plural de ${b(s)}?`, certa: p, erradas: er, passos: [c ? 'Veja o que é cada parte: nome, qualidade e número variam; verbo e prefixo ficam parados.' : 'Olhe como a palavra termina.', por, `Plural: <mark>${p}</mark>.`] };
};
const subst2 = {
  id: 'subst2', nome: 'Substantivo 2: gênero, plural e grau',
  texto: `<h3>Comece aqui: na padaria</h3>
    <p>"Dois <b>pãos</b>, dois <b>pões</b> ou dois <b>pães</b>?" O ouvido costuma acertar, mas às vezes ele falha. O substantivo pode mudar de três jeitos: <b>gênero</b>, <b>número</b> e <b>grau</b>. Um por vez.</p>
    <h3>1. Gênero: masculino ou feminino</h3>
    <p>Todo substantivo tem gênero, até o de coisas: <b>o</b> copo, <b>a</b> mesa. Não é o objeto que é masculino ou feminino; é a palavra. Para descobrir, ponha <b>o</b> ou <b>a</b> antes.</p>
    <p>Quando se fala de pessoas e bichos, há quatro situações:</p>
    ${tab(['Situação', 'Exemplo', 'Nome técnico'], [['Uma forma para cada', 'menino, menina; ator, atriz; cavalo, égua', 'biforme'], ['Uma forma só; o artigo muda', '<b>o</b> dentista, <b>a</b> dentista', 'comum de dois gêneros'], ['Uma forma só, um artigo só, para pessoas', '<b>a</b> criança, <b>a</b> vítima, <b>a</b> pessoa', 'sobrecomum'], ['Uma forma só, um artigo só, para bichos', '<b>a</b> cobra macho, <b>a</b> cobra fêmea', 'epiceno']])}
    <h3>Os que enganam</h3>
    ${tab(['Masculinos', 'Femininos'], [['o dó, o telefonema, o eclipse', 'a cal, a libido, a dinamite, a síndrome'], ['<b>o grama</b> (peso): duzentos gramas', '<b>a grama</b> (planta): a grama cresceu']])}
    <p>Repare em grama: ao trocar o gênero, muda o sentido. O mesmo acontece com <b>o capital</b> (dinheiro) e <b>a capital</b> (cidade).</p>
    <h3>2. Número: singular ou plural</h3>
    <p>Olhe como a palavra <b>termina</b>:</p>
    ${tab(['Termina em', 'Plural', 'Exemplo'], [['vogal', '+ s', 'mesa, mesas; degrau, degraus'], ['r ou z', '+ es', 'flor, flores; luz, luzes'], ['m', 'vira ns', 'homem, homens'], ['al, el, ol, ul', 'sai o l, entra is', 'animal, animais; anel, anéis'], ['il forte', 'vira is', 'barril, barris'], ['il fraco', 'vira eis', 'fóssil, fósseis'], ['s, com fim forte', '+ es', 'mês, meses; país, países'], ['s, com fim fraco', 'não muda', 'o lápis, os lápis; o ônibus, os ônibus']])}
    <p>"Forte" e "fraco" falam da última sílaba: em ba<b>rril</b> ela é a mais forte; em <b>fó</b>ssil, não.</p>
    <h3>E as palavras em -ão?</h3>
    ${linhas([['limão, limões', 'a maioria: <b>-ões</b>'], ['mão, mãos; irmão, irmãos', 'algumas só recebem <b>s</b>'], ['órgão, órgãos; bênção, bênçãos', 'com a última sílaba fraca, sempre só <b>s</b>'], ['pão, pães; capitão, capitães', 'poucas: <b>-ães</b>']])}
    <p>Algumas aceitam mais de uma forma: corrimãos e corrimões.</p>
    <h3>Quando a palavra é composta</h3>
    <p>Pergunte o que é cada parte. <b>Nome, qualidade e número</b> variam. <b>Verbo e prefixo</b> ficam parados.</p>
    ${linhas([['obras-primas, amores-perfeitos, segundas-feiras', 'as duas partes variam'], ['guarda-chuvas, beija-flores', 'a primeira é verbo: só a segunda varia'], ['guardas-noturnos', 'aqui guarda é a pessoa, um nome: as duas variam'], ['pés de moleque, pães de ló', 'com "de" no meio: só a primeira']])}
    <p>Com dois nomes, às vezes há duas formas certas: <b>couves-flores</b> e <b>couves-flor</b>.</p>
    <h3>3. Grau: tamanho e sentimento</h3>
    ${linhas([['casa pequena, casa grande', 'com outra palavra ao lado'], ['casinha, casarão', 'com um pedaço no fim: diminutivo e aumentativo']])}
    <p>Nem sempre se trata de tamanho. "Minha <b>mãezinha</b>" é carinho; "que <b>filminho</b>" pode ser desprezo.</p>
    <p>E alguns já viraram outra coisa: <b>cartão</b> não é uma carta grande, e <b>folhinha</b> pode ser o calendário.</p>
    <p>No plural do diminutivo com z, a palavra de dentro também muda: pão, pães, <b>pãezinhos</b>; flor, flores, <b>florezinhas</b>.</p>
    ${resumo('gênero é da palavra: teste com o ou a. Plural: olhe o fim. Em -ão, a maioria faz -ões. Nos compostos, nome, qualidade e número variam; verbo e prefixo, não. Grau indica tamanho, carinho ou desprezo.')}`,
  banco: [
    [1, 'Qual é o jeito certo?', 'duzentos gramas de queijo', [['duzentas gramas de queijo', 'Grama, no sentido de peso, é masculino: o grama.'], ['duzentas grama de queijo', 'Grama, no sentido de peso, é masculino e vai para o plural.'], ['duzentos grama de queijo', 'Falta o plural: gramas.']], ['Aqui grama é peso: o grama, masculino.', 'São duzentos: plural.', 'A grama, feminino, é a planta.'], 'o grama pesa; a grama cresce.'],
    [1, 'Qual é o feminino de <b>cavalo</b>?', 'égua', [['cavala', 'Cavala é o nome de um peixe.'], ['cavaleira', 'É o feminino de cavaleiro, a pessoa que monta.']], ['Alguns pares usam palavras bem diferentes.', 'Cavalo, égua; boi, vaca; genro, nora.']],
    ce(1, 'O plural de <b>limão</b> é <b>limões</b>.', true, ['A maioria das palavras em -ão faz -ões.', 'Limão segue a maioria.']),
    [2, 'Em <b>o dentista</b> e <b>a dentista</b>, o que mostra se é homem ou mulher?', 'O artigo', [['O final da palavra', 'O final é igual nos dois casos.'], ['O sufixo -ista', 'Ele só mostra a profissão.'], ['Nada mostra', 'Compare as palavrinhas antes: o e a.']], ['Dentista não muda.', 'Quem muda é o artigo: o, a.', 'É um substantivo comum de dois gêneros.']],
    [2, 'Um menino se machucou. Como se diz?', 'A vítima foi o menino.', [['O vítima foi o menino.', 'Vítima é sempre feminino, seja homem, seja mulher.'], ['O vítimo foi o menino.', 'Essa forma não se usa: vítima tem uma forma só.']], ['Vítima tem uma forma e um gênero só: a vítima.', 'Vale para homem e mulher, como a criança e a pessoa.']],
    ce(2, 'O plural de <b>guarda-roupa</b> é <b>guardas-roupas</b>.', false, ['Guarda, aqui, é o verbo guardar: o móvel que guarda roupa.', 'Verbo fica parado.', 'O certo é guarda-roupas.'], 'guarda verbo não varia; guarda pessoa varia.'),
    [2, 'Em qual frase o diminutivo mostra <b>desprezo</b>, e não tamanho?', 'Que timinho ruim, perdeu de novo!', [['Pus o remédio em um copinho.', 'É um copo pequeno: tamanho.'], ['A gatinha nasceu ontem.', 'É filhote: tamanho.'], ['Comprei uma mesinha para o canto.', 'É uma mesa pequena: tamanho.']], ['O time não é pequeno de tamanho.', 'Quem fala quer diminuir o valor dele: desprezo.']],
    [3, 'Qual opção está toda correta?', 'os degraus, os barris, os fósseis', [['os degrais, os barris, os fósseis', 'Degrau termina em vogal: degraus.'], ['os degraus, os barríleis, os fósseis', 'Em barril, o -il é forte: barris.'], ['os degraus, os barris, os fóssis', 'Em fóssil, o -il é fraco: fósseis.']], ['Degrau termina em u: só recebe s.', 'Barril: -il forte, vira -is.', 'Fóssil: -il fraco, vira -eis.']],
    [3, 'Por que se diz <b>guarda-chuvas</b>, mas <b>guardas-noturnos</b>?', 'Porque no primeiro guarda é verbo e no segundo é a pessoa', [['Porque chuva é feminino', 'O gênero não interfere aqui.'], ['Porque noturno é uma palavra maior', 'O tamanho não interfere.'], ['Porque guarda-chuva é um objeto só', 'Obra-prima também pode ser um objeto e varia nas duas partes.']], ['Guarda-chuva: o que guarda da chuva. Verbo, fica parado.', 'Guarda-noturno: o guarda que trabalha à noite. Nome, varia.', 'Noturno é adjetivo e acompanha: noturnos.']],
    [3, 'Qual é o plural de <b>florzinha</b>, seguindo a regra do -zinho?', 'florezinhas', [['floreszinhas', 'O s de flores sai antes do -zinhas.'], ['floresinhas', 'O z do -zinha não vira s.'], ['florinhaz', 'O plural se faz com s, no fim.']], ['Ponha flor no plural: flores.', 'Tire o s: flore.', 'Junte -zinhas: florezinhas.', 'É o mesmo caminho de pãezinhos.']]
  ],
  geradores: [plural],
  extra(el) { PT.classificar(el, 'Como se fala de homem e de mulher?', ['Muda a palavra', 'Muda só o artigo', 'Não muda nada'], [['<b>ator</b>', 0, 'O ator, a atriz: duas formas.'], ['<b>cliente</b>', 1, 'O cliente, a cliente: só o artigo muda.'], ['<b>criança</b>', 2, 'A criança, para menino e menina.'], ['<b>irmão</b>', 0, 'O irmão, a irmã: duas formas.'], ['<b>dentista</b>', 1, 'O dentista, a dentista: só o artigo muda.'], ['<b>vítima</b>', 2, 'A vítima, para homem e mulher.'], ['<b>genro</b>', 0, 'O genro, a nora: palavras bem diferentes.'], ['<b>estudante</b>', 1, 'O estudante, a estudante: só o artigo muda.'], ['<b>pessoa</b>', 2, 'A pessoa, para homem e mulher.'], ['<b>leão</b>', 0, 'O leão, a leoa: duas formas.'], ['<b>artista</b>', 1, 'O artista, a artista: só o artigo muda.'], ['<b>testemunha</b>', 2, 'A testemunha, para homem e mulher.']]); }
};

// ================= 7. ADJETIVO =================
// [expressão, adjetivo, nível]
const LOC = [['da noite', 'noturno', 1], ['de criança', 'infantil', 1], ['de mãe', 'materno', 1], ['de pai', 'paterno', 1], ['da cidade', 'urbano', 1], ['do campo', 'rural', 1], ['de rio', 'fluvial', 2], ['de chuva', 'pluvial', 2], ['da manhã', 'matinal', 2], ['de cabelo', 'capilar', 2], ['de boca', 'bucal', 2], ['de irmão', 'fraterno', 2], ['de olho', 'ocular', 3], ['de gelo', 'glacial', 3], ['de estrela', 'estelar', 3], ['de chumbo', 'plúmbeo', 3], ['de idade avançada', 'senil', 3]];
const locucao = nv => {
  const [l, a] = pick(LOC.filter(x => x[2] === nv));
  return { nv, q: `Qual adjetivo equivale a ${b('“' + l + '”')}?`, certa: a, erradas: embaralhar(LOC.filter(x => x[1] !== a)).slice(0, 3).map(x => [x[1], `${Cap(x[1])} equivale a “${x[0]}”.`]), passos: [`A expressão “${l}” diz como é algo, com mais de uma palavra.`, `Em uma palavra só: <mark>${a}</mark>.`] };
};
const SUPER = [['alto', 'altíssimo', 1, [['altérrimo', 'O -érrimo é de poucas palavras, como célebre: celebérrimo.'], ['altilíssimo', 'Sobrou um pedaço: basta tirar o "o" e pôr -íssimo.']]], ['belo', 'belíssimo', 1, [['belérrimo', 'O -érrimo é de poucas palavras.'], ['bilíssimo', 'O -bilíssimo é para as palavras em -vel.']]], ['bom', 'ótimo', 1, [['péssimo', 'Péssimo é de mau.'], ['máximo', 'Máximo é de grande.']]], ['mau', 'péssimo', 1, [['ótimo', 'Ótimo é de bom.'], ['mínimo', 'Mínimo é de pequeno.']]],
  ['feliz', 'felicíssimo', 2, [['felizíssimo', 'O z vira c.'], ['felizérrimo', 'O -érrimo é de poucas palavras.']]], ['amável', 'amabilíssimo', 2, [['amavelíssimo', 'O -vel vira -bil.'], ['amavíssimo', 'O -vel não some: vira -bil.']]], ['comum', 'comuníssimo', 2, [['comumíssimo', 'O m vira n.'], ['comuíssimo', 'O m não some: vira n.']]], ['difícil', 'dificílimo', 2, [['dificilérrimo', 'Aqui o final é -ílimo.'], ['difícissimo', 'Aqui o final é -ílimo.']]],
  ['fiel', 'fidelíssimo', 3, [['fielérrimo', 'O -érrimo é de poucas palavras.'], ['fidérrimo', 'O -érrimo é de poucas palavras.']]], ['célebre', 'celebérrimo', 3, [['celebrérrimo', 'Sobrou um r: celeb + érrimo.'], ['celebílimo', 'O -ílimo é de palavras como difícil.']]], ['nobre', 'nobilíssimo', 3, [['nobérrimo', 'Nobre faz -ilíssimo.'], ['nobílimo', 'Nobre faz -ilíssimo.']]]];
const superl = nv => {
  const [a, s, , er] = pick(SUPER.filter(x => x[2] === nv));
  return { nv, q: `Qual palavra equivale a ${b('muito ' + a)}?`, certa: s, erradas: er, passos: ['O jeito mais comum é tirar a vogal do fim e pôr -íssimo.', /íssimo$/.test(s) ? 'Aqui o final é -íssimo; veja se a palavra muda por dentro.' : 'Esta palavra não segue o jeito mais comum: tem forma própria.', `Muito ${a}: <mark>${s}</mark>.`] };
};
const SA = { sub: 'substantivo', adj: 'adjetivo', out: 'outra classe' }, PSA = { sub: 'dá nome a algo ou alguém.', adj: 'diz como é o substantivo.', out: 'nem dá nome nem diz como é.' };
const FR_ADJ = [
  ['O/out velho/sub sentou/out', { 1: 'Há "o" antes, e é ele quem senta: nomeia um homem.' }], ['O/out banco/sub velho/adj quebrou/out', { 2: 'Diz como é o banco.' }],
  ['Comprei/out uma/out blusa/sub vermelha/adj', { 3: 'Acompanha blusa e concorda: vermelho viraria vermelha.' }], ['O/out vermelho/sub chama/out atenção/sub', { 1: 'Há "o" antes: nomeia a cor.', 3: 'É o nome do que se chama.' }],
  ['O/out doente/sub dormiu/out', { 1: 'Nomeia uma pessoa: o doente.' }], ['O/out menino/sub doente/adj dormiu/out', { 2: 'Diz como está o menino.' }],
  ['Aquela/out cidade/sub parece/out tranquila/adj', { 3: 'Mesmo longe, diz como é a cidade.' }], ['Os/out pães/sub estão/out quentes/adj', { 3: 'Diz como estão os pães e acompanha o plural.' }]
];
const adjetivo = {
  id: 'adjetivo', nome: 'Adjetivo',
  texto: `<h3>Comece aqui: vende-se um sofá</h3>
    <p>Compare os anúncios: "Vendo sofá." e "Vendo sofá <b>azul</b>, <b>macio</b> e <b>seminovo</b>." No segundo, você já vê o sofá. As palavras que fizeram isso são <b>adjetivos</b>.</p>
    <p><b>Adjetivo</b> é a palavra que diz <b>como é</b> ou <b>como está</b> o substantivo.</p>
    <h3>1. Ele acompanha o nome</h3>
    ${linhas([['o pão quent<b>e</b>', 'um, masculino'], ['os pães quent<b>es</b>', 'mais de um'], ['a camisa vermelh<b>a</b>', 'feminino'], ['as camisas vermelh<b>as</b>', 'feminino, mais de uma']])}
    <p>Alguns têm uma forma para cada gênero (bonito, bonita). Outros têm uma só (menino <b>feliz</b>, menina <b>feliz</b>).</p>
    <h3>2. Nome ou qualidade?</h3>
    ${linhas([['O banco <b>velho</b> quebrou.', 'diz como é o banco: adjetivo'], ['O <b>velho</b> sentou.', 'dá nome a um homem: substantivo']])}
    <h3>3. O lugar pode mudar o sentido</h3>
    ${linhas([['um <b>velho</b> amigo', 'amigo de muito tempo'], ['um amigo <b>velho</b>', 'amigo com muita idade'], ['um <b>grande</b> homem', 'homem de valor'], ['um homem <b>grande</b>', 'homem alto, corpulento']])}
    <h3>4. Duas palavras no lugar de uma</h3>
    <p>Às vezes, quem diz como é o nome é um grupo: passeio <b>da noite</b>, amor <b>de mãe</b>. Esse grupo se chama <b>locução adjetiva</b>. Muitas têm um adjetivo igual em sentido:</p>
    ${tab(['Locução', 'Adjetivo'], [['da noite', 'noturno'], ['de mãe', 'materno'], ['da manhã', 'matinal'], ['de criança', 'infantil'], ['de rio', 'fluvial'], ['de chuva', 'pluvial'], ['de cabelo', 'capilar']])}
    <h3>5. De onde é</h3>
    <p>O adjetivo que mostra o lugar de origem se chama <b>pátrio</b>: brasileiro, baiano, mineiro. Atenção a este par: <b>paulista</b> é do estado de São Paulo; <b>paulistano</b> é da cidade.</p>
    <h3>6. Grau: comparar</h3>
    ${tab(['Ideia', 'Exemplo'], [['igual', 'Ana é <b>tão</b> alta <b>quanto</b> Rui.'], ['mais', 'Ana é <b>mais</b> alta <b>que</b> Rui.'], ['menos', 'Ana é <b>menos</b> alta <b>que</b> Rui.']])}
    <p>Isso é o <b>comparativo</b>. Quatro têm forma própria: bom, <b>melhor</b>; mau, <b>pior</b>; grande, <b>maior</b>; pequeno, <b>menor</b>.</p>
    <h3>7. Grau: ir ao máximo</h3>
    ${linhas([['Ana é <b>muito alta</b>.', 'com outra palavra ao lado'], ['Ana é <b>altíssima</b>.', 'com um pedaço no fim'], ['Ana é <b>a mais alta</b> da turma.', 'no topo de um grupo']])}
    <p>É o <b>superlativo</b>. Em alguns casos a palavra muda por dentro: amável, <b>amabilíssimo</b>; feliz, <b>felicíssimo</b>; difícil, <b>dificílimo</b>.</p>
    <h3>8. Plural dos adjetivos compostos</h3>
    ${linhas([['olhos castanho-<b>claros</b>', 'dois adjetivos: só o último varia'], ['blusas amarelo-<b>canário</b>', 'cor com nome de coisa: nada varia'], ['calças azul-marinho', 'também não varia, assim como azul-celeste']])}
    <p>Com nome de coisa sozinho é igual: camisas <b>laranja</b>, vestidos <b>cinza</b>. É como dizer "da cor da laranja".</p>
    ${resumo('adjetivo diz como é o nome e acompanha seu gênero e número. Se der nome, virou substantivo. Compara (tão, mais, menos) ou vai ao máximo (muito alto, altíssimo, o mais alto). Nos compostos, em geral só o último varia.')}`,
  banco: [
    [1, 'Em <b>A sopa quente derramou</b>, qual é o adjetivo?', 'quente', [['sopa', 'É o nome da coisa: substantivo.'], ['derramou', 'É o que aconteceu: verbo.'], ['A', 'Só apresenta sopa: artigo.']], ['Pergunte: como é a sopa?', 'Quente.']],
    [1, 'Qual frase usa o adjetivo do jeito certo?', 'As ruas estão vazias.', [['As ruas estão vazia.', 'Ruas está no plural: vazias.'], ['As ruas estão vazios.', 'Ruas é feminino: vazias.']], ['Quem está vazio? As ruas: feminino, plural.', 'O adjetivo acompanha: vazias.']],
    ce(1, '<b>Feliz</b> serve para o masculino e para o feminino, sem mudar.', true, ['Menino feliz, menina feliz.', 'É um adjetivo de uma forma só.', 'No plural ele muda: felizes.']),
    [2, 'O que quer dizer <b>um velho amigo</b>?', 'Um amigo de muito tempo', [['Um amigo idoso', 'Seria "um amigo velho", com o adjetivo depois.'], ['Um amigo que ficou para trás', 'A frase não fala em fim da amizade.'], ['Um homem velho qualquer', 'Aqui o nome é amigo; velho só o acompanha.']], ['O adjetivo veio antes do nome.', 'Antes: a amizade é antiga. Depois: a pessoa tem idade.']],
    [2, 'Qual é o jeito recomendado?', 'Meu quarto é maior que o seu.', [['Meu quarto é mais grande que o seu.', 'Grande tem forma própria: maior.'], ['Meu quarto é mais maior que o seu.', 'Maior já quer dizer "mais grande": o mais sobra.'], ['Meu quarto é maior do quanto o seu.', 'A comparação se faz com que ou do que.']], ['Comparativo de grande: maior.', 'Não precisa de mais.'], 'bom, melhor; mau, pior; grande, maior; pequeno, menor.'],
    ce(2, 'Em <b>Os jovens chegaram cedo</b>, a palavra <b>jovens</b> é adjetivo.', false, ['Há "os" antes, e são eles que chegam.', 'A palavra dá nome às pessoas: é substantivo.', 'Seria adjetivo em "os alunos jovens".']),
    [2, 'Em <b>Ana é a mais alta da turma</b>, o que se diz?', 'Que ela está no topo de um grupo', [['Que ela é tão alta quanto a turma', 'Isso seria igualdade: tão... quanto.'], ['Que ela é muito alta, sem comparar com ninguém', 'Isso seria "Ana é altíssima".'], ['Que ela é menos alta que a turma', 'É o contrário.']], ['"A mais... da turma": há um grupo.', 'Ela é a primeira dele: superlativo relativo.']],
    [3, 'Qual opção está toda correta?', 'camisas azul-marinho e olhos castanho-claros', [['camisas azuis-marinhos e olhos castanho-claros', 'Azul-marinho não varia.'], ['camisas azul-marinho e olhos castanhos-claros', 'Com dois adjetivos, só o último varia.'], ['camisas azul-marinhos e olhos castanho-claro', 'Azul-marinho não varia, e claro precisa ir ao plural.']], ['Azul-marinho, junto de um nome, não varia.', 'Castanho + claro: dois adjetivos, só o último varia.']],
    [3, 'Por que se diz <b>camisas laranja</b>, sem s em laranja?', 'Porque laranja é o nome de uma fruta usado como cor', [['Porque laranja já é plural', 'Uma laranja, duas laranjas: é singular.'], ['Porque cores nunca variam', 'Variam: camisas vermelhas, camisas pretas.'], ['Porque camisa é feminino', 'O gênero não interfere aqui.']], ['É como dizer "camisas da cor da laranja".', 'Nome de coisa usado como cor fica parado: laranja, cinza, vinho.', 'Já vermelho e preto são adjetivos de verdade e variam.']],
    [3, 'Um rio que recebe barcos tem transporte <b>fluvial</b>. E a água <b>pluvial</b>, de onde vem?', 'Da chuva', [['Do rio', 'De rio é fluvial, com f.'], ['Do mar', 'Do mar é marítimo.'], ['Do gelo', 'De gelo é glacial.']], ['Fluvial: de rio.', 'Pluvial: de chuva.'], 'fluvial lembra fluir, como o rio.']
  ],
  geradores: [locucao, superl],
  extra(el) { PT.frase(el, 'Nome ou qualidade?', 'Toque em cada palavra e diga se ela dá nome, se diz como é ou se faz outra coisa.', SA, PSA, FR_ADJ); }
};

const TODOS = [partes, derivacao, composicao, classes, subst1, subst2, adjetivo];
// pedaços como -eiro e in- não podem quebrar no hífen no fim da linha
TODOS.forEach(t => { t.texto = t.texto.replace(/(^|[\s>(])(-[a-zçãêéíó]+)/g, '$1<span class="nb">$2</span>').replace(/([a-zãêéíó]+-)(?=[<,.; ])/g, '<span class="nb">$1</span>'); });
// ================= FONTES (nomes no rodapé; endereços no README) =================
const VOLP = 'VOLP, Academia Brasileira de Letras', ETEC = 'Rede e-Tec Brasil, Português Instrumental, aula 8', UFS = 'Universidade Federal de Sergipe, Colégio de Aplicação, roteiro de classes de palavras', ALESP = 'Manual da Assembleia Legislativa do Estado de São Paulo', TRF3 = 'Tribunal Regional Federal da 3ª Região, Conexão Emag', UFMG = 'Universidade Federal de Minas Gerais, Faculdade de Letras';
const FONTES = { partes: [ETEC], derivacao: [ETEC, UFMG, VOLP], composicao: [ETEC, VOLP], classes: [UFS], subst1: [UFS, VOLP], subst2: [ALESP, VOLP], adjetivo: [ALESP, TRF3, VOLP] };
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
PT.modulo({ n: 2, nome: 'Morfologia', topicos: TODOS.map(comFontes) });
}
