/* Módulo 2 — Morfologia (formação de palavras e as dez classes, uma a uma; verbo em cinco aulas, vozes verbais e revisão)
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

// ================= PARTE 2: ajudantes =================
// lista de perguntas prontas: [pergunta, certa, [[errada, porquê]...], [passos], nível, para lembrar]
const deLista = l => nv => { const [q, certa, erradas, passos, , mac] = pick(l.filter(x => x[4] === nv)); return { nv, q, certa, erradas, passos, mac }; };
// frase com palavra destacada: [frase, tipo, porquê, nível, tipos que não podem aparecer como errada]
const deTipo = (l, nomes, ideia, pergunta) => nv => {
  const [f, c, por, , fora = []] = pick(l.filter(x => x[3] === nv));
  return { nv, q: `${pergunta}<br>${f}`, certa: nomes[c], erradas: embaralhar(Object.keys(nomes).filter(k => k !== c && !fora.includes(k))).slice(0, 3).map(k => [nomes[k], `${nomes[k]}: ${ideia[k]} Não é o caso aqui.`]), passos: [por, `<mark>${nomes[c]}</mark>: ${ideia[c]}`] };
};

// ================= 8. PRONOME PESSOAL E DE TRATAMENTO =================
const OBL = [
  ['Este bolo é para ___ comer agora.', 'eu', [['mim', 'Quem vai comer? Eu. Antes de uma ação feita por mim, use eu.'], ['me', 'Me não faz a ação de comer.']], ['Há um verbo depois: comer.', 'Quem come? Eu. O pronome faz a ação: <mark>eu</mark>.'], 1, 'para eu fazer; para mim, ponto final.'],
  ['Ela trouxe um presente para ___.', 'mim', [['eu', 'Não há ação depois. Depois de "para", sem ação, use mim.'], ['me', 'Depois de "para" não se usa me.']], ['Depois da lacuna não há verbo.', 'O pronome só completa "para": <mark>mim</mark>.'], 1, 'para eu fazer; para mim, ponto final.'],
  ['Vocês querem ir ___ ao cinema? Eu e a Lia já temos ingresso.', 'conosco', [['com nós', 'Sozinho, "com nós" vira uma palavra só: conosco.'], ['consigo', 'Consigo é "com ele mesmo" ou "com ela mesma".']], ['Eu e a Lia: nós.', 'Com + nós: <mark>conosco</mark>.'], 1],
  ['Tia Rosa ligou. ___ chega amanhã.', 'Ela', [['Lhe', 'Lhe quer dizer "a ela". Aqui o pronome faz a ação.'], ['A', 'O pronome "a" recebe a ação. Quem chega é ela.']], ['Quem chega? A tia Rosa.', 'O pronome faz a ação: <mark>ela</mark>.'], 1],
  ['Pode me emprestar o carregador? Prometo cuidar bem ___.', 'dele', [['de o', 'Depois de "de", use ele: de + ele, dele.'], ['de lhe', 'Lhe não vem depois de preposição.']], ['Cuidar de quê? Do carregador.', 'De + ele: <mark>dele</mark>.'], 1],
  ['Encontrei o Beto e ___ avisei da reunião.', 'o', [['ele', 'Na escrita formal, quem recebe a ação direta é o, e não ele.'], ['eu', 'Eu é quem fala. Quem foi avisado foi o Beto.']], ['Avisei quem? O Beto.', 'O pronome recebe a ação, sem preposição: <mark>o</mark>.'], 2],
  ['Falei com a diretora e ___ entreguei o relatório.', 'lhe', [['a', 'Entreguei o relatório a ela. Com esse "a" no meio, use lhe.'], ['ela', 'Na escrita formal, ela sem preposição fica para quem faz a ação.']], ['Entreguei o relatório a quem? <b>A</b> ela.', '"A ela" cabe em uma palavra: <mark>lhe</mark>.'], 2, 'lhe = a ele, a ela, a você.'],
  ['Isso fica só entre ___ e você.', 'mim', [['eu', 'Entre é preposição. Depois dela, sem ação, use mim.'], ['me', 'Me não vem depois de preposição.']], ['Entre é preposição.', 'Não há ação feita pelo pronome: <mark>mim</mark>.'], 2],
  ['Quero comprar aquela mesa. Vou ___ no sábado.', 'comprá-la', [['comprar-a', 'Depois de r, o "a" vira la, e o r sai.'], ['comprá-lhe', 'Lhe equivale a "a ela". Quem compra, compra algo, sem esse "a": use la.']], ['Comprar + a.', 'O verbo termina em r: o r sai, e o "a" vira <b>la</b>.', 'Fica <mark>comprá-la</mark>.'], 2],
  ['O gerente pediu para ___ fecharmos a loja.', 'nós', [['nos', 'Nos recebe a ação. Quem fecha a loja faz a ação: nós.'], ['conosco', 'Conosco é "com nós".']], ['Quem fecha a loja? Nós.', 'O pronome faz a ação: <mark>nós</mark>.'], 2],
  ['Foi difícil para ___ entender o contrato.', 'mim', [['eu', 'Mude a ordem: "Entender o contrato foi difícil para mim". O pronome completa "difícil".'], ['me', 'Me não vem depois de preposição.']], ['Mude a ordem: "Entender o contrato foi difícil para…".', 'Agora se vê que o pronome não faz a ação, só completa "difícil para".', 'Resposta: <mark>mim</mark>.'], 3, 'na dúvida, mude a ordem da frase.'],
  ['As crianças fizeram os desenhos e ___ na parede.', 'colaram-nos', [['colaram-os', 'Depois de som nasal, como -am, o "os" vira nos.'], ['colaram-los', 'O los aparece depois de r, s ou z. Aqui o verbo termina em -am.']], ['Colaram + os.', 'O verbo termina em som nasal: -am.', 'O "os" vira <b>nos</b>: <mark>colaram-nos</mark>.'], 3],
  ['Antes de ___ assinar, leia tudo para mim.', 'eu', [['mim', 'Quem assina? Eu. O pronome faz a ação.'], ['me', 'Aqui o pronome faz a ação de assinar.']], ['Quem vai assinar? Eu.', 'Há ação depois, feita pelo pronome: <mark>eu</mark>.'], 3],
  ['Entre ___ e ti não há segredo.', 'mim', [['eu', 'Depois de "entre" vêm as formas mim e ti.'], ['me', 'Me não vem depois de preposição.']], ['Entre pede as formas que vêm depois de preposição.', 'Eu vira mim, e tu vira ti: <mark>mim</mark>.'], 3]
].map(([f, ...r]) => [`Qual palavra completa a frase, na escrita formal?<br>${f.replace('___', '<b>____</b>')}`, ...r]);
const pronome1 = {
  id: 'pronome1', nome: 'Pronome pessoal e de tratamento',
  texto: `<h3>Comece aqui: o recado da Carla</h3>
    <p>Leia em voz alta: "A Carla ligou. A Carla disse que a Carla vai atrasar e pediu para esperarmos a Carla."</p>
    <p>Cansa, não é? Agora assim: "A Carla ligou. <b>Ela</b> disse que vai atrasar e pediu para <b>a</b> esperarmos."</p>
    <p><b>Pronome</b> é a palavra que fica <b>no lugar</b> do nome ou <b>acompanha</b> o nome, apontando para ele. Há seis tipos, e vamos ver um pouco em cada aula. Os primeiros são os <b>pessoais</b>.</p>
    <h3>1. As três pessoas da conversa</h3>
    ${linhas([['1ª pessoa', 'quem fala: <b>eu, nós</b>'], ['2ª pessoa', 'com quem se fala: <b>tu, vós</b>'], ['3ª pessoa', 'de quem se fala: <b>ele, ela, eles, elas</b>']])}
    <h3>2. Quem faz e quem recebe</h3>
    ${linhas([['<b>Eu</b> chamei a Carla.', 'eu fiz a ação'], ['A Carla <b>me</b> chamou.', 'eu recebi a ação']])}
    <p>É a mesma pessoa, mas a palavra mudou. O pronome que <b>faz</b> a ação é o do <b>caso reto</b>. O que <b>completa</b> a ação é o <b>oblíquo</b>.</p>
    ${tab(['Pessoa', 'Reto (faz)', 'Oblíquo sem preposição', 'Oblíquo com preposição'], [['1ª, um', 'eu', 'me', 'mim, comigo'], ['2ª, um', 'tu', 'te', 'ti, contigo'], ['3ª, um', 'ele, ela', 'o, a, lhe, se', 'ele, ela, si, consigo'], ['1ª, mais de um', 'nós', 'nos', 'nós, conosco'], ['2ª, mais de um', 'vós', 'vos', 'vós, convosco'], ['3ª, mais de um', 'eles, elas', 'os, as, lhes, se', 'eles, elas, si, consigo']])}
    <p>Preposição é a palavrinha que liga, como <b>para, de, com, entre</b>. Ela tem uma aula só dela mais adiante.</p>
    <h3>3. "O" ou "lhe"?</h3>
    ${linhas([['Vi <b>o Beto</b>. Eu <b>o</b> vi.', 'sem preposição: o, a, os, as'], ['Dei a chave <b>ao Beto</b>. Eu <b>lhe</b> dei a chave.', 'com "a" antes da pessoa: lhe, lhes']])}
    <p>Na conversa, quase todo mundo diz "eu vi ele", e todos entendem. Na escrita formal, prefira "eu <b>o</b> vi".</p>
    <h3>4. Por que aparece "lo" e "no"?</h3>
    <p>É só ajuste de som, quando o pronome vem depois do verbo:</p>
    ${linhas([['comprar + a = comprá-<b>la</b>', 'verbo em r, s ou z: a letra sai, e entra lo, la, los, las'], ['colaram + os = colaram-<b>nos</b>', 'verbo com som nasal no fim: no, na, nos, nas']])}
    <h3>5. Eu ou mim?</h3>
    <p>Olhe o que vem <b>depois</b> e pergunte quem faz a ação:</p>
    ${linhas([['Isto é para <b>eu</b> ler.', 'quem lê? Eu. Faz a ação: eu'], ['Isto é para <b>mim</b>.', 'nenhuma ação depois: mim'], ['Fica entre <b>mim</b> e você.', 'depois de "entre", sem ação: mim']])}
    <p>Uma pegadinha: "Foi difícil <b>para mim</b> entender." Há um verbo depois, mas mude a ordem: "Entender foi difícil <b>para mim</b>." O pronome completa "difícil"; por isso é mim.</p>
    <h3>6. Pronomes de tratamento</h3>
    <p>São as formas de se dirigir a alguém: <b>você</b>, no dia a dia; <b>o senhor, a senhora</b>, com respeito; e as formas de cerimônia.</p>
    ${tab(['Forma', 'Para quem'], [['Vossa Excelência', 'altas autoridades, como governadores, deputados e senadores'], ['Vossa Senhoria', 'outras autoridades e pessoas em geral, em textos formais'], ['Vossa Magnificência', 'reitores de universidade'], ['Vossa Santidade', 'o papa'], ['Vossa Eminência', 'cardeais'], ['Vossa Majestade', 'reis e rainhas'], ['Vossa Alteza', 'príncipes e princesas']])}
    <p>As regras de cerimônia mudam. No governo federal, um decreto de 2019 manda usar só <b>senhor</b> e <b>senhora</b> na comunicação com os agentes públicos, com algumas exceções.</p>
    <h3>7. Falo com você, mas o verbo é o de "ele"</h3>
    ${linhas([['Você <b>trouxe</b> <b>seu</b> documento?', 'como em: ele trouxe seu documento'], ['Vossa Excelência <b>trouxe</b> <b>sua</b> proposta?', 'igual. Não é "trouxestes vossa"']])}
    <p>E a palavra que diz como a pessoa é acompanha a <b>pessoa</b>: "Vossa Excelência está cansad<b>o</b>", para um homem; "cansad<b>a</b>", para uma mulher.</p>
    <p><b>Vossa</b> é para falar <b>com</b> a pessoa. <b>Sua</b> é para falar <b>dela</b>: "Sua Santidade viajou ontem."</p>
    ${resumo('reto faz a ação (eu, ele, nós); oblíquo completa (me, o, lhe, mim). "Para eu ler", mas "para mim". Lhe equivale a "a ele". Você e Vossa Excelência usam o verbo de "ele". Vossa: falo com; Sua: falo de.')}`,
  banco: [
    [1, 'Em <b>Marcos saiu cedo, mas ele já voltou</b>, a palavra <b>ele</b> está no lugar de quem?', 'Marcos', [['cedo', 'Cedo mostra quando ele saiu.'], ['quem fala', 'Quem fala é eu. Ele é a pessoa de quem se fala.']], ['Quem voltou? Marcos.', 'Ele evita repetir o nome: é um pronome pessoal.']],
    [1, 'Qual pronome mostra <b>quem está falando</b>?', 'eu', [['tu', 'Tu é a pessoa com quem se fala.'], ['ela', 'Ela é a pessoa de quem se fala.'], ['eles', 'Eles são as pessoas de quem se fala.']], ['1ª pessoa: quem fala.', 'Eu, se for uma; nós, se for mais de uma.']],
    ce(1, 'Em <b>Ana me chamou</b>, a palavra <b>me</b> mostra quem fez a ação.', false, ['Quem chamou? Ana.', 'Me mostra quem recebeu o chamado.', 'É um pronome oblíquo.']),
    [2, 'Qual frase está de acordo com a escrita formal?', 'Você esqueceu sua blusa.', [['Você esqueceste tua blusa.', 'Com você, o verbo é o de ele: esqueceu.'], ['Você esqueceis vossa blusa.', 'Com você, o verbo é o de ele: esqueceu.']], ['Troque você por ele: "ele esqueceu sua blusa".', 'O verbo e o "sua" ficam iguais com você.'], 'você fala com a pessoa, mas usa o verbo de ele.'],
    [2, 'A quem se destina o tratamento <b>Vossa Santidade</b>?', 'Ao papa', [['A um padre', 'Santidade é só para o papa.'], ['A um reitor', 'Para reitor: Vossa Magnificência.'], ['A um rei', 'Para rei: Vossa Majestade.']], ['Santidade é o tratamento reservado ao papa.', 'Falando dele, e não com ele: Sua Santidade.']],
    ce(2, 'Para <b>falar de</b> uma senadora que não está presente, a forma é <b>Sua Excelência</b>.', true, ['Vossa: falo com a pessoa.', 'Sua: falo da pessoa.', 'Ela não está na conversa: Sua Excelência.']),
    [2, 'Em <b>Eu lhe mandei a foto</b>, <b>lhe</b> equivale a…', 'a você, ou a ele, ou a ela', [['a foto', 'A foto é a coisa mandada. Lhe é quem a recebeu.'], ['eu', 'Eu mandei. Lhe é quem recebeu.'], ['com ele', 'Com ele seria companhia: "fui com ele".']], ['Mandei a foto a quem?', 'A resposta cabe em "lhe": a você, a ele, a ela.']],
    [3, 'Em qual frase <b>eu</b> e <b>mim</b> estão nos lugares certos?', 'Ela pediu para eu ajudar, porque o caso é importante para mim.', [['Ela pediu para mim ajudar, porque o caso é importante para mim.', 'Quem ajuda? Eu. Antes da ação, use eu.'], ['Ela pediu para eu ajudar, porque o caso é importante para eu.', 'No fim não há ação: para mim.'], ['Ela pediu para mim ajudar, porque o caso é importante para eu.', 'Estão trocados.']], ['Para … ajudar: quem ajuda sou eu.', 'Importante para …: não há ação depois. Mim.']],
    [3, 'Uma ministra ouve um discurso. Qual frase está certa?', 'Vossa Excelência está preparada para sua fala?', [['Vossa Excelência está preparado para vossa fala?', 'É uma mulher: preparada. E o certo é sua, e não vossa.'], ['Vossa Excelência estais preparada para vossa fala?', 'O verbo é o de ela: está. E o certo é sua.']], ['O verbo é o de "ela": está.', 'A qualidade acompanha a pessoa: preparada.', 'Posse: sua, e não vossa.']],
    [3, 'Por que se escreve <b>vendê-lo</b>, e não <b>vender-o</b>?', 'Porque o verbo termina em r: a letra sai, e o "o" vira "lo"', [['Porque "lo" é a forma de "a ele"', 'A forma de "a ele" é lhe.'], ['Porque o verbo termina em som nasal', 'Som nasal pede no: venderam-no.'], ['Porque "o" só pode vir antes do verbo', 'Pode vir depois: vendeu-o.']], ['Vender + o.', 'O r cai: vendê.', 'O pronome ganha um l: vendê-lo.']]
  ],
  geradores: [deLista(OBL)],
  extra(el) { PT.classificar(el, 'Eu ou mim?', ['eu', 'mim'], [['Deixe um pedaço para ___.', 1, 'Nada de ação depois: mim.'], ['Deixe um pedaço para ___ provar.', 0, 'Quem prova? Eu.'], ['Entre ___ e ela está tudo bem.', 1, 'Depois de "entre", sem ação: mim.'], ['Ele fez isso sem ___ saber.', 0, 'Quem não sabia? Eu. Há ação: saber.'], ['Ele foi embora sem ___.', 1, 'Nada de ação depois: mim.'], ['É fácil para ___ acordar cedo.', 1, 'Mude a ordem: "Acordar cedo é fácil para mim". O pronome completa "fácil".'], ['Trouxe o papel para ___ assinar.', 0, 'Quem assina? Eu.'], ['Ninguém gosta mais de café do que ___.', 0, 'Do que eu gosto: o pronome faz a ação que ficou escondida.']].map(([f, g, p]) => [f.replace('___', '<b>____</b>'), g, p])); }
};

// ================= 9. POSSESSIVO, DEMONSTRATIVO E OS DEMAIS =================
const NP = { pos: 'Possessivo', dem: 'Demonstrativo', ind: 'Indefinido', itg: 'Interrogativo', pes: 'Pessoal' };
const IP = { pos: 'mostra de quem é.', dem: 'aponta onde está, no espaço, no tempo ou no texto.', ind: 'fala de modo vago, sem dizer exatamente quem, o quê ou quanto.', itg: 'serve para perguntar.', pes: 'indica quem fala, com quem se fala ou de quem se fala.' };
const TPRO = [
  ['<b>Minha</b> avó faz pão.', 'pos', 'De quem é a avó? Minha.', 1], ['<b>Alguém</b> bateu à porta.', 'ind', 'Não se sabe quem bateu.', 1], ['<b>Quem</b> ligou ontem?', 'itg', 'É uma pergunta sobre uma pessoa.', 1], ['<b>Aquela</b> casa está à venda.', 'dem', 'Aponta uma casa que está longe.', 1], ['<b>Nossos</b> vizinhos viajaram.', 'pos', 'De quem são os vizinhos? Nossos.', 1], ['<b>Isto</b> é seu?', 'dem', 'Aponta uma coisa perto de quem fala.', 1],
  ['<b>Ninguém</b> reclamou.', 'ind', 'Fala de pessoas de modo vago: nenhuma.', 2], ['<b>Quantos</b> pães você quer?', 'itg', 'É uma pergunta sobre quantidade.', 2], ['Guardei <b>tudo</b>.', 'ind', 'Não diz exatamente o quê.', 2], ['<b>Eles</b> moram longe.', 'pes', 'Fica no lugar das pessoas de quem se fala.', 2], ['Esse guarda-chuva é <b>teu</b>?', 'pos', 'Pergunta-se de quem é: teu, da pessoa com quem se fala.', 2], ['<b>Cada</b> aluno trouxe um livro.', 'ind', 'Fala dos alunos um a um, sem dizer quais.', 2],
  ['Não sei <b>quem</b> pegou a chave.', 'itg', 'É uma pergunta escondida, sem ponto de interrogação: "Quem pegou a chave?"', 3], ['Ele tem <b>muitos</b> amigos.', 'ind', 'Acompanha amigos e não diz quantos são.', 3], ['Perdi o meu lápis; use o <b>seu</b>.', 'pos', 'De quem é o lápis? Seu. O nome ficou escondido.', 3], ['<b>Outras</b> pessoas virão.', 'ind', 'Não diz quais pessoas.', 3], ['Diga <b>qual</b> você prefere.', 'itg', 'É uma pergunta escondida: "Qual você prefere?"', 3], ['Naquele tempo, <b>isso</b> não existia.', 'dem', 'Retoma algo de que já se falou.', 3]
];
const pronome2 = {
  id: 'pronome2', nome: 'Pronome possessivo, demonstrativo e outros',
  texto: `<h3>Comece aqui: no balcão de achados e perdidos</h3>
    <p>"<b>Este</b> casaco é <b>meu</b>, <b>essa</b> bolsa aí é <b>sua</b>, e <b>aquele</b> guarda-chuva lá no canto… <b>alguém</b> sabe de <b>quem</b> é?"</p>
    <p>Em uma frase só aparecem quatro tipos de pronome. Vamos separá-los.</p>
    <h3>1. Possessivo: de quem é</h3>
    ${tab(['Dono', 'Pronomes'], [['eu', 'meu, minha, meus, minhas'], ['tu', 'teu, tua, teus, tuas'], ['ele, ela, você', 'seu, sua, seus, suas'], ['nós', 'nosso, nossa, nossos, nossas'], ['vós', 'vosso, vossa, vossos, vossas'], ['eles, elas, vocês', 'seu, sua, seus, suas']])}
    <p>Ele combina com a <b>coisa</b>, e não com o dono: Pedro trouxe <b>sua mochila</b>. Mochila é feminino; por isso, sua.</p>
    <p><b>Cuidado com "seu".</b> "O João falou com o Pedro sobre <b>seu</b> carro." Carro de quem? Para não deixar dúvida: "sobre o carro <b>do Pedro</b>" ou, se for do João, "sobre o <b>próprio</b> carro".</p>
    <h3>2. Demonstrativo: onde está</h3>
    <p><b>No espaço.</b> Pense em três distâncias:</p>
    ${tab(['Pronome', 'Onde está', 'Exemplo'], [['<b>este, esta, isto</b>', 'perto de quem fala', 'Esta caneta aqui é nova.'], ['<b>esse, essa, isso</b>', 'perto de quem ouve', 'Essa caneta aí é nova?'], ['<b>aquele, aquela, aquilo</b>', 'longe dos dois', 'Aquela caneta lá é nova.']])}
    <p>Repare no par: este <b>aqui</b>, esse <b>aí</b>, aquele <b>lá</b>.</p>
    <p><b>No tempo.</b></p>
    ${linhas([['<b>Esta</b> semana está corrida.', 'o tempo de agora'], ['Fui em março. <b>Nesse</b> mês choveu muito.', 'um passado próximo ou já citado'], ['<b>Naquela</b> época não havia celular.', 'um passado distante']])}
    <p><b>No texto.</b></p>
    ${linhas([['O problema é <b>este</b>: falta água.', 'o que ainda vou dizer'], ['Falta água. <b>Esse</b> é o problema.', 'o que já disse']])}
    <p>Na conversa, muita gente usa "esse" para tudo. Não atrapalha a fala, mas a diferença ajuda muito na escrita.</p>
    <h3>3. Indefinido: vago de propósito</h3>
    <p>Fala de alguém ou de algo sem dizer exatamente quem, o quê ou quanto.</p>
    ${tab(['Mudam de forma', 'Não mudam'], [['algum, nenhum, todo, outro, muito, pouco, certo, tanto, qualquer', 'alguém, ninguém, tudo, nada, algo, cada']])}
    <p>O plural de <b>qualquer</b> é diferente: <b>quaisquer</b>. Muda no meio.</p>
    <p>A ordem pode inverter o sentido:</p>
    ${linhas([['<b>Algum</b> amigo ligou.', 'um amigo, não sei qual'], ['Amigo <b>algum</b> ligou.', 'nenhum amigo ligou']])}
    <h3>4. Interrogativo: para perguntar</h3>
    <p>São <b>que, quem, qual, quanto</b>. A pergunta pode vir com ponto de interrogação ou escondida:</p>
    ${linhas([['<b>Quem</b> chegou?', 'pergunta direta'], ['Quero saber <b>quem</b> chegou.', 'pergunta escondida, sem o ponto de interrogação']])}
    ${resumo('possessivo mostra o dono e combina com a coisa. Este aqui, esse aí, aquele lá. No texto, este anuncia e esse retoma. Indefinido é vago; interrogativo pergunta.')}`,
  banco: [
    [1, 'Você segura uma chave na mão e pergunta de quem é. Qual frase combina?', 'De quem é esta chave?', [['De quem é essa chave?', 'Essa é a que está perto de quem ouve.'], ['De quem é aquela chave?', 'Aquela é a que está longe dos dois.']], ['A chave está com quem fala.', 'Perto de quem fala: <mark>esta</mark>.'], 'este aqui, esse aí, aquele lá.'],
    [1, 'Em <b>Nossa rua é calma</b>, o pronome <b>nossa</b> mostra…', 'de quem é a rua', [['onde fica a rua', 'Isso seria esta, essa, aquela rua.'], ['quantas ruas são', 'Nossa não fala em quantidade.']], ['Rua de quem? De nós.', 'Mostra posse: é um pronome possessivo.']],
    ce(1, 'Em <b>Pedro perdeu sua carteira</b>, usa-se <b>sua</b> porque <b>carteira</b> é feminino.', true, ['O possessivo combina com a coisa, e não com o dono.', 'Pedro é homem, mas a palavra carteira é feminina: sua.']),
    [2, 'Qual frase <b>não</b> deixa dúvida sobre de quem é o carro, que é do Léo?', 'Rui falou com Léo sobre o carro do próprio Léo.', [['Rui falou com Léo sobre seu carro.', 'Seu pode ser de Rui ou de Léo.'], ['Rui falou com Léo sobre o seu carro.', 'Pôr o "o" antes não resolve: a dúvida continua.']], ['Seu serve para ele e para você.', 'Com dois homens na frase, diga o nome.']],
    [2, 'Complete: <b>O recado é ____: a loja fecha às cinco.</b>', 'este', [['esse', 'Esse retoma o que já foi dito. Aqui o recado ainda vem.'], ['aquele', 'Aquele aponta algo distante.']], ['O recado aparece depois dos dois-pontos.', 'O que ainda vai ser dito pede <mark>este</mark>.'], 'este anuncia; esse retoma.'],
    [2, 'Qual é o plural de <b>qualquer</b>?', 'quaisquer', [['qualqueres', 'O plural entra no meio da palavra: qual, quais.'], ['quaisqueres', 'Só o começo muda: quais + quer.']], ['A palavra vem de qual + quer.', 'Qual vira quais: <mark>quaisquer</mark>.']],
    ce(2, 'Em <b>Quero saber quanto custa</b>, não há pronome interrogativo, porque falta o ponto de interrogação.', false, ['A pergunta está escondida: "Quanto custa?"', 'Quanto pergunta, mesmo sem o ponto.', 'É um pronome interrogativo.']),
    [3, 'O que quer dizer <b>Vizinho algum ajudou</b>?', 'Nenhum vizinho ajudou', [['Um vizinho ajudou, mas não sei qual', 'Isso seria "algum vizinho ajudou", com algum antes.'], ['Todos os vizinhos ajudaram', 'É o contrário.']], ['Algum veio <b>depois</b> do nome.', 'Nessa posição ele nega: nenhum.']],
    [3, 'Estamos em junho e falamos de março. Qual frase combina?', 'Viajei em março. Nesse mês choveu muito.', [['Viajei em março. Neste mês choveu muito.', 'Neste mês seria junho, o mês de agora.'], ['Viajei em março. Nisto mês choveu muito.', 'Isto não acompanha nome: "isto mês" não se usa.']], ['Março já passou e já foi citado.', 'Para retomar: <mark>nesse</mark> mês, isto é, em + esse.']],
    [3, 'Em <b>Certas pessoas não chegaram na hora certa</b>, as palavras <b>certas</b> e <b>certa</b> são…', 'pronome indefinido e adjetivo, nessa ordem', [['dois pronomes indefinidos', 'Hora certa é a hora exata: aí é qualidade.'], ['dois adjetivos', 'Certas pessoas são algumas, sem dizer quais: aí é vago.'], ['adjetivo e pronome indefinido, nessa ordem', 'Está trocado.']], ['Certas pessoas: algumas, sem dizer quais. Pronome indefinido.', 'Hora certa: a hora correta. Adjetivo.', 'O lugar mudou o sentido e a classe.']]
  ],
  geradores: [deTipo(TPRO, NP, IP, 'Que tipo de pronome é a palavra destacada?')],
  extra(el) { PT.classificar(el, 'Este, esse ou aquele?', ['este, esta, isto', 'esse, essa, isso', 'aquele, aquela, aquilo'], [['O livro que está <b>na minha mão</b>', 0, 'Perto de quem fala: este livro.'], ['O livro que está <b>na sua mão</b>', 1, 'Perto de quem ouve: esse livro.'], ['O prédio <b>lá no fim da rua</b>', 2, 'Longe dos dois: aquele prédio.'], ['O ano em que estamos', 0, 'Tempo de agora: este ano.'], ['A época em que meus avós eram crianças', 2, 'Passado distante: aquela época.'], ['O que <b>acabei</b> de dizer', 1, 'Retoma o que já foi dito: isso.'], ['O que <b>ainda vou</b> dizer', 0, 'Anuncia o que vem: isto.'], ['A sala em que eu estou agora', 0, 'Perto de quem fala: esta sala.'], ['A camisa que você está vestindo', 1, 'Perto de quem ouve: essa camisa.']]); }
};

// ================= 10. PRONOME RELATIVO =================
const REL = [
  ['O ônibus ___ passou estava cheio.', 'que', [['quem', 'Quem é só para pessoas.'], ['onde', 'Onde é para lugar em que algo acontece.'], ['cujo', 'Cujo mostra posse e vem antes de um nome.']], ['Retoma "o ônibus", que é uma coisa.', '<mark>Que</mark> serve para coisas e pessoas.'], 1],
  ['A cidade ___ nasci é pequena.', 'onde', [['quem', 'Quem é só para pessoas.'], ['cuja', 'Cuja mostra posse e vem antes de um nome.'], ['aonde', 'Nasci <b>em</b> uma cidade. Aonde é para ir <b>a</b> algum lugar.']], ['Nasci em um lugar: a cidade.', 'Lugar em que: <mark>onde</mark>.'], 1],
  ['A moça de ___ falei é minha prima.', 'quem', [['onde', 'Onde é para lugar.'], ['cuja', 'Cuja vem antes de um nome. Aqui vem um verbo: falei.']], ['Retoma "a moça", uma pessoa.', 'Depois da preposição "de": <mark>quem</mark>.'], 1],
  ['O bolo ___ fiz acabou rápido.', 'que', [['quem', 'Quem é só para pessoas.'], ['onde', 'Bolo não é lugar.'], ['cujo', 'Cujo mostra posse e vem antes de um nome.']], ['Retoma "o bolo".', '<mark>Que</mark> serve para coisas e pessoas.'], 1],
  ['A gaveta ___ guardo as contas está cheia.', 'onde', [['quem', 'Quem é só para pessoas.'], ['cuja', 'Cuja mostra posse, e aqui não há dono.'], ['aonde', 'Guardo <b>em</b> algum lugar: onde.']], ['Guardo as contas em um lugar: a gaveta.', 'Lugar em que: <mark>onde</mark>.'], 1],
  ['O menino ___ mãe é médica faltou.', 'cuja', [['que a', 'Na escrita formal, a posse se faz com cujo.'], ['cujo', 'Cujo combina com o que vem depois: mãe, feminino.'], ['cuja a', 'Depois de cujo não se põe artigo.']], ['A mãe do menino: há posse.', 'Combina com mãe: <mark>cuja</mark>, sem "a" depois.'], 2, 'cujo combina com o que vem depois e não aceita artigo.'],
  ['O filme ___ gosto passa hoje.', 'de que', [['que', 'Quem gosta, gosta <b>de</b> algo. Falta o "de".'], ['em que', 'Quem gosta, gosta <b>de</b>, e não em.'], ['onde', 'Filme não é lugar.']], ['Eu gosto <b>de</b> um filme.', 'A preposição vai para antes do pronome: <mark>de que</mark>.'], 2],
  ['A rua ___ você vai está fechada.', 'aonde', [['onde', 'Quem vai, vai <b>a</b> algum lugar: a + onde.'], ['cuja', 'Cuja mostra posse.'], ['quem', 'Quem é só para pessoas.']], ['Você vai <b>a</b> uma rua.', 'Movimento para um lugar: a + onde, <mark>aonde</mark>.'], 2],
  ['As pessoas com ___ trabalho são calmas.', 'quem', [['onde', 'Onde é para lugar.'], ['cujas', 'Cujas vem antes de um nome. Aqui vem um verbo: trabalho com elas.']], ['Trabalho <b>com</b> pessoas.', 'Pessoa, depois de preposição: <mark>quem</mark>.'], 2],
  ['A loja ___ portas são verdes fechou.', 'cujas', [['cuja', 'Combina com portas, que está no plural.'], ['que as', 'Na escrita formal, a posse se faz com cujo.'], ['cujas as', 'Depois de cujo não se põe artigo.']], ['As portas da loja: há posse.', 'Combina com portas: <mark>cujas</mark>.'], 2],
  ['O remédio ___ preciso acabou.', 'de que', [['que', 'Quem precisa, precisa <b>de</b> algo. Falta o "de".'], ['a que', 'Quem precisa, precisa <b>de</b>, e não a.'], ['cujo', 'Cujo mostra posse e vem antes de um nome.']], ['Eu preciso <b>de</b> um remédio.', 'A preposição vai para antes: <mark>de que</mark>.'], 3],
  ['O escritor ___ livros eu gosto vem à cidade.', 'de cujos', [['cujos', 'Eu gosto <b>dos</b> livros dele. Falta o "de".'], ['cujos os', 'Falta o "de", e não se põe artigo depois de cujo.'], ['de quem', 'Depois vem o nome livros: a posse pede cujos.']], ['Eu gosto <b>de</b> livros: fica o "de".', 'Livros do escritor: posse, no plural.', 'Junte: <mark>de cujos</mark>.'], 3],
  ['A reunião ___ se decidiu o horário foi longa.', 'em que', [['onde', 'Reunião não é um lugar físico. Na escrita formal, use em que.'], ['aonde', 'Não há movimento para um lugar.'], ['cuja', 'Cuja mostra posse e vem antes de um nome.']], ['Reunião é um acontecimento, e não um lugar.', 'Em vez de onde, use <mark>em que</mark>, ou na qual.'], 3, 'onde é só para lugar.'],
  ['O bairro por ___ passei mudou muito.', 'onde', [['aonde', 'Aonde já tem um "a" dentro: não aceita outra preposição antes.'], ['quem', 'Quem é só para pessoas.']], ['Passei <b>por</b> um lugar.', 'Já há uma preposição: por + <mark>onde</mark>.'], 3]
].map(([f, ...r]) => [`O que completa a frase, na escrita formal?<br>${f.replace('___', '<b>____</b>')}`, ...r]);
const pronome3 = {
  id: 'pronome3', nome: 'Pronome relativo',
  texto: `<h3>Comece aqui: duas frases que querem virar uma</h3>
    ${linhas([['Comprei um livro. O livro é ótimo.', 'duas frases, com "livro" repetido'], ['O livro <b>que</b> comprei é ótimo.', 'uma frase só, sem repetir']])}
    <p>O <b>que</b> fez dois trabalhos: <b>juntou</b> as frases e ficou <b>no lugar</b> de "o livro". A palavra que faz isso é o <b>pronome relativo</b>.</p>
    <p>O nome que ele retoma vem antes e se chama <b>antecedente</b>. Aqui, o antecedente é livro.</p>
    <h3>1. Qual usar?</h3>
    ${tab(['Pronome', 'Retoma', 'Exemplo'], [['<b>que</b>', 'pessoa ou coisa', 'o bolo que sobrou; a moça que ligou'], ['<b>quem</b>', 'só pessoa, em geral depois de preposição', 'o amigo com quem viajei'], ['<b>onde</b>', 'só lugar', 'a casa onde moro'], ['<b>o qual, a qual</b>', 'pessoa ou coisa', 'a reunião na qual falei'], ['<b>cujo, cuja</b>', 'o dono de algo', 'a loja cujas portas são verdes'], ['<b>quanto</b>', 'depois de tudo, tanto', 'tudo quanto ele disse']])}
    <h3>2. O teste do "o qual"</h3>
    <p>A palavra <b>que</b> tem vários papéis. Para saber se ela é relativo, troque por <b>o qual, a qual, os quais, as quais</b>:</p>
    ${linhas([['A carta <b>que</b> chegou é sua.', '"a carta a qual chegou": dá certo. É relativo'], ['Acho <b>que</b> vai chover.', '"acho o qual vai chover": não dá. É conjunção']])}
    <h3>3. A preposição não pode sumir</h3>
    <p>Desmonte a frase e veja se o verbo pede uma palavrinha:</p>
    ${linhas([['Gosto <b>de</b> um filme.', 'gostar pede "de"'], ['O filme <b>de que</b> gosto é antigo.', 'o "de" vai para antes do pronome'], ['A pessoa <b>em quem</b> confio é você.', 'confiar pede "em"']])}
    <p>Na conversa é comum ouvir "o filme que eu gosto". Na escrita formal, o "de" fica.</p>
    <h3>4. Onde e aonde</h3>
    ${linhas([['A rua <b>onde</b> moro é calma.', 'estar <b>em</b> um lugar: onde'], ['A rua <b>aonde</b> vou é longe.', 'ir <b>a</b> um lugar: a + onde']])}
    <p>E <b>onde</b> é só para lugar. Em vez de "a reunião onde se decidiu", prefira "a reunião <b>em que</b> se decidiu".</p>
    <h3>5. Cujo: o que mostra o dono</h3>
    <p>"O menino caiu. A mãe do menino é médica." Juntando: "O menino <b>cuja mãe</b> é médica caiu."</p>
    <div class="regra"><b>Três passos:</b> (1) há posse? A mãe <b>do</b> menino, sim. (2) Combine com o que vem <b>depois</b>: mãe, cuja. (3) Não ponha artigo: "cuja mãe", e nunca "cuja a mãe".</div>
    ${resumo('o relativo junta duas frases e retoma um nome. Que: pessoa ou coisa. Quem: pessoa. Onde: lugar; aonde: ir a um lugar. Cujo: posse, sem artigo depois. Na dúvida sobre o "que", troque por "o qual". E não perca a preposição que o verbo pede.')}`,
  banco: [
    [1, 'Em <b>O cachorro que latiu é do vizinho</b>, a palavra <b>que</b> está no lugar de…', 'o cachorro', [['o vizinho', 'Quem latiu não foi o vizinho.'], ['latiu', 'Latiu é a ação.']], ['Desmonte: "O cachorro latiu. O cachorro é do vizinho."', 'O que evitou repetir "o cachorro".']],
    [1, 'Como fica em uma frase só: <b>Vi uma casa. A casa é azul.</b>', 'A casa que vi é azul.', [['A casa quem vi é azul.', 'Quem é só para pessoas.'], ['A casa cuja vi é azul.', 'Cuja mostra posse e vem antes de um nome.']], ['O nome repetido é casa.', 'Que retoma coisa: "a casa que vi".']],
    ce(1, 'O pronome relativo <b>quem</b> só pode retomar pessoas.', true, ['O amigo com quem viajei: pessoa.', 'Para coisas, use que ou o qual.']),
    [2, 'Em qual frase o <b>que</b> é pronome relativo?', 'O suco que derramou era meu.', [['Espero que você venha.', 'Não dá para trocar por "o qual": é conjunção.'], ['Ela disse que volta logo.', 'Não dá para trocar por "o qual": é conjunção.']], ['Faça o teste: "o suco <b>o qual</b> derramou era meu".', 'Funciona: retoma suco. É relativo.'], 'cabe "o qual"? É relativo.'],
    [2, 'Qual frase segue a escrita formal?', 'O livro de que preciso está caro.', [['O livro que preciso está caro.', 'Quem precisa, precisa de algo: falta o "de".'], ['O livro cujo preciso está caro.', 'Cujo mostra posse e vem antes de um nome.']], ['Desmonte: "Preciso <b>de</b> um livro."', 'O "de" vai para antes do pronome.']],
    ce(2, 'Está de acordo com a escrita formal: <b>A empresa cujo o dono é jovem cresceu.</b>', false, ['Há posse: o dono da empresa.', 'Mas depois de cujo não se põe artigo.', 'O certo: "a empresa cujo dono é jovem".']),
    [2, 'Em <b>a árvore cujas folhas caíram</b>, por que <b>cujas</b> está no feminino e no plural?', 'Porque combina com folhas', [['Porque combina com árvore', 'Árvore está no singular. Se fosse por ela, seria cuja.'], ['Porque sempre se usa assim', 'Há cujo, cuja, cujos e cujas.']], ['Cujo combina com o que vem <b>depois</b>.', 'Folhas: feminino, plural. Cujas.']],
    [3, 'Junte em uma frase, na escrita formal: <b>Conheço um cantor. A voz do cantor é grave.</b>', 'Conheço um cantor cuja voz é grave.', [['Conheço um cantor que a voz dele é grave.', 'É comum na conversa. Na escrita formal, a posse pede cujo.'], ['Conheço um cantor cujo a voz é grave.', 'Combina com voz: cuja. E sem artigo.'], ['Conheço um cantor onde a voz é grave.', 'Onde é só para lugar.']], ['A voz <b>do</b> cantor: posse.', 'Combine com voz: cuja.', 'Sem artigo: "cuja voz".']],
    [3, 'Qual frase usa <b>onde</b> e <b>aonde</b> do jeito recomendado?', 'Sei onde você está e aonde quer chegar.', [['Sei aonde você está e onde quer chegar.', 'Estão trocados: estar em, chegar a.'], ['Sei aonde você está e aonde quer chegar.', 'Estar não é movimento: onde.']], ['Estar <b>em</b> um lugar: onde.', 'Chegar <b>a</b> um lugar: aonde.']],
    [3, 'Em <b>Sei que o bolo que você fez acabou</b>, qual <b>que</b> é relativo?', 'Só o segundo', [['Só o primeiro', '"Sei o qual o bolo" não funciona: esse é conjunção.'], ['Os dois', 'O primeiro não retoma nenhum nome.'], ['Nenhum', 'O segundo retoma bolo.']], ['Primeiro: "sei o qual…" não dá. Conjunção.', 'Segundo: "o bolo o qual você fez": dá. Relativo.']]
  ],
  geradores: [deLista(REL)],
  extra(el) { PT.classificar(el, 'Qual pronome junta as frases?', ['que', 'quem', 'onde', 'cujo, cuja'], [['Perdi a caneta. Você me deu <b>a caneta</b>.<br>Perdi a caneta ____ você me deu.', 0, 'Retoma coisa: que.'], ['Esta é a praça. Brinquei <b>na praça</b>.<br>Esta é a praça ____ brinquei.', 2, 'Retoma lugar: onde.'], ['Falei com o homem. O carro <b>do homem</b> quebrou.<br>Falei com o homem ____ carro quebrou.', 3, 'Há posse: cujo carro.'], ['A amiga chegou. Viajo com <b>a amiga</b>.<br>A amiga com ____ viajo chegou.', 1, 'Pessoa, depois de preposição: quem.'], ['O gato sumiu. O gato <b>era cinza</b>.<br>O gato ____ sumiu era cinza.', 0, 'Retoma o gato: que.'], ['Há uma escola. As salas <b>da escola</b> são novas.<br>Há uma escola ____ salas são novas.', 3, 'Há posse: cujas salas.'], ['O tio mora longe. Escrevi para <b>o tio</b>.<br>O tio para ____ escrevi mora longe.', 1, 'Pessoa, depois de preposição: quem.'], ['O hotel era bom. Dormimos <b>no hotel</b>.<br>O hotel ____ dormimos era bom.', 2, 'Retoma lugar: onde.']]); }
};

// ================= 11. ARTIGO =================
const PAP_A = { art: 'Artigo', pro: 'Pronome', pre: 'Preposição', num: 'Numeral' };
const IDE_A = { art: 'vem antes de um nome e o apresenta.', pro: 'fica no lugar de um nome.', pre: 'só liga duas palavras.', num: 'conta: um, e não dois.' };
const TART = [
  ['Feche <b>a</b> porta.', 'art', 'Vem antes de porta e apresenta esse nome.', 1], ['Vou <b>a</b> pé.', 'pre', 'Liga vou e pé. No masculino não vira "o": "vou o pé" não existe.', 1], ['<b>Os</b> meninos dormem.', 'art', 'Vem antes de meninos e apresenta esse nome.', 1], ['A Bia chegou, mas eu não <b>a</b> vi.', 'pro', 'Está no lugar de Bia: não vi a Bia.', 1], ['Comprei <b>as</b> flores.', 'art', 'Vem antes de flores e apresenta esse nome.', 1],
  ['Ela começou <b>a</b> rir.', 'pre', 'Liga dois verbos: começou e rir.', 2], ['O livro é bom. Eu <b>o</b> li ontem.', 'pro', 'Está no lugar de livro: li o livro.', 2], ['Só tenho <b>um</b> filho; ela tem três.', 'num', 'A frase conta filhos: um, três.', 2], ['<b>Uma</b> moça perguntou por você.', 'art', 'Uma moça qualquer, que ainda não conhecemos. Ninguém está contando.', 2, ['num']], ['Moro <b>a</b> duas quadras daqui.', 'pre', 'Liga moro e a distância. Se fosse artigo, seria "as duas quadras".', 2], ['Guardei as chaves, mas não <b>as</b> encontro.', 'pro', 'Está no lugar de chaves.', 2],
  ['<b>O</b> cantar dos pássaros me acorda.', 'art', 'Vem antes de cantar, que virou nome.', 3], ['Entreguei o convite <b>a</b> ela.', 'pre', 'Liga entreguei e ela.', 3], ['Peça a senha e não <b>a</b> esqueça.', 'pro', 'Está no lugar de senha: não esqueça a senha.', 3], ['Bastou <b>uma</b> xícara de farinha, e não duas.', 'num', 'A frase conta: uma, e não duas.', 3], ['Estou disposto <b>a</b> ajudar.', 'pre', 'Liga disposto e ajudar.', 3]
];
const artigo = {
  id: 'artigo', nome: 'Artigo',
  texto: `<h3>Comece aqui: a história do cachorro</h3>
    <p>"<b>Um</b> cachorro entrou na padaria. <b>O</b> cachorro pegou <b>um</b> pão e fugiu."</p>
    <p>Na primeira vez, você ainda não conhece o cachorro: <b>um</b>. Na segunda, já sabe qual é: <b>o</b>. Essa palavrinha antes do nome é o <b>artigo</b>.</p>
    <h3>1. São só oito</h3>
    ${tab(['Tipo', 'Formas', 'Ideia'], [['<b>Definido</b>', 'o, a, os, as', 'você sabe qual é: "o médico me atendeu"'], ['<b>Indefinido</b>', 'um, uma, uns, umas', 'um qualquer: "um médico me atendeu"']])}
    <p>Antes de um número, uns e umas indicam "mais ou menos": "Ele tem <b>uns</b> trinta anos."</p>
    <h3>2. O que o artigo mostra</h3>
    ${linhas([['<b>o</b> lápis, <b>os</b> lápis', 'se é um ou mais de um'], ['<b>o</b> dentista, <b>a</b> dentista', 'se é homem ou mulher'], ['<b>o</b> capital, <b>a</b> capital', 'qual é o sentido: dinheiro ou cidade']])}
    <h3>3. Ele transforma em nome</h3>
    <p>Ponha um artigo antes, e quase qualquer palavra vira substantivo:</p>
    ${linhas([['<b>O</b> cantar dos pássaros', 'cantar era verbo'], ['<b>O</b> verde da mata', 'verde era adjetivo'], ['Levei <b>um</b> não', 'não era advérbio']])}
    <h3>4. Um: artigo ou número?</h3>
    ${linhas([['<b>Um</b> homem ligou.', 'um homem qualquer: artigo'], ['Só <b>um</b> homem ligou, e não dois.', 'a frase conta: numeral']])}
    <p>O teste: se cabe "um só", ou se há outro número por perto, é numeral.</p>
    <h3>5. "A" tem três papéis</h3>
    ${linhas([['<b>A</b> porta abriu.', 'antes de um nome: artigo'], ['Eu <b>a</b> abri.', 'no lugar de "a porta": pronome'], ['Fui <b>a</b> pé.', 'só liga: preposição']])}
    <p>O teste: troque por algo no plural. "<b>As</b> portas abriram", "eu <b>as</b> abri". O artigo e o pronome mudam. A preposição fica parada.</p>
    <h3>6. O artigo grudado</h3>
    ${tab(['Junção', 'Vira', 'Exemplo'], [['de + o, a', 'do, da', 'o dono do bar'], ['em + o, a', 'no, na', 'moro na vila'], ['a + o', 'ao', 'fui ao mercado'], ['por + o, a', 'pelo, pela', 'passei pela ponte'], ['em + um, uma', 'num, numa', 'entrei numa loja']])}
    <p>Falta uma: <b>a + a = à</b>. É a <b>crase</b>, que tem aula própria no módulo de Sintaxe.</p>
    <h3>7. Com ou sem artigo?</h3>
    ${linhas([['<b>Todo</b> dia eu corro.', 'cada dia, qualquer dia'], ['<b>Todo o</b> dia choveu.', 'o dia inteiro'], ['minha casa, <b>a</b> minha casa', 'com possessivo, as duas formas valem'], ['Vossa Excelência chegou.', 'antes de Vossa Excelência não se põe artigo']])}
    ${resumo('definido (o, a, os, as): você sabe qual. Indefinido (um, uma, uns, umas): um qualquer. O artigo vem antes do nome e transforma outras palavras em nome. "A" pode ser artigo, pronome ou preposição: ponha no plural e veja se muda.')}`,
  banco: [
    [1, 'Em <b>As crianças viram um gato</b>, quais são os artigos?', 'As e um', [['crianças e gato', 'Esses são os nomes que os artigos apresentam.'], ['só As', 'Um também apresenta um nome: gato.'], ['viram e um', 'Viram é verbo.']], ['As vem antes de crianças: definido.', 'Um vem antes de gato: indefinido.']],
    [1, 'Você liga para saber de um pedido que <b>já combinou</b>. O que combina?', 'Queria saber do bolo que encomendei.', [['Queria saber de um bolo que encomendei.', 'Assim parece que ninguém sabe qual é o bolo.'], ['Queria saber de uns bolos que encomendei.', 'Uns também não diz quais são.']], ['Os dois sabem qual é o bolo.', 'Coisa conhecida: artigo definido. De + o: do bolo.']],
    ce(1, 'Os artigos <b>um, uma, uns, umas</b> apresentam algo que ainda não se sabe qual é.', true, ['"Um homem ligou": não se sabe qual homem.', 'Por isso se chamam indefinidos.']),
    [2, 'Em qual frase <b>um</b> é <b>numeral</b>, e não artigo?', 'Quero um pastel, e não três.', [['Um senhor pediu informação.', 'Um senhor qualquer: ninguém está contando.'], ['Era uma vez um rei.', 'Apresenta um rei que ainda não conhecemos.']], ['Há outro número na frase: três.', 'A frase conta pastéis: numeral.'], 'há contagem? É numeral.'],
    [2, 'O que muda entre <b>todo dia</b> e <b>todo o dia</b>?', 'O primeiro é cada dia; o segundo é o dia inteiro', [['Nada: é a mesma coisa', 'O artigo muda o sentido.'], ['O primeiro é o dia inteiro; o segundo é cada dia', 'Está trocado.']], ['Sem artigo: qualquer um, cada um.', 'Com artigo: um só, por inteiro.']],
    ce(2, 'Em <b>O andar dela é leve</b>, o artigo fez um verbo virar nome.', true, ['Andar costuma ser verbo: vou andar.', 'Com "o" antes, virou o nome do jeito de caminhar.']),
    [2, 'A palavra <b>pelas</b>, em <b>passei pelas lojas</b>, esconde…', 'por + as', [['para + as', 'Seria "para as lojas".'], ['de + as', 'De + as: das.'], ['em + as', 'Em + as: nas.']], ['Passei por onde? Por + as lojas.', 'Por + as: <mark>pelas</mark>.']],
    [3, 'Em <b>A vizinha pediu a chave, e eu a devolvi a ela</b>, quantos <b>a</b> são artigos?', 'Dois', [['Um', 'Há dois nomes apresentados: vizinha e chave.'], ['Três', 'Em "eu a devolvi", o "a" está no lugar de chave: é pronome.'], ['Quatro', 'Dois deles não vêm antes de nome.']], ['<b>A</b> vizinha: artigo.', '<b>a</b> chave: artigo.', 'eu <b>a</b> devolvi: no lugar de chave, pronome.', '<b>a</b> ela: liga, preposição.']],
    [3, 'Em qual par o artigo muda o <b>sentido</b> da palavra?', 'o capital, a capital', [['o artista, a artista', 'Muda só a pessoa: homem ou mulher.'], ['o livro, os livros', 'Muda só a quantidade.'], ['a mesa, uma mesa', 'A coisa é a mesma; muda só se é conhecida ou não.']], ['O capital: dinheiro.', 'A capital: cidade.', 'O artigo mostra qual é o sentido.']],
    [3, 'O que se entende de <b>Ela tem uns quarenta anos</b>?', 'Que ela tem mais ou menos quarenta', [['Que ela tem exatamente quarenta', 'Seria "ela tem quarenta anos".'], ['Que ela tem bem mais de quarenta', 'Uns não aumenta: só torna o número aproximado.']], ['Uns, antes de número, indica aproximação.', 'Pode ser um pouco menos ou um pouco mais.']]
  ],
  geradores: [deTipo(TART, PAP_A, IDE_A, 'O que a palavra destacada é nesta frase?')],
  extra(el) { PT.classificar(el, 'O, a, os, as: artigo ou pronome?', ['Artigo: apresenta o nome', 'Pronome: fica no lugar do nome'], [['<b>O</b> café esfriou.', 0, 'Antes de café: artigo.'], ['Fiz café, mas ninguém <b>o</b> tomou.', 1, 'No lugar de café: pronome.'], ['Achei <b>as</b> chaves.', 0, 'Antes de chaves: artigo.'], ['Achei-<b>as</b> na gaveta.', 1, 'No lugar de chaves: pronome.'], ['Eu <b>a</b> conheço bem.', 1, 'No lugar do nome de alguém: pronome.'], ['<b>A</b> chuva parou.', 0, 'Antes de chuva: artigo.'], ['<b>Os</b> velhos amigos vieram.', 0, 'Há uma qualidade no meio, mas ele apresenta amigos: artigo.'], ['Vi os meninos e <b>os</b> chamei.', 1, 'No lugar de meninos: pronome.']]); }
};

// ================= 12. NUMERAL =================
const CARD = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const ORD = ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono'];
const DEZ = ['', 'décimo', 'vigésimo', 'trigésimo', 'quadragésimo', 'quinquagésimo', 'sexagésimo', 'septuagésimo', 'octogésimo', 'nonagésimo'];
const ordinal = nv => {
  const d = nv === 1 ? 1 : nv === 2 ? PT.rnd(2, 5) : PT.rnd(6, 9), u = PT.rnd(1, 9), viz = d === 9 ? 8 : d + 1, certa = `${DEZ[d]} ${ORD[u]}`;
  const er = [[`${DEZ[viz]} ${ORD[u]}`, `${Cap(DEZ[viz])} é de ${viz}0.`], [`${DEZ[d]} ${CARD[u]}`, `Todas as partes viram ordinal: ${CARD[u]} vira ${ORD[u]}.`]];
  if (u !== d) er.push([`${DEZ[u]} ${ORD[d]}`, `Os algarismos foram trocados: isso é ${u}${d}º.`]);
  return { nv, q: `Como se lê ${b(`${d}${u}º`)}?`, certa, erradas: er, passos: [`Separe: ${d}0 e ${u}.`, `${d}0º: <b>${DEZ[d]}</b>. ${u}º: <b>${ORD[u]}</b>.`, `Junte: <mark>${certa}</mark>.`], mac: d === 1 ? undefined : 'cada parte vira ordinal.' };
};
const NN = { car: 'Cardinal', ord: 'Ordinal', mul: 'Multiplicativo', fra: 'Fracionário' }, INN = { car: 'conta quantos são.', ord: 'mostra a posição na fila.', mul: 'diz quantas vezes maior.', fra: 'indica uma parte de um todo.' };
const TNUM = [
  ['Comprei <b>cinco</b> laranjas.', 'car', 'Quantas laranjas? Cinco.', 1], ['Moro no <b>terceiro</b> andar.', 'ord', 'Mostra a posição do andar.', 1], ['Ela pagou o <b>dobro</b>.', 'mul', 'Duas vezes o valor.', 1], ['Comi <b>metade</b> da pizza.', 'fra', 'Uma de duas partes iguais.', 1], ['Faltam <b>vinte</b> minutos.', 'car', 'Quantos minutos? Vinte.', 1],
  ['Gastei um <b>terço</b> do salário.', 'fra', 'Uma de três partes iguais.', 2], ['É a <b>décima</b> vez que ligo.', 'ord', 'Mostra a posição na sequência de ligações.', 2], ['Este ano colhemos o <b>triplo</b>.', 'mul', 'Três vezes a quantidade.', 2], ['<b>Duzentas</b> pessoas vieram.', 'car', 'Quantas pessoas? Duzentas.', 2], ['Use <b>meia</b> xícara de óleo.', 'fra', 'Metade de uma xícara.', 2],
  ['Um <b>quarto</b> da turma faltou.', 'fra', 'Uma de quatro partes iguais da turma.', 3], ['Ele chegou em <b>quarto</b> lugar.', 'ord', 'Mostra a posição na chegada.', 3], ['Pediu um café <b>duplo</b>.', 'mul', 'Duas vezes a dose.', 3], ['O bairro tem dois <b>mil</b> moradores.', 'car', 'Quantos moradores? Dois mil.', 3], ['Recebi três <b>doze avos</b> do valor.', 'fra', 'Três de doze partes iguais.', 3]
];
const numeral = {
  id: 'numeral', nome: 'Numeral',
  texto: `<h3>Comece aqui: a receita da vizinha</h3>
    <p>"<b>Primeiro</b>, misture <b>duas</b> xícaras de farinha e <b>meia</b> de óleo. Se vier visita, faça o <b>dobro</b>."</p>
    <p>As palavras destacadas lidam com número, cada uma do seu jeito. São <b>numerais</b>.</p>
    <h3>1. Os quatro jeitos</h3>
    ${tab(['Tipo', 'Responde a', 'Exemplo'], [['<b>Cardinal</b>', 'quantos?', 'um, dois, dez, mil'], ['<b>Ordinal</b>', 'em que posição?', 'primeiro, décimo'], ['<b>Multiplicativo</b>', 'quantas vezes maior?', 'dobro, triplo, quádruplo'], ['<b>Fracionário</b>', 'que parte?', 'meio, metade, um terço']])}
    <p>Há ainda os que nomeiam um grupo com número certo, os <b>coletivos</b>: dezena (10), dúzia (12), centena (100).</p>
    <h3>2. Os ordinais que travam a língua</h3>
    ${tab(['Número', 'Ordinal'], [['10º', 'décimo'], ['20º', 'vigésimo'], ['30º', 'trigésimo'], ['40º', 'quadragésimo'], ['50º', 'quinquagésimo'], ['60º', 'sexagésimo'], ['70º', 'septuagésimo'], ['80º', 'octogésimo'], ['90º', 'nonagésimo'], ['100º', 'centésimo']])}
    <p>Para os do meio, leia <b>cada parte</b> como ordinal:</p>
    ${linhas([['47º', 'separe: 40 e 7'], ['quadragésimo + sétimo', 'as duas partes viram ordinal'], ['quadragésimo sétimo', 'e não "quadragésimo sete"']])}
    <h3>3. As partes: de onde vêm os "avos"</h3>
    ${linhas([['1/2, 1/3', 'um meio, um terço: têm nome próprio'], ['1/4 a 1/10', 'um quarto, um quinto… um décimo: iguais aos ordinais'], ['1/12, 1/20', 'um doze <b>avos</b>, um vinte <b>avos</b>: número mais "avos"'], ['1/100, 1/1000', 'um centésimo, um milésimo']])}
    <h3>4. Quem muda e quem não muda</h3>
    ${linhas([['um, uma; dois, duas', 'mudam para o feminino'], ['duzent<b>os</b> reais, duzent<b>as</b> páginas', 'de duzentos a novecentos, também'], ['três livros, três páginas', 'os outros ficam parados'], ['a primeir<b>a</b>, os primeir<b>os</b>', 'os ordinais mudam sempre']])}
    <h3>5. Milhão é masculino</h3>
    <p>Milhão, bilhão e trilhão são palavras masculinas, mesmo quando se fala de algo feminino:</p>
    ${linhas([['<b>dois</b> milhões de pessoas', 'e não "duas milhões"'], ['<b>duzentos</b> milhões de árvores', 'e não "duzentas milhões"'], ['<b>duas</b> mil pessoas', 'com mil é diferente: ele não tem gênero, e vale o de pessoas']])}
    <p>E o plural só começa no 2: <b>1,8 milhão</b>, <b>2,1 milhões</b>. Olhe o número antes da vírgula.</p>
    <h3>6. Meio ou meia?</h3>
    ${linhas([['mei<b>a</b> maçã, mei<b>o</b> limão', 'metade: combina com o nome'], ['meio-dia e mei<b>a</b>', 'e meia hora: hora é feminino'], ['Ela está <b>meio</b> cansada.', '"um pouco": aqui é advérbio e não muda']])}
    <h3>7. Reis, papas e séculos</h3>
    <p>Em nomes de reis e papas, séculos e capítulos, escritos com algarismos romanos, leia assim quando o número vem <b>depois</b> do nome:</p>
    ${linhas([['até 10: ordinal', 'Pedro II, "segundo"; século X, "décimo"'], ['de 11 em diante: cardinal', 'Bento XVI, "dezesseis"; século XXI, "vinte e um"']])}
    <h3>8. Ambos</h3>
    <p><b>Ambos</b> quer dizer "os dois": "Ana e Bia vieram; <b>ambas</b> cantaram." Por isso, "ambos os dois" repete a ideia.</p>
    ${resumo('cardinal conta, ordinal põe em fila, multiplicativo aumenta, fracionário divide. No ordinal, cada parte vira ordinal. Milhão é masculino, e o plural começa no 2. Meia é metade; meio, "um pouco", não muda. Séculos, reis e papas: ordinal até dez.')}`,
  banco: [
    [1, 'Em <b>Fui o segundo a chegar e comi dois pães</b>, <b>segundo</b> e <b>dois</b> são…', 'ordinal e cardinal, nessa ordem', [['cardinal e ordinal, nessa ordem', 'Está trocado: segundo mostra posição.'], ['dois cardinais', 'Segundo não conta: mostra posição.'], ['dois ordinais', 'Dois não mostra posição: conta pães.']], ['Segundo: a posição na chegada. Ordinal.', 'Dois: quantos pães. Cardinal.']],
    [1, 'Uma receita pede 3 ovos. Para fazer o <b>dobro</b>, quantos ovos?', '6', [['5', 'Dobro é duas vezes, e não somar dois.'], ['9', 'Nove é o triplo.'], ['4', 'Dobro é duas vezes: 3 + 3.']], ['Dobro: duas vezes.', '2 × 3 = 6.']],
    ce(1, 'O certo é <b>duzentas gramas de presunto</b>.', false, ['Grama, quando é peso, é palavra masculina: o grama.', 'O numeral acompanha: duzent<b>os</b> gramas.'], 'duzentos combina com o nome que vem depois.'),
    [2, 'Qual é o jeito certo?', 'dois milhões de crianças', [['duas milhões de crianças', 'Milhão é palavra masculina: dois milhões.'], ['dois milhão de crianças', 'De 2 em diante, plural: milhões.']], ['O numeral combina com milhão, e não com crianças.', 'Milhão é masculino: <mark>dois</mark> milhões.'], 'milhão é masculino; mil não tem gênero.'],
    [2, 'São 12h30. Como se diz?', 'meio-dia e meia', [['meio-dia e meio', 'É meia <b>hora</b>, feminino.'], ['meia-dia e meia', 'Dia é masculino: meio-dia.']], ['Meio-dia: metade do dia, masculino.', 'E meia: meia hora, feminino.']],
    ce(2, 'Lê-se <b>século XV</b> como "século décimo quinto".', false, ['Até dez, ordinal: século X, décimo.', 'De onze em diante, cardinal: século <mark>quinze</mark>.']),
    [2, 'Como se lê a fração <b>3/12</b>?', 'três doze avos', [['três décimos segundos', 'De onze em diante usa-se o número mais "avos".'], ['três doze', 'Falta "avos".'], ['doze terços', 'Está invertido, e terço é a parte de 3.']], ['Em cima, 3: três.', 'Embaixo, 12: doze avos.', 'Junte: três doze avos.']],
    [3, 'Qual opção está toda correta?', '1,5 milhão de doses e 2,5 milhões de doses', [['1,5 milhões de doses e 2,5 milhões de doses', 'Antes da vírgula há 1: milhão, no singular.'], ['1,5 milhão de doses e 2,5 milhão de doses', 'Antes da vírgula há 2: milhões.']], ['Olhe o número antes da vírgula.', '1: singular, milhão. 2: plural, milhões.']],
    [3, 'Em qual frase <b>meio</b> <b>não</b> é numeral?', 'A porta ficou meio aberta.', [['Tomei meio copo de leite.', 'Metade de um copo: numeral.'], ['Andei um quilômetro e meio.', 'Mais metade de um quilômetro: numeral.']], ['Meio aberta: "um pouco aberta".', 'Não indica metade exata e não muda: é advérbio.', 'Por isso não se diz "meia aberta" com esse sentido.'], 'dá para trocar por "um pouco"? Então não muda: meio.'],
    [3, 'Em <b>João Paulo II e Bento XVI</b>, como se leem os números?', 'segundo e dezesseis', [['dois e dezesseis', 'Até dez se lê como ordinal: segundo.'], ['segundo e décimo sexto', 'De onze em diante se lê como cardinal: dezesseis.'], ['dois e décimo sexto', 'Está trocado.']], ['II: até dez, ordinal. Segundo.', 'XVI: passou de dez, cardinal. Dezesseis.']]
  ],
  geradores: [ordinal, deTipo(TNUM, NN, INN, 'Que tipo de numeral é a palavra destacada?')],
  extra(el) { PT.classificar(el, 'O que este número faz?', ['Conta', 'Põe em ordem', 'Multiplica', 'Divide'], [['<b>oito</b> cadeiras', 0, 'Quantas cadeiras? Oito.'], ['a <b>oitava</b> cadeira', 1, 'A posição da cadeira.'], ['o <b>triplo</b> do preço', 2, 'Três vezes o preço.'], ['um <b>terço</b> do preço', 3, 'Uma de três partes.'], ['<b>novecentas</b> páginas', 0, 'Quantas páginas? Novecentas.'], ['o <b>nonagésimo</b> aniversário', 1, 'A posição: o de número 90.'], ['um <b>vinte avos</b> do terreno', 3, 'Uma de vinte partes.'], ['uma vaga <b>dupla</b>', 2, 'Vale por duas.'], ['<b>meio</b> quilo', 3, 'Uma de duas partes.']]); }
};

// ================= 13. ADVÉRBIO =================
const NA = { tem: 'Tempo', lug: 'Lugar', mod: 'Modo', int: 'Intensidade', neg: 'Negação', duv: 'Dúvida', afi: 'Afirmação' };
const IA = { tem: 'responde a "quando?".', lug: 'responde a "onde?".', mod: 'responde a "como?".', int: 'responde a "quanto?".', neg: 'nega a ação.', duv: 'mostra que não há certeza.', afi: 'confirma o que se diz.' };
const TADV = [
  ['O correio passou <b>ontem</b>.', 'tem', 'Passou quando? Ontem.', 1], ['Minha irmã mora <b>longe</b>.', 'lug', 'Mora onde? Longe.', 1], ['Ele dirige <b>devagar</b>.', 'mod', 'Dirige como? Devagar.', 1], ['<b>Não</b> encontrei a chave.', 'neg', 'A palavra nega "encontrei".', 1], ['<b>Talvez</b> chova.', 'duv', 'Quem fala não tem certeza.', 1], ['Choveu <b>muito</b>.', 'int', 'Choveu quanto? Muito.', 1],
  ['A loja abre <b>cedo</b>.', 'tem', 'Abre quando? Cedo.', 2], ['Deixe a caixa <b>aqui</b>.', 'lug', 'Deixar onde? Aqui.', 2], ['O bebê dormiu <b>bem</b>.', 'mod', 'Dormiu como? Bem.', 2], ['O café está <b>bastante</b> quente.', 'int', 'Quanto está quente? Bastante.', 2], ['<b>Possivelmente</b> haverá aula.', 'duv', 'É possível, mas não é certo.', 2], ['<b>Certamente</b> ele virá.', 'afi', 'Confirma que ele virá.', 2],
  ['Ela respondeu <b>calmamente</b>.', 'mod', 'Respondeu como? Com calma.', 3], ['Saímos <b>às pressas</b>.', 'mod', 'Saímos como? Às pressas. São duas palavras com valor de uma.', 3], ['Viajamos <b>de manhã</b>.', 'tem', 'Viajamos quando? De manhã. Um grupo com valor de advérbio.', 3], ['O gato dormia <b>em cima da mesa</b>.', 'lug', 'Dormia onde? Em cima da mesa.', 3], ['Se <b>porventura</b> ele ligar, avise.', 'duv', 'Porventura é "por acaso": não há certeza.', 3], ['Ela é <b>tão</b> calma!', 'int', 'Quanto é calma? Tão calma.', 3]
];
const ADA = { adj: 'adjetivo', adv: 'advérbio', out: 'outra classe' }, PADA = { adj: 'diz como é o nome e muda com ele.', adv: 'mostra como, quando, onde ou quanto, e não muda.', out: 'nem diz como é o nome nem mostra como, quando, onde ou quanto.' };
const FR_ADV = [
  ['O/out carro/out rápido/adj passou/out', { 2: 'Diz como é o carro. No feminino: moto rápida.' }], ['Ela/out fala/out rápido/adv', { 2: 'Mostra como ela fala. Não vira "rápida".' }],
  ['Ela/out acordou/out tarde/adv', { 2: 'Mostra quando ela acordou.' }], ['A/out tarde/out está/out linda/adj', { 1: 'Aqui tarde é o nome de uma parte do dia: substantivo.', 3: 'Diz como está a tarde.' }],
  ['Elas/out estão/out muito/adv cansadas/adj', { 2: 'Aumenta "cansadas" e não muda: elas estão muito cansadas.', 3: 'Diz como elas estão.' }], ['A/out sala/out ficou/out meio/adv escura/adj', { 3: 'É "um pouco" escura. Não vira "meia".', 4: 'Diz como ficou a sala.' }],
  ['Aqui/adv ninguém/out fala/out alto/adv', { 0: 'Mostra onde.', 3: 'Mostra como se fala.' }], ['O/out muro/out alto/adj caiu/out ontem/adv', { 2: 'Diz como é o muro.', 4: 'Mostra quando caiu.' }]
];
const adverbio = {
  id: 'adverbio', nome: 'Advérbio',
  texto: `<h3>Comece aqui: a mesma entrega, três recados</h3>
    ${linhas([['O pacote chegou.', 'só a ação'], ['O pacote chegou <b>ontem</b>.', 'agora sei quando'], ['O pacote chegou <b>ontem</b>, <b>muito</b> <b>tarde</b>.', 'sei quando e quanto']])}
    <p>A ação é a mesma. O que mudou foram os detalhes. A palavra que dá esses detalhes é o <b>advérbio</b>.</p>
    <h3>1. Ele não anda só com o verbo</h3>
    ${linhas([['Ela <b>canta bem</b>.', 'mexe com o verbo: canta como?'], ['Ela é <b>muito calma</b>.', 'mexe com o adjetivo: quanto calma?'], ['Ela canta <b>muito bem</b>.', 'mexe com outro advérbio: quanto bem?'], ['<b>Felizmente</b>, ela cantou.', 'mexe com a frase inteira: é a opinião de quem fala']])}
    <h3>2. O que ele responde</h3>
    ${tab(['Tipo', 'O que faz ou responde', 'Exemplos'], [['<b>Tempo</b>', 'quando?', 'hoje, ontem, cedo, tarde, agora, sempre'], ['<b>Lugar</b>', 'onde?', 'aqui, ali, perto, longe, dentro, fora'], ['<b>Modo</b>', 'como?', 'bem, mal, devagar, depressa, calmamente'], ['<b>Intensidade</b>', 'quanto?', 'muito, pouco, bastante, tão, demais'], ['<b>Negação</b>', 'nega', 'não'], ['<b>Dúvida</b>', 'não tem certeza', 'talvez, acaso, possivelmente'], ['<b>Afirmação</b>', 'confirma', 'sim, certamente, realmente']])}
    <p><b>Onde, quando, como</b> e <b>por que</b>, em perguntas, também são advérbios, os <b>interrogativos</b>: "Quando você volta?"</p>
    <h3>3. Ele não muda</h3>
    <p>É o melhor jeito de reconhecer o advérbio. Troque a pessoa e veja se a palavra se mexe:</p>
    ${linhas([['o carro rápido, a moto rápid<b>a</b>', 'mudou: adjetivo'], ['ele fala rápido, ela fala rápid<b>o</b>', 'ficou parado: advérbio']])}
    <h3>4. Muito, meio, bastante, menos</h3>
    <p>As mesmas palavras podem acompanhar um nome ou não. É isso que decide:</p>
    ${tab(['Com nome', 'Sem nome (advérbio)'], [['muit<b>as</b> flores', 'flores <b>muito</b> bonitas'], ['mei<b>a</b> garrafa', 'garrafa <b>meio</b> cheia'], ['bastante<b>s</b> cadeiras', 'elas falam <b>bastante</b>']])}
    <p>E <b>menos</b> não muda nunca: "<b>menos</b> pessoas", "<b>menos</b> água". Não se usa "menas" com esse sentido.</p>
    <h3>5. O pedaço -mente</h3>
    ${linhas([['calmo, calma, calma<b>mente</b>', 'feminino mais -mente'], ['feliz, feliz<b>mente</b>', 'se a palavra é uma só, basta juntar'], ['rápido, rapida<b>mente</b>', 'o acento some']])}
    <p>Com dois seguidos, basta pôr o -mente no <b>último</b>: "Falou clara e calma<b>mente</b>."</p>
    <h3>6. Mal ou mau?</h3>
    ${linhas([['Dormi <b>mal</b>.', 'contrário de bem: advérbio'], ['um <b>mau</b> sinal', 'contrário de bom: adjetivo']])}
    <h3>7. Melhor ou mais bem?</h3>
    ${linhas([['Ela canta <b>melhor</b> que eu.', 'mais bem vira melhor'], ['É a aluna <b>mais bem</b> preparada.', 'antes de palavras como preparada, feita, escrita: mais bem']])}
    <h3>8. Quando são duas palavras ou mais</h3>
    <p>Um grupo pode fazer o papel do advérbio: <b>às vezes, às pressas, de repente, de propósito, à noite, em breve</b>. É a <b>locução adverbial</b>.</p>
    ${resumo('advérbio mostra quando, onde, como, quanto, ou nega, afirma e duvida. Mexe com verbo, adjetivo, outro advérbio ou a frase toda. Não muda: ela está meio cansada, muito cansada. Menos nunca vira "menas". Mal é o contrário de bem; mau, de bom.')}`,
  banco: [
    [1, 'Em <b>O ônibus chegou cedo</b>, qual palavra é o advérbio?', 'cedo', [['ônibus', 'É o nome da coisa: substantivo.'], ['chegou', 'É a ação: verbo.'], ['O', 'Apresenta ônibus: artigo.']], ['Chegou quando? Cedo.', 'Mostra o tempo da ação: advérbio.']],
    [1, 'Qual frase responde a <b>onde</b>?', 'As crianças brincam lá fora.', [['As crianças brincam agora.', 'Agora responde a quando.'], ['As crianças brincam bem.', 'Bem responde a como.'], ['As crianças brincam muito.', 'Muito responde a quanto.']], ['Brincam onde? Lá fora.', 'São advérbios de lugar.']],
    ce(1, 'O certo é <b>Hoje veio menas gente</b>, porque gente é feminino.', false, ['Menos não muda.', 'O certo: "veio <mark>menos</mark> gente".'], 'menos é sempre menos.'),
    [2, 'Qual frase está certa?', 'Ela ficou meio triste.', [['Ela ficou meia triste.', 'Aqui é "um pouco" triste: meio não muda.'], ['Ela ficou meios triste.', 'Meio, com sentido de "um pouco", não muda.']], ['Troque por "um pouco": "ela ficou um pouco triste".', 'Se cabe, é advérbio e fica parado: meio.']],
    [2, 'Em qual frase <b>alto</b> é advérbio?', 'As meninas cantam alto.', [['O prédio alto foi vendido.', 'Diz como é o prédio: adjetivo. Casa alta.'], ['Meu irmão é alto.', 'Diz como é o irmão: adjetivo. Irmã alta.']], ['Meninas é feminino e plural, e alto não mudou.', 'Mostra como elas cantam: advérbio.'], 'não muda? É advérbio.'],
    ce(2, 'Em <b>Ela é muito alta</b>, a palavra <b>muito</b> mexe com <b>alta</b>, que é adjetivo.', true, ['Quanto ela é alta? Muito.', 'O advérbio também acompanha adjetivo, e não só verbo.']),
    [2, 'Complete: <b>Passei ____ a noite; deve ser um ____ sinal.</b>', 'mal, mau', [['mau, mal', 'Estão trocados.'], ['mal, mal', 'O contrário de "mal sinal" seria "bem sinal", que não existe: mau sinal.'], ['mau, mau', 'O contrário aqui é "passei bem": mal.']], ['Passei bem, passei <b>mal</b>.', 'Bom sinal, <b>mau</b> sinal.'], 'mal, bem; mau, bom.'],
    [3, 'Qual frase está toda certa?', 'Havia bastantes pessoas, e elas falavam bastante.', [['Havia bastante pessoas, e elas falavam bastantes.', 'Estão trocados: com nome no plural, bastantes; com verbo, bastante.'], ['Havia bastantes pessoas, e elas falavam bastantes.', 'Com o verbo falavam, não muda: bastante.']], ['Troque por muito: "muitas pessoas", "falavam muito".', 'Onde muito muda, bastante muda também.'], 'troque por muito e veja se muda.'],
    [3, 'Qual é o jeito recomendado de juntar <b>lentamente</b> e <b>cuidadosamente</b>?', 'Ele andou lenta e cuidadosamente.', [['Ele andou lentamente e cuidadosa.', 'O -mente fica no último, e não no primeiro.'], ['Ele andou lento e cuidadosamente.', 'O primeiro fica no feminino: lenta.']], ['Com dois seguidos, o -mente vai só no último.', 'O primeiro fica na forma feminina: lenta.']],
    [3, 'Em <b>Infelizmente, o show acabou</b>, a palavra <b>infelizmente</b> mostra…', 'o que quem fala acha do fato', [['o modo como o show acabou', 'O show não acabou "de modo infeliz": quem lamenta é quem fala.'], ['quando o show acabou', 'Não fala de tempo.']], ['Mude de lugar: "O show, infelizmente, acabou".', 'Ela comenta a frase inteira: é uma opinião.']]
  ],
  geradores: [deTipo(TADV, NA, IA, 'O que a parte destacada mostra?')],
  extra(el) { PT.frase(el, 'Adjetivo ou advérbio?', 'Toque em cada palavra. A que muda com o nome é adjetivo; a que fica parada e dá um detalhe é advérbio.', ADA, PADA, FR_ADV); }
};

// ================= 14. PREPOSIÇÃO =================
const SEN = [
  ['Mesa <b>de</b> madeira', 'Material', 1], ['Saí <b>com</b> meu tio', 'Companhia', 1], ['O carro <b>de</b> Paula', 'De quem é', 1], ['Falamos <b>sobre</b> futebol', 'Assunto', 1], ['Moro <b>em</b> Campinas', 'Lugar', 1],
  ['Tremia <b>de</b> frio', 'Causa', 2], ['Estudo <b>para</b> aprender', 'Finalidade', 2], ['Cortei o pão <b>com</b> a faca', 'Instrumento', 2], ['Copo <b>de</b> vidro', 'Material', 2], ['Voltei <b>de</b> Santos', 'Origem', 2], ['Palestra <b>sobre</b> saúde', 'Assunto', 2],
  ['Gritou <b>de</b> medo', 'Causa', 3], ['Abriu a lata <b>com</b> o abridor', 'Instrumento', 3], ['Remédio <b>para</b> dormir', 'Finalidade', 3], ['A bicicleta <b>do</b> meu primo', 'De quem é', 3], ['Veio <b>de</b> longe', 'Origem', 3], ['Livro <b>de</b> receitas', 'Assunto', 3]
];
const SENP = { 'Material': 'mostra do que é feito.', 'Companhia': 'mostra com quem se está.', 'De quem é': 'mostra o dono.', 'Assunto': 'mostra do que se fala.', 'Lugar': 'mostra onde.', 'Causa': 'mostra o motivo.', 'Finalidade': 'mostra para que serve.', 'Instrumento': 'mostra o que foi usado.', 'Origem': 'mostra de onde vem.' };
const sentido = nv => {
  const [f, s] = pick(SEN.filter(x => x[2] === nv));
  return { nv, q: `Que ideia a palavra destacada traz?<br>${f}.`, certa: s, erradas: embaralhar(Object.keys(SENP).filter(x => x !== s && !(s === 'Origem' && x === 'Lugar'))).slice(0, 3).map(x => [x, `${x}: ${SENP[x]} Não é o caso aqui.`]), passos: ['Veja as duas partes que a preposição liga.', `<mark>${s}</mark>: ${SENP[s]}`] };
};
const JUNTA = [
  ['de + o', 'do', ['da', 'no'], 1], ['em + a', 'na', ['da', 'no'], 1], ['a + os', 'aos', ['dos', 'as'], 1], ['de + ela', 'dela', ['nela', 'da'], 1], ['em + ele', 'nele', ['dele', 'no'], 1],
  ['por + a', 'pela', ['para', 'pelo'], 2], ['em + este', 'neste', ['deste', 'nesse'], 2], ['de + aquele', 'daquele', ['naquele', 'daquela'], 2], ['em + uma', 'numa', ['duma', 'num'], 2], ['de + aqui', 'daqui', ['dali', 'daí'], 2],
  ['de + isso', 'disso', ['nisso', 'disto'], 3], ['a + onde', 'aonde', ['donde', 'ao'], 3], ['em + aquilo', 'naquilo', ['daquilo', 'nisso'], 3], ['de + ali', 'dali', ['daqui', 'daí'], 3], ['por + os', 'pelos', ['pelas', 'pelo'], 3]
];
const VEM = { da: 'de + a', no: 'em + o', dos: 'de + os', as: 'só o artigo', nela: 'em + ela', dele: 'de + ele', para: 'outra preposição', pelo: 'por + o', deste: 'de + este', nesse: 'em + esse', naquele: 'em + aquele', daquela: 'de + aquela', duma: 'de + uma', num: 'em + um', dali: 'de + ali', daí: 'de + aí', nisso: 'em + isso', disto: 'de + isto', donde: 'de + onde', ao: 'a + o', daquilo: 'de + aquilo', daqui: 'de + aqui', pelas: 'por + as' };
const junta = nv => { const [c, r, er] = pick(JUNTA.filter(x => x[3] === nv)); return { nv, q: `Qual palavra resulta de ${b(c)}?`, certa: r, erradas: er.map(x => [x, `${Cap(x)}: ${VEM[x]}.`]), passos: ['A preposição gruda na palavra seguinte.', `${c}: <mark>${r}</mark>.`] }; };
const TROCA_P = [
  ['Café ___ açúcar', [['com', 'o açúcar está no café.'], ['sem', 'não há açúcar.']]],
  ['Viajei ___ meu pai', [['com', 'ele foi junto: companhia.'], ['sem', 'ele não foi.'], ['para', 'fui no lugar dele ou em favor dele: finalidade.'], ['por', 'ele foi o motivo da viagem.']]],
  ['O livro está ___ a mesa', [['sobre', 'em cima da mesa.'], ['sob', 'embaixo da mesa. Uma letra muda tudo.']]],
  ['Falei ___ a diretora', [['com', 'conversei com ela.'], ['sobre', 'ela foi o assunto.'], ['contra', 'critiquei a diretora.'], ['para', 'ela ouviu.'], ['perante', 'falei diante dela.']]],
  ['Uma caixa ___ presentes', [['de', 'os presentes estão nela, ou ela é própria para isso.'], ['para', 'ela vai guardar presentes: finalidade.'], ['sem', 'está vazia de presentes.'], ['com', 'há presentes dentro.']]],
  ['O jogo foi ___ as três horas', [['até', 'terminou às três: limite.'], ['após', 'começou depois das três.']]]
];
const preposicao = {
  id: 'preposicao', nome: 'Preposição',
  texto: `<h3>Comece aqui: o pedido no balcão</h3>
    ${linhas([['café <b>com</b> leite', 'há leite'], ['café <b>sem</b> leite', 'não há'], ['café <b>para</b> viagem', 'o destino dele']])}
    <p>O café é o mesmo. Uma palavrinha mudou o pedido inteiro. Ela é a <b>preposição</b>: liga duas palavras, e a segunda completa a primeira.</p>
    <h3>1. Quais são</h3>
    <div class="regra"><b>As de sempre:</b> a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás.</div>
    <p>Elas não mudam: não têm feminino nem plural. São as <b>essenciais</b>.</p>
    <p>Outras palavras, de outras classes, às vezes fazem esse trabalho: <b>durante</b> a aula, <b>exceto</b> domingo, <b>segundo</b> o jornal. São as <b>acidentais</b>.</p>
    <h3>2. A mesma preposição, várias ideias</h3>
    <p>Sozinha, <b>de</b> diz pouco. O sentido nasce do encontro das palavras:</p>
    ${tab(['Exemplo', 'Ideia'], [['mesa <b>de</b> madeira', 'do que é feita'], ['carro <b>de</b> Paula', 'de quem é'], ['voltei <b>de</b> Santos', 'origem'], ['tremia <b>de</b> frio', 'causa'], ['saí <b>com</b> meu tio', 'companhia'], ['cortei <b>com</b> a faca', 'instrumento'], ['estudo <b>para</b> aprender', 'finalidade'], ['falei <b>sobre</b> futebol', 'assunto']])}
    <h3>3. Sob ou sobre?</h3>
    ${linhas([['O gato está <b>sobre</b> a cama.', 'em cima'], ['O gato está <b>sob</b> a cama.', 'embaixo. Lembre de <b>sub</b>solo']])}
    <h3>4. Quando ela gruda</h3>
    ${tab(['Preposição', 'Gruda em', 'Vira'], [['a', 'o, os, onde', 'ao, aos, aonde'], ['de', 'o, ela, este, aquilo, aqui', 'do, dela, deste, daquilo, daqui'], ['em', 'a, ele, esse, um', 'na, nele, nesse, num'], ['por', 'o, a, os, as', 'pelo, pela, pelos, pelas']])}
    <p>Se nenhum som se perde (a + o = ao), é <b>combinação</b>. Se algo muda (de + o = do), é <b>contração</b>.</p>
    <h3>5. Quando ela não gruda</h3>
    ${linhas([['A mochila <b>dele</b> sumiu.', 'normal: de + ele'], ['Chegou a hora <b>de ele</b> sair.', 'quem vai sair? Ele. Na escrita formal, fica separado']])}
    <p>A regra: se a palavra depois do "de" é <b>quem faz a ação seguinte</b>, não grude. "Antes <b>de o</b> sol nascer": quem nasce é o sol.</p>
    <h3>6. Quando são várias palavras</h3>
    <p>Um grupo pode fazer o papel de preposição: <b>perto de, ao lado de, por causa de, em vez de, apesar de</b>. É a <b>locução prepositiva</b>. Quase sempre termina em preposição.</p>
    <h3>7. Dois pares que enganam</h3>
    ${tab(['Expressão', 'Sentido', 'Exemplo'], [['<b>ao encontro de</b>', 'a favor, na mesma direção', 'Sua ideia vem ao encontro da minha: concordamos.'], ['<b>de encontro a</b>', 'contra, choque', 'O carro foi de encontro ao muro.'], ['<b>em vez de</b>', 'no lugar de', 'Tomei chá em vez de café.'], ['<b>ao invés de</b>', 'ao contrário de', 'Ao invés de subir, desceu.']])}
    ${resumo('preposição liga, e a segunda palavra completa a primeira. Não muda, mas gruda: do, na, ao, pelo. O sentido vem do conjunto. Sobre: em cima; sob: embaixo. Não grude quando a palavra seguinte faz a ação: "hora de ele sair".')}`,
  banco: [
    [1, 'Em <b>bolo de cenoura</b>, qual palavra liga as outras duas?', 'de', [['bolo', 'É um nome: substantivo.'], ['cenoura', 'É um nome: substantivo.']], ['Bolo de quê? De cenoura.', 'O "de" liga, e cenoura completa bolo: preposição.']],
    [1, 'Qual frase diz que a chave está <b>embaixo</b> do tapete?', 'A chave está sob o tapete.', [['A chave está sobre o tapete.', 'Sobre é em cima.'], ['A chave está ante o tapete.', 'Ante é diante de, na frente.']], ['Sob: embaixo, como em subsolo.', 'Sobre: em cima.'], 'sob, subsolo: embaixo.'],
    ce(1, 'Em <b>nas ruas</b>, a palavra <b>nas</b> é a junção de <b>em</b> e <b>as</b>.', true, ['Em + as = nas.', 'Uma preposição grudada em um artigo.']),
    [2, 'Em qual frase o <b>com</b> indica <b>instrumento</b>?', 'Pintei a parede com o rolo.', [['Fui à feira com minha avó.', 'Ela foi junto: companhia.'], ['Ele dormiu com o irmão.', 'O irmão estava junto: companhia.']], ['Usei o quê para pintar? O rolo.', 'O que foi usado: instrumento.']],
    [2, 'Na escrita formal, como fica?', 'Saímos antes de o filme acabar.', [['Saímos antes do filme acabar.', 'Quem acaba é o filme: na escrita formal, o "de" fica separado.'], ['Saímos antes de filme acabar.', 'Faltou o artigo: o filme.']], ['Depois do "de", quem faz a ação de acabar? O filme.', 'Então não grude: <mark>de o</mark> filme.'], 'faz a ação depois? Não grude.'],
    ce(2, 'Em <b>A casa dela é grande</b>, o certo seria separar: <b>de ela</b>.', false, ['Ela não faz nenhuma ação depois: só mostra de quem é a casa.', 'Então gruda: dela.']),
    [2, 'Qual é a diferença entre <b>Falei com Ana</b> e <b>Falei sobre Ana</b>?', 'Na primeira, ela ouviu; na segunda, foi o assunto', [['Nenhuma', 'A preposição muda o sentido.'], ['Na primeira, ela foi o assunto; na segunda, ouviu', 'Está trocado.']], ['Com: ela participou da conversa.', 'Sobre: falou-se dela.']],
    [3, '"Sua proposta vai <b>de encontro</b> à nossa." O que isso quer dizer?', 'Que as propostas são contrárias', [['Que as propostas combinam', 'Isso seria "ao encontro da nossa".'], ['Que as propostas são iguais', 'Isso não é dito. De encontro indica choque.']], ['De encontro a: choque, oposição.', 'Ao encontro de: acordo.'], 'de encontro a, contra; ao encontro de, a favor.'],
    [3, 'Em qual opção o <b>de</b> traz a mesma ideia de <b>chorou de alegria</b>?', 'pulava de dor', [['anel de prata', 'Mostra do que é feito.'], ['chegou de Minas', 'Mostra a origem.'], ['casa de Júlia', 'Mostra de quem é.']], ['Chorou por quê? De alegria: causa.', 'Pulava por quê? De dor: causa.']],
    [3, 'Qual frase está certa?', 'Em vez de pão, comprei bolo.', [['Ao invés de pão, comprei bolo.', 'Pão e bolo não são contrários. Aqui a ideia é "no lugar de": em vez de.'], ['Em vez pão, comprei bolo.', 'Falta o "de".']], ['No lugar de pão: <mark>em vez de</mark>.', 'Ao invés de é só para contrários: "ao invés de subir, desceu".']]
  ],
  geradores: [sentido, junta],
  extra(el) { PT.troca(el, 'Troque a palavrinha', 'Toque em cada preposição e veja o sentido mudar.', TROCA_P); }
};

// ================= 15. CONJUNÇÃO =================
const LIGA = [
  ['Estudei bastante, ___ ainda tenho dúvidas.', 'mas', [['portanto', 'Portanto conclui. Aqui a segunda parte contraria a primeira.'], ['porque', 'As dúvidas são o que sobrou, e não o motivo de estudar.'], ['ou', 'Ou dá uma escolha.']], ['Quem estuda bastante devia ter menos dúvidas.', 'A segunda parte vai contra o esperado: <mark>mas</mark>.'], 1],
  ['Está chovendo, ___ leve o guarda-chuva.', 'portanto', [['mas', 'Mas mostra contraste. Aqui uma coisa leva à outra.'], ['embora', 'Embora mostra algo que não impede a outra ação.'], ['ou', 'Ou dá uma escolha.']], ['Chove. Conclusão: leve o guarda-chuva.', '<mark>Portanto</mark> conclui.'], 1],
  ['Você prefere suco ___ água?', 'ou', [['mas', 'Mas mostra contraste.'], ['logo', 'Logo conclui.'], ['porque', 'Porque mostra motivo.']], ['É uma escolha.', '<mark>Ou</mark> dá uma opção ou outra.'], 1],
  ['Lavei a louça ___ varri o chão.', 'e', [['embora', 'Embora mostra algo que não impede a outra ação, e pediria "varresse".'], ['ou', 'Lavei e varri: as duas coisas aconteceram.'], ['se', 'Se mostra condição.']], ['Uma ação somada à outra.', '<mark>E</mark> soma.'], 1],
  ['Faltei à aula ___ estava com febre.', 'porque', [['mas', 'Mas mostra contraste. A febre foi o motivo.'], ['portanto', 'Está ao contrário: a febre veio antes e foi o motivo.'], ['embora', 'Embora pediria "estivesse" e mostraria algo que não impediu.']], ['Por que faltei? Por causa da febre.', '<mark>Porque</mark> mostra o motivo.'], 1],
  ['___ estivesse cansado, ele ajudou.', 'Embora', [['Porque', 'O cansaço não foi o motivo de ajudar.'], ['Portanto', 'Portanto conclui algo já dito.'], ['Para que', 'Para que mostra finalidade.']], ['O cansaço podia impedir a ajuda, mas não impediu.', 'Essa ideia é a de <mark>embora</mark>.'], 2],
  ['___ chover, a festa será no salão.', 'Se', [['Embora', 'Embora mostra algo que não impede a ação.'], ['Mas', 'Mas não abre essa ideia de condição.'], ['Portanto', 'Portanto conclui algo já dito.']], ['A festa no salão depende da chuva.', 'Condição: <mark>se</mark>.'], 2],
  ['Falou baixo ___ o bebê não acordasse.', 'para que', [['porque', 'Porque mostraria o motivo, com outro verbo: "porque o bebê dormia".'], ['quando', 'Quando mostra tempo.'], ['portanto', 'Portanto conclui.']], ['Com que objetivo falou baixo?', 'Finalidade: <mark>para que</mark>.'], 2],
  ['___ o sinal tocou, todos saíram.', 'Assim que', [['Embora', 'Embora pediria "tocasse" e mostraria algo que não impediu.'], ['Para que', 'O sinal não tem saída como objetivo aqui.'], ['A menos que', 'Isso daria uma condição.']], ['Saíram quando? Logo que o sinal tocou.', 'Tempo: <mark>assim que</mark>.'], 2],
  ['Não comeu ___ bebeu nada.', 'nem', [['mas', 'Mas mostra contraste. Aqui as duas partes negam.'], ['ou', 'As duas coisas foram negadas: não é escolha.'], ['e nem', 'Nem já quer dizer "e não": o "e" sobra.']], ['Não comeu e não bebeu.', '"E não" cabe em uma palavra: <mark>nem</mark>.'], 2, 'nem = e não.'],
  ['___ os dias passavam, ele melhorava.', 'À medida que', [['À medida em que', 'Essa mistura não se usa. O certo é "à medida que".'], ['Na medida que', 'Essa mistura não se usa.'], ['Embora', 'Embora pediria "passassem" e mostraria oposição.']], ['As duas coisas andam juntas, aos poucos.', 'Proporção: <mark>à medida que</mark>.'], 3],
  ['Gritou ___ ficou rouco.', 'tanto que', [['para que', 'Ficar rouco não era o objetivo.'], ['embora', 'Embora mostra algo que não impediu.'], ['caso', 'Caso mostra condição.']], ['Ficar rouco foi o resultado de gritar muito.', 'Consequência: <mark>tanto que</mark>.'], 3],
  ['Irei à festa, ___ você também vá.', 'desde que', [['embora', 'A sua ida não é um obstáculo: é uma condição.'], ['porque', 'Porque pediria "vai": "porque você também vai".'], ['portanto', 'Portanto conclui.']], ['Só irei com uma condição: que você vá.', '<mark>Desde que</mark>, com esse sentido, equivale a "contanto que".'], 3],
  ['Fiz o bolo ___ a receita mandava.', 'conforme', [['embora', 'Não há obstáculo aqui.'], ['para que', 'Não é um objetivo.'], ['a menos que', 'Não é uma condição.']], ['Fiz do jeito que a receita mandava.', 'De acordo com: <mark>conforme</mark>.'], 3],
  ['O time jogou bem; perdeu, ___, nos pênaltis.', 'porém', [['portanto', 'Jogar bem não leva a perder: não é conclusão.'], ['ou', 'Não é uma escolha.'], ['por isso', 'Jogar bem não é a causa de perder.']], ['Jogou bem, e o resultado foi o contrário do esperado.', 'Contraste: <mark>porém</mark>, que também pode vir no meio da frase.'], 3]
].map(([f, ...r]) => [`O que completa a frase?<br>${f.replace('___', '<b>____</b>')}`, ...r]);
const NC = { som: 'Soma', con: 'Contraste', esc: 'Escolha', ccl: 'Conclusão', cau: 'Motivo', cnd: 'Condição', tem: 'Tempo', fin: 'Finalidade', cmp: 'Comparação' };
const IC = { som: 'junta uma coisa a outra.', con: 'a segunda parte vai contra o esperado.', esc: 'uma coisa ou outra.', ccl: 'a segunda parte é a conclusão.', cau: 'mostra por que algo acontece.', cnd: 'uma coisa depende da outra.', tem: 'mostra quando acontece.', fin: 'mostra o objetivo.', cmp: 'põe duas coisas lado a lado para comparar.' };
const TCON = [
  ['Abri a janela <b>e</b> respirei.', 'som', 'Duas ações somadas.', 1], ['Gosto de praia, <b>mas</b> não sei nadar.', 'con', 'Não se esperava isso de quem gosta de praia.', 1], ['Vá agora <b>ou</b> espere a chuva passar.', 'esc', 'São duas opções.', 1], ['Acabou a luz; <b>portanto</b>, vamos dormir.', 'ccl', 'Sem luz, a conclusão é dormir.', 1, ['cau']], ['<b>Quando</b> cheguei, a sopa estava pronta.', 'tem', 'Mostra o momento.', 1, ['cnd']],
  ['<b>Se</b> der tempo, passo aí.', 'cnd', 'Passar aí depende do tempo.', 2, ['tem']], ['Acendi a luz <b>para que</b> todos vissem.', 'fin', 'O objetivo era que todos vissem.', 2, ['cau']], ['Ela correu <b>porque</b> estava atrasada.', 'cau', 'O atraso foi o motivo.', 2], ['A casa é pequena; <b>porém</b>, é confortável.', 'con', 'A segunda parte vai contra o esperado.', 2], ['Ele dorme mais <b>do que</b> trabalha.', 'cmp', 'Compara dormir e trabalhar.', 2],
  ['<b>Como</b> chovia, ficamos em casa.', 'cau', 'Equivale a "porque chovia". Vem no começo da frase.', 3, ['tem']], ['Ela canta <b>como</b> um passarinho.', 'cmp', 'Compara o canto dela ao de um passarinho.', 3], ['<b>Caso</b> precise, me ligue.', 'cnd', 'Equivale a "se precisar".', 3, ['tem']], ['<b>Logo que</b> amanheceu, partimos.', 'tem', 'Equivale a "assim que". Não confunda com "logo", que conclui.', 3], ['Não só lavou, <b>mas também</b> passou a roupa.', 'som', 'As duas ações se somam. O "mas" sozinho é que contrasta.', 3]
];
const TROCA_C = [
  ['Ela estudou ___ passou na prova.', [['e', 'soma: uma coisa e depois a outra.'], ['por isso', 'conclusão: passar foi o resultado.'], ['até que', 'tempo: estudou até conseguir.']]],
  ['Ele é rico, ___ vive com pouco.', [['mas', 'contraste: não se esperava isso.'], ['e', 'soma os dois fatos, sem destacar o contraste.'], ['porque', 'motivo: enriqueceu justamente por gastar pouco.']]],
  ['Vou sair ___ a chuva parar.', [['quando', 'tempo: no momento em que parar.'], ['se', 'condição: só saio se isso acontecer.'], ['assim que', 'tempo: logo depois que parar.']]],
  ['Fico em casa ___ você vai ao mercado.', [['enquanto', 'as duas coisas ao mesmo tempo.'], ['porque', 'motivo: fico já que você vai.'], ['e', 'soma: cada um faz uma coisa.'], ['mas', 'contraste entre o que cada um faz.']]],
  ['Fale devagar ___ eu entenda.', [['para que', 'finalidade: o objetivo é eu entender.'], ['até que', 'tempo: continue assim até eu entender.'], ['mesmo que', 'algo que não impede: fale devagar ainda que eu já entenda.']]]
];
const conjuncao = {
  id: 'conjuncao', nome: 'Conjunção',
  texto: `<h3>Comece aqui: o mesmo jogo, três torcedores</h3>
    ${linhas([['O time jogou bem <b>e</b> perdeu.', 'só conta os dois fatos'], ['O time jogou bem, <b>mas</b> perdeu.', 'lamenta: não era o esperado'], ['O time perdeu <b>embora</b> tenha jogado bem.', 'jogar bem não bastou']])}
    <p>Os fatos são os mesmos. O que muda é a <b>ligação</b> entre eles. A palavra que liga frases, ou partes iguais de uma frase, é a <b>conjunção</b>. Ela não muda de forma.</p>
    <h3>1. Preposição ou conjunção?</h3>
    ${linhas([['pão <b>com</b> manteiga', 'manteiga completa pão: preposição'], ['pão <b>e</b> manteiga', 'dois itens iguais, lado a lado: conjunção'], ['Saí <b>porque</b> choveu.', 'liga duas ações: conjunção']])}
    <h3>2. As que põem lado a lado</h3>
    <p>São as <b>coordenativas</b>. Cada parte se sustenta sozinha:</p>
    ${tab(['Ideia', 'Conjunções', 'Nome técnico'], [['<b>soma</b>', 'e, nem, mas também', 'aditiva'], ['<b>contraste</b>', 'mas, porém, contudo, todavia, entretanto', 'adversativa'], ['<b>escolha</b>', 'ou, ora… ora, quer… quer', 'alternativa'], ['<b>conclusão</b>', 'logo, portanto, por isso', 'conclusiva'], ['<b>explicação</b>', 'porque, pois, que', 'explicativa']])}
    <h3>3. As que encaixam uma parte na outra</h3>
    <p>São as <b>subordinativas</b>. Uma parte depende da outra:</p>
    ${tab(['Ideia', 'Conjunções', 'Nome técnico'], [['<b>causa</b>', 'porque, como, já que, visto que', 'causal'], ['<b>condição</b>', 'se, caso, desde que', 'condicional'], ['<b>algo que não impede</b>', 'embora, ainda que, mesmo que', 'concessiva'], ['<b>tempo</b>', 'quando, assim que, logo que, antes que', 'temporal'], ['<b>finalidade</b>', 'para que, a fim de que', 'final'], ['<b>comparação</b>', 'como, do que, assim como', 'comparativa'], ['<b>de acordo com</b>', 'conforme, segundo, como', 'conformativa'], ['<b>proporção</b>', 'à medida que, quanto mais', 'proporcional'], ['<b>consequência</b>', 'tão… que, tanto que', 'consecutiva']])}
    <p>Há ainda <b>que</b> e <b>se</b> quando só fazem o encaixe, sem ideia própria: "Acho <b>que</b> vai chover", "Não sei <b>se</b> ele vem". São as <b>integrantes</b>.</p>
    <p>Não decore a tabela. Pergunte: <b>o que a segunda parte faz com a primeira?</b> Soma, contraria, explica, dá condição?</p>
    <h3>4. A mesma palavra, ideias diferentes</h3>
    ${linhas([['<b>Como</b> chovia, fiquei.', 'porque chovia: causa'], ['Canta <b>como</b> a mãe.', 'comparação'], ['Fiz <b>como</b> você pediu.', 'do jeito que: de acordo com'], ['<b>Desde que</b> você ajude, eu faço.', 'condição'], ['<b>Desde que</b> ela chegou, ele sorri.', 'tempo']])}
    <h3>5. "Mas" e "embora"</h3>
    <p>As duas mostram contraste, mas o verbo muda:</p>
    ${linhas([['Estava frio, <b>mas</b> saí.', 'estava'], ['<b>Embora estivesse</b> frio, saí.', 'estivesse']])}
    <h3>6. Quatro cuidados</h3>
    ${linhas([['<b>mas</b> ou <b>mais</b>', 'mas contrasta; mais é o contrário de menos'], ['não comeu <b>nem</b> bebeu', 'nem já é "e não": depois de outra negação, dispense o "e"'], ['<b>à medida que</b>', 'aos poucos, junto. "À medida em que" não se usa'], ['<b>na medida em que</b>', 'porque, já que: é outra expressão']])}
    <p>E <b>posto que</b>, na escrita formal, quer dizer "embora", e não "porque": "Cheguei cedo, posto que houvesse trânsito."</p>
    ${resumo('conjunção liga frases ou partes iguais e mostra a relação entre elas: soma, contraste, escolha, conclusão, causa, condição, tempo, finalidade. A mesma palavra pode ter ideias diferentes: leia a frase. Mas contrasta; mais soma. Nem é "e não".')}`,
  banco: [
    [1, 'Em <b>Queria viajar, mas estou sem dinheiro</b>, o <b>mas</b> mostra…', 'contraste', [['soma', 'A soma seria com "e".'], ['escolha', 'A escolha seria com "ou".'], ['motivo', 'O motivo seria com "porque".']], ['A vontade é uma; a situação é o contrário.', 'Mas contrasta.']],
    [1, 'Qual palavra completa? <b>Não fui trabalhar ____ era feriado.</b>', 'porque', [['mas', 'O feriado não contraria: é o motivo.'], ['ou', 'Não há escolha.'], ['embora', 'Embora mostra algo que não impediu.']], ['Por que não fui? Porque era feriado.', 'Motivo: porque.']],
    ce(1, 'Em <b>arroz e feijão</b>, a palavra <b>e</b> é uma conjunção.', true, ['Liga dois itens iguais, lado a lado.', 'Nenhum completa o outro: não é preposição.']),
    [2, 'Qual frase usa <b>mas</b> e <b>mais</b> do jeito certo?', 'Quero mais café, mas sem açúcar.', [['Quero mas café, mais sem açúcar.', 'Estão trocados.'], ['Quero mais café, mais sem açúcar.', 'A segunda parte contrasta: mas.']], ['Mais café: contrário de menos café.', 'Mas sem açúcar: contraste. Cabe "porém".'], 'cabe "porém"? É mas. Cabe "menos"? É mais.'],
    [2, 'Qual frase tem o mesmo sentido de <b>Estava cansada, mas foi à aula</b>?', 'Embora estivesse cansada, foi à aula.', [['Porque estava cansada, foi à aula.', 'O cansaço não foi o motivo de ir.'], ['Se estivesse cansada, iria à aula.', 'Isso é uma condição, e não um fato.'], ['Estava cansada, portanto foi à aula.', 'Ir à aula não é conclusão do cansaço.']], ['O cansaço podia impedir, mas não impediu.', 'Embora mostra isso. O verbo muda: estivesse.']],
    ce(2, 'Em <b>Como não havia pão, comi biscoito</b>, o <b>como</b> mostra comparação.', false, ['Troque: "<b>porque</b> não havia pão, comi biscoito".', 'Mostra a causa.', 'Comparação seria: "come como um passarinho".']),
    [2, 'Em <b>Saia agora, ou perderá o trem</b>, o que acontece se trocarmos <b>ou</b> por <b>e</b>?', 'O sentido vira o contrário', [['Nada muda', '"Saia agora e perderá o trem": sair passa a causar a perda.'], ['A frase fica só mais formal', 'Muda o sentido, e não o tom.']], ['Com ou: se não sair, perde.', 'Com e: se sair, perde.', 'A conjunção decide a relação.']],
    [3, 'Em qual frase <b>desde que</b> mostra <b>condição</b>?', 'Pode sair, desde que volte cedo.', [['Moro aqui desde que nasci.', 'Mostra a partir de quando: tempo.'], ['Desde que se mudou, não ligou mais.', 'Mostra a partir de quando: tempo.']], ['Troque por "contanto que": "pode sair, contanto que volte cedo".', 'Funciona: é condição.', 'Nas outras cabe "a partir do momento em que".']],
    [3, 'Qual é o jeito certo?', 'À medida que estudo, entendo melhor.', [['À medida em que estudo, entendo melhor.', 'Essa forma mistura duas expressões.'], ['Na medida que estudo, entendo melhor.', 'Essa forma mistura duas expressões.']], ['As duas coisas crescem juntas: à medida que.', 'Na medida em que existe, mas quer dizer "já que".']],
    [3, 'Em <b>Sei que você vem</b> e <b>O livro que você trouxe é bom</b>, os dois <b>que</b> são…', 'conjunção e pronome relativo, nessa ordem', [['duas conjunções', 'O segundo retoma livro: "o livro o qual você trouxe".'], ['dois pronomes relativos', 'O primeiro não retoma nenhum nome.'], ['pronome relativo e conjunção, nessa ordem', 'Está trocado.']], ['Faça o teste do "o qual".', 'Primeiro: não cabe. Só encaixa a frase: conjunção.', 'Segundo: cabe. Pronome relativo.']]
  ],
  geradores: [deLista(LIGA), deTipo(TCON, NC, IC, 'Que ideia a palavra destacada mostra?')],
  extra(el) { PT.troca(el, 'Troque a ligação', 'Os fatos são os mesmos. Toque em cada palavra e veja a relação mudar.', TROCA_C); }
};

// ================= VERBOS: CONJUGAÇÃO =================
// terminações na ordem: eu, tu, ele, nós, vós, eles · grupos: 0 = -ar, 1 = -er, 2 = -ir
const sep = s => s.split(' ');
const FIM = {
  pre: ['o as a amos ais am', 'o es e emos eis em', 'o es e imos is em'], per: ['ei aste ou amos astes aram', 'i este eu emos estes eram', 'i iste iu imos istes iram'],
  imp: ['ava avas ava ávamos áveis avam', 'ia ias ia íamos íeis iam', 'ia ias ia íamos íeis iam'], mqp: ['ara aras ara áramos áreis aram', 'era eras era êramos êreis eram', 'ira iras ira íramos íreis iram'],
  fut: ['arei arás ará aremos areis arão', 'erei erás erá eremos ereis erão', 'irei irás irá iremos ireis irão'], fup: ['aria arias aria aríamos aríeis ariam', 'eria erias eria eríamos eríeis eriam', 'iria irias iria iríamos iríeis iriam'],
  spr: ['e es e emos eis em', 'a as a amos ais am', 'a as a amos ais am'], sim: ['asse asses asse ássemos ásseis assem', 'esse esses esse êssemos êsseis essem', 'isse isses isse íssemos ísseis issem'], sfu: ['ar ares ar armos ardes arem', 'er eres er ermos erdes erem', 'ir ires ir irmos irdes irem']
};
const regular = (inf, comp) => { const g = ['ar', 'er', 'ir'].indexOf(inf.slice(-2)), rad = inf.slice(0, -2), v = { inf, rad, comp }; Object.keys(FIM).forEach(t => { v[t] = sep(FIM[t][g]).map(f => rad + f); }); return v; };
const irregular = (inf, rad, comp, t) => { const v = { inf, rad, comp }; Object.keys(t).forEach(k => { v[k] = sep(t[k]); }); return v; };
const REG = [regular('cantar', ''), regular('vender', ' bolo'), regular('partir', ' cedo')];
const IRR = [
  irregular('fazer', 'faz', ' o jantar', { pre: 'faço fazes faz fazemos fazeis fazem', per: 'fiz fizeste fez fizemos fizestes fizeram', fut: 'farei farás fará faremos fareis farão', spr: 'faça faças faça façamos façais façam', sfu: 'fizer fizeres fizer fizermos fizerdes fizerem' }),
  irregular('ter', 't', ' tempo', { pre: 'tenho tens tem temos tendes têm', per: 'tive tiveste teve tivemos tivestes tiveram', fut: 'terei terás terá teremos tereis terão', spr: 'tenha tenhas tenha tenhamos tenhais tenham', sfu: 'tiver tiveres tiver tivermos tiverdes tiverem' }),
  irregular('ver', 'v', ' o jogo', { pre: 'vejo vês vê vemos vedes veem', per: 'vi viste viu vimos vistes viram', fut: 'verei verás verá veremos vereis verão', spr: 'veja vejas veja vejamos vejais vejam', sfu: 'vir vires vir virmos virdes virem' }),
  irregular('vir', 'v', ' de ônibus', { pre: 'venho vens vem vimos vindes vêm', per: 'vim vieste veio viemos viestes vieram', fut: 'virei virás virá viremos vireis virão', spr: 'venha venhas venha venhamos venhais venham', sfu: 'vier vieres vier viermos vierdes vierem' }),
  irregular('pôr', 'p', ' a mesa', { pre: 'ponho pões põe pomos pondes põem', per: 'pus puseste pôs pusemos pusestes puseram', fut: 'porei porás porá poremos poreis porão', spr: 'ponha ponhas ponha ponhamos ponhais ponham', sfu: 'puser puseres puser pusermos puserdes puserem' }),
  irregular('trazer', 'traz', ' o pão', { pre: 'trago trazes traz trazemos trazeis trazem', per: 'trouxe trouxeste trouxe trouxemos trouxestes trouxeram', fut: 'trarei trarás trará traremos trareis trarão', spr: 'traga tragas traga tragamos tragais tragam', sfu: 'trouxer trouxeres trouxer trouxermos trouxerdes trouxerem' }),
  irregular('ir', '', ' à feira', { pre: 'vou vais vai vamos ides vão', per: 'fui foste foi fomos fostes foram', fut: 'irei irás irá iremos ireis irão', spr: 'vá vás vá vamos vades vão', sfu: 'for fores for formos fordes forem' })
];
// tempos da linha do tempo: k = tempo; x = lugar na linha (0 a 100); f = frase; d = o que mostra
const T_MQP = { k: 'mqp', nome: 'mais-que-perfeito', x: 8, f: 'Quando a festa começou, {s} já {v}.', d: 'aconteceu antes de outro fato passado.' };
const T_IMP = { k: 'imp', nome: 'imperfeito', x: 24, f: 'Antigamente, {s} {v} todo dia.', d: 'era costume, ou estava em andamento.' };
const T_PER = { k: 'per', nome: 'perfeito', x: 34, f: 'Ontem, {s} {v}.', d: 'aconteceu e acabou.' };
const T_PRE = { k: 'pre', nome: 'presente', x: 50, f: 'Hoje em dia, {s} {v}.', d: 'acontece agora ou é costume.' };
const T_FUP = { k: 'fup', nome: 'futuro do pretérito', x: 66, f: 'Se fosse possível, {s} {v}.', d: 'aconteceria, mas depende de uma condição.', talvez: 1 };
const T_FUT = { k: 'fut', nome: 'futuro do presente', x: 84, f: 'Amanhã, {s} {v}.', d: 'ainda vai acontecer.' };
const T_SPR = { k: 'spr', nome: 'subjuntivo: que…', x: 66, f: 'É bom que {s} {v}.', d: 'é um desejo ou uma possibilidade, e não um fato.', talvez: 1 };
const T_SFU = { k: 'sfu', nome: 'subjuntivo: quando…', x: 84, f: 'Quando {s} {v}, aviso você.', d: 'pode acontecer no futuro.', talvez: 1 };
const simples3 = (t, nome) => ({ ...t, nome });

// ================= 16. VERBO 1: PESSOA, TEMPO E MODO =================
const VREG = ['cantar', 'falar', 'trabalhar', 'cozinhar', 'estudar', 'vender', 'comer', 'correr', 'beber', 'dividir', 'partir', 'abrir'].map(x => regular(x, ''));
const SUJ = [['eu', 0], ['tu', 1], ['ela', 2], ['você', 2], ['o vizinho', 2], ['nós', 3], ['elas', 5], ['vocês', 5], ['os vizinhos', 5]];
const PESN = ['eu', 'tu', 'ele, ela ou você', 'nós', 'vós', 'eles, elas ou vocês'];
const quemFaz = nv => {
  const v = pick(VREG), t = nv === 1 ? 'pre' : nv === 2 ? 'fut' : 'per', [s, p] = pick(nv === 1 ? SUJ.filter(x => x[1] !== 1) : SUJ), certa = v[t][p];
  const er = embaralhar([0, 1, 2, 3, 5].filter(i => v[t][i] !== certa)).slice(0, 3).map(i => [v[t][i], `${Cap(v[t][i])} combina com "${PESN[i]}".`]);
  const abre = { pre: 'Todo domingo', fut: 'Amanhã', per: 'Ontem' }[t];
  return { nv, q: `Qual forma de ${b(v.inf)} completa a frase?<br>${abre}, ${s} <b>____</b>.`, certa, erradas: er, passos: [`Veja quem faz a ação: ${s}.`, `O final do verbo muda com a pessoa. Com "${s}": <mark>${certa}</mark>.`], mac: 'o final do verbo combina com quem faz a ação.' };
};
const NMOD = { ind: 'Indicativo', sub: 'Subjuntivo', imp: 'Imperativo' }, IMOD = { ind: 'apresenta algo como fato, certo.', sub: 'apresenta algo como dúvida, desejo ou possibilidade.', imp: 'pede, manda ou aconselha.' };
const TMOD = [
  ['A loja <b>abre</b> às nove.', 'ind', 'É um fato: a loja abre.', 1], ['<b>Feche</b> o portão, por favor.', 'imp', 'É um pedido.', 1], ['Tomara que <b>chova</b>.', 'sub', 'É um desejo.', 1], ['Ontem <b>choveu</b>.', 'ind', 'É um fato que já aconteceu.', 1], ['<b>Beba</b> bastante água.', 'imp', 'É um conselho.', 1], ['Talvez ele <b>venha</b>.', 'sub', 'É uma dúvida: talvez.', 1],
  ['Espero que você <b>goste</b>.', 'sub', 'É um desejo, depois de "espero que".', 2], ['Ela <b>voltará</b> amanhã.', 'ind', 'Quem fala dá como certo.', 2], ['Não <b>corram</b> na escada.', 'imp', 'É uma ordem para não fazer.', 2], ['Se eu <b>tivesse</b> tempo, iria.', 'sub', 'É uma suposição: eu não tenho tempo.', 2], ['Sei que ele <b>mora</b> aqui.', 'ind', 'Quem fala tem certeza: sei.', 2], ['Quando você <b>puder</b>, me ligue.', 'sub', 'É uma possibilidade no futuro.', 2],
  ['Duvido que ela <b>aceite</b>.', 'sub', 'É uma dúvida, depois de "duvido que".', 3], ['Acho que ele não <b>vem</b>.', 'ind', 'Depois de "acho que", o verbo fica como um fato para quem fala.', 3], ['<b>Tenha</b> calma.', 'imp', 'É um conselho dado a alguém.', 3], ['Embora <b>tenha</b> pressa, ele espera.', 'sub', 'A palavra "embora" pede o subjuntivo.', 3], ['<b>Vamos</b> cantar juntos, pessoal!', 'imp', 'É um convite: quem fala chama os outros.', 3], ['Nós <b>cantamos</b> todo sábado.', 'ind', 'É um costume, um fato.', 3]
];
const CENA_MODO = [
  [['fato', 'Você <b>fecha</b> a porta.', '<b>Indicativo</b>. Conto o que acontece.'], ['desejo', 'Quero que você <b>feche</b> a porta.', '<b>Subjuntivo</b>. A porta ainda não foi fechada: é a minha vontade.'], ['pedido', '<b>Feche</b> a porta.', '<b>Imperativo</b>. Falo direto com você. A forma é igual à do subjuntivo, mas o papel é outro.']],
  [['fato', 'Ana <b>vem</b> hoje.', '<b>Indicativo</b>. É certo para quem fala.'], ['dúvida', 'Talvez Ana <b>venha</b> hoje.', '<b>Subjuntivo</b>. A palavra "talvez" mostra a dúvida.'], ['pedido', 'Ana, <b>venha</b> hoje!', '<b>Imperativo</b>. Falo com a Ana e peço.']],
  [['fato', 'Eles <b>estudam</b> à noite.', '<b>Indicativo</b>. É um costume deles.'], ['possibilidade', 'Se eles <b>estudassem</b> à noite, teriam a tarde livre.', '<b>Subjuntivo</b>. É só uma suposição.'], ['conselho', '<b>Estudem</b> à noite.', '<b>Imperativo</b>. Aconselho vocês.']]
];
const verbo1 = {
  id: 'verbo1', nome: 'Verbo 1: pessoa, tempo e modo',
  texto: `<h3>Comece aqui: o recado cortado</h3>
    <p>Você recebe uma mensagem que diz só isto: "<b>Chegaremos</b>".</p>
    <p>É uma palavra só, mas você já sabe três coisas:</p>
    ${linhas([['<b>cheg</b>aremos', 'o que acontece: chegar'], ['chegare<b>mos</b>', 'quem: nós'], ['chega<b>re</b>mos', 'quando: ainda vai acontecer']])}
    <p>Nenhuma outra classe conta tanto. Essa palavra é o <b>verbo</b>.</p>
    <h3>1. O que o verbo mostra</h3>
    ${tab(['Mostra', 'Exemplo'], [['uma <b>ação</b>', 'O menino <b>correu</b>.'], ['um <b>estado</b>, como alguém está ou é', 'O menino <b>está</b> cansado.'], ['um <b>fenômeno da natureza</b>', '<b>Choveu</b> à tarde.']])}
    <p>O teste mais seguro é outro: <b>o verbo muda com a pessoa e com o tempo</b>. Eu corro, nós corremos, ontem eu corri. A palavra "corrida" também fala de ação, mas não faz isso: é um nome.</p>
    <h3>2. O nome do verbo</h3>
    <p>Para falar de um verbo, usamos a forma que termina em <b>r</b>: cantar, vender, partir. Ela se chama <b>infinitivo</b>. A vogal antes do r separa os verbos em três grupos, as <b>conjugações</b>:</p>
    ${tab(['Grupo', 'Termina em', 'Exemplos'], [['<b>1ª</b>', '-ar', 'cantar, falar, estudar'], ['<b>2ª</b>', '-er', 'vender, comer, correr'], ['<b>3ª</b>', '-ir', 'partir, abrir, dividir']])}
    <p>E <b>pôr</b>? Fica na 2ª, porque antigamente era "poer". O <b>e</b> ainda aparece: põ<b>e</b>, pus<b>e</b>ra.</p>
    <h3>3. As peças do verbo</h3>
    ${linhas([['<b>cant</b>-o, <b>cant</b>-amos, <b>cant</b>-aram', 'cant- é o radical: guarda o sentido'], ['cant-<b>o</b>, cant-<b>amos</b>, cant-<b>aram</b>', 'o final muda: mostra quem e quando']])}
    <p>Mudar o verbo em todas as suas formas é <b>conjugar</b>.</p>
    <h3>4. A pessoa: quem?</h3>
    ${tab(['Pessoa', 'Um só', 'Mais de um'], [['<b>1ª</b>: quem fala', 'eu canto', 'nós cantamos'], ['<b>2ª</b>: com quem se fala', 'tu cantas', 'vós cantais'], ['<b>3ª</b>: de quem se fala', 'ele, ela canta', 'eles, elas cantam']])}
    <p><b>Atenção a "você".</b> Você é a pessoa com quem eu falo, mas o verbo vai para a <b>3ª</b>: você cant<b>a</b>, vocês cant<b>am</b>. O "vós" quase não se usa hoje, mas aparece em textos antigos e religiosos.</p>
    <p>Como o final já mostra a pessoa, muitas vezes nem é preciso dizer "eu" ou "nós": "Cheguei cedo", "Voltamos tarde".</p>
    <h3>5. O tempo: quando?</h3>
    ${linhas([['Ontem eu <b>cantei</b>.', 'passado, que também se chama pretérito'], ['Hoje eu <b>canto</b>.', 'presente'], ['Amanhã eu <b>cantarei</b>.', 'futuro']])}
    <p>Alguns desses tempos se dividem em outros. É o assunto da próxima aula.</p>
    <h3>6. O modo: com que intenção?</h3>
    <p>Pense em uma porta aberta. Dá para falar dela de três jeitos:</p>
    ${tab(['Modo', 'Para quê', 'Exemplo'], [['<b>Indicativo</b>', 'contar um fato', 'Ele <b>fecha</b> a porta.'], ['<b>Subjuntivo</b>', 'dúvida, desejo, possibilidade', 'Quero que ele <b>feche</b> a porta.'], ['<b>Imperativo</b>', 'pedir, mandar, aconselhar', '<b>Feche</b> a porta.']])}
    ${resumo('verbo mostra ação, estado ou fenômeno, e muda com a pessoa e o tempo. O radical guarda o sentido; o final mostra quem e quando. São três grupos (-ar, -er, -ir), três pessoas, no singular e no plural, e três modos: indicativo conta, subjuntivo supõe ou deseja, imperativo pede.')}`,
  banco: [
    [1, 'Em <b>As crianças dormiram cedo</b>, qual palavra é o verbo?', 'dormiram', [['crianças', 'É o nome de quem fez a ação: substantivo.'], ['cedo', 'Mostra quando: advérbio.'], ['As', 'Apresenta crianças: artigo.']], ['O que elas fizeram? Dormiram.', 'Muda com a pessoa: eu dormi, elas dormiram.']],
    [1, 'Quem faz a ação em <b>Viajamos ontem</b>?', 'nós', [['eu', 'Seria "viajei".'], ['eles', 'Seria "viajaram".'], ['ela', 'Seria "viajou".']], ['Olhe o final: viaja<mark>mos</mark>.', 'O final -mos é de "nós".'], 'terminou em -mos? É nós.'],
    ce(1, 'Em <b>Você canta bem</b>, o verbo está na 3ª pessoa.', true, ['Você é a pessoa com quem se fala.', 'Mas o verbo usa a mesma forma de "ele": ele canta, você canta.', 'É a 3ª pessoa.']),
    [1, 'A que grupo pertence o verbo <b>beber</b>?', '2ª conjugação', [['1ª conjugação', 'A 1ª termina em -ar, como cantar.'], ['3ª conjugação', 'A 3ª termina em -ir, como partir.']], ['Olhe a vogal antes do r: beb<mark>er</mark>.', 'Verbo em -er: 2ª conjugação.']],
    [2, 'Em qual frase a palavra destacada é verbo?', 'Eu <b>almoço</b> ao meio-dia.', [['O <b>almoço</b> está pronto.', 'Há "o" antes: é o nome da refeição.'], ['A <b>corrida</b> foi longa.', 'Há "a" antes: é o nome da ação, e não muda com a pessoa.'], ['Gosto de <b>chuva</b>.', 'É o nome do fenômeno. O verbo seria chover.']], ['Troque a pessoa: eu almoço, nós almoçamos.', 'Mudou com a pessoa: é verbo.'], 'muda com eu, você e nós? É verbo.'],
    ce(2, 'Em <b>A sopa está fria</b>, a palavra <b>está</b> não é verbo, porque ninguém faz nenhuma ação.', false, ['O verbo também mostra estado.', 'E ele muda: a sopa está, as sopas estão, a sopa estava.', 'Está é verbo.']),
    [2, 'Qual é o radical de <b>vendemos, vendi, venderão</b>?', 'vend-', [['vender', 'Esse é o infinitivo. Em "vendi" não há "vender".'], ['ve-', 'O pedaço que se repete é maior: compare as três.'], ['-mos', 'Isso é final: mostra a pessoa.']], ['Procure o que não muda.', '<mark>vend</mark>emos, <mark>vend</mark>i, <mark>vend</mark>erão.']],
    [2, 'O pai diz: <b>Arrume o quarto.</b> Qual é o modo do verbo?', 'Imperativo', [['Indicativo', 'Contaria um fato: "Você arruma o quarto".'], ['Subjuntivo', 'Mostraria um desejo dentro de outra frase: "Quero que você arrume".']], ['Ele fala direto com alguém e manda fazer.', 'Ordem ou pedido: imperativo.']],
    [3, 'O verbo <b>compor</b> pertence a qual grupo?', '2ª conjugação', [['1ª conjugação', 'A 1ª tem a vogal a: cantar.'], ['3ª conjugação', 'A 3ª tem a vogal i: partir.'], ['A um quarto grupo, o dos verbos em -or', 'São três grupos. Pôr e seus derivados ficam na 2ª.']], ['Compor vem de pôr.', 'Pôr já foi "poer", e o e reaparece: ele compõ<mark>e</mark>.', 'Por isso: 2ª conjugação.']],
    [3, 'Qual par mostra primeiro um <b>fato</b> e depois uma <b>possibilidade</b>?', 'Ele viaja hoje. / Talvez ele viaje hoje.', [['Talvez ele viaje hoje. / Ele viaja hoje.', 'Está ao contrário: primeiro a possibilidade.'], ['Ele viaja hoje. / Ele viajou ontem.', 'Os dois são fatos: um no presente, outro no passado.'], ['Viaje hoje! / Ele viaja hoje.', 'O primeiro é um pedido.']], ['Viaj<mark>a</mark>: fato, indicativo.', 'Viaj<mark>e</mark>, com "talvez": possibilidade, subjuntivo.']]
  ],
  geradores: [quemFaz, deTipo(TMOD, NMOD, IMOD, 'Em que modo está o verbo destacado?')],
  extra(el) { PT.conjuga(el, 'Monte o verbo', 'Escolha o verbo, quem faz e quando. Veja o final mudar e o radical ficar parado.', REG, [simples3(T_PER, 'passado'), T_PRE, simples3(T_FUT, 'futuro')], 'pre'); }
};

// ================= 17. VERBO 2: TEMPOS DO INDICATIVO =================
const NT = { pre: 'Presente', per: 'Pretérito perfeito', imp: 'Pretérito imperfeito', mqp: 'Pretérito mais-que-perfeito', fut: 'Futuro do presente', fup: 'Futuro do pretérito' };
const IT = { pre: 'acontece agora ou é costume de hoje.', per: 'aconteceu e acabou.', imp: 'era costume no passado, ou estava em andamento.', mqp: 'aconteceu antes de outro fato passado.', fut: 'ainda vai acontecer.', fup: 'aconteceria, com uma condição, ou é um pedido gentil.' };
const TTEM = [
  ['Ela <b>trabalha</b> no centro.', 'pre', 'É assim hoje: um costume.', 1], ['Ontem eu <b>perdi</b> a chave.', 'per', 'Aconteceu uma vez e acabou.', 1], ['Amanhã nós <b>viajaremos</b>.', 'fut', 'Ainda vai acontecer.', 1], ['Quando criança, ele <b>brincava</b> na rua.', 'imp', 'Era um costume daquela época.', 1], ['O correio <b>passou</b> às dez.', 'per', 'Passou, e pronto: acabou.', 1], ['Eu <b>gosto</b> de café.', 'pre', 'Vale para hoje.', 1],
  ['Eu <b>dormia</b> quando o telefone tocou.', 'imp', 'Estava em andamento quando outra coisa aconteceu.', 2], ['Com mais tempo, eu <b>ajudaria</b>.', 'fup', 'Depende de uma condição: ter tempo.', 2], ['A Terra <b>gira</b> em torno do Sol.', 'pre', 'Vale sempre. O presente também serve para isso.', 2], ['As aulas <b>começarão</b> em fevereiro.', 'fut', 'O final -ão mostra o futuro.', 2], ['As aulas <b>começaram</b> em fevereiro.', 'per', 'O final -am mostra o passado.', 2, ['mqp']], ['Antes, o ônibus <b>custava</b> menos.', 'imp', 'Era assim durante um tempo.', 2],
  ['Quando cheguei, o trem já <b>partira</b>.', 'mqp', 'Primeiro o trem partiu, depois eu cheguei. É o mesmo que "tinha partido".', 3], ['Ele disse que <b>voltaria</b> logo.', 'fup', 'Era o futuro visto do passado: ele disse antes, e voltar viria depois.', 3], ['Ela contou que <b>estudara</b> na véspera.', 'mqp', 'Estudar veio antes de contar. É o mesmo que "tinha estudado".', 3], ['Você <b>poderia</b> me ajudar?', 'fup', 'Aqui ele deixa o pedido mais gentil.', 3], ['Enquanto eu <b>cozinhava</b>, ela lia.', 'imp', 'Duas ações em andamento ao mesmo tempo.', 3], ['Nós <b>saímos</b> ontem às oito.', 'per', 'A palavra "ontem" mostra que já acabou.', 3]
];
const CTX = {
  1: [['pre', 'Hoje em dia, {s} ____ todos os dias.', ['imp', 'fut', 'mqp']], ['fut', 'Amanhã, {s} ____.', ['per', 'imp', 'mqp']], ['per', 'Ontem, às oito em ponto, {s} ____.', ['fut', 'pre', 'fup']]],
  2: [['imp', 'Naquela época, {s} ____ todos os dias.', ['pre', 'fut']], ['fut', 'Na semana que vem, {s} ____.', ['per', 'imp', 'mqp']]],
  3: [['fup', 'Se tudo fosse diferente, hoje {s} ____ mais.', ['fut', 'per', 'pre']], ['imp', 'Antigamente, {s} ____ toda noite.', ['pre', 'fut']]]
};
const PISTA = { pre: 'A pista mostra um costume de hoje.', per: 'A pista mostra um momento que já acabou.', imp: 'A pista mostra um costume do passado.', fut: 'A pista mostra algo que ainda vai acontecer.', fup: 'A pista é a condição: "se tudo fosse diferente".' };
const qualTempo = nv => {
  const v = pick(VREG), [t, f, er] = pick(CTX[nv]), [s, p] = pick(SUJ.filter(x => x[1] !== 1)), certa = v[t][p];
  const outra = [3, 5, 0, 2].filter(i => i !== p && v[t][i] !== certa).slice(0, 1).map(i => [v[t][i], `O tempo está certo, mas ${v[t][i]} combina com "${PESN[i]}".`]);
  return { nv, q: `Qual forma de ${b(v.inf)} completa a frase?<br>${f.replace('{s}', s).replace('____', '<b>____</b>')}`, certa, erradas: er.filter(k => v[k][p] !== certa).map(k => [v[k][p], `${NT[k]}: ${IT[k]}`]).concat(outra), passos: [PISTA[t], `${NT[t]}: ${IT[t]}`, `Com "${s}": <mark>${certa}</mark>.`] };
};
const verbo2 = {
  id: 'verbo2', nome: 'Verbo 2: os tempos do indicativo',
  texto: `<h3>Comece aqui: a mesma cozinha, vários momentos</h3>
    ${linhas([['Minha avó <b>faz</b> pão.', 'faz até hoje'], ['Minha avó <b>fez</b> pão.', 'fez, acabou'], ['Minha avó <b>fazia</b> pão.', 'era costume dela'], ['Minha avó <b>fará</b> pão.', 'ainda vai fazer'], ['Minha avó <b>faria</b> pão.', 'mas algo faltou']])}
    <p>É a mesma avó e o mesmo pão. Só o tempo do verbo mudou, e a história ficou outra.</p>
    <h3>1. Os seis tempos do indicativo</h3>
    <p>O indicativo é o modo de contar fatos. O passado tem três tempos, e o futuro tem dois:</p>
    ${tab(['Tempo', 'Mostra', 'Cantar'], [['<b>Presente</b>', 'agora, costume, o que vale sempre', 'canto'], ['<b>Pretérito perfeito</b>', 'aconteceu e acabou', 'cantei'], ['<b>Pretérito imperfeito</b>', 'era costume, ou estava em andamento', 'cantava'], ['<b>Pretérito mais-que-perfeito</b>', 'antes de outro fato passado', 'cantara'], ['<b>Futuro do presente</b>', 'ainda vai acontecer', 'cantarei'], ['<b>Futuro do pretérito</b>', 'aconteceria, se…', 'cantaria']])}
    <p>Os nomes ajudam. <b>Pretérito</b> é passado. <b>Perfeito</b> quer dizer terminado, completo. <b>Imperfeito</b> é o que não aparece terminado.</p>
    <h3>2. Perfeito ou imperfeito?</h3>
    <p>Pense em uma foto e em um filme. O perfeito é a foto: um momento, pronto. O imperfeito é o filme: a cena está correndo.</p>
    ${linhas([['Eu <b>dormia</b>…', 'o filme: a ação está correndo'], ['…quando o telefone <b>tocou</b>.', 'a foto: aconteceu e pronto']])}
    <h3>3. O passado do passado</h3>
    ${linhas([['Quando cheguei, o trem já <b>partira</b>.', 'primeiro o trem partiu, depois eu cheguei'], ['Quando cheguei, o trem já <b>tinha partido</b>.', 'o mesmo sentido, do jeito que falamos hoje']])}
    <p>A forma "partira" aparece mais em livros. No dia a dia, usamos <b>tinha</b> ou <b>havia</b> mais o verbo em -do.</p>
    <h3>4. O futuro do pretérito</h3>
    <p>Ele tem três usos comuns:</p>
    ${linhas([['Se pudesse, <b>viajaria</b>.', 'depende de uma condição'], ['Ela disse que <b>viria</b>.', 'era futuro para quem estava no passado'], ['Você <b>poderia</b> me ajudar?', 'deixa o pedido mais gentil']])}
    <h3>5. O futuro que mais falamos</h3>
    <p>Na conversa, "cantarei" quase sempre vira "<b>vou cantar</b>". Os dois mostram futuro, e os dois são aceitos.</p>
    <h3>6. Cuidado: -am ou -ão?</h3>
    <p>É uma troca muito comum na escrita. A sílaba forte resolve:</p>
    ${linhas([['Ontem eles can<b>ta</b>r<b>am</b>.', 'a força está no ta: passado, com -am'], ['Amanhã eles canta<b>rão</b>.', 'a força está no fim: futuro, com -ão']])}
    <h3>7. "Tenho cantado" não é o mesmo que "cantei"</h3>
    ${linhas([['<b>Cantei</b> no coral.', 'aconteceu, acabou'], ['<b>Tenho cantado</b> no coral.', 'vem se repetindo até hoje']])}
    ${resumo('presente: agora ou costume. Perfeito: acabou. Imperfeito: era costume ou estava correndo. Mais-que-perfeito: antes de outro passado (partira, tinha partido). Futuro do presente: vai acontecer. Futuro do pretérito: aconteceria. Passado termina em -am; futuro, em -ão.')}`,
  banco: [
    [1, 'Qual frase fala de algo que <b>ainda vai</b> acontecer?', 'Ela pintará a sala.', [['Ela pintou a sala.', 'Já aconteceu e acabou.'], ['Ela pintava a sala.', 'É passado: estava em andamento ou era costume.'], ['Ela pinta a sala.', 'É presente.']], ['Olhe o final: pinta<mark>rá</mark>.', 'É futuro do presente.']],
    [1, 'Complete: <b>Ontem os meninos ____ tarde.</b>', 'chegaram', [['chegarão', 'O final -ão é de futuro: "amanhã chegarão".'], ['chegam', 'É presente.'], ['chegariam', 'Dependeria de uma condição.']], ['A pista é "ontem": passado.', 'No passado, o final é -am: chegar<mark>am</mark>.'], 'ontem, -am; amanhã, -ão.'],
    ce(1, 'Em <b>Eu jogava bola todo sábado</b>, o verbo mostra um costume do passado.', true, ['A pista é "todo sábado".', 'O final -ava mostra o imperfeito: era assim, por um tempo.']),
    [2, 'Em <b>Eu lia quando a luz acabou</b>, qual ação estava em andamento?', 'ler', [['acabar', 'A luz acabou de uma vez: é a "foto".'], ['as duas', 'Só uma aparece correndo.']], ['Lia: imperfeito, o filme correndo.', 'Acabou: perfeito, a foto que interrompe.']],
    [2, 'Qual frase traz um <b>pedido gentil</b>?', 'Você abriria a janela?', [['Você abriu a janela?', 'Pergunta se já aconteceu.'], ['Você abria a janela?', 'Pergunta sobre um costume do passado.'], ['Você abrirá a janela?', 'Pergunta sobre o futuro.']], ['O futuro do pretérito suaviza o pedido.', 'Abri<mark>ria</mark>: "você poderia abrir?".']],
    ce(2, 'Em <b>Tenho dormido mal</b>, a pessoa dormiu mal uma única vez.', false, ['"Tenho dormido" mostra algo que vem se repetindo.', 'Uma única vez seria "dormi mal".']),
    [2, 'Qual é a outra maneira de dizer <b>ela já saíra</b>?', 'ela já tinha saído', [['ela já sairá', 'Mudou o acento, mudou o tempo: sairá é futuro.'], ['ela já sairia', 'Sairia depende de uma condição.'], ['ela já saía', 'Saía mostra costume ou ação em andamento.']], ['Saíra é o passado do passado.', 'No dia a dia: <mark>tinha saído</mark>.']],
    [3, 'Em qual frase aparecem dois passados, um <b>antes</b> do outro?', 'Quando a visita chegou, eu já lavara a louça.', [['Quando a visita chega, eu lavo a louça.', 'Os dois verbos estão no presente.'], ['Enquanto a visita falava, eu lavava a louça.', 'As duas ações correm ao mesmo tempo.'], ['Quando a visita chegar, eu lavarei a louça.', 'As duas estão no futuro.']], ['Primeiro lavei; depois a visita chegou.', 'Lavara é o mesmo que "tinha lavado": mais-que-perfeito.']],
    [3, 'Em <b>Nós jantamos cedo</b>, o verbo está em que tempo?', 'Pode ser presente ou pretérito perfeito', [['Só pode ser presente', 'Também cabe: "Ontem nós jantamos cedo".'], ['Só pode ser pretérito perfeito', 'Também cabe: "Todo dia nós jantamos cedo".'], ['Pretérito imperfeito', 'Seria "jantávamos".']], ['Nos verbos em -ar, a forma com "nós" é igual nos dois tempos.', 'Quem decide é a pista: "ontem" ou "todo dia". Aqui não há pista.']],
    [3, 'Em <b>O jornal disse que choveria</b>, por que não se usou <b>choverá</b>?', 'Porque a chuva é futura em relação a um momento passado', [['Porque com certeza não choveu', 'A frase não diz se choveu ou não.'], ['Porque chover não tem futuro', 'Tem: "amanhã choverá".'], ['Porque a frase é um pedido', 'Ninguém pede nada aqui.']], ['O jornal disse: passado.', 'A chuva viria depois disso.', 'Futuro visto do passado: futuro do pretérito.']]
  ],
  geradores: [qualTempo, deTipo(TTEM, NT, IT, 'Em que tempo está o verbo destacado?')],
  extra(el) { PT.conjuga(el, 'Ande pela linha do tempo', 'Troque o tempo e veja onde a ação cai na linha.', REG, [T_MQP, T_IMP, T_PER, T_PRE, T_FUT, T_FUP], 'per'); }
};

// ================= 18. VERBO 3: SUBJUNTIVO E IMPERATIVO =================
// [frase, certa, [[errada, por quê]], passos, nível, para lembrar]
const comp = (l, abre = 'O que completa a frase?') => l.map(([f, ...r]) => [`${abre}<br>${f.replace('___', '<b>____</b>')}`, ...r]);
const SUBJ = comp([
  ['Quero que você ___ comigo. (cantar)', 'cante', [['canta', 'Canta conta um fato. Depois de "quero que" vem um desejo.'], ['cantar', 'Depois de "que você" o verbo muda.'], ['cantasse', 'Com "quero", no presente, o par é "cante". "Cantasse" iria com "queria".']], ['"Quero que" mostra desejo.', 'Subjuntivo presente: que você <mark>cante</mark>.'], 1],
  ['Tomara que não ___ amanhã. (chover)', 'chova', [['chove', 'Chove conta um fato.'], ['choveu', 'Choveu é passado.'], ['chover', 'Depois de "tomara que", o verbo muda.']], ['"Tomara que" mostra desejo.', 'Subjuntivo: <mark>chova</mark>.'], 1],
  ['Se eu ___ asas, voaria. (ter)', 'tivesse', [['tinha', 'Tinha conta como as coisas eram. Aqui é uma suposição.'], ['tiver', 'Tiver vai com o futuro: "se eu tiver, voarei".'], ['teria', 'Teria é o resultado, e não a condição.']], ['Não tenho asas: é imaginação.', 'O par é "se tivesse… voaria".'], 1],
  ['Talvez ela ___ hoje. (voltar)', 'volte', [['volta', 'Volta conta um fato. "Talvez" mostra dúvida.'], ['voltará', 'Voltará dá como certo.'], ['voltou', 'Voltou é passado.']], ['"Talvez" antes do verbo pede o subjuntivo.', 'Que ela <mark>volte</mark>.'], 1],
  ['Quando você ___ do trabalho, me avise. (chegar)', 'chegar', [['chega', 'Chega conta um costume. Aqui é algo que pode acontecer no futuro.'], ['chegue', 'Chegue vai com "que": "quero que você chegue".'], ['chegasse', 'Chegasse vai com "avisaria".']], ['"Quando", falando do futuro.', 'Subjuntivo futuro: quando você <mark>chegar</mark>.'], 1],
  ['Embora ___ tarde, ele saiu. (ser)', 'fosse', [['era', 'Embora pede o subjuntivo.'], ['é', 'Embora pede o subjuntivo.'], ['for', 'For vai com o futuro.']], ['"Embora" pede o subjuntivo.', 'Como "saiu" é passado: <mark>fosse</mark>.'], 2],
  ['Se nós ___ mais tempo, viajaríamos. (ter)', 'tivéssemos', [['tínhamos', 'É uma suposição: pede o subjuntivo.'], ['teríamos', 'Teríamos é o resultado, e não a condição.'], ['tivermos', 'Tivermos vai com "viajaremos".']], ['O resultado é "viajaríamos".', 'A condição combina: se <mark>tivéssemos</mark>.'], 2],
  ['Se ele ___ cedo, sairemos juntos. (chegar)', 'chegar', [['chegasse', 'Chegasse vai com "sairíamos".'], ['chegue', 'Chegue vai com "que", e não com "se".'], ['chegará', 'Depois de "se", com esse sentido, não se usa o futuro em -rá.']], ['O resultado é "sairemos": futuro.', 'A condição: se ele <mark>chegar</mark>.'], 2],
  ['É preciso que todos ___ a ficha. (assinar)', 'assinem', [['assinam', 'Assinam conta um fato. Aqui é uma necessidade.'], ['assinarem', 'Assinarem iria sem o "que": "é preciso todos assinarem".'], ['assinaram', 'Assinaram é passado.']], ['"É preciso que" pede o subjuntivo.', 'Que todos <mark>assinem</mark>.'], 2],
  ['Ela pediu que nós ___ em silêncio. (ficar)', 'ficássemos', [['ficamos', 'Ficamos conta um fato. Aqui é um pedido.'], ['ficaríamos', 'Depois de "pediu que" vem o subjuntivo.'], ['ficarmos', 'Ficarmos iria com "para": "pediu para ficarmos".']], ['"Pediu que" traz a vontade dela.', 'Como "pediu" é passado: <mark>ficássemos</mark>.'], 3],
  ['Procuro alguém que ___ dirigir. (saber)', 'saiba', [['sabe', 'Sabe serviria se eu já conhecesse a pessoa: "conheço alguém que sabe".'], ['saber', 'Depois de "que", o verbo muda.'], ['soubesse', 'Soubesse iria com "procurava".']], ['Ainda não sei quem é: é uma possibilidade.', 'Subjuntivo: alguém que <mark>saiba</mark>.'], 3],
  ['Duvido que eles ___ isso. (dizer)', 'digam', [['dizem', 'Dizem conta um fato. "Duvido" mostra dúvida.'], ['dirão', 'Dirão dá como certo.'], ['disserem', 'Disserem vai com "se" ou "quando".']], ['"Duvido que" pede o subjuntivo.', 'Eu digo, que eles <mark>digam</mark>.'], 3],
  ['Caso você ___ tempo, passe aqui. (ter)', 'tenha', [['tiver', 'Tiver vai com "se": "se você tiver tempo".'], ['tem', 'Tem conta um fato. "Caso" mostra possibilidade.'], ['terá', 'Terá dá como certo.']], ['"Caso" vai com o presente do subjuntivo.', 'Caso você <mark>tenha</mark>; se você tiver.'], 3, 'caso tenha, se tiver.']
]);
const IMPV = comp([
  ['___ a luz, por favor. (apagar)', 'Apague', [['Apaga', 'É a forma de "tu". Na escrita formal, com "você", muda.'], ['Apagar', 'É o infinitivo, o nome do verbo.'], ['Apagou', 'Conta um fato passado.']], ['Com "você", o imperativo vem do subjuntivo: que você apague.', '<mark>Apague</mark>.'], 1],
  ['___ com atenção. (ler)', 'Leia', [['Lê', 'É a forma de "tu". Com "você", na escrita formal, muda.'], ['Leu', 'Conta um fato passado.'], ['Lia', 'Conta um costume do passado.']], ['Que você leia.', '<mark>Leia</mark>.'], 1],
  ['Não ___ na grama. (pisar)', 'pise', [['pisa', 'Com "não", a forma vem sempre do subjuntivo.'], ['pisou', 'Conta um fato passado.'], ['pisava', 'Conta um costume do passado.']], ['Que você não pise.', 'Não <mark>pise</mark>.'], 1],
  ['___ o formulário inteiro. (preencher)', 'Preencha', [['Preenche', 'É a forma de "tu". Com "você", na escrita formal, muda.'], ['Preencheu', 'Conta um fato passado.'], ['Preenchia', 'Conta um costume do passado.']], ['Que você preencha.', '<mark>Preencha</mark>.'], 2],
  ['Não ___ a porta aberta. (deixar)', 'deixe', [['deixa', 'Com "não", a forma vem sempre do subjuntivo.'], ['deixou', 'Conta um fato passado.'], ['deixasse', 'Não serve para pedir direto.']], ['Que você não deixe.', 'Não <mark>deixe</mark>.'], 2],
  ['___ aqui um instante. (vir)', 'Venha', [['Vem', 'É a forma de "tu". Com "você", na escrita formal, muda.'], ['Vir', 'É o infinitivo.'], ['Veio', 'Conta um fato passado.']], ['Que você venha.', '<mark>Venha</mark>.'], 2],
  ['___ a mesa, por favor. (pôr)', 'Ponha', [['Põe', 'É a forma de "tu". Com "você", na escrita formal, muda.'], ['Pôs', 'Conta um fato passado.'], ['Puser', 'Vai com "se" ou "quando".']], ['Eu ponho, que você ponha.', '<mark>Ponha</mark>.'], 3],
  ['___ gentil com todos. (ser)', 'Seja', [['Seje', 'Essa forma não se usa. O certo é "seja".'], ['Sê', 'É a forma de "tu".'], ['É', 'Conta um fato.']], ['Que você seja.', '<mark>Seja</mark>.'], 3],
  ['___ a verdade. (dizer)', 'Diga', [['Diz', 'É a forma de "tu". Com "você", na escrita formal, muda.'], ['Disser', 'Vai com "se" ou "quando".'], ['Disse', 'Conta um fato passado.']], ['Eu digo, que você diga.', '<mark>Diga</mark>.'], 3]
], 'Trate a pessoa por <b>você</b>, na escrita formal. O que completa a frase?');
const verbo3 = {
  id: 'verbo3', nome: 'Verbo 3: subjuntivo e imperativo',
  texto: `<h3>Comece aqui: o bilhete na geladeira</h3>
    <p>"Filho, <b>compre</b> pão. Se <b>chover</b>, <b>leve</b> o guarda-chuva. Espero que você não se <b>esqueça</b>!"</p>
    <p>Nada disso aconteceu ainda. O bilhete não conta fatos: ele pede, supõe e deseja. Para isso existem dois modos: o <b>subjuntivo</b> e o <b>imperativo</b>.</p>
    <h3>1. Fato ou possibilidade?</h3>
    ${linhas([['Sei que ele <b>vem</b>.', 'dou como certo: indicativo'], ['Espero que ele <b>venha</b>.', 'é a minha vontade: subjuntivo'], ['Talvez ele <b>venha</b>.', 'não tenho certeza: subjuntivo']])}
    <p>O subjuntivo quase sempre vem <b>preso a outra parte da frase</b>: quero que, espero que, talvez, se, quando, embora.</p>
    <h3>2. Os três tempos do subjuntivo</h3>
    <p>Cada um tem uma palavra que ajuda a achar a forma:</p>
    ${tab(['Tempo', 'Palavra de apoio', 'Cantar, vender'], [['<b>Presente</b>', '<b>que</b>', 'que eu cant<b>e</b>, que eu vend<b>a</b>'], ['<b>Pretérito imperfeito</b>', '<b>se</b>', 'se eu canta<b>sse</b>, se eu vende<b>sse</b>'], ['<b>Futuro</b>', '<b>quando</b>', 'quando eu canta<b>r</b>, quando eu vende<b>r</b>']])}
    <p>No presente, a vogal do fim se inverte: verbo em -ar fica com <b>e</b> (cante); verbo em -er e -ir fica com <b>a</b> (venda, parta).</p>
    <h3>3. Os pares que andam juntos</h3>
    <p>As duas partes da frase precisam combinar:</p>
    ${linhas([['Se eu <b>pudesse</b>, eu <b>iria</b>.', '-sse com -ria: não posso, é imaginação'], ['Se eu <b>puder</b>, eu <b>irei</b>.', 'futuro com futuro: ainda é possível'], ['Quero que você <b>venha</b>.', 'presente com presente'], ['Queria que você <b>viesse</b>.', 'passado com passado']])}
    <p>Por isso não combina dizer "se eu poderia, eu iria": o <b>-ria</b> fica na parte do resultado, e não na do "se".</p>
    <h3>4. "Caso" e "se"</h3>
    ${linhas([['<b>Se</b> você <b>tiver</b> tempo…', 'com "se": tiver'], ['<b>Caso</b> você <b>tenha</b> tempo…', 'com "caso": tenha']])}
    <h3>5. O imperativo: pedir, mandar, aconselhar</h3>
    <p>Ele fala direto com alguém. Por isso não existe imperativo para "eu".</p>
    ${tab(['Com quem falo', 'Faça', 'Não faça'], [['<b>tu</b>', 'canta', 'não cantes'], ['<b>você</b>', 'cante', 'não cante'], ['<b>nós</b>', 'cantemos', 'não cantemos'], ['<b>vós</b>', 'cantai', 'não canteis'], ['<b>vocês</b>', 'cantem', 'não cantem']])}
    <p>De onde vêm essas formas?</p>
    ${linhas([['tu cantas: <b>canta</b> tu', 'tu e vós: presente do indicativo, sem o s final'], ['que você cante: <b>cante</b>', 'você, nós e vocês: iguais ao subjuntivo'], ['que tu não cantes: <b>não cantes</b>', 'com "não": tudo igual ao subjuntivo']])}
    <p>Só o verbo <b>ser</b> foge: <b>sê</b> tu, <b>sede</b> vós.</p>
    <h3>6. "Fala" ou "fale"?</h3>
    <p>Na conversa, em boa parte do Brasil se diz "<b>fala</b> mais alto", mesmo tratando a pessoa por "você". É o uso do dia a dia. Na <b>escrita formal</b>, a regra tradicional pede: com você, <b>fale</b>; com tu, <b>fala</b>.</p>
    <h3>7. Cuidado com "seje" e "esteje"</h3>
    <p>Essas formas não se usam. O certo é <b>seja</b> e <b>esteja</b>: "Seja bem-vindo", "Espero que esteja bem".</p>
    ${resumo('subjuntivo é o modo da dúvida, do desejo e da possibilidade: que eu cante, se eu cantasse, quando eu cantar. Combine os pares: se pudesse, iria; se puder, irei. Imperativo pede e aconselha: com você, cante; com não, sempre a forma do subjuntivo.')}`,
  banco: [
    [1, 'Qual frase mostra um <b>desejo</b>?', 'Espero que o ônibus chegue logo.', [['O ônibus chega às sete.', 'Conta um fato.'], ['O ônibus chegou.', 'Conta um fato passado.'], ['O ônibus chegará às sete.', 'Dá como certo que vai chegar.']], ['"Espero que" mostra a vontade de quem fala.', 'O verbo muda: chega vira <mark>chegue</mark>.']],
    [1, 'Qual frase dá um <b>conselho</b>?', 'Descanse um pouco.', [['Ele descansa um pouco.', 'Conta um fato.'], ['Ele descansou um pouco.', 'Conta um fato passado.'], ['Talvez ele descanse um pouco.', 'Mostra dúvida.']], ['Fala direto com alguém e aconselha.', 'Imperativo: descanse.']],
    ce(1, 'Não existe imperativo para <b>eu</b>.', true, ['O imperativo fala com outra pessoa: peço, mando, aconselho.', 'Por isso ele não tem a forma de "eu".']),
    [2, 'Qual frase está certa?', 'Se eu ganhasse na loteria, compraria uma casa.', [['Se eu ganharia na loteria, compraria uma casa.', 'O -ria fica só no resultado. Depois de "se": ganhasse.'], ['Se eu ganhasse na loteria, comprarei uma casa.', 'Ganhasse combina com compraria.'], ['Se eu ganhava na loteria, comprarei uma casa.', 'As duas partes não combinam.']], ['A parte do "se" leva -sse: ganhasse.', 'A do resultado leva -ria: compraria.'], 'se eu -sse, eu -ria.'],
    [2, 'Passe para o negativo, tratando por <b>tu</b>: <b>Canta mais alto.</b>', 'Não cantes mais alto.', [['Não canta mais alto.', 'Na escrita formal, com "não", a forma vem do subjuntivo.'], ['Não cantas mais alto.', 'Isso conta um fato: "tu não cantas".'], ['Não cantai mais alto.', 'Cantai é de "vós", e só sem o "não".']], ['Com "não", tudo vem do subjuntivo.', 'Que tu não cantes: não <mark>cantes</mark>.']],
    ce(2, 'O certo é <b>Espero que você seje feliz</b>.', false, ['A forma "seje" não se usa.', 'O certo: espero que você <mark>seja</mark> feliz.', 'O mesmo vale para "esteja".'], 'seja e esteja, sempre com a.'),
    [2, 'Qual é a diferença entre <b>Se ele vier, eu fico</b> e <b>Se ele viesse, eu ficaria</b>?', 'Na primeira é possível que ele venha; na segunda é mais uma suposição', [['Nenhuma: as duas dizem o mesmo', 'O tempo do verbo muda a chance de acontecer.'], ['Na primeira ele já veio; na segunda, não', 'Na primeira ele ainda não veio.'], ['Na primeira é uma ordem; na segunda, um pedido', 'Nenhuma das duas pede nada.']], ['Vier e fico: algo aberto, que pode acontecer.', 'Viesse e ficaria: imaginação, algo pouco provável.']],
    [3, 'Em qual frase <b>cantar</b> está no futuro do subjuntivo?', 'Quando ela cantar, preste atenção.', [['Ela gosta de cantar.', 'É o infinitivo, o nome da ação.'], ['Cantar faz bem.', 'É o infinitivo, usado como nome.'], ['Ela vai cantar agora.', 'É o infinitivo, junto de "vai".']], ['Troque por fazer, que muda: "quando ela <mark>fizer</mark>".', 'Nas outras ficaria "fazer": gosta de fazer, fazer faz bem, vai fazer.'], 'troque por fazer: se der "fizer", é futuro do subjuntivo.'],
    [3, 'Qual frase mistura <b>tu</b> e <b>você</b>, segundo a regra da escrita formal?', 'Você está cansado; descansa um pouco.', [['Você está cansado; descanse um pouco.', 'Você e descanse combinam.'], ['Tu estás cansado; descansa um pouco.', 'Tu e descansa combinam.'], ['Vocês estão cansados; descansem um pouco.', 'Vocês e descansem combinam.']], ['Descansa é o imperativo de "tu".', 'Com "você", na escrita formal: descanse. Na conversa, essa mistura é muito comum.']],
    [3, 'Complete: <b>Ela queria que nós ____ mais cedo.</b>', 'saíssemos', [['saímos', 'Conta um fato, e aqui é um desejo.'], ['saiamos', 'Vai com "quer": "ela quer que nós saiamos".'], ['sairíamos', 'Depois de "queria que" vem o subjuntivo.']], ['Queria: passado.', 'O par é o imperfeito do subjuntivo: <mark>saíssemos</mark>.'], 'quer que saiamos; queria que saíssemos.']
  ],
  geradores: [deLista(SUBJ), deLista(IMPV)],
  extra(el) { PT.cena(el, 'Um fato, três intenções', 'Toque em cada intenção e veja o verbo mudar.', CENA_MODO); }
};

// ================= 19. VERBO 4: INFINITIVO, GERÚNDIO E PARTICÍPIO =================
const NFN = { inf: 'Infinitivo', ger: 'Gerúndio', par: 'Particípio' }, IFN = { inf: 'é o nome do verbo, com final -r.', ger: 'mostra a ação em andamento, com final -ndo.', par: 'mostra a ação já feita, quase sempre com final -do.' };
const TFN = [
  ['Preciso <b>dormir</b>.', 'inf', 'Termina em -r: é o nome da ação.', 1], ['Ela está <b>lendo</b>.', 'ger', 'Termina em -ndo: a ação está acontecendo.', 1], ['A porta foi <b>fechada</b>.', 'par', 'Termina em -da: a ação já foi feita.', 1], ['Saiu <b>correndo</b>.', 'ger', 'Termina em -ndo.', 1], ['Quero <b>viajar</b>.', 'inf', 'Termina em -r.', 1], ['Eu tinha <b>almoçado</b>.', 'par', 'Termina em -do: a ação já tinha acontecido.', 1],
  ['<b>Nadar</b> faz bem.', 'inf', 'Aqui o verbo vale por um nome: a natação.', 2], ['O bolo está <b>feito</b>.', 'par', 'É o particípio de fazer. Não termina em -do, mas mostra algo pronto.', 2], ['Vi um gato <b>dormindo</b>.', 'ger', 'Termina em -ndo: a ação estava em andamento.', 2], ['Roupa <b>lavada</b> seca rápido.', 'par', 'A ação já foi feita, e a palavra diz como está a roupa.', 2], ['É hora de <b>pôr</b> a mesa.', 'inf', 'É o nome do verbo pôr.', 2], ['A noite vem <b>chegando</b>.', 'ger', 'Termina em -ndo: acontece aos poucos.', 2],
  ['Ela já tinha <b>visto</b> o filme.', 'par', 'É o particípio de ver.', 3], ['Fez tudo para nós <b>ganharmos</b>.', 'inf', 'É o infinitivo que muda com a pessoa: ganhar, com "nós".', 3], ['<b>Chegando</b> do trabalho, descansou.', 'ger', 'Termina em -ndo. Aqui mostra quando.', 3], ['Ele tinha <b>vindo</b> de ônibus.', 'par', 'É o particípio de vir. É igual ao gerúndio, mas depois de "tinha" vem particípio: "tinha chegado".', 3], ['Ele vinha <b>vindo</b> devagar.', 'ger', 'Depois de "vinha", a ação está em andamento: "vinha andando".', 3], ['O recado foi <b>escrito</b> à mão.', 'par', 'É o particípio de escrever.', 3]
];
const DUPLO = comp([
  ['Eu já tinha ___ a carta. (abrir)', 'aberto', [['abrido', 'Abrir só tem um particípio: aberto.'], ['abrindo', 'É gerúndio. Depois de "tinha" vem o particípio.'], ['abrir', 'É infinitivo.']], ['Abrir tem um só particípio.', 'Tinha <mark>aberto</mark>, foi aberto.'], 1],
  ['Ela tinha ___ um bilhete. (escrever)', 'escrito', [['escrevido', 'Escrever só tem um particípio: escrito.'], ['escrevendo', 'É gerúndio. Depois de "tinha" vem o particípio.'], ['escreveu', 'Conta um fato passado, sem o "tinha".']], ['Escrever tem um só particípio.', 'Tinha <mark>escrito</mark>.'], 1],
  ['O almoço já foi ___. (fazer)', 'feito', [['fazido', 'Fazer só tem um particípio: feito.'], ['fazendo', 'É gerúndio. Depois de "foi" vem o particípio.'], ['fez', 'Conta um fato, sem o "foi".']], ['Fazer tem um só particípio.', 'Foi <mark>feito</mark>, tinha feito.'], 1],
  ['O trem já tinha ___. (chegar)', 'chegado', [['chego', 'Chego é de "eu chego". O particípio é só chegado.'], ['chegando', 'É gerúndio.'], ['chegou', 'Conta um fato, sem o "tinha".']], ['Chegar só tem a forma em -do.', 'Tinha <mark>chegado</mark>.'], 1, 'tinha chegado. "Tinha chego" não se usa.'],
  ['Ela tinha ___ o bolo. (trazer)', 'trazido', [['trago', 'Trago é de "eu trago". O particípio é só trazido.'], ['trouxe', 'Conta um fato, sem o "tinha".'], ['trazendo', 'É gerúndio.']], ['Trazer só tem a forma em -do.', 'Tinha <mark>trazido</mark>.'], 2],
  ['A luz foi ___ às seis. (acender)', 'acesa', [['acendida', 'Com "foi", o recomendado é a forma curta.'], ['acendeu', 'Conta um fato, sem o "foi".'], ['acendendo', 'É gerúndio.']], ['Acender tem duas formas: acendido e aceso.', 'Com ser e estar, a curta: foi <mark>acesa</mark>.'], 2, 'ter e haver, a longa; ser e estar, a curta.'],
  ['Alguém tinha ___ a luz. (acender)', 'acendido', [['aceso', 'Com "tinha", o recomendado é a forma longa.'], ['acendeu', 'Conta um fato, sem o "tinha".'], ['acendendo', 'É gerúndio.']], ['Acender tem duas formas: acendido e aceso.', 'Com ter e haver, a longa: tinha <mark>acendido</mark>.'], 2, 'ter e haver, a longa; ser e estar, a curta.'],
  ['O pacote foi ___ ontem. (entregar)', 'entregue', [['entregado', 'Com "foi", o recomendado é a forma curta.'], ['entregou', 'Conta um fato, sem o "foi".'], ['entregando', 'É gerúndio.']], ['Entregar tem duas formas: entregado e entregue.', 'Com ser e estar, a curta: foi <mark>entregue</mark>.'], 2],
  ['O carteiro já havia ___ o pacote. (entregar)', 'entregado', [['entregue', 'Com "havia", o recomendado é a forma longa.'], ['entregou', 'Conta um fato, sem o "havia".'], ['entregando', 'É gerúndio.']], ['Entregar tem duas formas: entregado e entregue.', 'Com ter e haver, a longa: havia <mark>entregado</mark>.'], 3],
  ['O texto está ___ em azul. (imprimir)', 'impresso', [['imprimido', 'Com "está", o recomendado é a forma curta.'], ['imprimiu', 'Conta um fato, sem o "está".'], ['imprimir', 'É infinitivo.']], ['Imprimir tem duas formas: imprimido e impresso.', 'Com ser e estar, a curta: está <mark>impresso</mark>.'], 3],
  ['Ela tinha ___ dez cópias. (imprimir)', 'imprimido', [['impresso', 'Com "tinha", o recomendado é a forma longa.'], ['imprimiu', 'Conta um fato, sem o "tinha".'], ['imprimindo', 'É gerúndio.']], ['Imprimir tem duas formas: imprimido e impresso.', 'Com ter e haver, a longa: tinha <mark>imprimido</mark>.'], 3],
  ['O jogo foi ___ por causa da chuva. (suspender)', 'suspenso', [['suspendido', 'Com "foi", o recomendado é a forma curta.'], ['suspendeu', 'Conta um fato, sem o "foi".'], ['suspendendo', 'É gerúndio.']], ['Suspender tem duas formas: suspendido e suspenso.', 'Com ser e estar, a curta: foi <mark>suspenso</mark>.'], 3]
]);
const verbo4 = {
  id: 'verbo4', nome: 'Verbo 4: infinitivo, gerúndio e particípio',
  texto: `<h3>Comece aqui: três fotos do mesmo bolo</h3>
    ${linhas([['Vou <b>assar</b> o bolo.', 'a ação, só pelo nome'], ['O bolo está <b>assando</b>.', 'a ação está acontecendo'], ['O bolo está <b>assado</b>.', 'a ação terminou: ficou o resultado']])}
    <p>Essas três formas não dizem sozinhas <b>quem</b> nem <b>quando</b>. "Assando": quem? Ontem? Hoje? Falta outra palavra para contar. Elas se chamam <b>formas nominais</b>, porque às vezes fazem o papel de um nome.</p>
    ${tab(['Forma', 'Final', 'Mostra'], [['<b>Infinitivo</b>', '-r', 'o nome da ação: assar'], ['<b>Gerúndio</b>', '-ndo', 'em andamento: assando'], ['<b>Particípio</b>', '-do (quase sempre)', 'já feito: assado']])}
    <h3>1. Quando fazem papel de nome</h3>
    ${linhas([['<b>Nadar</b> faz bem.', 'como "a natação": vale por um substantivo'], ['roupa <b>lavada</b>', 'diz como está a roupa: vale por um adjetivo'], ['Saiu <b>correndo</b>.', 'mostra como saiu: vale por um advérbio']])}
    <h3>2. Dois verbos trabalhando juntos</h3>
    <p>Muitas vezes, dois verbos valem por um. O primeiro ajuda e muda com a pessoa. O segundo guarda o sentido e fica em uma dessas três formas:</p>
    ${linhas([['Eu <b>vou viajar</b>. Nós <b>vamos viajar</b>.', 'vou, vamos: o auxiliar muda'], ['Ela <b>está dormindo</b>.', 'auxiliar + gerúndio'], ['Eles <b>tinham saído</b>.', 'auxiliar + particípio']])}
    <p>Esse conjunto é a <b>locução verbal</b>. O verbo que ajuda é o <b>auxiliar</b>; o que guarda o sentido é o <b>principal</b>.</p>
    <p>Por isso se diz "ele vai <b>vir</b>", e não "ele vai vim": depois de "vai" vem o infinitivo. "Vim" é de "eu vim ontem".</p>
    <h3>3. O infinitivo que muda</h3>
    <p>O infinitivo também pode mostrar a pessoa. É o <b>infinitivo pessoal</b>:</p>
    ${linhas([['É hora de <b>sair</b>.', 'vale para qualquer um: impessoal'], ['É hora de nós <b>sairmos</b>.', 'aparece quem: nós'], ['Trouxe pão para eles <b>comerem</b>.', 'aparece quem: eles']])}
    <p>Na locução, porém, o segundo verbo não muda: "eles <b>vão sair</b>", e não "vão saírem".</p>
    <h3>4. Particípios que não terminam em -do</h3>
    ${tab(['Verbo', 'Particípio'], [['abrir, cobrir', '<b>aberto, coberto</b>'], ['dizer, fazer', '<b>dito, feito</b>'], ['escrever, ver', '<b>escrito, visto</b>'], ['pôr, vir', '<b>posto, vindo</b>']])}
    <p>Esses só têm uma forma. "Abrido" e "escrevido" não se usam.</p>
    <h3>5. Verbos com dois particípios</h3>
    <p>Alguns têm uma forma longa e uma curta. O verbo que vem antes ajuda a escolher:</p>
    ${tab(['Verbo', 'Com ter e haver', 'Com ser e estar'], [['acender', 'tinha acend<b>ido</b>', 'foi <b>aceso</b>'], ['entregar', 'tinha entreg<b>ado</b>', 'foi <b>entregue</b>'], ['imprimir', 'tinha imprim<b>ido</b>', 'foi <b>impresso</b>'], ['suspender', 'tinha suspend<b>ido</b>', 'foi <b>suspenso</b>']])}
    <p>É a escolha recomendada, mas não é rígida em todos os verbos. Com <b>ganhar, gastar</b> e <b>pagar</b>, a forma curta é a preferida hoje em qualquer caso: tinha <b>ganho</b>, tinha <b>gasto</b>, tinha <b>pago</b>.</p>
    <h3>6. "Tinha chego"?</h3>
    <p>Não. <b>Chegar</b> e <b>trazer</b> só têm a forma em -do: tinha <b>chegado</b>, tinha <b>trazido</b>. "Chego" e "trago" são do presente: eu chego, eu trago.</p>
    <h3>7. O gerúndio e o exagero</h3>
    ${linhas([['<b>Estou enviando</b> o arquivo.', 'certo: acontece agora'], ['Vou <b>estar enviando</b> o arquivo.', 'exagero: basta "vou enviar"']])}
    <p>O gerúndio não é errado. O que se evita é usá-lo para uma ação simples, que não vai se estender.</p>
    ${resumo('infinitivo (-r) dá nome à ação; gerúndio (-ndo) mostra andamento; particípio (-do) mostra o que já foi feito. Na locução, o primeiro verbo muda e o segundo fica parado: vai vir, vão sair. Com dois particípios: ter e haver, a longa; ser e estar, a curta. Tinha chegado, tinha trazido.')}`,
  banco: [
    [1, 'Qual palavra mostra uma ação <b>em andamento</b>?', 'pintando', [['pintar', 'É o nome da ação: infinitivo.'], ['pintado', 'Mostra a ação já feita: particípio.'], ['pintor', 'É o nome de quem pinta: substantivo.']], ['Procure o final -ndo.', 'Pinta<mark>ndo</mark>: gerúndio.']],
    [1, 'Em <b>Nós vamos comprar pão</b>, quais palavras formam a locução verbal?', 'vamos comprar', [['nós vamos', 'Nós é pronome: mostra quem.'], ['comprar pão', 'Pão é nome: substantivo.'], ['nós comprar', 'Nós não é verbo.']], ['Vamos: auxiliar, muda com a pessoa.', 'Comprar: principal, guarda o sentido.']],
    ce(1, 'O certo é <b>Ela vai vim amanhã</b>.', false, ['Depois de "vai" vem o infinitivo: vai comer, vai sair.', 'O infinitivo é vir: ela vai <mark>vir</mark>.', '"Vim" é de "eu vim ontem".'], 'vai vir, como vai sair.'),
    [2, 'Em <b>Cantar alegra a casa</b>, a palavra <b>cantar</b> faz papel de…', 'nome, como "o canto"', [['qualidade, como "alegre"', 'Ela não diz como é algo.'], ['pedido, como "cante"', 'Ninguém está pedindo nada.'], ['tempo, como "ontem"', 'Ela não mostra quando.']], ['O que alegra a casa? Cantar.', 'Troque: "o canto alegra a casa". Vale por um nome.']],
    [2, 'Qual frase está certa?', 'Eles vão viajar cedo.', [['Eles vão viajarem cedo.', 'Na locução, só o primeiro verbo muda.'], ['Eles vai viajarem cedo.', 'Quem muda é o auxiliar: vão.'], ['Eles vão viajando cedo amanhã.', 'Para o futuro simples, o segundo verbo fica no infinitivo.']], ['O auxiliar já mostra "eles": <mark>vão</mark>.', 'O principal fica parado: viajar.']],
    ce(2, 'O particípio de <b>pôr</b> é <b>posto</b>.', true, ['A mesa foi posta, o livro foi posto.', 'Os derivados seguem: compor, composto; propor, proposto.']),
    [2, 'Qual é a melhor forma para uma mensagem simples de trabalho?', 'Vou enviar o relatório hoje.', [['Vou estar enviando o relatório hoje.', 'Enviar é uma ação rápida: o gerúndio aqui só alonga.'], ['Vou estar podendo enviar o relatório hoje.', 'Três verbos para dizer um só.']], ['A ação é uma só e não se estende.', 'Basta "vou enviar" ou "enviarei".']],
    [3, 'Qual frase segue a escolha recomendada?', 'O fiscal tinha suspendido a obra.', [['O fiscal tinha suspenso a obra.', 'Com ter, o recomendado é a forma longa: suspendido.'], ['A obra foi suspendida pelo fiscal.', 'Com ser, o recomendado é a forma curta: suspensa.'], ['A obra está suspendida.', 'Com estar, o recomendado é a forma curta: suspensa.']], ['Ter e haver: a forma longa.', 'Tinha <mark>suspendido</mark>; foi suspensa.'], 'ter e haver, a longa; ser e estar, a curta.'],
    [3, 'Em <b>Deixei a chave para vocês ____</b>, qual forma de <b>entrar</b> completa?', 'entrarem', [['entrar', 'O "vocês" aparece logo antes: o infinitivo pessoal mostra isso.'], ['entrem', 'Iria com "que": "para que vocês entrem".'], ['entraram', 'Conta um fato passado.']], ['Quem vai entrar? Vocês.', 'Infinitivo pessoal: para vocês <mark>entrarem</mark>.'], 'para entrarem; para que entrem.'],
    [3, 'Em <b>As janelas estão abertas</b> e <b>Elas tinham aberto as janelas</b>, por que uma muda e a outra não?', 'Porque com "estar" o particípio acompanha o nome, e com "ter" ele fica parado', [['Porque a segunda está errada', 'As duas estão certas.'], ['Porque abrir tem dois particípios', 'Tem um só: aberto. Abertas é o plural feminino dele.'], ['Porque a primeira está no futuro', 'As duas não falam de futuro.']], ['Estão abertas: diz como estão as janelas, e por isso varia.', 'Tinham aberto: faz parte da locução com "ter", e não varia.']]
  ],
  geradores: [deTipo(TFN, NFN, IFN, 'Em que forma está o verbo destacado?'), deLista(DUPLO)],
  extra(el) { PT.classificar(el, 'Nome, andamento ou resultado?', ['Infinitivo', 'Gerúndio', 'Particípio'], TFN.map(([f, c, por]) => [f, ['inf', 'ger', 'par'].indexOf(c), por])); }
};

// ================= 20. VERBO 5: REGULARES E IRREGULARES =================
const IRRQ = comp([
  ['Eu não ___ nesta mala. (caber)', 'caibo', [['cabo', 'O verbo caber muda no "eu": caibo.'], ['cabi', 'Essa forma não se usa.'], ['couber', 'Vai com "se" ou "quando".']], ['Caber é irregular: o miolo muda no "eu".', 'Eu <mark>caibo</mark>, ele cabe.'], 1],
  ['Ontem eu ___ o café. (fazer)', 'fiz', [['fazi', 'Fazer é irregular: o passado é fiz.'], ['fez', 'Fez é de "ele".'], ['faço', 'É presente.']], ['Eu fiz, ele fez.', 'O miolo mudou: faz- virou <mark>fiz</mark>.'], 1, 'eu fiz, ele fez.'],
  ['Ela ___ um bolo para a festa. (trazer)', 'trouxe', [['truxe', 'A forma certa é trouxe, com "ou".'], ['trouce', 'O som é de s, mas a letra é x.'], ['trazeu', 'Trazer é irregular: o passado é trouxe.']], ['Trazer: trouxe, trouxeram, trouxer.', 'Sempre com x.'], 1],
  ['Ele não ___ sobremesa. (querer)', 'quis', [['quiz', 'Querer não tem z no nome, e o passado leva s: quis.'], ['quereu', 'Querer é irregular: o passado é quis.'], ['quiser', 'Vai com "se" ou "quando".']], ['Querer: quis, quiseram, quisesse.', 'Sempre com <mark>s</mark>.'], 1],
  ['Eles ___ dois filhos. (ter)', 'têm', [['tem', 'Sem acento é "ele tem".'], ['teem', 'Essa grafia não se usa com ter. Quem dobra o e é ver: veem.'], ['tém', 'O acento é circunflexo.']], ['Ele tem, eles t<mark>ê</mark>m.', 'O acento mostra o plural.'], 2, 'ele tem, eles têm; ele vê, eles veem.'],
  ['Se eu ___ o Pedro, dou o recado. (ver)', 'vir', [['ver', 'O futuro do subjuntivo de ver é "vir".'], ['vier', 'Vier é do verbo vir: "se eu vier de ônibus".'], ['veria', 'Depois de "se" não vai a forma em -ria.']], ['Eles viram: tire o -am e fica <mark>vir</mark>.', 'Se eu vir: se eu enxergar, encontrar.'], 2, 'se eu vir (ver); se eu vier (vir).'],
  ['Quando ela ___ aqui, avise. (vir)', 'vier', [['vir', 'Vir, nesse lugar, é do verbo ver: "quando ela vir o preço".'], ['vim', 'Vim é de "eu vim ontem".'], ['vem', 'Vem conta um costume. Aqui é algo futuro.']], ['Eles vieram: tire o -am e fica <mark>vier</mark>.', 'Quando ela vier: quando chegar.'], 2, 'se eu vir (ver); se eu vier (vir).'],
  ['Se você ___ o casaco, não sentirá frio. (pôr)', 'puser', [['pôr', 'É o infinitivo. Aqui vai o futuro do subjuntivo.'], ['por', 'Sem acento é a preposição: "por aqui".'], ['pusesse', 'Vai com "não sentiria".']], ['Eles puseram: tire o -am e fica <mark>puser</mark>.', 'Se você puser.'], 2],
  ['Quando ele ___ tempo, virá. (ter)', 'tiver', [['ter', 'É o infinitivo. Aqui vai o futuro do subjuntivo.'], ['tivesse', 'Vai com "viria".'], ['terá', 'Depois de "quando", com esse sentido, não se usa a forma em -rá.']], ['Eles tiveram: tire o -am e fica <mark>tiver</mark>.', 'Quando ele tiver.'], 2],
  ['Se você ___ a calma, dará tudo certo. (manter)', 'mantiver', [['manter', 'Manter segue ter: se eu tiver, se eu mantiver.'], ['mantesse', 'Essa forma não se usa. Seria "mantivesse", com "daria".'], ['mantém', 'Mantém conta um fato.']], ['Manter é filho de ter.', 'Se tiver, se <mark>mantiver</mark>.'], 3, 'o filho segue o pai: ter, tiver; manter, mantiver.'],
  ['O guarda ___ na briga. (intervir)', 'interveio', [['interviu', 'Intervir vem de vir, e não de ver: ele veio, ele interveio.'], ['intervim', 'Intervim é de "eu": eu vim, eu intervim.'], ['intervir', 'É o infinitivo.']], ['Intervir é filho de vir.', 'Ele veio, ele <mark>interveio</mark>.'], 3],
  ['Quando ele ___ uma saída, votaremos. (propor)', 'propuser', [['propor', 'Propor segue pôr: quando puser, quando propuser.'], ['proporá', 'Depois de "quando", com esse sentido, não se usa a forma em -rá.'], ['propusesse', 'Vai com "votaríamos".']], ['Propor é filho de pôr.', 'Quando puser, quando <mark>propuser</mark>.'], 3],
  ['A caixa ___ dois livros. (conter)', 'contém', [['contêm', 'Com circunflexo é o plural: as caixas contêm.'], ['contem', 'Sem acento é do verbo contar: "contem a história".'], ['conteu', 'Essa forma não se usa.']], ['Conter é filho de ter.', 'Singular com agudo: ela cont<mark>é</mark>m. Plural com circunflexo: elas contêm.'], 3],
  ['Eu ___ barulho. (odiar)', 'odeio', [['odio', 'Odiar é um dos poucos em -iar que ganham e: odeio.'], ['odiu', 'Essa forma não se usa.'], ['odeia', 'Odeia é de "ele".']], ['A maioria em -iar é regular: eu copio, eu envio.', 'Odiar foge: eu od<mark>e</mark>io.'], 3]
]);
const REGIR = [
  ['cantar', 0, 'Canto, cantei, cantarei: o miolo cant- não muda.'], ['fazer', 1, 'Faço, fiz, farei: o miolo muda.'], ['vender', 0, 'Vendo, vendi, venderei: o miolo vend- não muda.'], ['trazer', 1, 'Trago, trouxe, trarei: o miolo muda.'], ['dormir', 1, 'Durmo, mas dormes: o "o" vira "u" no "eu".'], ['partir', 0, 'Parto, parti, partirei: o miolo part- não muda.'], ['ir', 1, 'Vou, fui, irei: muda por completo.'], ['estudar', 0, 'Estudo, estudei, estudarei: o miolo não muda.'], ['caber', 1, 'Caibo, coube, caberei: o miolo muda.'], ['ficar', 0, 'Fico, fiquei: muda a letra (c, qu), mas o som é o mesmo. É regular.'], ['pedir', 1, 'Peço, mas pedes: o miolo muda no "eu".'], ['dançar', 0, 'Danço, dancei: muda a letra (ç, c), mas o som é o mesmo. É regular.']
];
const ehReg = nv => {
  const k = REGIR.map((x, i) => [x, 1 + Math.floor(i / 4)]).filter(x => x[1] === nv), [w, t, por] = pick(k)[0], N = ['Regular', 'Irregular'];
  return { nv, q: `O verbo ${b(w)} é regular ou irregular?`, certa: N[t], erradas: [[N[1 - t], t ? 'No regular o miolo não muda. Aqui ele muda.' : 'No irregular o som do miolo ou do final foge do modelo. Aqui não foge.']], passos: ['Diga o "eu" no presente, no passado e no futuro.', por, `É <mark>${N[t].toLowerCase()}</mark>.`], mac: 'quem decide é o som, e não a letra.' };
};
const verbo5 = {
  id: 'verbo5', nome: 'Verbo 5: regulares e irregulares',
  texto: `<h3>Comece aqui: por que a criança diz "eu fazi"</h3>
    <p>Uma criança pequena diz: "Eu comi, eu bebi, eu <b>fazi</b>". Ela não ouviu "fazi" de ninguém. Descobriu sozinha uma regra e a aplicou em tudo.</p>
    <p>A regra existe, e a criança a entendeu bem. Só que <b>fazer</b> não a segue. Os verbos que seguem o modelo são <b>regulares</b>; os que fogem são <b>irregulares</b>.</p>
    <h3>1. Como saber</h3>
    ${linhas([['<b>vend</b>o, <b>vend</b>i, <b>vend</b>erei', 'o miolo fica igual, e os finais são os do modelo: regular'], ['<b>faç</b>o, <b>fiz</b>, <b>far</b>ei', 'o miolo muda: irregular']])}
    <p>Um teste rápido: diga o "eu" no presente e no passado. Se nenhum fugir do modelo, o verbo costuma ser regular.</p>
    <p><b>Cuidado com a letra.</b> "Fico" e "fiquei" mudam a escrita, mas o som é o mesmo. Ficar é regular. Quem decide é o som.</p>
    <p>Dois verbos mudam tanto que parecem outros: <b>ser</b> (sou, era, fui) e <b>ir</b> (vou, ia, fui). Chamam-se <b>anômalos</b>.</p>
    <h3>2. O segredo: uma forma puxa a outra</h3>
    <p>Você não precisa decorar tudo. Do passado com "eles" sai o futuro do subjuntivo. Basta tirar o <b>-am</b>:</p>
    ${tab(['Verbo', 'Eles…', 'Se eu…'], [['fazer', 'fizer<s>am</s>', '<b>fizer</b>'], ['pôr', 'puser<s>am</s>', '<b>puser</b>'], ['ter', 'tiver<s>am</s>', '<b>tiver</b>'], ['trazer', 'trouxer<s>am</s>', '<b>trouxer</b>'], ['ver', 'vir<s>am</s>', '<b>vir</b>'], ['vir', 'vier<s>am</s>', '<b>vier</b>']])}
    <p>E do "eu" do presente sai o presente do subjuntivo: eu <b>faç</b>o, que eu <b>faç</b>a; eu <b>ponh</b>o, que eu <b>ponh</b>a; eu <b>trag</b>o, que eu <b>trag</b>a.</p>
    <h3>3. Ver e vir: o nó mais famoso</h3>
    ${linhas([['Se eu <b>vir</b> a Ana, aviso.', 'verbo ver: se eu enxergar'], ['Se eu <b>vier</b> cedo, aviso.', 'verbo vir: se eu chegar']])}
    <p>"Se eu ver" não se usa na escrita formal.</p>
    <h3>4. O filho segue o pai</h3>
    <p>Quem conhece um verbo conhece a família inteira:</p>
    ${tab(['Pai', 'Filhos', 'Exemplo'], [['<b>ter</b>', 'manter, conter, obter', 'tiver, man<b>tiver</b>'], ['<b>pôr</b>', 'propor, compor, repor', 'puser, pro<b>puser</b>'], ['<b>ver</b>', 'prever, rever', 'viu, pre<b>viu</b>'], ['<b>vir</b>', 'intervir, convir', 'veio, inter<b>veio</b>']])}
    <p>Como descobrir o pai? Diga o "eu": inter<b>venho</b>, então é de vir. Pre<b>vejo</b>, então é de ver.</p>
    <h3>5. Tem, têm, vem, vêm, veem</h3>
    ${tab(['Verbo', 'Ele', 'Eles'], [['ter', 'tem', 't<b>ê</b>m'], ['vir', 'vem', 'v<b>ê</b>m'], ['manter', 'mant<b>é</b>m', 'mant<b>ê</b>m'], ['ver', 'vê', 'v<b>ee</b>m']])}
    <h3>6. Verbos com algo diferente</h3>
    ${linhas([['<b>Choveu.</b> <b>Há</b> vagas. <b>Faz</b> dois anos.', 'impessoais: ninguém faz a ação, e o verbo fica no singular'], ['<b>falir, banir</b>', 'defectivos: faltam formas. Ninguém diz "eu falo" para falir; diga "estou falindo"'], ['<b>arrepender-se, queixar-se</b>', 'pronominais: sempre com o pronome. Eu me arrependo']])}
    <p>O verbo <b>haver</b>, com sentido de existir, não vai para o plural: "<b>Houve</b> festas", "<b>Havia</b> dez pessoas".</p>
    <h3>7. -ear e -iar</h3>
    ${linhas([['passear: eu pass<b>ei</b>o, nós passeamos', 'todos em -ear ganham i quando a força cai ali'], ['copiar: eu copio', 'a maioria em -iar é regular'], ['odiar: eu od<b>ei</b>o', 'poucos fogem: mediar, ansiar, remediar, incendiar e odiar']])}
    ${resumo('regular segue o modelo; irregular muda o miolo ou o final. O som decide, e não a letra. De "eles fizeram" sai "se eu fizer"; de "eu faço" sai "que eu faça". Se eu vir (ver), se eu vier (vir). O filho segue o pai: tiver, mantiver; veio, interveio. Ele tem, eles têm; eles veem.')}`,
  banco: [
    [1, 'Qual destes verbos é <b>irregular</b>?', 'saber', [['falar', 'Falo, falei, falarei: o miolo não muda.'], ['beber', 'Bebo, bebi, beberei: segue o modelo.'], ['abrir', 'Abro, abri, abrirei: segue o modelo.']], ['Diga o "eu": eu sei, eu soube.', 'O miolo sab- mudou: irregular.']],
    [1, 'Qual frase está certa?', 'Eu trouxe o caderno.', [['Eu truxe o caderno.', 'A forma certa tem "ou": trouxe.'], ['Eu trazi o caderno.', 'Trazer é irregular: trouxe.'], ['Eu trouxi o caderno.', 'O final é e: trouxe.']], ['Trazer: eu trouxe, ele trouxe, eles trouxeram.', 'Com "ou" e com x.']],
    ce(1, 'Em <b>Eles tem razão</b>, falta um acento.', true, ['Ele tem: singular, sem acento.', 'Eles t<mark>ê</mark>m: plural, com circunflexo.']),
    [2, 'Qual frase está certa?', 'Se você vir o Carlos, mande um abraço.', [['Se você ver o Carlos, mande um abraço.', 'O futuro do subjuntivo de ver é "vir".'], ['Se você vier o Carlos, mande um abraço.', 'Vier é do verbo vir: "se você vier aqui".'], ['Se você verá o Carlos, mande um abraço.', 'Depois de "se" não vai a forma em -rá.']], ['Eles viram: tire o -am: <mark>vir</mark>.', 'Se você vir: se encontrar, enxergar.'], 'se eu vir (ver); se eu vier (vir).'],
    ce(2, 'O verbo <b>ficar</b> é irregular, porque se escreve <b>fico</b>, mas <b>fiquei</b>.', false, ['Mudou a letra, mas o som é o mesmo: k.', 'O modelo foi seguido: fic-o, fiqu-ei.', 'É regular.'], 'quem decide é o som, e não a letra.'),
    [2, 'Qual frase está certa?', 'Havia muitas pessoas na fila.', [['Haviam muitas pessoas na fila.', 'Haver, com sentido de existir, fica no singular.'], ['Houveram muitas pessoas na fila.', 'Haver, com sentido de existir, fica no singular: houve.']], ['Troque por existir: existiam muitas pessoas.', 'O sentido é esse, então haver fica parado: <mark>havia</mark>.'], 'haver no sentido de existir: sempre singular.'],
    [2, 'O verbo <b>intervir</b> segue qual verbo?', 'vir', [['ver', 'O "eu" de ver é vejo: seria "intervejo".'], ['ter', 'O "eu" de ter é tenho: seria "intertenho".'], ['servir', 'É só parecido na escrita: o "eu" seria "intersirvo".']], ['Diga o "eu": eu inter<mark>venho</mark>.', 'Venho é de vir. Por isso: ele interveio.']],
    [3, 'Qual frase está certa?', 'Quando a loja repuser o produto, compro dois.', [['Quando a loja repor o produto, compro dois.', 'Repor segue pôr: quando puser, quando repuser.'], ['Quando a loja reponha o produto, compro dois.', 'Reponha vai com "que": "espero que reponha".'], ['Quando a loja repôr o produto, compro dois.', 'Só pôr leva acento; e aqui a forma é outra: repuser.']], ['Repor é filho de pôr.', 'Eles puseram, se puser; eles repuseram, quando <mark>repuser</mark>.']],
    [3, 'Qual é a sequência certa para <b>eles</b>, no presente, de <b>ver, vir</b> e <b>ter</b>?', 'veem, vêm, têm', [['vêm, veem, têm', 'Os dois primeiros estão trocados: quem dobra o e é ver.'], ['vêem, vêm, têm', 'O acento de "vêem" caiu com o Acordo Ortográfico: veem.'], ['veem, vem, tem', 'Vem e tem, sem acento, são do singular.']], ['Ver: ele vê, eles veem.', 'Vir: ele vem, eles vêm.', 'Ter: ele tem, eles têm.']],
    [3, 'Em <b>Nós vimos de longe todos os dias</b>, de qual verbo é <b>vimos</b>?', 'De vir, no presente', [['De ver, no passado', 'Seria "vimos o filme ontem". Aqui há "de longe" e "todos os dias".'], ['De vir, no passado', 'Seria "viemos": "ontem nós viemos de longe".'], ['De ver, no presente', 'Seria "vemos".']], ['"De longe" mostra de onde: verbo vir.', '"Todos os dias": presente. Nós <mark>vimos</mark>, como eu venho.', 'No passado seria viemos.']]
  ],
  geradores: [deLista(IRRQ), deLista(IRRQ), ehReg],
  extra(el) { PT.conjuga(el, 'Veja o miolo mudar', 'São sete verbos irregulares. Troque o tempo e observe o que acontece com o miolo.', IRR, [T_PER, T_PRE, T_FUT, T_SPR, T_SFU], 'pre'); }
};

// ================= 21. VOZES VERBAIS =================
const NVZ = { ati: 'Voz ativa', pas: 'Voz passiva', ref: 'Voz reflexiva', rec: 'Voz reflexiva recíproca' };
const IVZ = { ati: 'o sujeito faz a ação.', pas: 'o sujeito recebe a ação.', ref: 'o sujeito faz e recebe a ação.', rec: 'um faz ao outro, e o outro faz a ele.' };
const TVZ = [
  ['O gato derrubou o vaso.', 'ati', 'O gato fez a ação de derrubar.', 1], ['O vaso foi derrubado pelo gato.', 'pas', 'O vaso recebeu a ação. Quem fez foi o gato.', 1], ['A menina se penteou.', 'ref', 'Ela penteou a si mesma.', 1], ['Os amigos se abraçaram.', 'rec', 'Um abraçou o outro.', 1, ['ref']], ['A chuva molhou a roupa.', 'ati', 'A chuva fez a ação de molhar.', 1], ['O bolo foi cortado pela Ana.', 'pas', 'O bolo recebeu a ação. Quem cortou foi a Ana.', 1],
  ['As contas serão pagas amanhã.', 'pas', 'As contas vão receber a ação. A frase não diz quem paga.', 2], ['Ele se cortou com a faca.', 'ref', 'Ele cortou a si mesmo.', 2], ['Os dois times se cumprimentaram.', 'rec', 'Um time cumprimentou o outro.', 2, ['ref']], ['A diretora assinará o documento.', 'ati', 'A diretora vai fazer a ação.', 2], ['A rua era varrida todo dia.', 'pas', 'A rua recebia a ação.', 2], ['Eu me vesti depressa.', 'ref', 'Eu vesti a mim mesmo. O pronome aqui é "me".', 2],
  ['Consertam-se bicicletas.', 'pas', 'É o mesmo que "bicicletas são consertadas": elas recebem a ação.', 3], ['O menino levou um tombo.', 'ati', 'O sentido é de quem sofre, mas a forma é ativa: não há "foi" com particípio nem "se".', 3], ['Vendeu-se a casa.', 'pas', 'É o mesmo que "a casa foi vendida".', 3], ['Os vizinhos se ajudam há anos.', 'rec', 'Um ajuda o outro.', 3, ['ref']], ['O muro tinha sido pintado pelos alunos.', 'pas', 'O muro recebeu a ação. Quem pintou foram os alunos.', 3], ['Os alunos tinham pintado o muro.', 'ati', 'Os alunos fizeram a ação. "Tinham pintado" é voz ativa.', 3]
];
// [quem faz, verbo ativo, o que recebe, particípio, plural?, tempo, nível, agente com por]
const SERV = { pre: ['é', 'são', 'no presente'], per: ['foi', 'foram', 'no passado que acabou'], imp: ['era', 'eram', 'no passado que era costume'], fut: ['será', 'serão', 'no futuro'], fup: ['seria', 'seriam', 'na forma em -ria'] };
const PASS = [
  ['O vento', 'fechou', 'a janela', 'fechada', 0, 'per', 1, 'pelo vento'], ['A professora', 'corrige', 'os trabalhos', 'corrigidos', 1, 'pre', 1, 'pela professora'], ['Meu tio', 'comprou', 'o carro', 'comprado', 0, 'per', 1, 'pelo meu tio'], ['Os alunos', 'pintarão', 'o muro', 'pintado', 0, 'fut', 1, 'pelos alunos'],
  ['O padeiro', 'fará', 'os pães', 'feitos', 1, 'fut', 2, 'pelo padeiro'], ['A chuva', 'destruiu', 'as flores', 'destruídas', 1, 'per', 2, 'pela chuva'], ['Minha avó', 'contava', 'a história', 'contada', 0, 'imp', 2, 'pela minha avó'], ['Os turistas', 'visitam', 'o museu', 'visitado', 0, 'pre', 2, 'pelos turistas'],
  ['O juiz', 'ouviria', 'as testemunhas', 'ouvidas', 1, 'fup', 3, 'pelo juiz'], ['Os pais', 'escreveram', 'a carta', 'escrita', 0, 'per', 3, 'pelos pais'], ['A equipe', 'abrirá', 'as caixas', 'abertas', 1, 'fut', 3, 'pela equipe'], ['O porteiro', 'recebia', 'as cartas', 'recebidas', 1, 'imp', 3, 'pelo porteiro']
];
const paraPassiva = nv => {
  const [s, v, o, part, pl, t, , ag] = pick(PASS.filter(x => x[6] === nv)), f = (k, n = pl) => `${Cap(o)} ${SERV[k][n]} ${part} ${ag}.`;
  const outros = embaralhar(Object.keys(SERV).filter(k => k !== t)).slice(0, 2);
  return { nv, q: `Qual é a voz passiva desta frase?<br><b>${s} ${v} ${o}.</b>`, certa: f(t), erradas: [...outros.map(k => [f(k), `O tempo mudou. "${Cap(v)}" está ${SERV[t][2]}, e "${SERV[k][pl]}" está ${SERV[k][2]}.`]), [f(t, 1 - pl), `O verbo combina com "${o}": ${SERV[t][pl]}.`]], passos: [`Quem recebe a ação? ${Cap(o)}. Esse nome vai para o começo.`, `"${Cap(v)}" está ${SERV[t][2]}. O verbo ser fica no mesmo tempo: <mark>${SERV[t][pl]}</mark>.`, `Junte o particípio e quem fez: ${SERV[t][pl]} ${part} ${ag}.`] };
};
const CENA_VOZ = [
  [['ativa', 'A moça <b>lavou</b> o tapete.', 'A moça faz a ação. Ela está em destaque.'], ['passiva com ser', 'O tapete <b>foi lavado</b> pela moça.', 'O tapete recebe a ação e vai para o destaque. Quem fez aparece depois de "pela".'], ['passiva com se', '<b>Lavou-se</b> o tapete.', 'O tapete recebe a ação, e quem fez some da frase.'], ['reflexiva', 'A moça <b>se lavou</b>.', 'A moça faz e recebe: lavou a si mesma. Aqui a cena mudou: o tapete saiu.']],
  [['ativa', 'A costureira <b>conserta</b> roupas.', 'A costureira faz a ação.'], ['passiva com ser', 'Roupas <b>são consertadas</b> pela costureira.', 'As roupas recebem a ação. O verbo ser vai para o plural com elas.'], ['passiva com se', '<b>Consertam-se</b> roupas.', 'É o jeito das placas: não importa quem conserta. O verbo vai para o plural com "roupas".']],
  [['ativa', 'Pedro <b>abraçou</b> Lia.', 'Só Pedro abraça.'], ['passiva com ser', 'Lia <b>foi abraçada</b> por Pedro.', 'Lia recebe o abraço.'], ['recíproca', 'Pedro e Lia <b>se abraçaram</b>.', 'Um abraçou o outro.']]
];
const vozes = {
  id: 'vozes', nome: 'Vozes verbais',
  texto: `<h3>Comece aqui: quem quebrou o copo?</h3>
    <p>Na cozinha há um copo quebrado. Duas crianças contam o que houve:</p>
    ${linhas([['Eu <b>quebrei</b> o copo.', 'mostra logo quem fez'], ['O copo <b>foi quebrado</b>.', 'mostra o copo e esconde quem fez']])}
    <p>O fato é o mesmo. Mudou quem está em destaque. Essa escolha é a <b>voz</b> do verbo.</p>
    <p>Para entender a voz, pergunte: a pessoa ou a coisa de quem o verbo fala, o <b>sujeito</b>, <b>faz</b> ou <b>recebe</b> a ação?</p>
    <h3>1. As vozes</h3>
    ${tab(['Voz', 'O sujeito…', 'Exemplo'], [['<b>Ativa</b>', 'faz', 'Ana cortou o pão.'], ['<b>Passiva</b>', 'recebe', 'O pão foi cortado por Ana.'], ['<b>Reflexiva</b>', 'faz e recebe', 'Ana se cortou.']])}
    <p>Quando são dois ou mais, e um faz ao outro, a reflexiva se chama <b>recíproca</b>: "Ana e Lia <b>se abraçaram</b>".</p>
    <h3>2. A passiva com "ser"</h3>
    <p>É a mais comum. Junta o verbo <b>ser</b> e o <b>particípio</b>. O nome técnico é <b>passiva analítica</b>.</p>
    ${linhas([['O carteiro <b>entregou</b> as cartas.', 'ativa: o carteiro faz'], ['As cartas <b>foram entregues</b> pelo carteiro.', 'passiva: as cartas recebem']])}
    <p>Siga três passos para mudar da ativa para a passiva:</p>
    ${linhas([['As cartas…', '1. quem recebe vai para o começo'], ['…<b>foram</b> entregues…', '2. ser, no mesmo tempo do verbo (entregou, foram), mais o particípio'], ['…<b>pelo carteiro</b>.', '3. quem fez vai para o fim, com "por", "pelo" ou "pela"']])}
    <p>Quem fez a ação, na passiva, chama-se <b>agente da passiva</b>. Ele pode sumir: "As cartas foram entregues".</p>
    <h3>3. O tempo não muda</h3>
    ${tab(['Ativa', 'Passiva'], [['entrega', '<b>é</b> entregue'], ['entregou', '<b>foi</b> entregue'], ['entregava', '<b>era</b> entregue'], ['entregará', '<b>será</b> entregue'], ['entregaria', '<b>seria</b> entregue']])}
    <h3>4. A passiva com "se"</h3>
    <p>É a das placas: "<b>Vende-se</b> esta casa". O nome técnico é <b>passiva sintética</b>.</p>
    ${linhas([['Vende<b>-se</b> esta casa.', 'esta casa é vendida: um só, verbo no singular'], ['Vende<b>m-se</b> casas.', 'casas são vendidas: muitas, verbo no plural']])}
    <p>Na escrita formal, o verbo combina com o que é vendido, consertado, alugado. Por isso: "Consert<b>am</b>-se sapatos", "Alug<b>am</b>-se quartos".</p>
    <h3>5. Nem todo "se" é passiva</h3>
    <p>Faça o teste: dá para trocar por "é" ou "são" e o particípio?</p>
    ${linhas([['Vendem-se casas.', 'casas são vendidas: dá. É passiva'], ['Precisa-se <b>de</b> ajudantes.', '"de ajudantes são precisados": não dá. Não é passiva, e o verbo fica no singular'], ['Vive-se bem aqui.', 'não há o que receba a ação: não é passiva']])}
    <h3>6. Quando não há passiva</h3>
    <p>Em geral, só faz passiva o verbo que tem algo ou alguém para receber a ação <b>direto</b>, sem palavra no meio: comprar <b>o pão</b>, lavar <b>a roupa</b>. "Gosto <b>de</b> pão" e "Choveu" não viram passiva.</p>
    <h3>7. Para que serve cada uma</h3>
    ${linhas([['O prefeito cortou as árvores.', 'ativa: mais direta, mostra o responsável'], ['As árvores foram cortadas.', 'passiva: destaca o fato, e deixa a pergunta: por quem?']])}
    ${resumo('na ativa o sujeito faz; na passiva recebe; na reflexiva faz e recebe. Passiva com ser: foi entregue pelo carteiro, sempre no mesmo tempo da ativa. Passiva com se: vendem-se casas (são vendidas). Se há "de" depois do se, como em "precisa-se de", não é passiva.')}`,
  banco: [
    [1, 'Em <b>O cachorro mordeu o chinelo</b>, quem faz a ação?', 'o cachorro', [['o chinelo', 'O chinelo recebe a mordida.'], ['ninguém', 'A frase diz quem mordeu.']], ['Quem mordeu? O cachorro.', 'O sujeito faz: voz ativa.']],
    [1, 'Qual frase está na <b>voz passiva</b>?', 'A porta foi aberta pelo vento.', [['O vento abriu a porta.', 'O vento faz a ação: voz ativa.'], ['O vento abrirá a porta.', 'O vento faz a ação, no futuro: voz ativa.'], ['O vento estava forte.', 'Diz como estava o vento: ninguém recebe ação.']], ['A porta recebe a ação.', 'Ser + particípio: foi aberta.']],
    ce(1, 'Em <b>A menina se olhou no espelho</b>, ela faz e recebe a ação.', true, ['Quem olhou? A menina.', 'Quem foi olhada? A própria menina.', 'É a voz reflexiva.']),
    [2, 'Qual é a passiva de <b>O mecânico consertará o carro</b>?', 'O carro será consertado pelo mecânico.', [['O carro foi consertado pelo mecânico.', 'O tempo mudou: consertará é futuro.'], ['O carro seria consertado pelo mecânico.', 'Seria corresponde a consertaria.'], ['O mecânico será consertado pelo carro.', 'Trocou quem faz e quem recebe.']], ['Quem recebe: o carro.', 'Consertará é futuro; ser no futuro: <mark>será</mark>.', 'Será consertado pelo mecânico.'], 'o verbo ser copia o tempo da ativa.'],
    [2, 'Na escrita formal, qual placa está certa?', 'Alugam-se bicicletas.', [['Aluga-se bicicletas.', 'Bicicletas são alugadas: plural, alugam-se.'], ['Alugam-se bicicleta.', 'Uma bicicleta é alugada: singular, aluga-se.']], ['Troque: bicicletas <mark>são</mark> alugadas.', 'São, plural: alugam-se.'], 'deu "são"? O verbo vai para o plural.'],
    ce(2, 'Em <b>A carta foi escrita ontem</b>, falta dizer quem fez a ação, e por isso a frase não é passiva.', false, ['Quem fez pode ficar de fora.', 'A carta recebe a ação, e há ser + particípio: foi escrita.', 'É voz passiva.']),
    [2, 'Em <b>O gol foi marcado pela atacante</b>, qual é o agente da passiva?', 'pela atacante', [['o gol', 'O gol recebe a ação: é o sujeito.'], ['foi marcado', 'É o verbo.']], ['Quem marcou? A atacante.', 'Na passiva, quem faz vem com "por", "pelo" ou "pela".']],
    [3, 'Na escrita formal, qual frase está certa?', 'Precisa-se de cozinheiros.', [['Precisam-se de cozinheiros.', 'Há "de": não é passiva, e o verbo fica no singular.'], ['Precisa-se cozinheiros.', 'Com esse sentido, precisar pede "de".']], ['Teste: "cozinheiros são precisados"? Não dá.', 'Não é passiva. O verbo fica no singular: <mark>precisa-se</mark> de.'], 'se + de, a, em: verbo no singular.'],
    [3, 'Qual frase <b>não</b> pode ir para a voz passiva?', 'Ela gosta de música.', [['Ela ouviu a música.', 'Vira: a música foi ouvida por ela.'], ['Ela compôs a música.', 'Vira: a música foi composta por ela.'], ['Ela gravará a música.', 'Vira: a música será gravada por ela.']], ['Procure algo que receba a ação direto.', 'Gosta <mark>de</mark> música: há "de" no meio.', '"Música é gostada por ela" não se usa.']],
    [3, 'Em <b>Os irmãos se ajudaram</b> e <b>O homem se barbeou</b>, o que muda?', 'Na primeira, um ajuda o outro; na segunda, ele faz em si mesmo', [['Nada: as duas são recíprocas', 'O homem está sozinho: não há troca.'], ['A primeira é passiva; a segunda, ativa', 'Nas duas, quem faz também recebe.'], ['Na primeira, cada um ajuda só a si mesmo; na segunda, um barbeia o outro', 'Está ao contrário.']], ['Teste "um ao outro": os irmãos ajudaram um ao outro. Recíproca.', 'Teste "a si mesmo": barbeou a si mesmo. Reflexiva.']]
  ],
  geradores: [deTipo(TVZ, NVZ, IVZ, 'Em que voz está a frase?'), paraPassiva],
  extra(el) { PT.cena(el, 'A mesma cena, outra voz', 'Toque em cada voz e veja quem vai para o destaque.', CENA_VOZ); }
};

// ================= 22. INTERJEIÇÃO =================
const NIN = { ale: 'Alegria', dor: 'Dor', sus: 'Espanto', ali: 'Alívio', des: 'Desejo', sil: 'Pedido de silêncio', cha: 'Chamado ou saudação', avi: 'Aviso', apl: 'Aplauso', afa: 'Afastar' };
const IIN = { ale: 'mostra que a pessoa está contente.', dor: 'mostra que algo doeu.', sus: 'mostra susto ou surpresa.', ali: 'mostra que a preocupação passou.', des: 'mostra a vontade de que algo aconteça.', sil: 'pede que façam silêncio.', cha: 'chama ou cumprimenta alguém.', avi: 'alerta para um perigo.', apl: 'elogia, festeja o que alguém fez.', afa: 'manda ir embora.' };
const TIN = [
  ['<b>Ai!</b> Bati o dedo na porta.', 'dor', 'Ele bateu o dedo: doeu.', 1, ['sus']], ['<b>Oba!</b> Hoje tem bolo.', 'ale', 'Ter bolo é uma notícia boa.', 1, ['apl', 'ali']], ['<b>Psiu!</b> O bebê dormiu.', 'sil', 'Ninguém quer acordar o bebê.', 1, ['avi', 'cha']], ['<b>Ufa!</b> Achei a carteira.', 'ali', 'A preocupação passou.', 1, ['ale']], ['<b>Olá!</b> Tudo bem?', 'cha', 'É um cumprimento.', 1], ['<b>Tomara!</b> Quero muito que dê certo.', 'des', 'É uma vontade.', 1, ['ale']],
  ['<b>Cuidado!</b> O chão está molhado.', 'avi', 'Alerta para o risco de escorregar.', 2], ['<b>Bravo!</b> Que apresentação linda.', 'apl', 'Elogia a apresentação.', 2, ['ale', 'sus']], ['<b>Xô!</b> Saia da mesa, gato.', 'afa', 'Manda o gato embora.', 2, ['avi']], ['<b>Nossa!</b> Não esperava você aqui.', 'sus', 'A pessoa foi pega de surpresa.', 2, ['ale']], ['<b>Alô!</b> Quem fala?', 'cha', 'É como se atende o telefone.', 2], ['<b>Viva!</b> Ganhamos o jogo.', 'ale', 'Ganhar é motivo de festa.', 2, ['apl', 'ali']],
  ['<b>Oxalá</b> a chuva pare logo!', 'des', 'Oxalá é o mesmo que "tomara que".', 3], ['<b>Ainda bem!</b> O ônibus ainda não passou.', 'ali', 'O medo de perder o ônibus passou. São duas palavras com valor de uma.', 3, ['ale']], ['<b>Minha nossa!</b> Quanta gente!', 'sus', 'É surpresa. São duas palavras com valor de uma.', 3], ['<b>Atenção!</b> Trem se aproximando.', 'avi', 'Alerta para o perigo.', 3, ['cha']], ['<b>Quem me dera!</b> Seria um sonho.', 'des', 'Mostra uma vontade. São três palavras com valor de uma.', 3], ['<b>Muito bem!</b> Você conseguiu.', 'apl', 'Elogia quem conseguiu.', 3, ['ale', 'ali']]
];
const CENA_TOM = [
  [['achou o que procurava', '<b>Ah!</b> Estava aqui o tempo todo.', 'Aqui <b>ah</b> mostra descoberta, alívio.'], ['ficou triste', '<b>Ah…</b> Que pena.', 'Aqui <b>ah</b> mostra tristeza. A voz desce.'], ['entendeu', '<b>Ah!</b> Agora entendi.', 'Aqui <b>ah</b> mostra que a ideia ficou clara.']],
  [['levou um susto', '<b>Nossa!</b> Que barulho foi esse?', 'Aqui <b>nossa</b> mostra susto. É interjeição.'], ['gostou do que viu', '<b>Nossa,</b> que vista linda!', 'Aqui <b>nossa</b> mostra admiração. É interjeição.'], ['fala do que é de vocês', '<b>Nossa</b> casa é aquela.', 'Aqui <b>nossa</b> mostra de quem é a casa. É pronome, e não interjeição.']],
  [['avisa do perigo', '<b>Cuidado!</b> Tem um degrau.', 'Solta o aviso de uma vez. É interjeição.'], ['fala do capricho', 'Ela fez tudo com <b>cuidado</b>.', 'Aqui é o nome do capricho: substantivo.']]
];
const interjeicao = {
  id: 'interjeicao', nome: 'Interjeição',
  texto: `<h3>Comece aqui: o dedinho no pé da mesa</h3>
    <p>Você bate o dedinho no pé da mesa. Ninguém diz: "Estou sentindo uma dor forte no dedo". Você diz: "<b>Ai!</b>".</p>
    <p>Uma palavrinha bastou. Todos entenderam. Essa palavra que solta uma emoção de uma vez é a <b>interjeição</b>.</p>
    <h3>1. Ela vale por uma frase</h3>
    ${linhas([['<b>Ufa!</b>', 'estou aliviado'], ['<b>Psiu!</b>', 'façam silêncio'], ['<b>Oba!</b>', 'gostei muito disso'], ['<b>Xô!</b>', 'vá embora daqui']])}
    <p>Por isso ela não se liga às outras palavras da frase. Pode ser tirada, e o resto continua em pé: "Ufa! Terminei." e "Terminei."</p>
    <h3>2. O que ela pode mostrar</h3>
    ${tab(['Mostra', 'Exemplos'], [['<b>alegria</b>', 'oba! viva!'], ['<b>dor</b>', 'ai! ui!'], ['<b>espanto</b>', 'nossa! puxa! eita!'], ['<b>alívio</b>', 'ufa! ainda bem!'], ['<b>desejo</b>', 'tomara! oxalá!'], ['<b>pedido de silêncio</b>', 'psiu! silêncio!'], ['<b>chamado ou saudação</b>', 'olá! oi! alô!'], ['<b>aviso</b>', 'cuidado! atenção!'], ['<b>aplauso</b>', 'bravo! muito bem!'], ['<b>afastar</b>', 'xô! fora!']])}
    <p>Não precisa decorar. A lista muda com a região: <b>uai</b> e <b>bah</b> também são interjeições.</p>
    <h3>3. O tom e a situação decidem</h3>
    ${linhas([['<b>Ah!</b> Achei a chave.', 'alívio'], ['<b>Ah…</b> Que pena.', 'tristeza'], ['<b>Puxa!</b> Que festa linda.', 'admiração'], ['<b>Puxa…</b> Perdi o ônibus.', 'decepção']])}
    <p>A palavra é a mesma. Leia o que vem depois antes de dizer qual é a emoção.</p>
    <h3>4. Uma palavra de outra classe pode virar interjeição</h3>
    ${linhas([['Ela dirige com <b>cuidado</b>.', 'nome: substantivo'], ['<b>Cuidado!</b> Olhe o degrau.', 'soltou o aviso: interjeição'], ['<b>Nossa</b> rua é calma.', 'de quem é a rua: pronome'], ['<b>Nossa!</b> Que susto.', 'soltou o espanto: interjeição']])}
    <h3>5. Quando são duas palavras ou mais</h3>
    <p>Um grupo pode valer por uma interjeição: <b>ainda bem! que pena! minha nossa! quem me dera! puxa vida!</b> É a <b>locução interjetiva</b>.</p>
    <h3>6. Na escrita</h3>
    <p>Ela quase sempre vem com ponto de exclamação. Também pode vir com vírgula ou reticências, conforme o tom: "<b>Ah,</b> entendi", "<b>Puxa…</b>".</p>
    <p>A interjeição não muda: não tem feminino nem plural. É comum em conversas, mensagens e histórias. Em um texto formal, como um ofício, ela não costuma aparecer.</p>
    <h3>7. Ó ou oh?</h3>
    ${linhas([['<b>Oh!</b> Que surpresa.', 'com h: espanto, admiração'], ['<b>Ó</b> Maria, venha cá.', 'sem h: chama alguém, junto do nome']])}
    ${resumo('interjeição solta uma emoção, um chamado ou um aviso de uma vez, e vale por uma frase. Não muda e não se liga às outras palavras. A situação e o tom decidem o sentido. Duas palavras ou mais: locução interjetiva, como "ainda bem!".')}`,
  banco: [
    [1, 'Em <b>Eita! Esqueci a panela no fogo</b>, qual é a interjeição?', 'Eita', [['Esqueci', 'É a ação: verbo.'], ['panela', 'É o nome da coisa: substantivo.'], ['fogo', 'É um nome: substantivo.']], ['Qual palavra solta o susto de uma vez? Eita.', 'Tire-a, e a frase continua em pé.']],
    [1, 'Você terminou uma tarefa difícil. Qual interjeição mostra <b>alívio</b>?', 'Ufa!', [['Ai!', 'Ai mostra dor.'], ['Psiu!', 'Psiu pede silêncio.'], ['Xô!', 'Xô manda embora.']], ['A preocupação passou.', 'Ufa!']],
    ce(1, 'A interjeição muda para o feminino e para o plural.', false, ['Ufa, oba e psiu são sempre iguais.', 'Interjeição é palavra invariável.']),
    [2, 'Em qual frase <b>silêncio</b> é interjeição?', 'Silêncio! A sessão vai começar.', [['O silêncio da noite acalma.', 'Há "o" antes: é o nome da falta de som.'], ['Eles ficaram em silêncio.', 'É um nome, ligado por "em".']], ['Solta um pedido de uma vez, com valor de frase: "façam silêncio".', 'Interjeição.']],
    [2, 'Em <b>Puxa vida! Que demora</b>, o que é <b>puxa vida</b>?', 'Uma locução interjetiva', [['Um verbo e um substantivo, como em "puxa a corda"', 'Ninguém puxa nada: as duas palavras juntas soltam a emoção.'], ['Duas interjeições separadas', 'Juntas elas valem por uma só.'], ['Uma locução verbal', 'Não há dois verbos.']], ['São duas palavras com valor de uma interjeição.', 'O nome disso é locução interjetiva.']],
    ce(2, 'A palavra <b>ah</b> mostra sempre a mesma emoção.', false, ['"Ah! Achei": alívio.', '"Ah… Que pena": tristeza.', 'O tom e a situação decidem.']),
    [2, 'O que <b>oxalá</b> mostra em <b>Oxalá ela volte logo</b>?', 'desejo', [['espanto', 'Nada pegou a pessoa de surpresa.'], ['dor', 'Não há dor.'], ['aviso', 'Ninguém alerta para um perigo.']], ['Troque por "tomara que": tomara que ela volte logo.', 'É uma vontade: desejo.']],
    [3, 'Em qual opção a palavra destacada <b>não</b> é interjeição?', '<b>Viva</b> cada dia com calma.', [['<b>Viva!</b> Passamos de fase.', 'Solta a alegria: interjeição.'], ['<b>Oba!</b> Chegou o verão.', 'Solta a alegria: interjeição.'], ['<b>Fora!</b> Ninguém quer você aqui.', 'Manda embora: interjeição.']], ['"Viva cada dia" é um conselho: verbo viver, no imperativo.', 'Muda com a pessoa: viva, vivam, vivamos.']],
    [3, 'Qual é a escrita certa para <b>chamar</b> alguém?', 'Ó João, espere!', [['Oh João, espere!', 'Com h, "oh" mostra espanto. Para chamar, é sem h.'], ['Hó João, espere!', 'Essa escrita não se usa: para chamar, não há h.']], ['Junto do nome, para chamar: <mark>ó</mark>.', 'Para mostrar espanto: oh!'], 'oh! espanta; ó chama.'],
    [3, 'Por que se diz que a interjeição <b>vale por uma frase</b>?', 'Porque sozinha ela já passa uma mensagem completa', [['Porque ela sempre tem um verbo', 'Ufa e psiu não têm verbo.'], ['Porque ela só aparece no começo do texto', 'Pode aparecer no meio ou no fim.'], ['Porque ela liga duas frases', 'Quem liga é a conjunção.']], ['Psiu! Todos entendem: façam silêncio.', 'Não faltou nada: a mensagem está completa.']]
  ],
  geradores: [deTipo(TIN, NIN, IIN, 'O que a interjeição mostra?')],
  extra(el) { PT.cena(el, 'A mesma palavra, outra situação', 'Toque em cada situação e veja o que a palavra passa a dizer.', CENA_TOM); }
};

// ================= 23. REVISÃO: AS CLASSES NA FRASE =================
const TREV = [
  ['O <b>vento</b> derrubou a placa.', 'sub', 'É o nome do que derrubou.', 1], ['Uma <b>nova</b> loja abriu.', 'adj', 'Diz como é a loja.', 1, ['num']], ['<b>Puxa!</b> Já é tarde.', 'int', 'Solta uma emoção de uma vez.', 1], ['Ela <b>sorriu</b>.', 'ver', 'É a ação, e muda com a pessoa: eu sorri, ela sorriu.', 1], ['<b>Quatro</b> amigos viajaram.', 'num', 'Mostra quantos.', 1], ['O bebê dormiu <b>cedo</b>.', 'adv', 'Mostra quando, e não muda.', 1],
  ['Bolo <b>de</b> milho.', 'pre', 'Liga bolo e milho: o segundo completa o primeiro.', 2], ['Corri, <b>porém</b> perdi o ônibus.', 'con', 'Liga duas frases e mostra contraste.', 2], ['<b>Aquela</b> rua é calma.', 'pro', 'Aponta para a rua.', 2, ['art', 'adj']], ['Comprei <b>uns</b> livros.', 'art', 'Apresenta livros, sem dizer quais.', 2, ['pro', 'num']], ['<b>Alguém</b> bateu à porta.', 'pro', 'Fica no lugar do nome de quem bateu.', 2, ['sub']], ['Está <b>chovendo</b>.', 'ver', 'É um fenômeno. É o verbo chover, no gerúndio.', 2],
  ['Vi o filme e <b>o</b> recomendo.', 'pro', 'Fica no lugar de "o filme". Não apresenta nenhum nome.', 3, ['art']], ['Chegou <b>a</b> encomenda.', 'art', 'Apresenta encomenda.', 3, ['pre', 'pro']], ['Fui <b>a</b> Santos.', 'pre', 'Liga "fui" ao lugar: fui para Santos.', 3, ['art', 'pro']], ['O <b>sim</b> dela me alegrou.', 'sub', 'Há "o" antes: virou o nome da resposta.', 3, ['adv']], ['<b>Como</b> estava frio, entrei.', 'con', 'Liga as duas partes e mostra o motivo: porque estava frio.', 3, ['adv', 'pre']], ['Ela é <b>bem</b> alta.', 'adv', 'Mostra quanto é alta, e não muda.', 3, ['adj']]
];
const FR_REV = [
  ['Ufa!/int Nós/pro terminamos/ver cedo/adv', { 0: 'Solta o alívio.', 3: 'Mostra quando terminamos.' }], ['Dois/num gatos/sub pretos/adj miavam/ver alto/adv', { 0: 'Mostra quantos.', 4: 'Mostra como miavam. Não vira "altos".' }],
  ['Ela/pro abriu/ver a/art porta/sub com/pre cuidado/sub', { 4: 'Liga "abriu" a "cuidado".', 5: 'É o nome do capricho com que ela abriu. Não solta aviso nenhum.' }], ['O/art velho/sub sorriu/ver e/con acenou/ver', { 1: 'Há "o" antes, e é ele quem sorri: é um nome.', 3: 'Liga duas ações.' }],
  ['Meu/pro primeiro/num emprego/sub foi/ver ótimo/adj', { 0: 'Mostra de quem é o emprego.', 1: 'Mostra a ordem.', 3: 'É o verbo ser, no passado.' }], ['Cuidado!/int O/art piso/sub está/ver molhado/adj', { 0: 'Solta o aviso de uma vez.', 2: 'É o nome do chão. Há "o" antes.', 4: 'Diz como está o piso, e varia: a rua molhada.' }],
  ['Eu/pro piso/ver devagar/adv', { 1: 'Aqui é a ação de pisar: eu piso, ela pisa.' }], ['Choveu/ver muito,/adv mas/con saímos/ver', { 1: 'Mostra quanto choveu.', 2: 'Liga e mostra contraste.' }]
];
const revclasses = {
  id: 'revclasses', nome: 'Revisão: as dez classes na frase',
  texto: `<h3>Comece aqui: a frase do dia</h3>
    <p>"Ufa! Minha irmã finalmente encontrou duas chaves velhas e a carteira no carro."</p>
    <p>As dez classes estão aqui. No começo do módulo elas eram só nomes em uma lista. Agora você sabe o que cada uma faz. Vamos juntar tudo.</p>
    ${linhas([['Ufa!', '<b>interjeição</b>: solta o alívio'], ['Minha', '<b>pronome</b>: de quem é a irmã'], ['irmã', '<b>substantivo</b>: nome'], ['finalmente', '<b>advérbio</b>: mostra que demorou'], ['encontrou', '<b>verbo</b>: a ação'], ['duas', '<b>numeral</b>: quantas'], ['chaves', '<b>substantivo</b>: nome'], ['velhas', '<b>adjetivo</b>: como são as chaves'], ['e', '<b>conjunção</b>: liga dois itens'], ['a', '<b>artigo</b>: apresenta carteira'], ['carteira', '<b>substantivo</b>: nome'], ['no', '<b>preposição e artigo</b> grudados: em + o'], ['carro', '<b>substantivo</b>: nome']])}
    <h3>1. Um caminho que funciona</h3>
    <p>Diante de uma frase, siga esta ordem. Do mais fácil de achar para o mais difícil:</p>
    ${linhas([['1. Ache o <b>verbo</b>', 'o que muda com eu, ela, nós, ontem, amanhã'], ['2. Ache os <b>nomes</b>', 'aceitam o, a, um, uma antes'], ['3. Veja quem <b>acompanha</b> os nomes', 'artigo, adjetivo, numeral, pronome'], ['4. Veja o que <b>não muda</b>', 'mostra como, quando, onde: advérbio; liga: preposição ou conjunção'], ['5. O que <b>sobrou solto</b>', 'interjeição']])}
    <h3>2. Dois testes que resolvem quase tudo</h3>
    ${tab(['Teste', 'Se der certo'], [['Troque por <b>feminino ou plural</b>', 'mudou junto com o nome: adjetivo, artigo, numeral ou pronome'], ['Ficou <b>parado</b>', 'advérbio, preposição, conjunção ou interjeição']])}
    ${linhas([['O rapaz alto fala alto.', 'troque: a moça <b>alta</b> fala <b>alto</b>'], ['alta', 'mudou: adjetivo'], ['alto', 'ficou parado: advérbio']])}
    <h3>3. As palavras que mais trocam de papel</h3>
    <p>A palavra <b>o</b> (e também a, os, as):</p>
    ${linhas([['<b>O</b> livro caiu.', 'apresenta livro: artigo'], ['Peguei <b>o</b> livro e <b>o</b> guardei.', 'o segundo fica no lugar de "o livro": pronome']])}
    <p>A palavra <b>a</b> tem mais um papel:</p>
    ${linhas([['Fui <b>a</b> Santos.', 'liga, como "para": preposição']])}
    <p>A palavra <b>que</b>:</p>
    ${linhas([['O bolo <b>que</b> comi estava bom.', 'cabe "o qual": pronome'], ['Acho <b>que</b> vai chover.', 'só encaixa: conjunção'], ['<b>Que</b> lindo é o mar!', 'quão lindo, mostra quanto: advérbio'], ['<b>Que</b> dia!', 'acompanha um nome: pronome']])}
    <p>As palavras <b>muito</b> e <b>como</b>:</p>
    ${linhas([['Tenho <b>muita</b> sede.', 'acompanha nome e muda: pronome'], ['Ela é <b>muito</b> calma.', 'fica parado: advérbio'], ['<b>Como</b> você foi?', 'de que jeito: advérbio'], ['<b>Como</b> chovia, fiquei.', 'porque: conjunção'], ['Eu <b>como</b> pão.', 'a ação de comer: verbo']])}
    <h3>4. O truque do "o" antes</h3>
    <p>Quase qualquer palavra vira nome quando ganha um "o" na frente:</p>
    ${linhas([['O <b>jantar</b> esfriou.', 'era verbo'], ['O <b>azul</b> acalma.', 'era adjetivo'], ['Ela disse um <b>não</b>.', 'era advérbio'], ['Quero saber o <b>porquê</b>.', 'era conjunção']])}
    <h3>5. O que vem depois</h3>
    <p>Até aqui, olhamos cada palavra e a sua classe: isso é <b>Morfologia</b>. No próximo módulo, a <b>Sintaxe</b>, veremos como as palavras se organizam na frase: quem é o sujeito, o que completa o verbo, como tudo combina.</p>
    ${resumo('comece pelo verbo, depois os nomes, depois quem os acompanha, e por fim o que não muda. Troque por feminino ou plural: mudou, acompanha o nome; ficou parado, é invariável. A classe depende da frase: pergunte sempre o que a palavra faz ali.')}`,
  banco: [
    [1, 'Em <b>A moça gentil abriu a porta</b>, qual palavra diz <b>como é</b> alguém?', 'gentil', [['moça', 'É o nome de quem abriu: substantivo.'], ['abriu', 'É a ação: verbo.'], ['porta', 'É o nome da coisa: substantivo.']], ['Como é a moça? Gentil.', 'É um adjetivo.']],
    [1, 'Qual é o melhor <b>primeiro passo</b> para descobrir as classes de uma frase?', 'Achar o verbo', [['Contar as palavras', 'O número de palavras não mostra a função delas.'], ['Achar a palavra mais comprida', 'O tamanho não decide a classe.'], ['Decorar uma lista de palavras', 'A mesma palavra muda de classe conforme a frase.']], ['O verbo muda com a pessoa e o tempo: é fácil de achar.', 'Depois dele, procure os nomes.']],
    ce(1, 'Em <b>Dois cães latiram</b>, a palavra <b>dois</b> é numeral.', true, ['Quantos cães? Dois.', 'Mostra quantidade: numeral.']),
    [2, 'Em <b>Comprei a fruta e a lavei</b>, os dois <b>a</b> são…', 'artigo e pronome, nessa ordem', [['dois artigos', 'O segundo não apresenta nome: vem antes de um verbo.'], ['pronome e artigo, nessa ordem', 'Está trocado.'], ['duas preposições', 'Nenhum dos dois equivale a "para".']], ['A fruta: apresenta o nome. Artigo.', 'A lavei: fica no lugar de "a fruta". Pronome.'], 'antes de nome, artigo; no lugar do nome, pronome.'],
    [2, 'Em qual frase <b>como</b> é verbo?', 'Como arroz todo dia.', [['Como você se chama?', 'Pergunta de que jeito: advérbio.'], ['Como chovia, fiquei em casa.', 'Mostra o motivo: conjunção.'], ['Ela nada como um peixe.', 'Compara: conjunção.']], ['Troque a pessoa: ela come arroz, nós comemos.', 'Mudou: é o verbo comer.']],
    ce(2, 'Em <b>Elas moram perto</b>, a palavra <b>perto</b> deveria ir para o plural.', false, ['Perto mostra onde elas moram: advérbio.', 'Advérbio não muda: ele mora perto, elas moram perto.']),
    [2, 'Em qual frase a palavra destacada virou <b>substantivo</b>?', 'O <b>olhar</b> dela é calmo.', [['Vou <b>olhar</b> o mapa.', 'É uma ação: verbo.'], ['Ela está <b>calma</b>.', 'Diz como ela está: adjetivo.'], ['Ela olhou <b>calmamente</b>.', 'Mostra como olhou: advérbio.']], ['Há "o" antes de olhar.', 'Virou o nome do jeito de olhar: substantivo.'], 'ganhou "o" ou "um" na frente? Costuma ser nome.'],
    [3, 'Em <b>Que lindo o presente que ganhei</b>, os dois <b>que</b> são…', 'advérbio e pronome relativo, nessa ordem', [['duas conjunções', 'O segundo retoma presente: "o qual ganhei".'], ['pronome relativo e advérbio, nessa ordem', 'Está trocado.'], ['dois pronomes relativos', 'O primeiro não retoma nenhum nome: mostra quanto é lindo.']], ['Que lindo: quão lindo. Mostra quanto: advérbio.', 'O presente que ganhei: o qual ganhei. Pronome relativo.']],
    [3, 'Qual opção traz, <b>nessa ordem</b>, preposição, artigo e substantivo?', 'sobre a mesa', [['a mesa grande', 'É artigo, substantivo e adjetivo.'], ['minha mesa nova', 'É pronome, substantivo e adjetivo.'], ['mas a mesa', 'Mas é conjunção.']], ['Sobre: liga. Preposição.', 'A: apresenta mesa. Artigo.', 'Mesa: nome. Substantivo.']],
    [3, 'Em <b>O ajudante trabalhou bastante e tem bastantes ideias</b>, por que só o segundo <b>bastante</b> mudou?', 'Porque o segundo acompanha um nome no plural, e o primeiro mexe com o verbo', [['Porque o segundo está no fim da frase', 'O lugar na frase não decide.'], ['Porque o primeiro está errado', 'Os dois estão certos.'], ['Porque ajudante está no singular', 'Quem decide é a palavra que cada um acompanha.']], ['Trabalhou bastante: trabalhou muito. Advérbio, parado.', 'Bastantes ideias: muitas ideias. Pronome, muda com o nome.'], 'troque por muito: se der "muitas", use bastantes.']
  ],
  geradores: [deTipo(TREV, CL, PQ, 'Na frase, a palavra destacada é…')],
  extra(el) { PT.frase(el, 'Descubra todas as classes', 'Toque em uma palavra e diga o que ela é ali. Complete a frase inteira.', CL, PQ, FR_REV); }
};

const TODOS = [partes, derivacao, composicao, classes, subst1, subst2, adjetivo, pronome1, pronome2, pronome3, artigo, numeral, adverbio, preposicao, conjuncao, verbo1, verbo2, verbo3, verbo4, verbo5, vozes, interjeicao, revclasses];
// pedaços como -eiro e in- não podem quebrar no hífen no fim da linha
TODOS.forEach(t => { t.texto = t.texto.replace(/(^|[\s>(])(-[a-zçãêéíó]+)/g, '$1<span class="nb">$2</span>').replace(/([a-zãêéíó]+-)(?=[<,.; ])/g, '<span class="nb">$1</span>'); });
// ================= FONTES (nomes no rodapé; endereços no README) =================
const VOLP = 'VOLP, Academia Brasileira de Letras', ETEC = 'Rede e-Tec Brasil, Português Instrumental, aula 8', UFS = 'Universidade Federal de Sergipe, Colégio de Aplicação, roteiro de classes de palavras', ALESP = 'Manual da Assembleia Legislativa do Estado de São Paulo', TRF3 = 'Tribunal Regional Federal da 3ª Região, Conexão Emag', UFMG = 'Universidade Federal de Minas Gerais, Faculdade de Letras',
  CNJ = 'Conselho Nacional de Justiça, livreto de língua portuguesa', SENADO = 'Manual de Comunicação do Senado Federal', PRES = 'Manual de Redação da Presidência da República', DEC = 'Decreto 9.758/2019', TJSC = 'Tribunal de Justiça de Santa Catarina, Dicas de português',
  STJ = 'Superior Tribunal de Justiça, dicas de português', TJPE = 'Tribunal de Justiça de Pernambuco, Revista Conecta', TJMG = 'Tribunal de Justiça de Minas Gerais, Gotas da Língua Portuguesa', RELIN = 'Universidade Federal de Minas Gerais, Revista de Estudos da Linguagem';
const FONTES = { partes: [ETEC], derivacao: [ETEC, UFMG, VOLP], composicao: [ETEC, VOLP], classes: [UFS], subst1: [UFS, VOLP], subst2: [ALESP, VOLP], adjetivo: [ALESP, TRF3, VOLP],
  pronome1: [UFS, TRF3, PRES, DEC], pronome2: [UFS, SENADO, TRF3], pronome3: [UFS, TRF3, SENADO, TJSC], artigo: [UFS, CNJ, TRF3], numeral: [UFS, CNJ, VOLP], adverbio: [UFS, CNJ, TRF3], preposicao: [UFS, CNJ, SENADO, TRF3], conjuncao: [UFS, CNJ, TRF3],
  verbo1: [UFS, CNJ], verbo2: [CNJ], verbo3: [CNJ, RELIN], verbo4: [CNJ, TJSC, TJMG], verbo5: [CNJ, TRF3, TJPE, TJMG], vozes: [CNJ, STJ], interjeicao: [UFS, VOLP], revclasses: [UFS] };
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
PT.modulo({ n: 2, nome: 'Morfologia', topicos: TODOS.map(comFontes) });
}
