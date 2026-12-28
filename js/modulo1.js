/* Módulo 1 — Fonologia
   Cada exercício do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para lembrar]
   Acrescente exercícios novos sempre NO FIM do banco: a posição é o código usado para guardar os erros.
   Textos, exemplos e exercícios escritos para este app. Fontes de conferência: ver README.md. */
'use strict';
{
const { rnd, pick, ce, tab, linhas, resumo, embaralhar } = PT;
const b = x => `<b>${x}</b>`;
const falta = w => w.replace(/_+/g, '<b>__</b>');

// ================= BANCOS DE PALAVRAS (usados nos geradores e nos recursos) =================
// sons: ver PT.lerSons em recursos.js
const SONS = {
  1: ['g a t o', 'b o l a', 'd e d o', 'p i p a', 'm a l a', 'v i d a', 'c a b e l o', 'p a n e l a'],
  2: ['ch=x u v a', 'f o lh a', 'n i nh o', 'c a rr o', 'm a ss=s a', 'h= o r a', 'c am=ã p o', 'd en=ẽ t e', 'qu=k e i j o', 'ch=x i n e l o', 't e lh a d o', 'h= o t e l'],
  3: ['t á x=k+s i', 'f i x=k+s o', 'b o x=k+s e', 'h= o j e', 'n a sc=s e r', 'p a ss=s a r i nh o', 't an=ã qu=k e', 'c on=õ ch=x a', 'b om=õ b om=õ', 'gu=g e rr a', 'qu=k en=ẽ t e']
};
const porque1 = g => g.sons.length === 0 ? `O h de "${g.l}" não tem som.` : g.sons.length === 2 ? 'O x é uma letra só, mas aqui faz dois sons: k e s.' : /^[aeiou][mn]$/.test(g.l) ? `"${g.l}" é um som só: a vogal sai pelo nariz.` : g.l.length > 1 ? `"${g.l}" são duas letras e um som só.` : '';
const contaSom = nv => {
  const s = pick(SONS[nv]), w = PT.palavraSons(s), n = PT.contaSons(s), er = [];
  if (w.length !== n) er.push([String(w.length), 'Esse é o número de letras, não o de sons.']);
  [n - 1, n + 1, n + 2, n - 2].filter(x => x > 1 && x !== w.length).forEach(x => er.push([String(x), 'Conte de novo, falando a palavra bem devagar.']));
  const mot = PT.lerSons(s).map(porque1).filter(Boolean).map(t => t.replace('O h de "h"', 'O h do começo'));
  return { nv, q: `Quantos sons tem a palavra ${b(w)}?`, certa: String(n), erradas: er, passos: [`Escrita: ${w.length} letras.`, ...(mot.length ? mot : ['Aqui cada letra faz um som.']), `Total: <mark>${n} sons</mark>.`] };
};
// sílabas: [divisão, posição da forte contando do fim (1, 2 ou 3), nível]
const SIL = [['ba-na-na', 2, 1], ['to-ma-te', 2, 1], ['sa-pa-to', 2, 1], ['ca-mi-sa', 2, 1], ['mú-si-ca', 3, 1], ['ja-ne-la', 2, 1], ['a-ba-ca-xi', 1, 1], ['ge-la-dei-ra', 2, 1],
  ['ma-ri-nhei-ro', 2, 2], ['trei-na-dor', 1, 2], ['sor-ve-te', 2, 2], ['pa-lha-ço', 2, 2], ['ca-mi-nhão', 1, 2], ['lâm-pa-da', 3, 2], ['mé-di-co', 3, 2], ['co-ra-ção', 1, 2], ['pás-sa-ro', 3, 2], ['cor-re-dor', 1, 2], ['a-ma-re-lo', 2, 2], ['co-e-lho', 2, 2],
  ['ad-vo-ga-do', 2, 3], ['nas-ci-men-to', 2, 3], ['ex-ce-len-te', 2, 3], ['a-tle-ta', 2, 3], ['ex-ce-ção', 1, 3], ['bi-sa-vó', 1, 3], ['de-sa-ni-ma-do', 2, 3], ['ins-tru-men-to', 2, 3], ['pneu-má-ti-co', 3, 3], ['su-pe-rá-vel', 2, 3], ['ca-a-tin-ga', 2, 3], ['ra-i-nha', 2, 3], ['pers-pi-caz', 1, 3]];
const divide = nv => {
  const [s, , ] = pick(SIL.filter(x => x[2] === nv)), p = s.split('-'), er = [];
  const poe = (a, por) => er.push([a.join('-'), por]);
  for (let i = 0; i < p.length - 1; i++) {
    const [x, y] = [p[i], p[i + 1]], troca = (m, n) => { const a = p.slice(); a[i] = m; a[i + 1] = n; return a; };
    const diz = (m, n) => { const sem = [m, n].find(z => !/[aeiouáéíóúâêôãõ]/.test(z)); return sem ? `O pedaço "${sem}" ficou sem vogal, e toda sílaba precisa de uma.` : 'Fale devagar: a voz não para nesse ponto.'; };
    if (x.length > 1) poe(troca(x.slice(0, -1), x.slice(-1) + y), diz(x.slice(0, -1), x.slice(-1) + y));
    if (y.length > 1) poe(troca(x + y[0], y.slice(1)), diz(x + y[0], y.slice(1)));
    if (/[aeiou]$/.test(x) && /^[aeiou]/.test(y)) poe([...p.slice(0, i), x + y, ...p.slice(i + 2)], 'As duas vogais são fortes: cada uma fica na sua sílaba.');
  }
  const mot = [[/(\w*[r])-r/, 'O rr se separa: um r para cada lado.'], [/s-s/, 'O ss se separa: um s para cada lado.'], [/s-c|x-c/, 'Esse par de letras se separa: uma para cada lado.'], [/-(\w*)(nh|lh|ch)/, 'nh, lh e ch nunca se separam.'], [/a-a|a-i-|o-e/, 'Duas vogais fortes vizinhas ficam em sílabas diferentes.'], [/d-v/, 'O d ficou sem vogal depois dele: fecha a sílaba de trás.'], [/a-tl/, 'Consoante + l fica junta: a-tle-ta.'], [/^pn/, 'No começo da palavra não há sílaba antes: o pn fica junto.'], [/ns-/, 'O s ficou sem vogal depois dele: fecha a sílaba de trás.']].filter(([r]) => r.test(s)).map(x => x[1]);
  return { nv, q: `Qual é a divisão certa de ${b(p.join(''))}?`, certa: s, erradas: embaralhar(er), passos: ['Fale devagar e conte as vogais fortes: cada uma forma uma sílaba.', ...mot, `Fica <mark>${s}</mark>: ${p.length} sílabas.`] };
};
const NOMES = { 1: 'oxítona', 2: 'paroxítona', 3: 'proparoxítona' }, LUGAR = { 1: 'a última', 2: 'a penúltima', 3: 'a antepenúltima' };
const classe = nv => {
  const [s, t] = pick(SIL.filter(x => x[2] === nv)), p = s.split('-'), f = p[p.length - t];
  return { nv, q: `A palavra ${b(p.join(''))} é…`, certa: NOMES[t], erradas: [1, 2, 3].filter(x => x !== t).map(x => [NOMES[x], `Seria se a forte fosse ${LUGAR[x]}: "${p[p.length - x]}".`]), passos: [`Separe: ${s}.`, `A mais forte é "${f}".`, `Conte do fim: é ${LUGAR[t]} sílaba. Logo, <mark>${NOMES[t]}</mark>.`] };
};
const forte = nv => {
  const [s, t] = pick(SIL.filter(x => x[2] === nv)), p = s.split('-'), f = p[p.length - t];
  return { nv, q: `Qual é a sílaba mais forte de ${b(p.join(''))}?`, certa: f, erradas: p.filter(x => x !== f).map(x => [x, 'Essa sai mais fraca na fala.']), passos: ['Chame a palavra como quem chama alguém de longe.', `A voz sobe e demora em <mark>${f}</mark>.`] };
};
// letra que falta: [palavra com __, letra certa, outra letra, por quê, nível, { letra: aviso }]
// o aviso é para quando a troca dá outra palavra que existe (conferir no VOLP); o que vem depois de ":" é só dica de sentido
const lacuna = lista => nv => {
  const l = lista.filter(x => x[4] === nv), [w, c, o, por, , aviso] = pick(l.length ? l : lista), so = w.split('→ ').pop().split(':')[0], certa = so.replace(/_+/, c);
  return { nv, q: `O que completa ${falta(w)}?`, certa: c, erradas: [].concat(o).map(x => [x, aviso && aviso[x] || `Com "${x}" ficaria "${so.replace(/_+/, x)}". Aqui, o certo é "${certa}".`]), passos: [por, `Escreve-se <mark>${certa}</mark>.`] };
};

// ================= 1. FONEMA E LETRA =================
const fonema = {
  id: 'fonema', nome: 'Letra e som',
  texto: `<h3>Comece aqui: um recado por voz</h3>
    <p>Alguém manda um áudio: "Leva a chave!". Você <b>ouve</b> os sons. Se a mesma pessoa escrever a mensagem, você <b>vê</b> as letras. É a mesma palavra, de dois jeitos.</p>
    <ul><li><b>Letra</b> é o desenho que a gente escreve e lê.</li><li><b>Fonema</b> é cada som que a gente fala e ouve. Não se assuste com o nome: fonema quer dizer <b>som da fala</b>.</li></ul>
    <p><b>Fonologia</b>, o nome deste módulo, é o estudo desses sons.</p>
    <h3>Um som troca, a palavra muda</h3>
    <p>Diga <b>p</b>ato, <b>r</b>ato, <b>m</b>ato. Só o primeiro som mudou, e cada palavra quer dizer outra coisa. É para isso que os fonemas servem: separar uma palavra da outra.</p>
    <h3>Letras e sons nem sempre empatam</h3>
    <p>Em <b>gato</b>, empatam: 4 letras e 4 sons. Agora fale <b>chave</b> bem devagar:</p>
    ${PT.fichasSons('ch=x a v e')}
    ${linhas([['c + h', 'duas letras, mas você ouve um som só, como o x de xale'], ['a, v, e', 'um som para cada letra'], [b('5 letras e 4 sons'), 'a escrita tem uma letra a mais que a fala']])}
    <h3>As três surpresas</h3>
    ${tab(['O que acontece', 'Exemplo', 'Conta'], [['Duas letras, um som', 'fo<b>lh</b>a', '5 letras, 4 sons'], ['Letra sem som: o h do começo', '<b>h</b>ora', '4 letras, 3 sons'], ['Uma letra, dois sons: o x que se fala "ks"', 'tá<b>x</b>i', '4 letras, 5 sons']])}
    <h3>Como contar sem errar</h3>
    ${linhas([['banho', 'a palavra escrita: 5 letras'], ['b · a · nh · o', 'falei devagar e parei em cada som'], [b('4 sons'), 'o nh vale um só']])}
    ${resumo('letra se vê, fonema se ouve. Para contar fonemas, esqueça a escrita e conte o que você fala.')}`,
  banco: [
    [1, 'O que é um fonema?', 'Um som da fala', [['Um desenho que representa um som', 'Esse é o papel da letra.'], ['Um pedaço da palavra dito de uma vez', 'Isso é a sílaba, que pode ter vários sons.'], ['O sentido da palavra', 'O fonema ajuda a separar palavras, mas sozinho não tem sentido.']], ['Pense no ouvido, não no olho.', 'O que se ouve é som: fonema.'], 'letra se vê, fonema se ouve.'],
    [1, 'Compare <b>faca</b> e <b>vaca</b>. O que faz uma palavra virar a outra?', 'A troca de um som', [['A troca de uma sílaba inteira', 'O final "ca" e o "a" continuam iguais: mudou só o começo.'], ['O número de letras', 'As duas têm 4 letras.'], ['O acento', 'Nenhuma das duas tem acento escrito.']], ['Fale as duas: fa-ca, va-ca.', 'Só o primeiro som mudou, de f para v.', 'Um fonema diferente já basta para formar outra palavra.']],
    ce(1, 'Na palavra <b>pipa</b>, o número de letras é igual ao número de sons.', true, ['Letras: p, i, p, a. São 4.', 'Sons: p, i, p, a. Também 4.', 'Empatou.']),
    [2, 'Em <b>hotel</b>, qual letra não representa som nenhum?', 'h', [['o', 'Você ouve o "o" logo no começo.'], ['t', 'O t é ouvido em "tel".'], ['l', 'O l é ouvido no final.']], ['Fale a palavra: "otel".', 'O h está na escrita, mas não é ouvido.', 'São 5 letras e 4 sons.'], 'h no começo da palavra não tem som.'],
    [2, 'Qual destas palavras tem <b>menos sons do que letras</b>?', 'ninho', [['lata', 'Quatro letras e quatro sons.'], ['pedal', 'Cinco letras e cinco sons.'], ['táxi', 'Tem mais sons do que letras: o x vale por dois.']], ['Procure duas letras que fazem um som só.', 'Em ninho, o nh é um som.', 'São 5 letras e 4 sons.']],
    ce(2, 'A mesma letra sempre representa o mesmo som.', false, ['Teste com o x: xícara, exame, táxi.', 'Em xícara ele soa como ch; em exame, como z; em táxi, como ks.', 'A letra é a mesma, mas o som muda.']),
    [3, 'Qual destas palavras tem <b>mais sons do que letras</b>?', 'fixo', [['peixe', 'O x aqui faz um som só, como ch.'], ['texto', 'O x aqui soa como s: um som só.'], ['exame', 'O x aqui soa como z: um som só.']], ['Só o x falado como "ks" vale por dois sons.', 'Fale: fi-kso.', 'São 4 letras e 5 sons: f, i, k, s, o.']],
    [3, 'Quantas letras e quantos sons há em <b>chuchu</b>?', '6 letras e 4 sons', [['6 letras e 6 sons', 'O ch são duas letras para um som.'], ['4 letras e 6 sons', 'Está trocado: a escrita é que tem mais.'], ['6 letras e 5 sons', 'O ch aparece duas vezes: desconte os dois.']], ['Conte as letras: c, h, u, c, h, u. São 6.', 'Agora os sons: ch, u, ch, u.', 'São 4 sons.']]
  ],
  geradores: [contaSom],
  extra(el) { PT.sons(el, [...SONS[1].slice(0, 3), ...SONS[2], ...SONS[3].slice(0, 5)]); }
};

// ================= 2. VOGAL, SEMIVOGAL E CONSOANTE =================
const vogais = {
  id: 'vogais', nome: 'Vogal, semivogal e consoante',
  texto: `<h3>Comece aqui: grite "gol!"</h3>
    <p>Grite gooool. Qual som você consegue esticar até faltar o ar? O <b>o</b>. Já o <b>g</b> dá um estalo e acaba.</p>
    <p>É que o ar encontra caminhos diferentes:</p>
    <ul><li><b>Vogal</b>: o ar sai livre pela boca. Tente: aaaa, eeee.</li><li><b>Consoante</b>: alguma coisa atrapalha a passagem do ar, como os lábios no <b>p</b> ou a língua no <b>t</b>.</li></ul>
    <h3>A vogal manda na sílaba</h3>
    <p><b>Sílaba</b> é cada pedaço da palavra dito de uma vez: <b>me-sa</b> tem duas. Toda sílaba tem uma vogal, e <b>só uma</b>. Existe sílaba sem consoante (o <b>a</b> de a-mor), mas não existe sílaba sem vogal.</p>
    <h3>A semivogal: a ajudante</h3>
    <p>Diga <b>pai</b>. A boca abre no <b>a</b> e escorrega de leve para o <b>i</b>. Tudo sai de uma vez, então é uma sílaba só. Como só cabe uma vogal, quem é ela?</p>
    ${linhas([['p<b>a</b>i', 'o a é o som mais forte: é a vogal'], ['pa<b>i</b>', 'o i sai fraquinho, apoiado no a: é a semivogal']])}
    <p><b>Semi</b> quer dizer "metade". A semivogal é um som de <b>i</b> ou de <b>u</b> que não aguenta uma sílaba sozinho.</p>
    <h3>O mesmo i, dois papéis</h3>
    ${tab(['Palavra', 'Sílabas', 'O i é…'], [['pais (pai e mãe)', 'pais', 'semivogal: fraco, junto do a'], ['país (Brasil)', 'pa-ís', 'vogal: forte, dono da sílaba']])}
    <h3>Cuidado: vale o som, não a letra</h3>
    <p>Em <b>mãe</b>, a letra é <b>e</b>, mas o som é de i fraco: "mãi". Em <b>pão</b>, a letra é <b>o</b>, mas o som é de u fraco: "pãu". Nos dois casos, é semivogal.</p>
    <p>A letra <b>a</b> é sempre vogal, nunca semivogal.</p>
    ${resumo('vogal é o som livre e forte, um por sílaba. Semivogal é o i ou u fraco encostado na vogal. Consoante é o som com obstáculo.')}`,
  banco: [
    [1, 'Quantas vogais pode haver em uma sílaba?', 'Só uma', [['Nenhuma, se houver consoante', 'Sem vogal não existe sílaba.'], ['Até duas', 'Se houver dois sons vocálicos juntos, um deles é semivogal.'], ['Quantas couberem', 'O segundo som forte já começa outra sílaba.']], ['A vogal é o centro da sílaba.', 'Cada sílaba tem um centro só.'], 'uma sílaba, uma vogal.'],
    [1, 'Em qual destes sons o ar sai livre, sem obstáculo?', 'a', [['p', 'Os lábios se fecham antes de o som sair.'], ['t', 'A língua encosta atrás dos dentes.'], ['f', 'Os dentes encostam no lábio.']], ['Fale cada som e repare na boca.', 'No a, nada se encosta: o ar passa livre. É vogal.']],
    ce(1, 'Existe sílaba sem consoante.', true, ['Separe a-mi-go.', 'A primeira sílaba é só o a.', 'O que nunca falta é a vogal.']),
    [2, 'Na palavra <b>noite</b> (noi-te), qual é a semivogal?', 'i', [['o', 'É o som mais forte da primeira sílaba: a vogal.'], ['e', 'É a vogal da segunda sílaba.'], ['n', 'É consoante.']], ['Olhe a sílaba noi: há dois sons vocálicos, o e i.', 'O o é mais forte: vogal.', 'O i se apoia nele: semivogal.']],
    [2, 'Em qual palavra o <b>u</b> é vogal, e não semivogal?', 'uva', [['couve', 'Em cou, o u é fraco e se apoia no o.'], ['pauta', 'Em pau, o u é fraco e se apoia no a.'], ['neutro', 'Em neu, o u é fraco e se apoia no e.']], ['Separe: u-va.', 'O u está sozinho na sílaba.', 'Se segura a sílaba sozinho, é vogal.']],
    ce(2, 'Em <b>país</b> (pa-ís), a letra i representa uma semivogal.', false, ['Separe: pa-ís.', 'O i está em outra sílaba, e é o som forte dela.', 'Logo, é vogal. Semivogal é o i de pais, que cabe numa sílaba só.']),
    [3, 'Na palavra <b>limão</b> (li-mão), que som a letra <b>o</b> representa?', 'Uma semivogal, com som de u', [['Uma vogal, com som de o', 'A vogal da sílaba é o ã, mais forte.'], ['Uma consoante', 'O ar sai livre: não é consoante.'], ['Nenhum som', 'Você ouve o final: "limãu".']], ['Fale devagar: li-mãu.', 'O ã é forte: é a vogal.', 'O o final soa como u fraco: semivogal.'], 'vale o som, não a letra.'],
    [3, 'Em qual palavra a letra <b>e</b> representa uma semivogal?', 'pães', [['peso', 'O e é a vogal da sílaba pe.'], ['café', 'O e é a vogal forte da última sílaba.'], ['teatro', 'Em te-a-tro, o e está sozinho como centro da sílaba.']], ['Procure um e com som de i fraco, junto de outra vogal.', 'Pães se fala "pãis", em uma sílaba.', 'O ã é a vogal; o e é a semivogal.']]
  ],
  extra(el) { PT.classificar(el, 'O i e o u: quem são?', ['Vogal', 'Semivogal'], [['O <b>i</b> de p<b>i</b>-a', 0, 'Pi-a: o i é o centro da primeira sílaba.'], ['O <b>i</b> de l<b>ei</b>-te', 1, 'Lei: o e é forte, e o i se apoia nele.'], ['O <b>u</b> de b<b>u</b>-le', 0, 'Bu-le: o u é o único som vocálico da sílaba.'], ['O <b>u</b> de cé<b>u</b>', 1, 'O é é forte; o u sai fraco.'], ['O <b>u</b> de sa-<b>ú</b>-de', 0, 'O ú está em sílaba própria.'], ['O <b>i</b> de b<b>oi</b>', 1, 'Tudo em uma sílaba: o o é a vogal.'], ['O <b>i</b> de ra-<b>i</b>-nha', 0, 'O i está sozinho na sílaba.'], ['O <b>u</b> de á-g<b>u</b>a', 1, 'Em gua, o a é forte e o u passa rápido.']]); }
};

// ================= 3. ENCONTROS VOCÁLICOS =================
const encvoc = {
  id: 'encvoc', nome: 'Ditongo, tritongo e hiato',
  texto: `<h3>Comece aqui: dividindo o sofá</h3>
    <p>Pense na sílaba como um sofá pequeno, com lugar para <b>uma</b> vogal só. A semivogal é magrinha e cabe ao lado dela. Mas, se chegarem <b>duas vogais</b>, uma delas precisa ir para outro sofá.</p>
    <p>Quando sons vocálicos ficam vizinhos numa palavra, temos um <b>encontro vocálico</b>. Há três tipos.</p>
    <h3>1. Ditongo: dois sons, uma sílaba</h3>
    <p>É uma vogal com uma semivogal, juntas:</p>
    ${linhas([['r<b>ei</b>', 'e forte + i fraco, tudo de uma vez'], ['cha-p<b>éu</b>', 'é forte + u fraco'], ['i-r<b>mão</b>', 'ã forte + som de u fraco, saindo pelo nariz']])}
    <h3>2. Tritongo: três sons, uma sílaba</h3>
    <p><b>Tri</b> quer dizer três. A vogal fica no meio, com uma semivogal de cada lado: Pa-ra-<b>guai</b>, sa-<b>guão</b>.</p>
    <h3>3. Hiato: duas vogais, duas sílabas</h3>
    <p>As duas são fortes e se separam: <b>lu-a</b>, <b>co-e-lho</b>, <b>pi-a-da</b>.</p>
    <h3>O teste: separe em voz alta</h3>
    ${linhas([['pais', 'saiu de uma vez: ditongo'], ['pa-ís', 'a voz parou no meio: hiato']])}
    <h3>Ditongo sobe ou desce?</h3>
    <p>É só ver a ordem da força:</p>
    ${tab(['Nome', 'Ordem', 'Exemplo'], [['<b>Crescente</b>', 'do fraco para o forte', 'á-g<b>ua</b> (u fraco, a forte)'], ['<b>Decrescente</b>', 'do forte para o fraco', 'c<b>ai</b>-xa (a forte, i fraco)']])}
    <h3>Pela boca ou pelo nariz?</h3>
    <p>Em <b>pai</b>, o ar sai só pela boca: ditongo <b>oral</b>. Em <b>mãe</b>, sai também pelo nariz: ditongo <b>nasal</b>. Tape o nariz e fale os dois: só "mãe" fica estranho.</p>
    <p>No fim de palavras como <b>falam</b> e <b>também</b> há um ditongo nasal escondido: fala-se "fálãu" e "tambẽi".</p>
    <h3>Um caso com duas respostas</h3>
    <p>O final de palavras como <b>história</b> costuma ser dito de uma vez, "his-tó-ria", e é tratado como ditongo crescente. Falando bem devagar, também se pode ouvir "his-tó-ri-a". O próprio Acordo Ortográfico diz que essas palavras são "praticamente" ditongos. Aqui usamos o ditongo.</p>
    ${resumo('separe em sílabas. Ficou junto com dois sons: ditongo. Junto com três: tritongo. Separou: hiato.')}`,
  banco: [
    [1, 'O que é um ditongo?', 'Uma vogal e uma semivogal na mesma sílaba', [['Duas vogais em sílabas diferentes', 'Isso é hiato.'], ['Duas consoantes juntas', 'Ditongo é encontro de sons vocálicos.'], ['Duas semivogais com uma vogal no meio', 'Isso é tritongo.']], ['<b>Di</b> quer dizer dois.', 'São dois sons vocálicos, e só cabe uma vogal: a outra é semivogal.', 'Os dois ficam na mesma sílaba.']],
    [1, 'Que encontro há em <b>rua</b> (ru-a)?', 'Hiato', [['Ditongo', 'No ditongo, os dois sons ficam na mesma sílaba.'], ['Tritongo', 'São só dois sons vocálicos.'], ['Nenhum', 'O u e o a são vizinhos: há encontro.']], ['Separe: ru-a.', 'Cada vogal ficou em uma sílaba.', 'Separou: hiato.']],
    ce(1, 'Na palavra <b>beijo</b> (bei-jo) há um ditongo.', true, ['Olhe a sílaba bei.', 'O e é forte, e o i é fraco.', 'Vogal + semivogal na mesma sílaba: ditongo.']),
    [2, 'Qual destas palavras tem <b>hiato</b>?', 'poeta', [['pouco', 'Pou-co: ditongo ou.'], ['peito', 'Pei-to: ditongo ei.'], ['pauta', 'Pau-ta: ditongo au.']], ['Separe cada uma em voz alta.', 'Po-e-ta: o o e o e ficam em sílabas diferentes.']],
    [2, 'O ditongo de <b>azeite</b> (a-zei-te) é…', 'decrescente', [['crescente', 'Seria se o som fraco viesse antes do forte.'], ['nasal', 'O ar sai só pela boca: é oral.']], ['A ordem é e (forte) e depois i (fraco).', 'A força desce: decrescente.']],
    [2, 'Qual palavra tem <b>tritongo</b>?', 'iguais', [['meia', 'Mei-a: o i fica com o e, e o a vai para outra sílaba.'], ['saíram', 'Sa-í-ram: não há três sons vocálicos em uma sílaba.'], ['ideia', 'I-dei-a: ditongo ei, e o a em outra sílaba.']], ['Procure três sons vocálicos em uma sílaba só.', 'I-guais: u fraco, a forte, i fraco.', 'Semivogal + vogal + semivogal: tritongo.'], 'três letras vocálicas juntas nem sempre são tritongo. Separe antes.'],
    [3, 'Qual palavra tem ditongo <b>nasal</b>?', 'mãe', [['pai', 'O ar sai só pela boca: oral.'], ['mau', 'É um ditongo oral.'], ['dói', 'É um ditongo oral.']], ['Fale com o nariz tapado.', '"Mãe" muda: parte do ar sairia pelo nariz.', 'O til mostra isso: ditongo nasal.']],
    [3, 'Em <b>eles cantam</b>, o final <b>am</b> da palavra cantam é…', 'um ditongo nasal, falado "ãu"', [['um hiato', 'Os sons ficam na mesma sílaba: can-tam.'], ['uma vogal seguida da consoante m', 'O m não é ouvido como em "mala".'], ['um tritongo', 'São só dois sons: ã e u.']], ['Fale: "cântãu".', 'Você ouve dois sons na mesma sílaba: ã forte e u fraco.', 'O m só avisa que o som sai pelo nariz.']]
  ],
  extra(el) { PT.classificar(el, 'Ditongo, tritongo ou hiato?', ['Ditongo', 'Tritongo', 'Hiato'], [['l<b>ou</b>ro', 0, 'Lou-ro: os dois sons ficam juntos.'], ['b<b>oa</b>', 2, 'Bo-a: separou.'], ['Urug<b>uai</b>', 1, 'U-ru-guai: três sons em uma sílaba.'], ['tr<b>ei</b>no', 0, 'Trei-no: e forte, i fraco.'], ['s<b>aí</b>da', 2, 'Sa-í-da: o í é forte e fica sozinho.'], ['sag<b>uão</b>', 1, 'Sa-guão: u fraco, ã forte, u fraco.'], ['colég<b>io</b>', 0, 'Co-lé-gio: i fraco, o mais forte. Crescente.'], ['v<b>oo</b>', 2, 'Vo-o: duas vogais iguais, duas sílabas.'], ['bal<b>ão</b>', 0, 'Ba-lão: ditongo nasal.']]); }
};

// ================= 4. DÍGRAFOS E ENCONTROS CONSONANTAIS =================
const digrafos = {
  id: 'digrafos', nome: 'Dígrafo e encontro consonantal',
  texto: `<h3>Comece aqui: a dupla que canta e a dupla que conversa</h3>
    <p>Duas letras lado a lado podem agir de dois jeitos:</p>
    <ul><li>como quem canta junto: você ouve <b>um som só</b>. É o <b>dígrafo</b>;</li><li>como quem conversa: você ouve <b>os dois</b>. É o <b>encontro consonantal</b>.</li></ul>
    ${linhas([['<b>ch</b>uva', 'ouço um som só: dígrafo'], ['<b>pr</b>ato', 'ouço o p e o r: encontro consonantal']])}
    <p><b>Dígrafo</b> vem de "di", dois, e "grafo", escrita: duas letras escritas para um som.</p>
    <h3>Dígrafos de consoante</h3>
    ${tab(['Dígrafo', 'Exemplo'], [['ch, lh, nh', 'chave, milho, unha'], ['rr, ss', 'terra, osso'], ['sc, sç, xc', 'piscina, cresça, exceto'], ['gu, qu (u que não se ouve)', 'guia, quilo']])}
    <h3>Dígrafos de vogal</h3>
    <p>O m e o n às vezes não têm som próprio: só avisam que a vogal sai pelo nariz. Em <b>canto</b>, você fala "cãto". O <b>an</b> é um som só.</p>
    <p>Isso ocorre com a, e, i, o, u seguidos de <b>m</b> ou <b>n</b> na mesma sílaba: s<b>am</b>ba, d<b>en</b>te, l<b>im</b>po, <b>on</b>da, m<b>un</b>do.</p>
    <h3>O teste do ouvido</h3>
    <p>As mesmas letras podem mudar de grupo. O que decide é o som:</p>
    ${tab(['Letras', 'Um som: dígrafo', 'Dois sons: não é dígrafo'], [['sc', 'na<b>sc</b>er', 'ca<b>sc</b>a'], ['qu', '<b>qu</b>eijo', 'a<b>qu</b>ário (ouço o u)'], ['gu', 'fo<b>gu</b>ete', 'lin<b>gu</b>iça (ouço o u)']])}
    <p>Em aquário e linguiça, o <b>u</b> é semivogal: forma ditongo com a vogal seguinte.</p>
    <h3>Encontros que ficam juntos e que se separam</h3>
    <p>Com <b>l</b> ou <b>r</b> depois, costumam ficar na mesma sílaba: <b>bl</b>u-sa, li-<b>vr</b>o. Outros se dividem: ri<b>t-m</b>o, po<b>r-t</b>a.</p>
    ${resumo('fale a palavra. Ouviu um som para duas letras: dígrafo. Ouviu as duas consoantes: encontro consonantal.')}`,
  banco: [
    [1, 'O que é um dígrafo?', 'Duas letras que representam um som só', [['Duas letras que representam dois sons', 'Se as duas são consoantes ouvidas, é encontro consonantal.'], ['Uma letra que representa dois sons', 'É o que acontece com o x de táxi, e não é dígrafo.'], ['Duas vogais na mesma palavra', 'Dígrafo trata de letras com um som só.']], ['"Di" é dois; "grafo" é escrita.', 'Duas letras na escrita, um som na fala.']],
    [1, 'Qual palavra tem dígrafo?', 'milho', [['livro', 'No vr, você ouve o v e o r.'], ['blusa', 'No bl, você ouve o b e o l.'], ['festa', 'No st, você ouve o s e o t.']], ['Procure duas letras com um som só.', 'Em milho, o lh é um som.']],
    ce(1, 'Em <b>braço</b>, as letras <b>br</b> formam um encontro consonantal.', true, ['Fale devagar: b-r-aço.', 'Você ouve o b e ouve o r.', 'Dois sons de consoante: encontro consonantal.']),
    [2, 'Em qual palavra o <b>qu</b> é dígrafo?', 'quilo', [['quase', 'Você ouve o u: "kuase".'], ['aquarela', 'Você ouve o u: "akuarela".'], ['tranquilo', 'Você ouve o u: "trankuilo".']], ['O qu é dígrafo quando o u fica calado.', 'Em quilo, fala-se "kilo".'], 'u calado: dígrafo. U falado: não é.'],
    [2, 'Em <b>tempo</b>, qual é o dígrafo?', 'em', [['mp', 'O m não se liga ao p: ele deixa o e nasal.'], ['te', 'O t e o e têm cada um o seu som.'], ['po', 'O p e o o têm cada um o seu som.']], ['Fale: "tẽpo".', 'O m não é ouvido sozinho: só faz o e sair pelo nariz.', 'Então em é o dígrafo.']],
    ce(2, 'Em <b>descida</b> e em <b>escada</b>, as letras <b>sc</b> formam dígrafo.', false, ['Em descida, o sc é um som só: dígrafo.', 'Em escada, você ouve o s e depois o som de k: dois sons.', 'Só a primeira tem dígrafo.']),
    [3, 'Qual palavra tem <b>dígrafo e encontro consonantal</b>?', 'trabalho', [['prata', 'Só o encontro pr.'], ['chuveiro', 'Só o dígrafo ch.'], ['amigo', 'Nenhum dos dois.']], ['Tr: ouço o t e o r. É encontro consonantal.', 'Lh: um som só. É dígrafo.', 'Trabalho tem os dois.']],
    [3, 'Quantos dígrafos há em <b>cachorrinho</b>?', 'Três', [['Um', 'Há mais: olhe depois do o e no final.'], ['Dois', 'Falta um. Procure ch, rr e nh.'], ['Nenhum', 'O ch já é um dígrafo.']], ['Ca-<b>ch</b>o<b>r-r</b>i-<b>nh</b>o.', 'O ch, o rr e o nh têm um som cada.', 'São três: 11 letras e 8 sons.']]
  ],
  geradores: [nv => contaSom(Math.max(2, nv))],
  extra(el) { PT.classificar(el, 'Um som ou dois?', ['Dígrafo', 'Encontro consonantal'], [['fi<b>lh</b>o', 0, 'O lh é um som só.'], ['<b>cl</b>ube', 1, 'Ouço o c e o l.'], ['pá<b>ss</b>aro', 0, 'O ss é um som só.'], ['a<b>dv</b>ogado', 1, 'Ouço o d e o v, mesmo que muita gente ponha um i no meio ao falar.'], ['<b>gu</b>itarra', 0, 'O u não é ouvido.'], ['ca<b>rt</b>a', 1, 'Ouço o r e o t.'], ['pi<b>sc</b>ina', 0, 'O sc tem um som só, de s.'], ['pi<b>sc</b>ar', 1, 'Ouço o s e o som de k.'], ['p<b>on</b>te', 0, 'O on é um o nasal: um som só.']]); }
};

// ================= 5. DIVISÃO SILÁBICA =================
const silabas = {
  id: 'silabas', nome: 'Divisão silábica',
  texto: `<h3>Comece aqui: a torcida</h3>
    <p>A torcida grita "cam-pe-ão!" batendo palma. Cada palma marca um pedaço dito de uma vez: uma <b>sílaba</b>. Campeão tem três palmas, três sílabas.</p>
    <p>Regra de ouro: <b>cada sílaba tem uma vogal, e só uma</b>. Pedaço sem vogal não é sílaba.</p>
    <h3>O que fica junto</h3>
    ${linhas([['cai-xa', 'ditongo não se separa'], ['Pa-ra-guai', 'tritongo não se separa'], ['fo-lha, ni-nho, bi-cho', 'lh, nh e ch não se separam'], ['fo-gue-te, quei-jo', 'gu e qu não se separam'], ['pra-to, a-tle-ta', 'consoante com l ou r costuma ficar junta']])}
    <h3>O que se separa</h3>
    ${linhas([['sa-ú-de', 'hiato: uma vogal para cada sílaba'], ['car-ro, os-so', 'rr e ss: uma letra para cada lado'], ['nas-cer, cres-ça, ex-ce-to', 'sc, sç e xc também']])}
    <h3>Consoante que sobra</h3>
    <p>Se a consoante <b>não tem vogal depois dela</b>, ela fecha a sílaba de trás:</p>
    ${linhas([['rit-mo', 'o t não tem vogal depois: fica com o i'], ['ad-vo-ga-do', 'o d fica com o a'], ['op-ção', 'o p fica com o o']])}
    <p>No começo da palavra não há sílaba atrás, então as consoantes ficam juntas: <b>pneu</b> tem uma sílaba só, e <b>psi-có-lo-go</b> tem quatro.</p>
    <h3>Bisavó: esqueça o "bis"</h3>
    <p>Na hora de separar, vale o som, e não as partes que formaram a palavra. Se depois do s vem uma vogal, o s vai com ela: <b>bi-sa-vó</b>, <b>de-sa-ni-ma-do</b>.</p>
    <h3>O nome pelo tamanho</h3>
    ${tab(['Sílabas', 'Nome', 'Exemplo'], [['1', '<b>mono</b>ssílaba', 'sol'], ['2', '<b>dis</b>sílaba', 'li-vro'], ['3', '<b>tris</b>sílaba', 'ja-ne-la'], ['4 ou mais', '<b>polis</b>sílaba', 'bi-ci-cle-ta']])}
    ${resumo('uma vogal por sílaba. Ditongo, lh, nh e ch ficam juntos; hiato, rr, ss, sc, sç e xc se separam.')}`,
  banco: [
    [1, 'Quantas sílabas tem <b>borracha</b>?', 'Três', [['Duas', 'Bata palma: bor, ra, cha.'], ['Quatro', 'O rr e o ch não criam sílabas a mais.'], ['Uma', 'Há três vogais fortes, então são três sílabas.']], ['Conte as vogais: o, a, a.', 'Uma vogal por sílaba: bor-ra-cha.']],
    [1, 'Uma palavra com duas sílabas se chama…', 'dissílaba', [['monossílaba', 'Mono é um.'], ['trissílaba', 'Tri é três.'], ['polissílaba', 'Poli é muitos: quatro ou mais.']], ['"Di" quer dizer dois.', 'Exemplo: li-vro.']],
    ce(1, 'Na divisão silábica, o <b>rr</b> de <b>terra</b> se separa.', true, ['Ter-ra.', 'Fica um r em cada sílaba.', 'O mesmo vale para ss, sc, sç e xc.']),
    [2, 'Qual palavra está dividida corretamente?', 'ba-lei-a', [['bal-ei-a', 'O l tem vogal depois dele: vai para a frente.'], ['ba-le-ia', 'O ditongo ei fica junto.'], ['ba-leia', 'Leia tem duas vogais fortes: não cabe em uma sílaba.']], ['Fale: ba-lei-a.', 'O ei é ditongo e não se separa.', 'O a é outra vogal: outra sílaba.']],
    [2, 'Como se divide <b>piscina</b>?', 'pis-ci-na', [['pi-sci-na', 'O sc se separa, uma letra para cada lado.'], ['pisc-i-na', 'O c tem vogal depois: vai com o i.'], ['pis-cin-a', 'O n tem vogal depois: vai com o a.']], ['O sc é um dígrafo dos que se separam.', 'Pis-ci-na: três vogais, três sílabas.']],
    ce(2, 'A palavra <b>pneu</b> tem duas sílabas: pi-neu.', false, ['Na fala, muita gente põe um i, mas ele não existe na escrita.', 'O p não tem vogal própria e está no começo.', 'Pneu tem uma sílaba só: é monossílaba.']),
    [3, 'Como se divide <b>transatlântico</b>?', 'tran-sa-tlân-ti-co', [['trans-a-tlân-ti-co', 'O s tem vogal depois: vai com o a.'], ['tran-sat-lân-ti-co', 'O tl fica junto, como em a-tle-ta.'], ['tran-sa-tlânt-i-co', 'O t tem vogal depois: vai com o i.']], ['Esqueça o "trans": vale o som.', 'O s vai com o a: tran-sa.', 'O tl não se separa: tlân-ti-co.']],
    [3, 'Em qual opção <b>as duas</b> palavras estão divididas corretamente?', 'ab-so-lu-to / su-bir', [['a-bso-lu-to / su-bir', 'O b de absoluto não tem vogal depois: fecha a sílaba de trás.'], ['ab-so-lu-to / sub-ir', 'Em subir, o b tem vogal depois: su-bir.'], ['abs-o-lu-to / su-bir', 'O s tem vogal depois: vai com o o.']], ['Absoluto: o b vem antes de consoante, então fecha a sílaba: ab.', 'Subir: o b vem antes de vogal, então abre a sílaba: bir.'], 'consoante com vogal depois vai para a frente; sem vogal, fica atrás.']
  ],
  geradores: [divide],
  extra(el) { PT.corta(el, [['ca-der-no', 'O r não tem vogal depois: fecha a sílaba.'], ['chu-vei-ro', 'O ch e o ei ficam juntos.'], ['cor-ri-da', 'O rr se separa.'], ['pas-sa-gem', 'O ss se separa.'], ['a-be-lha', 'O lh fica junto.'], ['vi-o-lão', 'I e o formam hiato; ão é ditongo.'], ['rit-mo', 'O t fecha a primeira sílaba.'], ['ex-ce-ção', 'O xc se separa.'], ['ba-ú', 'Hiato: duas sílabas.'], ['te-a-tro', 'Hiato no começo, e o tr fica junto.'], ['bi-sa-vó', 'O s vai com a vogal.'], ['sa-guão', 'O tritongo não se separa.']]); }
};

// ================= 6. SÍLABA TÔNICA =================
const tonica = {
  id: 'tonica', nome: 'Sílaba tônica',
  texto: `<h3>Comece aqui: chamando de longe</h3>
    <p>Imagine chamar a Marina do outro lado da rua: "Ma-<b>RIIII</b>-na!". A voz sobe e demora no <b>ri</b>. Você acabou de achar a <b>sílaba tônica</b>, a mais forte da palavra.</p>
    <p>As outras são mais fracas e se chamam <b>átonas</b>. Toda palavra de duas ou mais sílabas, dita sozinha, tem uma tônica, com ou sem acento escrito.</p>
    <h3>Conte sempre do fim para o começo</h3>
    <p>Os nomes dependem do lugar da tônica, contando de trás para a frente:</p>
    ${tab(['A tônica é…', 'Nome', 'Exemplos'], [['a última', '<b>oxítona</b>', 'ca-<b>fé</b>, a-ni-<b>mal</b>'], ['a penúltima', '<b>paroxítona</b>', '<b>me</b>-sa, ja-<b>ne</b>-la'], ['a antepenúltima', '<b>proparoxítona</b>', '<b>mé</b>-di-co, <b>lâm</b>-pa-da']])}
    <p><b>Penúltima</b> é a que vem antes da última. <b>Antepenúltima</b> é a que vem antes da penúltima. Mais longe que isso a tônica não vai.</p>
    <h3>Passo a passo</h3>
    ${linhas([['computador', 'a palavra'], ['com-pu-ta-dor', 'separei as sílabas'], ['com-pu-ta-<b>DOR</b>', 'chamei de longe: a forte é dor'], [b('oxítona'), 'dor é a última']])}
    <h3>Forte não quer dizer acentuada</h3>
    <p><b>Mesa</b> tem sílaba forte (me), mas não tem acento escrito. O acento só aparece em alguns casos, que você verá nos últimos assuntos deste módulo.</p>
    <h3>Palavras de uma sílaba</h3>
    <p>Elas podem ser fortes (<b>tônicas</b>) ou fracas (<b>átonas</b>). Diga: "o <b>pé</b> <b>de</b> manga". O <b>pé</b> soa firme. O <b>de</b> se encosta na palavra seguinte, quase "di manga".</p>
    ${resumo('separe, chame a palavra de longe, ache a forte e conte do fim: última, oxítona; penúltima, paroxítona; antepenúltima, proparoxítona.')}`,
  banco: [
    [1, 'O que é a sílaba tônica?', 'A sílaba mais forte da palavra', [['A primeira sílaba da palavra', 'Ela pode estar em qualquer uma das três últimas posições.'], ['A sílaba que tem acento escrito', 'Muitas palavras têm sílaba forte e nenhum acento, como mesa.'], ['A sílaba com mais letras', 'O tamanho não importa: importa a força da voz.']], ['Tônica vem de "tom", a força da voz.', 'É a sílaba em que a voz sobe e demora.']],
    [1, 'Na palavra <b>cadeira</b> (ca-dei-ra), qual é a sílaba tônica?', 'dei', [['ca', 'Chame de longe: "CA-deira" soa estranho.'], ['ra', '"Cadei-RA" soa estranho.']], ['Fale exagerando: ca-DEEEI-ra.', 'A forte é dei, a penúltima.']],
    ce(1, 'Toda palavra com sílaba tônica precisa de acento escrito.', false, ['Veja: bola, mesa, animal.', 'Todas têm sílaba forte e nenhuma tem acento escrito.', 'O acento só é usado em alguns casos.']),
    [2, 'Qual destas palavras é <b>oxítona</b>?', 'jornal', [['jornada', 'A forte é na, a penúltima: paroxítona.'], ['fósforo', 'A forte é fós, a antepenúltima: proparoxítona.'], ['folha', 'A forte é fo, a penúltima: paroxítona.']], ['Oxítona: a última é a forte.', 'Jor-NAL. É a última.']],
    [2, 'Qual destas palavras é <b>proparoxítona</b>?', 'pêssego', [['pescador', 'A forte é dor, a última: oxítona.'], ['peneira', 'A forte é nei, a penúltima: paroxítona.'], ['pastel', 'A forte é tel, a última: oxítona.']], ['Proparoxítona: a antepenúltima é a forte.', 'PÊS-se-go. É a terceira de trás para a frente.']],
    ce(2, 'As palavras <b>sábia</b>, <b>sabia</b> e <b>sabiá</b> têm a mesma sílaba tônica.', false, ['SÁ-bia: a forte é sá. Quer dizer "que sabe muito".', 'Sa-BI-a: a forte é bi. É do verbo saber.', 'Sa-bi-Á: a forte é a última. É o pássaro.', 'Mudar a sílaba forte muda a palavra.']),
    [3, 'Em qual opção as palavras são, nesta ordem, oxítona, paroxítona e proparoxítona?', 'feliz, táxi, ônibus', [['ônibus, táxi, feliz', 'Está na ordem contrária.'], ['táxi, feliz, ônibus', 'Táxi é paroxítona e feliz é oxítona.'], ['feliz, ônibus, táxi', 'Ônibus é proparoxítona e táxi é paroxítona.']], ['Fe-LIZ: última, oxítona.', 'TÁ-xi: penúltima, paroxítona.', 'Ô-ni-bus: antepenúltima, proparoxítona.']],
    [3, 'Na frase "Ela <b>dá</b> pão <b>de</b> queijo", como são os monossílabos <b>dá</b> e <b>de</b>?', '"Dá" é tônico e "de" é átono', [['Os dois são tônicos', 'O "de" sai fraco, encostado em queijo.'], ['Os dois são átonos', 'O "dá" é dito com força própria.'], ['"Dá" é átono e "de" é tônico', 'Está trocado.']], ['Fale a frase naturalmente.', '"Dá" sai firme: tem força e sentido próprios.', '"De" sai quase "di", apoiado na palavra seguinte.'], 'palavrinha que se encosta em outra é átona.']
  ],
  geradores: [classe, forte],
  extra(el) { PT.toque(el, 'Ache a sílaba forte', [['ta-pe-te', 1, 'ta-<b>PE</b>-te: a penúltima. Paroxítona.'], ['hos-pi-tal', 2, 'hos-pi-<b>TAL</b>: a última. Oxítona.'], ['má-gi-co', 0, '<b>MÁ</b>-gi-co: a antepenúltima. Proparoxítona.'], ['a-ven-tu-ra', 2, 'a-ven-<b>TU</b>-ra: paroxítona.'], ['ca-ju', 1, 'ca-<b>JU</b>: oxítona, e sem acento escrito.'], ['cho-co-la-te', 2, 'cho-co-<b>LA</b>-te: paroxítona.'], ['ár-vo-re', 0, '<b>ÁR</b>-vo-re: proparoxítona.'], ['fu-te-bol', 2, 'fu-te-<b>BOL</b>: oxítona.'], ['do-min-go', 1, 'do-<b>MIN</b>-go: paroxítona.'], ['re-ló-gio', 1, 're-<b>LÓ</b>-gio: paroxítona, com ditongo no fim.']]); }
};

// ================= 7. ORTOGRAFIA: POR ONDE COMEÇAR =================
const orto = {
  id: 'orto', nome: 'Ortografia: por onde começar',
  texto: `<h3>Comece aqui: a placa da padaria</h3>
    <p>Alguém vai escrever "caseiro" numa placa e trava: com <b>s</b> ou com <b>z</b>? O ouvido não resolve, porque os dois teriam o mesmo som. É aí que entra a <b>ortografia</b>: o jeito combinado de escrever as palavras.</p>
    <p><b>Orto</b> quer dizer "correto", e <b>grafia</b>, "escrita".</p>
    <h3>Por que a escrita não segue só o som?</h3>
    <p>Muitas palavras guardam a escrita da sua origem. <b>Hora</b> tem h porque a palavra latina de onde ela veio também tinha. Por isso, um mesmo som pode ter várias escritas:</p>
    ${tab(['Som', 'Pode ser escrito com'], [['som de s', '<b>s</b>apo, <b>c</b>edo, ca<b>ç</b>a, pa<b>ss</b>o, na<b>sc</b>er, te<b>x</b>to'], ['som de z', '<b>z</b>ebra, ca<b>s</b>a, e<b>x</b>ame'], ['som de j', '<b>j</b>eito, <b>g</b>ente'], ['som de x', '<b>x</b>ale, <b>ch</b>ave']])}
    <h3>Três ferramentas para a dúvida</h3>
    <p><b>1. Procure a família.</b> Palavras parentes costumam manter a letra:</p>
    ${linhas([['caseiro', 'dúvida: s ou z?'], ['casa', 'a palavra-mãe se escreve com s'], [b('caseiro, casinha, casarão'), 'a família toda leva s']])}
    <p><b>2. Conheça as regras mais úteis.</b> São os próximos assuntos. Elas ajudam muito, mas quase todas têm exceções.</p>
    <p><b>3. Consulte.</b> A lista oficial de palavras do português do Brasil é o <b>VOLP</b>, o Vocabulário Ortográfico da Língua Portuguesa, da Academia Brasileira de Letras. A busca é gratuita, no site da Academia.</p>
    <h3>O alfabeto tem 26 letras</h3>
    <p>As letras <b>k, w e y</b> fazem parte dele. São usadas em nomes de pessoas e lugares de outras línguas e no que vem deles (Darwin, darwinismo) e em símbolos e siglas (km, kg).</p>
    ${resumo('na dúvida, procure uma palavra da mesma família; depois, lembre a regra; se a dúvida continuar, consulte o VOLP.')}`,
  banco: [
    [1, 'Quantas letras tem o alfabeto da língua portuguesa?', '26', [['23', 'Era assim antes de k, w e y entrarem oficialmente.'], ['24', 'Faltam duas letras nessa conta.'], ['28', 'O ç não conta como letra à parte: é o c com cedilha.']], ['Conte de A a Z, com k, w e y.', 'São 26 letras.']],
    [1, 'Ortografia é…', 'o modo combinado de escrever as palavras', [['o estudo dos sons da fala', 'Isso é a fonologia.'], ['a força da voz em uma sílaba', 'Isso é a tonicidade.'], ['a letra bonita e bem desenhada', 'Isso é caligrafia.']], ['Orto: correto. Grafia: escrita.', 'Ortografia é a escrita correta, combinada por todos.']],
    ce(1, 'As letras k, w e y fazem parte do alfabeto português.', true, ['Elas entraram oficialmente com o Acordo Ortográfico de 1990.', 'Aparecem em nomes próprios de outras línguas, em siglas e em símbolos, como km.']),
    [2, 'Qual palavra é da mesma família de <b>dentista</b>?', 'dente', [['dentro', 'Parece no começo, mas não tem relação de sentido.'], ['densa', 'Quer dizer "espessa": outra família.'], ['destino', 'Só o começo é parecido.']], ['Família é ter a mesma origem e sentido ligado.', 'Dentista cuida de dente.', 'Também são da família: dentada, dentadura.']],
    [2, 'As pessoas que moram na casa ao lado são os nossos…', 'vizinhos', [['visinhos', 'A família é vizinho, vizinhança: com z.'], ['vizinhus', 'O final se escreve com o, mesmo soando como u.'], ['vezinhos', 'A primeira sílaba é vi, como em vizinhança.']], ['Lembre a família: vizinho, vizinhança.', 'O z se mantém em todas.']],
    [2, 'Para que serve o VOLP?', 'Para conferir a grafia oficial das palavras', [['Para traduzir palavras de outras línguas', 'Ele não é um dicionário de tradução.'], ['Para corrigir a concordância das frases', 'Ele lista palavras, não frases.'], ['Para ensinar a pronúncia de cada região', 'O foco dele é a escrita.']], ['VOLP é o Vocabulário Ortográfico da Língua Portuguesa.', 'É feito pela Academia Brasileira de Letras e pode ser consultado de graça.']],
    [3, 'Em qual opção as três palavras têm o <b>mesmo som</b>, escrito de formas diferentes, na parte destacada?', '<b>c</b>inema, ma<b>ss</b>a, ca<b>ç</b>ador', [['<b>s</b>apo, ca<b>s</b>a, me<b>s</b>a', 'Em sapo o som é de s; em casa e mesa é de z.'], ['<b>x</b>ícara, e<b>x</b>ame, tá<b>x</b>i', 'O x tem três sons diferentes nessas palavras.'], ['<b>g</b>ato, <b>g</b>elo, <b>g</b>ente', 'Em gato o som é outro.']], ['Fale cada uma e escute a parte destacada.', 'Em cinema, massa e caçador, o som é sempre de s.']],
    ce(3, 'Se uma palavra tem s, as palavras da mesma família costumam manter o s.', true, ['Veja: liso, alisar, lisura.', 'Também: aviso, avisar, avisado.', '"Costumam" é a palavra certa: em português há exceções, como veremos em S e Z.'])
  ],
  extra(el) { PT.classificar(el, 'De que família é?', ['casa', 'cruz', 'laranja', 'caixa'], [['casebre', 0, 'Casebre é uma casa pobre e pequena: com s.'], ['cruzamento', 1, 'Cruzamento vem de cruz: com z.'], ['laranjeira', 2, 'Laranjeira vem de laranja: com j.'], ['encaixar', 3, 'Encaixar vem de caixa: com x.'], ['casarão', 0, 'Casa grande: com s.'], ['cruzeiro', 1, 'Vem de cruz: com z.'], ['laranjada', 2, 'Vem de laranja: com j.'], ['caixote', 3, 'Vem de caixa: com x.']]); }
};

// ================= 8. S E Z =================
const SZ = [['ca_eiro', 's', 'z', 'Vem de casa, com s.', 1], ['bele_a', 'z', 's', 'Vem do adjetivo belo: -eza.', 1], ['cheiro_o', 's', 'z', 'Final -oso, "cheio de": cheiroso.', 1], ['cafe_inho', 'z', 's', 'Café não tem s: o diminutivo é -zinho.', 1], ['me_inha: mesa pequena', 's', 'z', 'Mesa já tem s: ele fica.', 1, { z: '"Mezinha" existe, mas quer dizer remédio. A mesa pequena é mesinha.' }], ['pobre_a', 'z', 's', 'Vem do adjetivo pobre: -eza.', 1],
  ['pesqui_ar', 's', 'z', 'Vem de pesquisa, com s.', 2], ['organi_ar', 'z', 's', 'Órgão não tem s: usa-se -izar.', 2], ['campone_a', 's', 'z', 'Feminino de camponês: -esa.', 2], ['lou_a de escrever', 's', 'z', 'Depois de ditongo (ou), o som de z costuma ser s.', 2], ['rapide_', 'z', 's', 'Vem do adjetivo rápido: -ez.', 2], ['portugue_a', 's', 'z', 'Feminino de português: -esa.', 2],
  ['parali_ar', 's', 'z', 'Vem de paralisia, com s.', 3], ['moderni_ar', 'z', 's', 'Moderno não tem s: usa-se -izar.', 3], ['eles pu_eram', 's', 'z', 'Verbo pôr: as formas com som de z levam s.', 3], ['se eu qui_esse', 's', 'z', 'Verbo querer: as formas com som de z levam s.', 3], ['lapi_inho', 's', 'z', 'Lápis termina em s: ele fica.', 3], ['suavi_ar', 'z', 's', 'Suave não tem s: usa-se -izar.', 3]];
const sz = {
  id: 'sz', nome: 'S ou Z',
  texto: `<h3>Comece aqui: por que há dúvida</h3>
    <p>Entre duas vogais, o <b>s</b> tem som de z: ca<b>s</b>a, me<b>s</b>a, a<b>s</b>a. Por isso o ouvido não distingue <b>s</b> de <b>z</b>. As pistas estão na família e no final da palavra.</p>
    <h3>1. A família manda</h3>
    ${linhas([['pesquisa → pesquisar', 'já tinha s, continua com s'], ['cruz → cruzeiro', 'já tinha z, continua com z']])}
    <h3>2. -ês e -esa: de onde é, que título tem</h3>
    <p>Origem e título de nobreza levam <b>s</b>: chinês, chinesa; camponês, camponesa; princesa.</p>
    <h3>3. -ez e -eza: o nome de uma qualidade</h3>
    <p>Quando você transforma um <b>adjetivo</b> (palavra que diz como algo é) no nome dessa qualidade, usa <b>z</b>:</p>
    ${linhas([['limpo → limpeza', 'a qualidade de ser limpo'], ['tímido → timidez', 'a qualidade de ser tímido']])}
    <p>Compare: a <b>francesa</b> (quem nasceu na França) e a <b>franqueza</b> (a qualidade de quem é franco).</p>
    <h3>4. -oso e -osa: cheio de</h3>
    <p>Sempre com <b>s</b>: gostoso (cheio de gosto), cuidadosa, perigoso.</p>
    <h3>5. -isar ou -izar?</h3>
    ${linhas([['aviso + ar = avisar', 'a palavra já tinha s: só entrou o -ar'], ['real + izar = realizar', 'não havia s: entra o -izar, com z']])}
    <p>Quatro exceções para guardar. A palavra de origem tem s, mas o verbo termina em <b>-izar</b>: catequese, <b>catequizar</b>; batismo, <b>batizar</b>; hipnose, <b>hipnotizar</b>; síntese, <b>sintetizar</b>.</p>
    <h3>6. Diminutivos</h3>
    <p>Se a palavra já tem <b>s</b> no final, ele fica: lápis, lapisinho; casa, casinha. Se não tem s e o diminutivo tem som de z, o final é <b>-zinho</b>: pão, pãozinho; café, cafezinho.</p>
    <h3>7. Dois atalhos</h3>
    <ul><li>Verbos <b>pôr</b> e <b>querer</b>: nas formas com som de z, sempre <b>s</b>. Eu pus, eles puseram; eu quis, se eu quisesse.</li><li>Depois de ditongo, o som de z costuma ser <b>s</b>: coisa, causa, pouso.</li></ul>
    ${resumo('olhe a família. Origem e "cheio de" levam s; qualidade tirada de adjetivo leva z; verbo novo sem s na origem leva -izar.')}`,
  banco: [
    [1, 'Qual palavra está escrita corretamente?', 'gostoso', [['gostozo', 'O final que quer dizer "cheio de" é -oso, com s.'], ['gostoço', 'Entre vogais, o som é de z, e o ç não tem esse som.'], ['gostosso', 'Com ss, o som seria de s, e não de z.']], ['Gostoso: cheio de gosto.', 'O final -oso é sempre com s.']],
    [1, 'De <b>triste</b> se forma o nome da qualidade. Qual é?', 'tristeza', [['tristesa', 'O -esa com s é de origem ou título, como chinesa.'], ['tristeça', 'O final que forma qualidade é -eza.'], ['tristez', 'Para triste, o final usado é -eza.']], ['Triste é adjetivo: diz como alguém está.', 'Adjetivo que vira nome de qualidade: -ez ou -eza, com z.']],
    ce(1, 'Escreve-se <b>casinha</b>, com s, porque a palavra vem de casa.', true, ['Casa já tem s.', 'A família mantém a letra: casinha, caseiro, casarão.']),
    [2, 'Quem nasceu no Japão é japonês. E no feminino?', 'japonesa', [['japoneza', 'O -eza com z forma qualidade, não origem.'], ['japonêsa', 'O feminino não leva acento.'], ['japonessa', 'O som é de z: um s só, entre vogais.']], ['É palavra de origem: -ês, -esa.', 'Com s e sem acento no feminino.']],
    [2, 'Complete: "Vou <b>anali_ar</b> o contrato e <b>reali_ar</b> o pagamento."', 'analisar, realizar', [['analizar, realizar', 'Análise já tem s: ele se mantém.'], ['analisar, realisar', 'Real não tem s: usa-se -izar.'], ['analizar, realisar', 'As duas estão trocadas.']], ['Análise tem s: analisar.', 'Real não tem s: real + izar = realizar.'], 'já tinha s? Fica s. Não tinha? -izar.'],
    [2, 'Qual frase está escrita corretamente?', 'Eles quiseram ajudar e puseram a mesa.', [['Eles quizeram ajudar e puseram a mesa.', 'O verbo querer usa s: quiseram.'], ['Eles quiseram ajudar e puzeram a mesa.', 'O verbo pôr usa s: puseram.'], ['Eles quizeram ajudar e puzeram a mesa.', 'Os dois verbos usam s.']], ['Nas formas de querer e pôr, o som de z é escrito com s.', 'Quis, quiseram; pus, puseram.']],
    [3, 'Em qual opção todas estão corretas?', 'timidez, holandesa, pãozinho', [['timidês, holandesa, pãozinho', 'Timidez é qualidade (de tímido): com z.'], ['timidez, holandeza, pãozinho', 'Holandesa é origem: com s.'], ['timidez, holandesa, pãosinho', 'Pão não tem s: -zinho.']], ['Timidez: qualidade, z.', 'Holandesa: origem, s.', 'Pãozinho: pão não tem s, então -zinho.']],
    [3, 'Qual verbo é exceção à regra da família, porque a palavra de origem tem s, mas ele leva z?', 'catequizar', [['avisar', 'Segue a família: aviso, avisar.'], ['pesquisar', 'Segue a família: pesquisa, pesquisar.'], ['alisar', 'Segue a família: liso, alisar.']], ['Pela regra, catequese (com s) daria verbo com s.', 'Mas a grafia oficial é catequizar, com z.', 'É uma exceção para guardar.']],
    [2, 'De <b>batismo</b> se forma o verbo…', 'batizar', [['batisar', 'Batismo tem s, mas este verbo é uma das exceções: termina em -izar.'], ['batissar', 'Com ss, o som seria de s, e não de z.'], ['batiçar', 'O ç tem som de s, e não de z.']], ['Pela família, o esperado seria manter o s de batismo.', 'Mas batizar é exceção, como catequizar, hipnotizar e sintetizar.']]
  ],
  geradores: [lacuna(SZ)],
  extra(el) { PT.classificar(el, 'S ou Z?', ['S', 'Z'], SZ.map(([w, c, , p]) => [falta(w), c === 's' ? 0 : 1, p])); }
};

// ================= 9. G, J, X, CH, Ç =================
const GJ = [['via_em de férias', 'g', 'j', 'O substantivo termina em -agem.', 1, { j: '"Viajem" existe, mas é do verbo viajar: que eles viajem. O nome da coisa é viagem.' }], ['laran_eira', 'j', 'g', 'Vem de laranja, com j.', 1], ['cai_a', 'x', 'ch', 'Depois de ditongo (ai), costuma ser x.', 1], ['reló_io', 'g', 'j', 'Final -ógio.', 1], ['en_ada', 'x', 'ch', 'Depois de en-, costuma ser x.', 1], ['pei_e', 'x', 'ch', 'Depois de ditongo (ei), costuma ser x.', 1],
  ['gor_eta', 'j', 'g', 'Escreve-se com j: gorjeta.', 2], ['me_er', 'x', 'ch', 'Depois de me-, costuma ser x.', 2], ['ferru_em', 'g', 'j', 'Final -ugem.', 2], ['_iboia', 'j', 'g', 'Palavra de origem tupi: com j.', 2], ['mo_ila', 'ch', 'x', 'Mochila se escreve com ch.', 2], ['en_ame de abelhas', 'x', 'ch', 'Depois de en-, costuma ser x.', 2],
  ['en_er o copo', 'ch', 'x', 'Exceção: vem de cheio, com ch.', 3], ['que eles via_em amanhã', 'j', 'g', 'É o verbo viajar: com j em todas as formas.', 3, { g: '"Viagem" existe, mas é o nome da coisa: a viagem. Aqui é o verbo: que eles viajem.' }], ['me_a de cabelo', 'ch', 'x', 'Exceção à regra do me-: mecha.', 3, { x: '"Mexa" existe, mas é do verbo mexer. A de cabelo é mecha.' }], ['privilé_io', 'g', 'j', 'Final -égio.', 3], ['pa_em de casamento', 'j', 'g', 'Exceção ao final -agem: pajem.', 3]];
const gjx = {
  id: 'gjx', nome: 'G, J, Ç, X e CH',
  texto: `<h3>Comece aqui: a mala pronta</h3>
    <p>"Boa <b>viagem</b>! Que vocês <b>viajem</b> bem!" As duas estão certas, uma com <b>g</b> e outra com <b>j</b>. Vamos ver por quê.</p>
    <h3>G ou J, antes de e e de i</h3>
    <p>Só há dúvida antes de <b>e</b> e de <b>i</b>, porque ali os dois têm o mesmo som: <b>g</b>elo, <b>j</b>eito.</p>
    ${tab(['Use', 'Quando', 'Exemplos'], [['<b>G</b>', 'finais -agem, -igem, -ugem', 'garagem, vertigem, penugem'], ['<b>G</b>', 'finais -ágio, -égio, -ígio, -ógio, -úgio', 'estágio, colégio, vestígio, relógio, refúgio'], ['<b>J</b>', 'família de palavra com j', 'loja, lojista; laranja, laranjeira'], ['<b>J</b>', 'verbos em -jar, em todas as formas', 'viajar: que eles viajem']])}
    ${linhas([['a viagem', 'nome da coisa: final -agem, com g'], ['que eles viajem', 'verbo viajar: j em todas as formas']])}
    <p>Exceção bem usada: <b>pajem</b>, com j.</p>
    <h3>X ou CH</h3>
    ${tab(['Depois de…', 'Costuma ser X', 'Exceções'], [['ditongo', 'caixa, peixe, frouxo', 'recauchutar, guache'], ['en- no começo', 'enxada, enxugar, enxame', 'encher (de cheio), encharcar (de charco)'], ['me- no começo', 'mexer, mexerica', 'mecha']])}
    <p>Repare: as exceções de en- vêm de palavras que já tinham <b>ch</b>. É a família de novo.</p>
    <h3>O Ç tem três limites</h3>
    <ul><li>Só aparece antes de <b>a, o, u</b>: caça, poço, açúcar.</li><li>Antes de <b>e</b> e <b>i</b>, usa-se <b>c</b>: laço, mas lacinho.</li><li><b>Nunca começa</b> uma palavra.</li></ul>
    <p>Depois de ditongo, o som de s costuma ser <b>ç</b>: lou<b>ç</b>a, fei<b>ç</b>ão, trai<b>ç</b>ão.</p>
    ${resumo('nome em -agem com g, verbo em -jar com j. Depois de ditongo, en- e me-, tente o x. Ç só antes de a, o, u.')}`,
  banco: [
    [1, 'Qual palavra está escrita corretamente?', 'garagem', [['garajem', 'O final é -agem, com g.'], ['garagen', 'O final leva m.'], ['guaragem', 'Não há u nessa palavra.']], ['Final -agem: com g.', 'Como mensagem, bagagem, passagem.']],
    [1, 'Qual palavra está escrita corretamente?', 'ameixa', [['ameicha', 'Depois de ditongo (ei), costuma ser x.'], ['ameisha', 'O sh não é usado em palavras do português.'], ['ameissa', 'Com ss, o som seria outro.']], ['A-mei-xa: o ei é ditongo.', 'Depois de ditongo, costuma vir x.']],
    ce(1, 'O ç pode ser usado antes de a, de o e de u.', true, ['Veja: caçar, poço, açude.', 'Antes de e e i, usa-se c: cedo, cinema.']),
    [2, 'Complete: "Desejo que eles <b>via_em</b> tranquilos e façam uma boa <b>via_em</b>."', 'viajem, viagem', [['viagem, viajem', 'Está trocado: a primeira é verbo.'], ['viajem, viajem', 'A segunda é o nome da coisa: com g.'], ['viagem, viagem', 'A primeira é do verbo viajar: com j.']], ['A primeira é ação: que eles viajem, do verbo viajar.', 'A segunda é o nome: uma boa viagem.'], 'se dá para pôr "a" ou "uma" antes, é viagem, com g.'],
    [2, 'De <b>laço</b> se forma o diminutivo…', 'lacinho', [['laçinho', 'Antes de i não se usa ç.'], ['lassinho', 'A família é laço, com ç ou c.'], ['lasinho', 'Um s só entre vogais teria som de z.']], ['O ç só vem antes de a, o, u.', 'Antes de i, o c sozinho já tem som de s: lacinho.']],
    [2, 'Qual palavra está escrita corretamente?', 'enxugar', [['enchugar', 'Depois de en-, costuma ser x, e aqui não há família com ch.'], ['enxugár', 'Não há acento nessa palavra.'], ['inxugar', 'O começo é en-, e não in-.']], ['Começa com en-: tente o x.', 'Não vem de palavra com ch. Fica enxugar.']],
    [3, 'Por que <b>encharcar</b> se escreve com ch, se começa com en-?', 'Porque vem de charco, que já tem ch', [['Porque depois de en- sempre vem ch', 'O mais comum é x: enxada, enxame.'], ['Porque é palavra de origem estrangeira', 'O motivo é a família da palavra.'], ['Porque termina em -ar', 'Enxugar também termina em -ar e tem x.']], ['Charco é um lugar alagado.', 'En + charco + ar = encharcar.', 'A família mantém o ch, como em cheio e encher.']],
    [3, 'Em qual opção todas estão corretas?', 'pajem, mecha, vertigem', [['pagem, mecha, vertigem', 'Pajem é exceção: com j.'], ['pajem, mexa de cabelo, vertigem', 'A mecha de cabelo é com ch. "Mexa" é do verbo mexer.'], ['pajem, mecha, vertijem', 'O final é -igem, com g.']], ['Pajem: exceção ao -agem.', 'Mecha: exceção ao me- com x.', 'Vertigem: segue a regra do -igem.']]
  ],
  geradores: [lacuna(GJ)],
  extra(el) { PT.classificar(el, 'Qual letra falta?', ['G', 'J', 'X', 'CH'], GJ.map(([w, c, , p]) => [falta(w), ['g', 'j', 'x', 'ch'].indexOf(c), p])); }
};

// ================= 10. H, -SÃO, -ÇÃO, -SSÃO =================
const SAO = [['compreender → compreen_ão', 's', ['ç', 'ss'], 'Verbo em -nder: -nsão.', 1], ['permitir → permi_ão', 'ss', ['ç', 's'], 'Verbo em -mitir: -missão.', 1], ['criar → cria_ão', 'ç', ['s', 'ss'], 'Verbo em -ar: -ação.', 1], ['educar → educa_ão', 'ç', ['s', 'ss'], 'Verbo em -ar: -ação.', 1], ['suspender → suspen_ão', 's', ['ç', 'ss'], 'Verbo em -nder: -nsão.', 1],
  ['agredir → agre_ão', 'ss', ['ç', 's'], 'Verbo em -gredir: -gressão.', 2], ['imprimir → impre_ão', 'ss', ['ç', 's'], 'Verbo em -primir: -pressão.', 2], ['reter → reten_ão', 'ç', ['s', 'ss'], 'Família do verbo ter: -tenção.', 2, { s: '"Retensão" existe, mas quer dizer "grande tensão". O ato de reter é retenção.' }], ['ceder → ce_ão', 'ss', ['ç', 's'], 'Verbo em -ceder: -cessão.', 2, { 'ç': '"Ceção" existe, mas é outra palavra, rara: quer dizer "frescura". O ato de ceder é cessão.', s: 'Um s só entre vogais teria som de z. O ato de ceder é cessão.' }], ['converter → conver_ão', 's', ['ç', 'ss'], 'Verbo em -verter: -versão.', 2], ['informar → informa_ão', 'ç', ['s', 'ss'], 'Verbo em -ar: -ação.', 2],
  ['expelir → expul_ão', 's', ['ç', 'ss'], 'Verbo em -pelir: -pulsão.', 3], ['discutir → discu_ão', 'ss', ['ç', 's'], 'Verbo em -cutir: -cussão.', 3], ['obter → obten_ão', 'ç', ['s', 'ss'], 'Família do verbo ter: -tenção.', 3], ['pretender → preten_ão', 's', ['ç', 'ss'], 'Verbo em -nder: -nsão.', 3], ['regredir → regre_ão', 'ss', ['ç', 's'], 'Verbo em -gredir: -gressão.', 3]];
const hsao = {
  id: 'hsao', nome: 'H e os finais -são, -ção, -ssão',
  texto: `<h3>Comece aqui: a letra calada</h3>
    <p>O <b>h</b> sozinho não tem som em português. Diga "homem": o primeiro som já é o <b>o</b>. Então, por que ele existe?</p>
    <h3>Onde o h aparece</h3>
    <ul><li><b>No começo</b>, por causa da origem da palavra: hoje, hábito, humilde.</li><li><b>No fim</b> de interjeições, aquelas palavrinhas de emoção: ah!, oh!</li><li><b>Em dupla</b>: ch, lh, nh.</li></ul>
    <h3>Quando a palavra ganha um começo novo</h3>
    ${linhas([['des + humano = desumano', 'sem hífen, o h cai'], ['re + haver = reaver', 'sem hífen, o h cai'], ['super-homem', 'com hífen, o h fica'], ['pré-história', 'com hífen, o h fica']])}
    <p><b>Bahia</b>, o estado, guarda o h por tradição. Mas quem nasce lá é <b>baiano</b>, sem h.</p>
    <p>E <b>úmido</b>, no Brasil, não tem h.</p>
    <h3>-são, -ção ou -ssão?</h3>
    <p>Esses finais transformam uma <b>ação</b> em <b>nome</b>. O truque é olhar o <b>verbo</b> de onde a palavra veio:</p>
    ${tab(['Verbo em…', 'Nome em…', 'Exemplo'], [['-nder', '<b>-nsão</b>', 'compreender, compreensão'], ['-verter, -pelir', '<b>-rsão, -lsão</b>', 'converter, conversão; expelir, expulsão'], ['-ceder, -gredir, -primir, -mitir, -cutir', '<b>-ssão</b>', 'conceder, concessão; agredir, agressão; imprimir, impressão; permitir, permissão; discutir, discussão'], ['ter e família (deter, manter, ater)', '<b>-tenção</b>', 'deter, detenção; manter, manutenção; ater, atenção'], ['-ar, na maioria', '<b>-ção</b>', 'criar, criação; doar, doação']])}
    <h3>Uma pista pelo som</h3>
    <p>Um <b>s</b> sozinho entre duas vogais soa como z: decisão. Por isso, para ter som de s <b>depois de vogal</b>, a escrita precisa de <b>ss</b> ou <b>ç</b>: impre<b>ss</b>ão, cria<b>ç</b>ão. Nesses finais, o s simples com som de s vem depois de consoante: te<b>ns</b>ão, ve<b>rs</b>ão, expu<b>ls</b>ão.</p>
    <p>Essas correspondências ajudam muito, mas não resolvem tudo: de permitir vem <b>permissão</b>, e de repartir vem <b>repartição</b>. Na dúvida, consulte o VOLP.</p>
    ${resumo('o h cai quando a palavra gruda sem hífen. Para o final -ão com som de s, volte ao verbo.')}`,
  banco: [
    [1, 'Em qual palavra o <b>h</b> não tem som nenhum?', 'hábito', [['chave', 'O h faz parte do dígrafo ch.'], ['ilha', 'O h faz parte do dígrafo lh.'], ['unha', 'O h faz parte do dígrafo nh.']], ['No começo da palavra, o h fica calado: "ábito".', 'Nas outras, ele se junta a outra letra e faz um som.']],
    [1, 'De <b>educar</b> se forma…', 'educação', [['educassão', 'Verbo em -ar costuma dar -ção.'], ['educasão', 'Um s só entre vogais teria som de z.'], ['educacão', 'Sem cedilha, o c antes de a teria som de k.']], ['Educar termina em -ar.', 'O nome da ação fica em -ação.']],
    ce(1, 'Escreve-se <b>desumano</b>, sem h.', true, ['Des + humano.', 'Não há hífen: o h do meio cai.', 'O mesmo ocorre em reaver e desonesto.']),
    [2, 'De <b>agredir</b> se forma…', 'agressão', [['agreção', 'Verbo em -gredir dá -gressão.'], ['agresão', 'Um s só entre vogais teria som de z.'], ['agressam', 'O final é -ão.']], ['Agredir termina em -gredir.', 'Esse grupo forma nomes com ss: agressão, progressão.']],
    [2, 'Complete: "A <b>compreen_ão</b> do texto depende da <b>aten_ão</b>."', 'compreensão, atenção', [['compreenção, atenção', 'Compreender termina em -nder: compreensão.'], ['compreensão, atensão', 'Atenção é da família do ter (ater): com ç.'], ['compreenssão, atenção', 'Depois de consoante, um s só já basta.']], ['Compreender, -nder: compreensão.', 'Atenção é da família do ter: ater, atenção, com ç.']],
    [2, 'Quem nasce no estado da Bahia é…', 'baiano', [['bahiano', 'O h fica só no nome do estado.'], ['baianno', 'O n não é dobrado em português.'], ['bahianno', 'Nem h, nem n dobrado.']], ['Bahia guarda o h por tradição.', 'As palavras derivadas perdem o h: baiano, baiana.']],
    [3, 'Em qual opção todas estão corretas?', 'permissão, expulsão, detenção', [['permição, expulsão, detenção', 'Permitir termina em -mitir: permissão.'], ['permissão, expulção, detenção', 'Expelir forma expulsão, com s.'], ['permissão, expulsão, detensão', 'Deter é da família de ter: detenção.']], ['Permitir: -missão.', 'Expelir: -pulsão.', 'Deter: -tenção.']],
    [3, 'Por que não se escreve "impresão", com um s só?', 'Porque um s entre vogais teria som de z', [['Porque não existe s antes de -ão', 'Existe: tensão, versão.'], ['Porque toda palavra em -ão leva ss', 'Criação e tensão mostram que não.'], ['Porque o verbo imprimir tem ss', 'Imprimir não tem ss. A família dele é que forma -pressão.']], ['Compare com decisão: s entre vogais, som de z.', 'Em impressão, o som é de s depois de vogal.', 'Por isso são precisos dois s.']],
    [3, 'De <b>permitir</b> vem permissão. E de <b>repartir</b>?', 'repartição', [['repartissão', 'Esse é o caminho de permitir e discutir. Repartir segue outro.'], ['repartisão', 'Um s só entre vogais teria som de z.']], ['As duas palavras vêm de verbos em -tir, mas não seguem o mesmo caminho.', 'Permitir termina em -mitir: permissão.', 'Repartir forma repartição, com ç.'], 'Olhe o pedaço final do verbo, e não só o -tir.']
  ],
  geradores: [lacuna(SAO)],
  extra(el) { PT.classificar(el, 'Do verbo para o nome', ['-SÃO', '-ÇÃO', '-SSÃO'], SAO.map(([w, c, , p]) => [falta(w.replace(/_ão$/, '___')), ['s', 'ç', 'ss'].indexOf(c), p])); }
};

// ================= 11. E/I, O/U =================
const EIOU = [['p_riquito', 'e', 'i', 'Escreve-se periquito, embora muita gente fale "piriquito".', 1], ['cad_ado', 'e', 'i', 'Escreve-se cadeado.', 1], ['b_eiro: por onde a água da rua escoa', 'u', 'o', 'Escreve-se bueiro.', 1, { o: '"Boeiro" existe, mas é o nome de uma ave. O da rua é bueiro.' }], ['ele possu_', 'i', 'e', 'Verbo em -uir: possuir, possui.', 1], ['eng_lir', 'o', 'u', 'Escreve-se engolir.', 1], ['jab_ti: o bicho de casco', 'u', 'o', 'Escreve-se jabuti.', 1, { o: '"Jaboti" é o nome de uma cidade do Paraná. O bicho é jabuti.' }],
  ['_mpecilho', 'e', 'i', 'Escreve-se empecilho: um impedimento.', 2], ['priv_légio', 'i', 'e', 'Escreve-se privilégio, com i nas duas primeiras sílabas.', 2], ['que ele continu_', 'e', 'i', 'Verbo em -uar: continuar, continue.', 2], ['ele contribu_', 'i', 'e', 'Verbo em -uir: contribuir, contribui.', 2], ['táb_a', 'u', 'o', 'Escreve-se tábua.', 2], ['mág_a', 'o', 'u', 'Escreve-se mágoa.', 2],
  ['nós pass_amos no parque', 'e', 'ei', 'O ei só aparece quando a sílaba é forte: eu passeio, nós passeamos.', 3], ['d_spensa: onde se guarda comida', 'e', 'i', 'O cômodo é a despensa. "Dispensa" é liberação.', 3, { i: '"Dispensa" existe, mas quer dizer liberação. O lugar da comida é a despensa.' }], ['que ele efetu_', 'e', 'i', 'Verbo em -uar: efetuar, efetue.', 3], ['ele constró_', 'i', 'e', 'Verbo em -uir: construir, constrói.', 3]];
const eiou = {
  id: 'eiou', nome: 'E ou I, O ou U',
  texto: `<h3>Comece aqui: falamos de um jeito, escrevemos de outro</h3>
    <p>Quem vende diz "piriquito", "minino", "tumate". Na fala, é natural: quando a sílaba é fraca, o <b>e</b> puxa para i e o <b>o</b> puxa para u. Na escrita, porém, fica <b>periquito</b>, <b>menino</b>, <b>tomate</b>.</p>
    <h3>Primeira ajuda: ache a família com a sílaba forte</h3>
    ${linhas([['p?dreiro', 'fraca: soa "pedreiro" ou "pidreiro"'], ['pedra', 'aqui o som é forte e claro: e'], [b('pedreiro'), 'então, com e']])}
    <h3>Verbos: olhe como terminam</h3>
    <p>É a parte com regra mais firme:</p>
    ${tab(['Verbo em…', 'Escreva', 'Exemplos'], [['<b>-uar, -oar</b>', 'com <b>e</b>, em "que ele"', 'continuar: que ele continue; perdoar: que ele perdoe'], ['<b>-uir, -air, -oer</b>', 'com <b>i</b>, em "ele"', 'possuir: ele possui; cair: ele cai; doer: isso dói'], ['<b>-oar</b>, com "eu"', '<b>-oo</b>', 'voar: eu voo; perdoar: eu perdoo'], ['<b>-uar</b>, com "eu"', '<b>-uo</b>', 'continuar: eu continuo; atuar: eu atuo']])}
    <h3>Passear: quando o i aparece</h3>
    <p>Nos verbos em <b>-ear</b>, entra um i só quando a sílaba é forte:</p>
    ${linhas([['eu passeio', 'a força está em sei: entra o i'], ['nós passeamos', 'a força foi para a: sem i']])}
    <p>Assim também: eu freio, mas ela <b>freou</b>.</p>
    <h3>Pares que mudam de sentido</h3>
    ${tab(['Com e ou o', 'Com i ou u'], [['<b>de</b>scrição: ato de descrever', '<b>di</b>scrição: ser reservado'], ['<b>de</b>spensa: onde se guarda comida', '<b>di</b>spensa: liberação'], ['c<b>o</b>mprimento: medida', 'c<b>u</b>mprimento: saudação']])}
    <h3>Algumas para guardar</h3>
    <p>Com <b>e</b>: empecilho, cadeado, periquito. Com <b>i</b>: privilégio, pátio. Com <b>o</b>: engolir, mágoa. Com <b>u</b>: bueiro, tábua, jabuti.</p>
    <p>O próprio Acordo Ortográfico avisa que não há regra geral para essas palavras: a escrita depende da história de cada uma. Na dúvida, consulte.</p>
    ${resumo('verbo em -uar e -oar: que ele continue, com e. Verbo em -uir, -air e -oer: ele possui, com i. Nas outras palavras, procure a família ou consulte.')}`,
  banco: [
    [1, 'Qual palavra está escrita corretamente?', 'periquito', [['piriquito', 'É assim que muita gente fala, mas a escrita tem e.'], ['pirequito', 'O e e o i estão trocados.'], ['perequito', 'A segunda sílaba é ri.']], ['Na fala, o e fraco puxa para i.', 'Na escrita: periquito.']],
    [1, 'Complete: "Ela <b>possu_</b> dois gatos."', 'possui', [['possue', 'Verbo em -uir leva i.'], ['possuí', 'Com acento, é "eu possuí", no passado.'], ['possoe', 'O verbo é possuir, com u.']], ['O verbo é possuir, em -uir.', 'Ela possui, com i.']],
    ce(1, 'Escreve-se <b>pedreiro</b>, com e, porque vem de pedra.', true, ['Em pedra, o e é forte e se ouve bem.', 'A família mantém a letra: pedreiro, pedrada.']),
    [2, 'Complete: "É preciso que você <b>continu_</b> o tratamento."', 'continue', [['continui', 'Verbo em -uar leva e.'], ['continúe', 'Não há acento nessa forma.'], ['continoe', 'O verbo é continuar, com u.']], ['O verbo é continuar, em -uar.', 'Que você continue, com e.'], '-uar pede e; -uir pede i.'],
    [2, 'Qual frase está escrita corretamente?', 'Ontem ela freou a tempo.', [['Ontem ela freiou a tempo.', 'O i só entra quando a sílaba é forte: eu freio.'], ['Ontem ela friou a tempo.', 'O verbo é frear.'], ['Ontem ela freo a tempo.', 'O passado termina em -ou.']], ['O verbo é frear.', 'Em freou, a força está no ou: não entra i.']],
    [2, 'Qual palavra quer dizer "impedimento"?', 'empecilho', [['impecilho', 'É um engano comum: o começo é em-.'], ['empicilho', 'A segunda sílaba é pe.'], ['impicilho', 'As duas primeiras vogais estão trocadas.']], ['A palavra começa com em-, não com im-.', 'Empecilho: em-pe-ci-lho.']],
    [3, 'Em qual opção os verbos estão corretos?', 'ele atribui, que ele atue', [['ele atribue, que ele atue', 'Atribuir é -uir: atribui.'], ['ele atribui, que ele atui', 'Atuar é -uar: atue.'], ['ele atribue, que ele atui', 'As duas formas estão trocadas.']], ['Atribuir termina em -uir: i.', 'Atuar termina em -uar: e.']],
    [3, 'Complete: "Com <b>d_scrição</b>, ele fez a <b>d_scrição</b> do suspeito." (Agiu com reserva e contou como o suspeito era.)', 'discrição, descrição', [['descrição, discrição', 'Está trocado: a primeira é "reserva".'], ['descrição, descrição', 'Agir com reserva é discrição, de discreto.'], ['discrição, discrição', 'Dizer como alguém é: descrição, de descrever.']], ['Discreto: discrição.', 'Descrever: descrição.', 'A família mostra a letra.']],
    [2, 'Complete: "Com a chuva forte, a água desceu pelo <b>b_eiro</b> da rua."', 'bueiro', [['boeiro', 'Essa palavra existe, mas é o nome de uma ave.'], ['buero', 'Falta o i: a palavra termina em -eiro.']], ['O escoadouro da rua é o bueiro, com u.', 'Boeiro, com o, é uma ave.']]
  ],
  geradores: [lacuna(EIOU)],
  extra(el) { PT.classificar(el, 'Qual vogal falta?', ['E', 'I', 'O', 'U'], EIOU.filter(x => x[1].length === 1 && x[2].length === 1).map(([w, c, , p]) => [falta(w), 'eiou'.indexOf(c), p])); }
};

// ================= 12. HOMÔNIMOS E PARÔNIMOS =================
const homonimos = {
  id: 'homonimos', nome: 'Homônimos e parônimos',
  texto: `<h3>Comece aqui: a manga da camisa</h3>
    <p>"Sujei a <b>manga</b> chupando <b>manga</b>." A palavra é igual, no som e na escrita, mas são duas coisas: uma é da camisa e a outra é a fruta. O português tem muitas dessas coincidências. Dar nome a elas ajuda a não trocar uma pela outra.</p>
    <h3>Homônimos: iguais em alguma coisa</h3>
    <p><b>Homo</b> quer dizer "igual", e <b>ônimo</b>, "nome". Têm sentidos diferentes, mas são iguais no som, na escrita ou nos dois:</p>
    ${tab(['Tipo', 'O que é igual', 'Exemplo'], [['<b>homófonos</b>', 'só o som', 'cem (100) e sem (falta)'], ['<b>homógrafos</b>', 'a escrita, com som diferente', 'o <b>gosto</b> (ô) e eu <b>gosto</b> (ó)'], ['<b>perfeitos</b>', 'o som e a escrita', 'manga (fruta) e manga (da camisa)']])}
    <p>Para lembrar: <b>fono</b> é som, como em telefone. <b>Grafo</b> é escrita, como em autógrafo.</p>
    <h3>Parônimos: só parecidos</h3>
    <p>Não são iguais, mas são tão parecidos que confundem:</p>
    ${linhas([['cavaleiro / cavalheiro', 'quem anda a cavalo / homem gentil'], ['iminente / eminente', 'prestes a acontecer / importante, elevado'], ['infringir / infligir', 'desobedecer a uma regra / aplicar um castigo'], ['ratificar / retificar', 'confirmar / corrigir'], ['tráfego / tráfico', 'trânsito / comércio ilegal']])}
    <h3>Um trio que vale guardar</h3>
    ${tab(['Palavra', 'Sentido', 'Pense em'], [['ce<b>ss</b>ão', 'ato de ceder', 'ceder um direito'], ['<b>s</b>e<b>ss</b>ão', 'tempo de um encontro', 'sessão de cinema'], ['<b>s</b>e<b>ç</b>ão', 'parte, setor', 'seção de frios do mercado']])}
    <h3>E mais alguns pares de mesmo som</h3>
    <ul><li><b>acento</b> (sinal na letra) e <b>assento</b> (lugar de sentar);</li><li><b>conserto</b> (reparo) e <b>concerto</b> (apresentação musical);</li><li><b>caçar</b> (perseguir) e <b>cassar</b> (anular);</li><li><b>cozer</b> (cozinhar) e <b>coser</b> (costurar).</li></ul>
    ${resumo('homófono: mesmo som. Homógrafo: mesma escrita. Parônimo: só parecido. Quem decide a palavra certa é o sentido da frase.')}`,
  banco: [
    [1, 'Homófonos são palavras com…', 'o mesmo som e escrita diferente', [['a mesma escrita e som diferente', 'Esses são os homógrafos.'], ['som e escrita apenas parecidos', 'Esses são os parônimos.'], ['o mesmo sentido', 'Palavras de mesmo sentido são sinônimos.']], ['<b>Fono</b> é som, como em telefone.', 'Homófonos: iguais no som.']],
    [1, 'Complete: "Levei o rádio para o <b>___</b>."', 'conserto', [['concerto', 'Com c, é apresentação musical.'], ['conçerto', 'Antes de e não se usa ç.'], ['consserto', 'Depois de consoante, um s só já basta.']], ['O rádio quebrou e precisa de reparo.', 'Reparo é conserto, com s, do verbo consertar.']],
    ce(1, 'Em "A <b>vela</b> apagou" e "O barco abriu a <b>vela</b>", as palavras são homônimas.', true, ['São iguais no som e na escrita.', 'Mas uma é de cera e a outra é do barco.', 'Som e escrita iguais, sentidos diferentes: homônimos perfeitos.']),
    [2, 'Complete: "A <b>___</b> de brinquedos fica no segundo andar."', 'seção', [['sessão', 'É o tempo de um encontro, como a sessão de cinema.'], ['cessão', 'É o ato de ceder.'], ['ceção', 'Essa grafia não existe.']], ['Trata-se de uma parte da loja.', 'Parte, setor: seção.']],
    [2, 'As nuvens estão carregadas: a chuva é…', 'iminente', [['eminente', 'Quer dizer importante, elevado: um cientista eminente.'], ['imanente', 'É outra palavra, que quer dizer "próprio de algo".'], ['emanente', 'Não é a palavra que indica algo prestes a acontecer.']], ['Vai chover a qualquer momento.', 'Prestes a acontecer: iminente, com i.']],
    [2, 'Em "Eu <b>jogo</b> bola" e "O <b>jogo</b> acabou", as palavras são…', 'homógrafas', [['homófonas', 'O som muda: eu jógo, o jôgo.'], ['parônimas', 'A escrita é idêntica, não só parecida.'], ['sinônimas', 'Os sentidos são diferentes: uma é ação, a outra é nome.']], ['A escrita é igual.', 'O som muda: jógo (verbo) e jôgo (nome).', 'Mesma escrita, som diferente: homógrafas.']],
    [3, 'Complete: "O motorista <b>___</b> a lei, e o juiz <b>___</b> uma multa."', 'infringiu, infligiu', [['infligiu, infringiu', 'Está trocado: quem desobedece infringe.'], ['infringiu, infringiu', 'O juiz aplicou a multa: infligiu.'], ['infligiu, infligiu', 'O motorista desobedeceu: infringiu.']], ['Desobedecer à lei: infringir.', 'Aplicar castigo ou pena: infligir.']],
    [3, 'O documento saiu com o nome errado. O cartório vai <b>___</b> o registro.', 'retificar', [['ratificar', 'É confirmar: deixaria o erro como está.'], ['gratificar', 'É recompensar.'], ['retirar', 'O registro será corrigido, não retirado.']], ['O nome precisa de correção.', 'Corrigir é retificar. Confirmar é ratificar.'], 'retificar é deixar reto, certo.']
  ],
  extra(el) { PT.classificar(el, 'Que tipo de par é?', ['Mesmo som (homófonos)', 'Mesma escrita (homógrafos)', 'Tudo igual (perfeitos)', 'Só parecidos (parônimos)'], [['acender (a luz) / ascender (subir)', 0, 'Soam igual e se escrevem de modo diferente.'], ['o <b>começo</b> / eu <b>começo</b>', 1, 'A escrita é igual; o som muda: comêço, coméço.'], ['<b>banco</b> da praça / <b>banco</b> do dinheiro', 2, 'Som e escrita iguais.'], ['comprimento / cumprimento', 3, 'Mudam o o e o u: só parecidos.'], ['cela (da prisão) / sela (do cavalo)', 0, 'Soam igual e se escrevem de modo diferente.'], ['emergir (vir à tona) / imergir (afundar)', 3, 'Muda a primeira letra: só parecidos.'], ['<b>rio</b> (de água) / eu <b>rio</b> (de rir)', 2, 'Som e escrita iguais.'], ['a <b>colher</b> / vou <b>colher</b> flores', 1, 'A escrita é igual; o som muda: colhér, colhêr.']]); }
};

// ================= 13. PORQUÊS =================
const PQ = ['por que', 'por quê', 'porque', 'porquê'];
const pqErr = { 'por que': 'Separado e sem acento: equivale a "por qual motivo" ou "pelo qual".', 'por quê': 'Separado e com acento: só antes de pausa ou no fim da frase.', 'porque': 'Junto e sem acento: apresenta a causa ou a explicação.', 'porquê': 'Junto e com acento: é um nome, "o motivo", e costuma vir com o, um, os.' };
const pq = (nv, f, c, passos, mac) => [nv, `Complete: "${f}"`, c, PQ.filter(x => x !== c).map(x => [x, pqErr[x]]), passos, mac];
const porques = {
  id: 'porques', nome: 'Uso dos porquês',
  texto: `<h3>Comece aqui: uma conversa na cozinha</h3>
    ${linhas([['— <b>Por que</b> o bolo queimou?', 'pergunta: por qual motivo?'], ['— <b>Porque</b> esqueci o forno ligado.', 'explicação: a causa'], ['— Esqueceu <b>por quê</b>?', 'pergunta de novo, mas no fim da frase'], ['— Nem eu sei o <b>porquê</b>.', 'o motivo: virou um nome']])}
    <p>Quatro escritas, quatro trabalhos. O segredo é <b>trocar</b> por outra expressão e ver se a frase continua fazendo sentido.</p>
    <h3>1. Por que (separado, sem acento)</h3>
    <p>Troque por <b>"por qual motivo"</b>. Vale na pergunta com ponto de interrogação e também na pergunta escondida:</p>
    ${linhas([['Por que você sumiu?', 'por qual motivo você sumiu?'], ['Quero saber por que você sumiu.', 'não há "?", mas cabe "por qual motivo"']])}
    <p>Há outro uso: quando dá para trocar por <b>"pelo qual"</b>, "pela qual". Exemplo: "o caminho por que passei", isto é, pelo qual passei.</p>
    <h3>2. Por quê (separado, com acento)</h3>
    <p>É o mesmo "por qual motivo", mas <b>no fim</b>, junto do ponto ou de uma pausa. Ali o "que" fica forte, e por isso ganha acento: "Você sumiu por quê?"</p>
    <h3>3. Porque (junto, sem acento)</h3>
    <p>Troque por <b>"pois"</b> ou <b>"já que"</b>. Ele apresenta a causa ou a explicação: "Fiquei em casa porque choveu".</p>
    <h3>4. Porquê (junto, com acento)</h3>
    <p>Troque por <b>"motivo"</b>. É um nome, e costuma vir depois de <b>o, um, os, seu</b>: "Não entendi o porquê da briga". Tem até plural: os porquês.</p>
    <h3>Cuidado com a regra apressada</h3>
    <p>Dizem que "separado é pergunta, junto é resposta". Ajuda, mas falha. Veja: "Você faltou <b>porque</b> estava doente?" É uma pergunta, e mesmo assim é junto, porque ali está a causa. Confie na troca.</p>
    ${tab(['Troque por', 'Escreva'], [['por qual motivo / pelo qual', '<b>por que</b>'], ['por qual motivo, no fim', '<b>por quê</b>'], ['pois, já que', '<b>porque</b>'], ['o motivo', '<b>porquê</b>']])}
    ${resumo('não decore: troque. Por qual motivo, separado. Pois, junto. No fim ou virando nome, com acento.')}`,
  banco: [
    pq(1, '___ a loja está fechada?', 'por que', ['Troque: por qual motivo a loja está fechada? Faz sentido.', 'Está no começo, longe do ponto: sem acento.']),
    pq(1, 'Levei o guarda-chuva ___ ia chover.', 'porque', ['Troque: levei o guarda-chuva, pois ia chover. Faz sentido.', 'É a causa: junto e sem acento.']),
    pq(1, 'Você está rindo ___?', 'por quê', ['Troque: está rindo por qual motivo? Faz sentido.', 'Está no fim, junto do ponto: com acento.']),
    pq(2, 'Ninguém explicou o ___ do atraso.', 'porquê', ['Antes vem o "o": é um nome.', 'Troque: ninguém explicou o motivo do atraso. Faz sentido.']),
    pq(2, 'O vizinho perguntou ___ a rua ficou sem luz.', 'por que', ['Não há ponto de interrogação, mas há uma pergunta escondida.', 'Troque: perguntou por qual motivo a rua ficou sem luz.', 'Separado e sem acento, pois não está no fim.'], 'a troca vale mais do que o ponto de interrogação.'),
    pq(2, 'A criança chorou, e a mãe não descobriu ___.', 'por quê', ['Troque: não descobriu por qual motivo.', 'Está no fim da frase: com acento.']),
    pq(3, 'Você não atendeu ___ estava dirigindo?', 'porque', ['É uma pergunta, mas não se pergunta o motivo: ele já está ali.', 'Troque: não atendeu já que estava dirigindo? Faz sentido.', 'É a causa: junto e sem acento.']),
    pq(3, 'As dificuldades ___ passamos nos uniram.', 'por que', ['Troque: as dificuldades pelas quais passamos. Faz sentido.', 'Quando cabe "pelo qual" ou "pelas quais", é separado e sem acento.'])
  ],
  extra(el) { PT.classificar(el, 'Qual dos quatro?', PQ, [['Não fui à praia ___ estava frio.', 2, 'Cabe "pois": causa.'], ['___ o céu é azul?', 0, 'Cabe "por qual motivo", no começo.'], ['Ele saiu cedo. ___?', 1, 'Sozinho, junto do ponto de interrogação: com acento.'], ['Deve haver um ___ para tanta pressa.', 3, 'Cabe "um motivo": é um nome.'], ['Me conte ___ você mudou de ideia.', 0, 'Cabe "por qual motivo": pergunta escondida.'], ['As crianças vivem cheias de ___s.', 3, 'No plural só pode ser nome: porquês.'], ['Fale baixo, ___ o bebê dormiu.', 2, 'Cabe "pois": explicação.'], ['Você guardou isso até hoje ___?', 1, 'Cabe "por qual motivo", no fim da frase.']].map(([f, g, p]) => [f.replace('___', '<b>____</b>'), g, p])); }
};

// ================= 14. ACENTO NA FALA E NA ESCRITA =================
const prosodia = {
  id: 'prosodia', nome: 'Acento na fala e na escrita',
  texto: `<h3>Comece aqui: duas ideias com o mesmo nome</h3>
    <p>A palavra <b>acento</b> tem dois usos, e misturar os dois causa muita confusão:</p>
    ${tab(['', 'Acento da fala', 'Acento da escrita'], [['O que é', 'a força da voz em uma sílaba', 'o sinal desenhado sobre a letra'], ['Nome técnico', 'acento <b>prosódico</b> ou tônico', 'acento <b>gráfico</b>'], ['Quem tem', 'toda palavra de duas ou mais sílabas, dita sozinha', 'só algumas palavras'], ['Percebe-se com', 'o ouvido', 'os olhos']])}
    <p><b>Prosódia</b> é a parte que cuida da pronúncia com a força no lugar certo.</p>
    ${linhas([['bo-<b>ne</b>-ca', 'tem acento na fala (ne), mas nenhum na escrita'], ['<b>mú</b>-si-ca', 'tem os dois, na mesma sílaba']])}
    <h3>Para que escrever o acento?</h3>
    <p>Para o leitor saber onde pôr a força. Sem ele, estas três ficariam iguais no papel:</p>
    ${linhas([['s<b>á</b>bia', 'pessoa que sabe muito'], ['sab<b>i</b>a', 'do verbo saber: eu sabia'], ['sabi<b>á</b>', 'o pássaro']])}
    <h3>Aberto ou fechado</h3>
    <p>O acento também mostra a abertura da boca. O <b>agudo</b> (´) marca som aberto: av<b>ó</b>. O <b>circunflexo</b> (^) marca som fechado: av<b>ô</b>.</p>
    <h3>Palavras em que a força escapa do lugar</h3>
    <p>Na conversa, é comum ouvir estas palavras com a força em outra sílaba. Esta é a pronúncia da <b>norma-padrão</b>, o modo de falar e escrever usado em situações formais:</p>
    ${tab(['Palavra', 'Força em', 'Quer dizer'], [['re-<b>cor</b>-de', 'cor', 'melhor marca'], ['ru-<b>bri</b>-ca', 'bri', 'assinatura abreviada'], ['gra-<b>tui</b>-to', 'tui (uma sílaba só)', 'de graça'], ['No-<b>bel</b>', 'bel', 'o prêmio'], ['ru-<b>im</b>', 'im (duas sílabas)', 'que não é bom'], ['<b>ín</b>-te-rim', 'ín', 'intervalo de tempo']])}
    <p>A pista está na escrita: se a força fosse em <b>ré</b>, seria preciso um acento, "récorde". Como não há, a força é em <b>cor</b>.</p>
    ${resumo('acento da fala é força; acento da escrita é sinal. Quase toda palavra tem o primeiro; só algumas têm o segundo.')}`,
  banco: [
    [1, 'O acento gráfico é…', 'o sinal escrito sobre a letra', [['a sílaba mais forte da palavra', 'Isso é o acento da fala, o prosódico.'], ['o jeito de falar de cada região', 'Esse é outro sentido da palavra: o sotaque.'], ['o ponto no fim da frase', 'Isso é pontuação.']], ['"Gráfico" lembra escrita.', 'É o sinal que se vê: á, ê, ó.']],
    [1, 'Na palavra <b>tapete</b> há…', 'acento na fala, mas não na escrita', [['acento na escrita, mas não na fala', 'Não há sinal nenhum sobre as letras.'], ['acento na fala e na escrita', 'Na escrita, não há sinal.'], ['nenhum tipo de acento', 'A sílaba pe é mais forte: há acento na fala.']], ['Fale: ta-PE-te. A força está em pe.', 'Olhe a escrita: nenhum sinal.']],
    ce(1, 'O acento agudo (´) indica som aberto, como em <b>avó</b>.', true, ['Compare avó e avô.', 'Em avó, a boca abre mais: agudo.', 'Em avô, fecha: circunflexo.']),
    [2, 'Na norma-padrão, qual é a sílaba forte de <b>rubrica</b>?', 'bri', [['ru', 'Se fosse ru, haveria acento escrito: "rúbrica".'], ['ca', 'Se fosse ca, seria "rubricá".']], ['Não há acento escrito.', 'Palavra terminada em a, sem acento: a força está na penúltima.', 'Ru-BRI-ca.']],
    [2, 'Quantas sílabas tem <b>gratuito</b>, na norma-padrão?', 'Três: gra-tui-to', [['Quatro: gra-tu-i-to', 'O ui é ditongo: fica junto.'], ['Quatro: gra-tu-í-to', 'Se fosse assim, o i teria acento.'], ['Duas: gra-tuito', 'Tuito tem duas vogais fortes: não cabe em uma sílaba.']], ['O ui é dito de uma vez, como em muito.', 'Gra-TUI-to: três sílabas, força em tui.']],
    ce(2, 'Em <b>recorde</b>, a força da voz fica em <b>re</b>.', false, ['Se a força fosse em re, a escrita precisaria de acento: "récorde".', 'Como não há acento, a força é na penúltima: re-COR-de.']),
    [3, 'Qual é a diferença entre <b>secretaria</b> e <b>secretária</b>?', 'A sílaba forte muda: ri na primeira, tá na segunda', [['Só a escrita muda; a fala é igual', 'Fale as duas: a força muda de lugar.'], ['Nenhuma: são duas formas da mesma palavra', 'Uma é o lugar; a outra é a pessoa ou o móvel.'], ['O número de letras', 'As duas têm as mesmas letras.']], ['Se-cre-ta-RI-a: o lugar.', 'Se-cre-TÁ-ria: a pessoa.', 'O acento escrito avisa a mudança de força.']],
    [3, 'Que informação o acento de <b>você</b> dá ao leitor?', 'A última sílaba é a forte, e o e tem som fechado', [['Só que o e é fechado', 'Ele mostra também onde está a força.'], ['Só que a última sílaba é a forte', 'O circunflexo mostra também o som fechado.'], ['Que a palavra tem três sílabas', 'Vo-cê tem duas, e o acento não conta sílabas.']], ['O acento está em cê: ali está a força.', 'É circunflexo: som fechado.', 'Duas informações em um sinal.']]
  ],
  extra(el) { PT.toque(el, 'Onde está a força?', [['re-cor-de', 1, 're-<b>COR</b>-de. Sem acento escrito, a força fica na penúltima.', 'A melhor marca de um atleta:'], ['ru-bri-ca', 1, 'ru-<b>BRI</b>-ca.', 'Assinatura abreviada:'], ['gra-tui-to', 1, 'gra-<b>TUI</b>-to, com ui em uma sílaba só.', 'O que não se paga:'], ['No-bel', 1, 'No-<b>BEL</b>, como papel e anel.', 'O prêmio:'], ['ru-im', 1, 'ru-<b>IM</b>: duas sílabas, força na segunda.', 'O contrário de bom:'], ['ín-te-rim', 0, '<b>ÍN</b>-te-rim: o acento já avisa.', 'Intervalo de tempo:'], ['cir-cui-to', 1, 'cir-<b>CUI</b>-to, com ui em uma sílaba só.', 'Percurso fechado:'], ['pro-tó-ti-po', 1, 'pro-<b>TÓ</b>-ti-po: o acento já avisa.', 'Primeiro modelo de um produto:']]); }
};

// ================= 15. NOTAÇÕES LÉXICAS =================
const notacoes = {
  id: 'notacoes', nome: 'Os sinais da escrita',
  texto: `<h3>Comece aqui: um tracinho muda tudo</h3>
    <p>"Preciso de um <b>coco</b>" e "Preciso de um <b>cocô</b>". Uma marquinha, e a compra na feira vira outra coisa. Esses sinais que se juntam às letras para orientar a leitura se chamam <b>notações léxicas</b>. <b>Léxico</b> quer dizer "conjunto de palavras".</p>
    <h3>Os três acentos</h3>
    ${tab(['Sinal', 'O que mostra', 'Exemplo'], [['´ <b>agudo</b>', 'sílaba forte; som aberto em a, e, o', 'sofá, pé'], ['^ <b>circunflexo</b>', 'sílaba forte e som fechado em a, e, o', 'câmera, bebê'], ['` <b>grave</b>', 'dois "a" que se juntaram: a crase', 'fui à feira']])}
    <p>O acento grave não marca sílaba forte. Ele conta que ali havia dois "a":</p>
    ${linhas([['fui <b>a</b> + <b>a</b> feira', 'quem vai, vai a algum lugar; e a feira leva o artigo a'], [b('fui à feira'), 'os dois viraram um só, com o acento grave']])}
    <p>A crase tem muitos detalhes e será estudada no módulo de Sintaxe.</p>
    <h3>Os outros sinais</h3>
    ${tab(['Sinal', 'Para que serve', 'Exemplo'], [['~ <b>til</b>', 'mostra som pelo nariz, em a e o', 'irmã, põe'], ['ç <b>cedilha</b>', 'dá ao c som de s antes de a, o, u', 'poço'], ["' <b>apóstrofo</b>", 'mostra que caiu um som', "caixa-d'água"], ['- <b>hífen</b>', 'liga palavras, liga pronome ao verbo, divide sílabas', 'guarda-chuva, diga-me, ca-sa']])}
    <p>O hífen tem regras próprias e ganhou um assunto só dele, no fim deste módulo.</p>
    <h3>O til não é acento</h3>
    <p>Muitas vezes a sílaba com til é a forte: ir-<b>mã</b>. Mas nem sempre. Em <b>ór</b>-fã, a forte é ór, e o til só avisa o som pelo nariz. Por isso, a palavra tem acento e til.</p>
    <h3>E o trema?</h3>
    <p>Os dois pontinhos (¨) saíram das palavras portuguesas: hoje se escreve <b>linguiça</b>, <b>tranquilo</b>. A pronúncia não mudou: o u continua sendo falado. O trema ficou só em nomes próprios de outras línguas e no que vem deles, como Müller e mülleriano.</p>
    ${resumo('agudo e circunflexo marcam a sílaba forte; grave marca crase; til, som pelo nariz; cedilha, som de s; apóstrofo, som que caiu; hífen, ligação ou separação.')}`,
  banco: [
    [1, 'Qual sinal aparece em <b>limão</b>?', 'til', [['acento circunflexo', 'O circunflexo é o "chapeuzinho" ^.'], ['apóstrofo', 'O apóstrofo é a vírgula alta.'], ['trema', 'O trema são dois pontinhos.']], ['O sinal é a ondinha ~.', 'Chama-se til e mostra som pelo nariz.']],
    [1, 'Para que serve a cedilha?', 'Para o c ter som de s antes de a, o e u', [['Para o c ter som de k', 'Sem a cedilha é que ele teria som de k: "poco".'], ['Para marcar a sílaba forte', 'Isso é papel do agudo e do circunflexo.'], ['Para mostrar som pelo nariz', 'Isso é papel do til.']], ['Compare: faca e faça.', 'A cedilha troca o som de k pelo som de s.']],
    ce(1, 'Hoje se escreve <b>linguiça</b>, sem trema.', true, ['O trema saiu das palavras portuguesas com o Acordo Ortográfico.', 'O u continua sendo falado.']),
    [2, 'Em "Vou <b>à</b> escola", o que o acento grave mostra?', 'A união de dois "a"', [['Que o a é a sílaba forte', 'O grave não marca força.'], ['Que o a tem som fechado', 'Som fechado é com o circunflexo.'], ['Que caiu uma letra', 'Isso é papel do apóstrofo.']], ['Quem vai, vai <b>a</b> algum lugar.', '<b>A</b> escola leva o artigo a.', 'A + a = à. É a crase.']],
    [2, "Em <b>caixa-d'água</b>, o apóstrofo mostra que…", 'caiu o e de "de"', [['a sílaba seguinte é forte', 'Isso é papel do acento.'], ['há uma pausa na leitura', 'Lê-se tudo junto: "dágua".'], ['a palavra é estrangeira', 'É uma palavra portuguesa.']], ['O nome completo seria "caixa de água".', 'O e de "de" não é mais falado.', 'O apóstrofo ocupa o lugar dele.']],
    ce(2, 'O til sempre indica a sílaba mais forte da palavra.', false, ['Veja órfã: a forte é ór, marcada pelo acento.', 'O til mostra som pelo nariz, e não força.']),
    [3, 'Qual palavra tem <b>dois</b> sinais diferentes sobre as letras?', 'bênção', [['maçã', 'Tem til sobre o a, e a cedilha fica embaixo do c.'], ['coração', 'Tem só o til em cima; a cedilha fica embaixo.'], ['pavê', 'Tem só o circunflexo.']], ['Bênção: circunflexo no e e til no a.', 'O acento marca a sílaba forte, bên.', 'O til marca o som pelo nariz.']],
    [3, 'Em qual opção o hífen foi usado para ligar um pronome ao verbo?', 'Entregue-me o recibo.', [['O arco-íris apareceu.', 'Aqui ele liga duas palavras que formam um nome.'], ['A divisão é ja-ne-la.', 'Aqui ele separa sílabas.'], ['Comprei um guarda-roupa.', 'Aqui ele forma uma palavra composta.']], ['Procure um verbo seguido de uma palavrinha como me, te, se, lhe.', 'Entregue + me: verbo ligado ao pronome.']]
  ],
  extra(el) { PT.classificar(el, 'Que sinal é esse?', ['Agudo', 'Circunflexo', 'Grave', 'Til', 'Cedilha', 'Apóstrofo'], [['Caf<b>é</b> aberto', 0, 'Som aberto e sílaba forte: agudo.'], ['Vov<b>ô</b> dormiu', 1, 'Som fechado e sílaba forte: circunflexo.'], ['Cheguei <b>à</b> praça', 2, 'Dois "a" juntos: grave.'], ['Fog<b>ã</b>o novo', 3, 'Som pelo nariz: til.'], ['Ca<b>ç</b>ador', 4, 'O c com som de s: cedilha.'], ["Copo <b>d'</b>água", 5, 'Caiu o e de "de": apóstrofo.'], ['L<b>â</b>mpada', 1, 'Sílaba forte e som fechado: circunflexo.'], ['P<b>õ</b>e na mesa', 3, 'Som pelo nariz: til.']]); }
};

// ================= 16. ACENTUAÇÃO 1 =================
const acento1 = {
  id: 'acento1', nome: 'Acentuação 1: curtas, oxítonas e proparoxítonas',
  texto: `<h3>Comece aqui: por que umas têm e outras não?</h3>
    <p><b>Caju</b> não tem acento, <b>café</b> tem. As duas têm a última sílaba forte. A diferença está em <b>como a palavra termina</b>.</p>
    <p>Por isso, todo acento se resolve com duas perguntas:</p>
    ${linhas([['1. Qual é a sílaba forte?', 'última, penúltima ou antepenúltima'], ['2. Como a palavra termina?', 'olhe a última letra ou o último som']])}
    <h3>Proparoxítonas: a regra mais fácil</h3>
    <p>A forte é a antepenúltima? <b>Todas</b> têm acento: m<b>é</b>dico, l<b>â</b>mpada, <b>ô</b>nibus. Nem precisa da segunda pergunta.</p>
    <h3>Oxítonas: a última é a forte</h3>
    <p>Levam acento as que terminam em:</p>
    ${tab(['Final', 'Exemplos'], [['<b>a, e, o</b> (com ou sem s)', 'sofá, você, avós, robô'], ['<b>em, ens</b>', 'também, parabéns'], ['<b>éi, éu, ói</b>, com som aberto (com ou sem s)', 'papéis, chapéu, herói']])}
    <p>Outros finais ficam sem acento: caj<b>u</b>, aqu<b>i</b>, anim<b>al</b>, comput<b>ador</b>, feli<b>z</b>.</p>
    <h3>Palavras de uma sílaba</h3>
    <p>Só as <b>fortes</b> podem ter acento, e só com estes finais:</p>
    ${tab(['Final', 'Com acento', 'Compare'], [['<b>a, e, o</b> (com ou sem s)', 'pá, pé, pó, mês', 'de, me, lhe: fracas, sem acento'], ['<b>éi, éu, ói</b>', 'céu, dói', 'seu, boi: som fechado, sem acento']])}
    <p>Aqui há uma diferença: <b>em</b> e <b>ens</b> não levam acento em palavra de uma sílaba. Escreve-se <b>bem</b>, <b>trem</b>, <b>bens</b>.</p>
    <h3>Verbo com -lo, -la</h3>
    <p>Olhe só o pedaço do verbo, antes do hífen:</p>
    ${linhas([['vender + o = vendê-lo', '"vendê": última forte, termina em e: acento'], ['comprar + a = comprá-la', '"comprá": última forte, termina em a: acento'], ['partir + o = parti-lo', '"parti": termina em i: sem acento']])}
    <h3>Agudo ou circunflexo?</h3>
    <p>Som aberto, agudo: p<b>é</b>, av<b>ó</b>. Som fechado, circunflexo: beb<b>ê</b>, av<b>ô</b>.</p>
    ${resumo('proparoxítona, sempre. Oxítona, se terminar em a, e, o, em, ens ou nos ditongos abertos éi, éu, ói. Uma sílaba forte: igual, menos em e ens.')}`,
  banco: [
    [1, 'Por que <b>sofá</b> tem acento?', 'Porque é oxítona terminada em a', [['Porque é proparoxítona', 'A palavra só tem duas sílabas.'], ['Porque toda oxítona tem acento', 'Caju e animal são oxítonas e não têm.'], ['Porque termina em vogal', 'Caju também termina em vogal e não tem acento.']], ['Separe: so-fá. A última é a forte: oxítona.', 'Termina em a: leva acento.']],
    [1, 'Qual palavra está escrita corretamente?', 'música', [['musica', 'A forte é mú, a antepenúltima: precisa de acento. ("Musica" existe só como verbo: ele musica o poema.)'], ['musicá', 'O acento está na sílaba errada.'], ['musíca', 'O acento está na sílaba errada.']], ['Mú-si-ca: a antepenúltima é a forte.', 'Toda proparoxítona tem acento.']],
    ce(1, 'Todas as proparoxítonas têm acento escrito.', true, ['É a única regra sem lista de finais.', 'A forte é a antepenúltima? Ponha o acento nela.']),
    [2, 'Qual destas oxítonas precisa de acento?', 'tambem', [['aqui', 'Termina em i: sem acento.'], ['urubu', 'Termina em u: sem acento.'], ['jornal', 'Termina em l: sem acento.']], ['Tam-BEM: a última é a forte.', 'Termina em em e tem duas sílabas: também.']],
    [2, 'Qual opção está correta?', 'O trem chegou bem cedo.', [['O trêm chegou bem cedo.', 'Palavra de uma sílaba em -em não leva acento.'], ['O trem chegou bém cedo.', 'Palavra de uma sílaba em -em não leva acento.'], ['O trém chegou bém cedo.', 'Nenhuma das duas leva acento.']], ['Trem e bem têm uma sílaba.', 'O final em só pede acento em oxítonas de duas ou mais sílabas, como também.'], 'também tem; bem não tem.'],
    [2, 'Complete: "Vi o livro e resolvi <b>compra-lo</b>. Depois vou <b>parti-lo</b> em capítulos." Como ficam os verbos?', 'comprá-lo, parti-lo', [['compra-lo, partí-lo', 'Comprá termina em a, com a última forte: leva acento.'], ['comprá-lo, partí-lo', 'Parti termina em i: sem acento.'], ['compra-lo, parti-lo', 'Falta o acento em comprá.']], ['Olhe só o verbo: com-prá, final a: acento.', 'Par-ti, final i: sem acento.']],
    [3, 'Em qual opção todas levam acento pela <b>mesma regra</b>?', 'você, sofá, cipó', [['você, lápis, cipó', 'Lápis tem a penúltima forte: outra regra.'], ['sofá, árvore, cipó', 'Árvore é proparoxítona: outra regra.'], ['sofá, você, chapéu', 'Chapéu tem acento por causa do ditongo aberto éu.']], ['Vo-cê, so-fá, ci-pó: a última é a forte nas três.', 'Terminam em e, a, o: é a mesma regra.']],
    [3, 'Por que <b>herói</b> tem acento e <b>depois</b> não tem?', 'Porque o ditongo de herói é aberto, e o de depois é fechado', [['Porque depois termina em s', 'O s não muda a regra: anzóis tem acento.'], ['Porque depois é paroxítona', 'De-POIS: a última é a forte. É oxítona.'], ['Porque herói é um nome de pessoa', 'O sentido não interfere no acento.']], ['As duas são oxítonas com o ditongo oi.', 'He-RÓI: som aberto, ói.', 'De-POIS: som fechado, ôi. Só o aberto leva acento.']]
  ],
  extra(el) { PT.acento(el, 'Leva acento?', [['do-mi-no', 2, 'dominó', 'Última forte, termina em o.', 'o jogo de peças'], ['a-ba-ca-xi', 3, 'abacaxi', 'Última forte, mas termina em i.'], ['ar-ma-zem', 2, 'armazém', 'Última forte, termina em em, com mais de uma sílaba.'], ['pas-sa-ro', 0, 'pássaro', 'A antepenúltima é a forte: proparoxítona sempre leva.', 'a ave'], ['tro-feu', 1, 'troféu', 'Última forte, com o ditongo aberto éu.'], ['ta-tu', 1, 'tatu', 'Última forte, mas termina em u.'], ['cro-che', 1, 'crochê', 'Última forte, termina em e. Som fechado: circunflexo.', 'o trabalho com agulha'], ['ma-te-ma-ti-ca', 2, 'matemática', 'A antepenúltima é a forte: proparoxítona sempre leva.'], ['ca-pi-tal', 2, 'capital', 'Última forte, mas termina em l.'], ['pas-teis', 1, 'pastéis', 'Última forte, com o ditongo aberto éi.', 'mais de um pastel']]); }
};

// ================= 17. ACENTUAÇÃO 2: PAROXÍTONAS =================
const acento2 = {
  id: 'acento2', nome: 'Acentuação 2: paroxítonas',
  texto: `<h3>Comece aqui: a maioria não leva</h3>
    <p>Pense nas coisas de uma casa: mesa, cama, porta, garfo, panela, parede. Todas têm a <b>penúltima</b> sílaba forte e nenhuma tem acento. São <b>paroxítonas</b>, o tipo mais comum do português.</p>
    <p>Se quase todas são assim, não vale a pena marcar todas. A escrita marca só as que têm um <b>final menos comum</b>.</p>
    <h3>Finais que não levam acento</h3>
    <p><b>a, e, o</b> (com ou sem s), <b>am, em, ens</b>: mesa, dentes, garfo, cantam, homem, jovens.</p>
    <h3>Finais que levam acento</h3>
    ${tab(['Final', 'Exemplos'], [['<b>l, n, r, x, ps</b>', 'fácil, hífen, açúcar, tórax, bíceps'], ['<b>i, is, us</b>', 'táxi, lápis, vírus'], ['<b>um, uns, on, ons</b>', 'álbum, álbuns, próton, prótons'], ['<b>ã, ãs, ão, ãos</b>', 'ímã, órfãs, órgão, órgãos'], ['<b>ditongo</b> (com ou sem s)', 'água, história, vôlei, fáceis']])}
    <h3>Passo a passo</h3>
    ${linhas([['a-çu-car', 'a palavra, ainda sem acento'], ['a-<b>ÇU</b>-car', 'a penúltima é a forte: paroxítona'], ['termina em r', 'está entre os finais que levam acento'], [b('açúcar'), 'ponho o acento na sílaba forte']])}
    <h3>O singular tem, o plural não</h3>
    <p><b>Hífen</b> termina em n: tem acento. <b>Hifens</b> termina em ens: não tem. O final mudou, a resposta mudou.</p>
    <h3>Ideia, sem acento</h3>
    <p>Desde o Acordo Ortográfico, os ditongos abertos <b>ei</b> e <b>oi</b> não levam acento quando estão na <b>penúltima</b> sílaba: i-<b>dei</b>-a, as-sem-<b>blei</b>-a, ji-<b>boi</b>-a, he-<b>roi</b>-co.</p>
    ${linhas([['he-rói', 'a última é a forte: oxítona, continua com acento'], ['he-roi-co', 'a penúltima é a forte: paroxítona, sem acento']])}
    <p>Se a palavra tiver outro motivo, o acento fica. <b>Destróier</b> termina em r: leva acento por isso.</p>
    <h3>Uma observação sobre "história"</h3>
    <p>Aqui tratamos história, água e série como paroxítonas terminadas em ditongo. O Acordo Ortográfico as chama de <b>proparoxítonas aparentes</b>, porque o final também pode ser ouvido em duas partes. Pelos dois caminhos, o resultado é o mesmo: têm acento.</p>
    ${resumo('penúltima forte? Termina em a, e, o, am, em ou ens: sem acento. Nos outros finais e nos ditongos: com acento.')}`,
  banco: [
    [1, 'Por que <b>mesa</b> não tem acento?', 'Porque é paroxítona terminada em a', [['Porque não tem sílaba forte', 'Tem: ME-sa.'], ['Porque é oxítona', 'A forte é me, a penúltima.'], ['Porque palavra de duas sílabas não tem acento', 'Fácil e lápis têm duas sílabas e têm acento.']], ['ME-sa: a penúltima é a forte.', 'Termina em a, um dos finais mais comuns: sem acento.']],
    [1, 'Qual palavra está escrita corretamente?', 'fácil', [['facil', 'Paroxítona terminada em l leva acento.'], ['facíl', 'O acento está na sílaba errada.'], ['fâcil', 'O som do a é aberto: agudo.']], ['FÁ-cil: a penúltima é a forte.', 'Termina em l: leva acento.']],
    ce(1, 'A palavra <b>táxi</b> tem acento porque é paroxítona terminada em i.', true, ['TÁ-xi: a penúltima é a forte.', 'O final i está na lista dos que levam acento.']),
    [2, 'Qual é a escrita atual?', 'ideia', [['idéia', 'Era assim antes do Acordo Ortográfico.'], ['idêia', 'O circunflexo nunca foi usado nessa palavra no Brasil.'], ['ideía', 'A força não está no i.']], ['I-DEI-a: o ditongo aberto está na penúltima sílaba.', 'Nessa posição, ei e oi não levam mais acento.']],
    [2, 'O plural de <b>hífen</b> é…', 'hifens', [['hífens', 'O final ens não leva acento em paroxítonas.'], ['hifêns', 'A força continua em hi.'], ['hífen', 'Essa é a forma do singular.']], ['HI-fens: a penúltima é a forte.', 'Termina em ens: sem acento.', 'Existe também a forma hífenes, menos usada.']],
    [2, 'Por que <b>água</b> tem acento?', 'Porque é paroxítona terminada em ditongo', [['Porque é oxítona terminada em a', 'A forte é á, a penúltima.'], ['Porque toda palavra com gu tem acento', 'Égua tem, mas foguete não tem.'], ['Porque tem três sílabas', 'São duas: á-gua.']], ['Á-gua: a penúltima é a forte.', 'O final ua é ditongo: u fraco, a forte.', 'Paroxítona com ditongo no fim leva acento.']],
    [3, 'Qual par está correto?', 'herói, heroico', [['herói, heróico', 'Em he-roi-co, o ditongo está na penúltima: sem acento.'], ['heroi, heroico', 'Em he-rói, o ditongo aberto está na última: com acento.'], ['heroi, heróico', 'Está trocado.']], ['He-RÓI: última, com acento.', 'He-ROI-co: penúltima, sem acento.'], 'ditongo aberto só leva acento na última sílaba, salvo se houver outro motivo.'],
    [3, 'Em qual opção todas estão corretas?', 'órgão, nuvens, revólver', [['orgão, nuvens, revólver', 'Paroxítona terminada em ão leva acento: órgão.'], ['órgão, núvens, revólver', 'O final ens não leva acento: nuvens.'], ['órgão, nuvens, revolver', 'O nome da arma termina em r: revólver. "Revolver" é o verbo.']], ['ÓR-gão: final ão, acento.', 'NU-vens: final ens, sem acento.', 'Re-VÓL-ver: final r, acento.']]
  ],
  extra(el) { PT.acento(el, 'Leva acento?', [['re-por-ter', 1, 'repórter', 'Penúltima forte, termina em r.'], ['i-tens', 0, 'itens', 'Penúltima forte, termina em ens: sem acento.', 'mais de um item'], ['bo-nus', 0, 'bônus', 'Penúltima forte, termina em us.'], ['pla-tei-a', 1, 'plateia', 'O ditongo ei está na penúltima: sem acento.'], ['fo-rum', 0, 'fórum', 'Penúltima forte, termina em um.'], ['ca-dei-ra', 1, 'cadeira', 'Penúltima forte, termina em a: sem acento.'], ['me-mo-ria', 1, 'memória', 'Penúltima forte, termina em ditongo (ia).'], ['jo-vem', 0, 'jovem', 'Penúltima forte, termina em em: sem acento.'], ['a-ma-vel', 1, 'amável', 'Penúltima forte, termina em l.'], ['ji-boi-a', 1, 'jiboia', 'O ditongo oi está na penúltima: sem acento.'], ['te-nis', 0, 'tênis', 'Penúltima forte, termina em is.'], ['ben-ção', 0, 'bênção', 'Penúltima forte, termina em ão.', 'pedido de proteção']]); }
};

// ================= 18. ACENTUAÇÃO 3 =================
const acento3 = {
  id: 'acento3', nome: 'Acentuação 3: hiatos e casos especiais',
  texto: `<h3>Comece aqui: a saída</h3>
    <p>Na porta do cinema está escrito <b>SAÍDA</b>. Se tirarmos o acento, a leitura natural seria "SAI-da", com <b>ai</b> junto. O acento avisa: aqui o <b>i</b> se solta e forma a própria sílaba, sa-<b>í</b>-da.</p>
    <h3>O i e o u que se soltam</h3>
    <p>Eles levam acento quando acontecem <b>três coisas ao mesmo tempo</b>:</p>
    ${linhas([['são a parte forte', 'sa-<b>Ú</b>-de, pa-<b>ÍS</b>'], ['vêm depois de outra vogal, em outra sílaba', 'sa | ú, pa | ís: é um hiato'], ['estão sozinhos na sílaba, ou só com s', 'ú está sozinho; ís tem só o s']])}
    <h3>Quando não levam</h3>
    ${tab(['Situação', 'Exemplo', 'Por quê'], [['outra letra na mesma sílaba', 'ju-<b>iz</b>, ru-<b>im</b>, sa-<b>ir</b>', 'z, m e r não são s'], ['<b>nh</b> logo depois', 'ra-i-<b>nh</b>a, mo-i-<b>nh</b>o', 'antes de nh, não se usa'], ['depois de ditongo decrescente, em paroxítona', 'f<b>ei</b>-u-ra', 'o u vem depois do ditongo ei (forte, depois fraco)'], ['vogal repetida', 'xi-<b>i</b>-ta', 'os dois i são iguais']])}
    <p>Atenção ao ditongo <b>crescente</b> (fraco, depois forte): ele não tira o acento. Por isso se escreve <b>Guaíba</b> e <b>Guaíra</b>.</p>
    <p>Note a mudança: <b>juiz</b> não tem acento, mas <b>juízes</b> tem. No plural, o z vai para a sílaba seguinte e o í fica sozinho: ju-í-zes.</p>
    <p>Na última sílaba, mesmo depois de ditongo, o acento fica: Pi-au-<b>í</b>.</p>
    <h3>Acento que separa uma palavra da outra</h3>
    <p>É o <b>acento diferencial</b>. Restaram poucos:</p>
    ${tab(['Com acento', 'Sem acento'], [['<b>pôde</b>: ontem ele pôde', '<b>pode</b>: hoje ele pode'], ['<b>pôr</b>: verbo, pôr a mesa', '<b>por</b>: feito por mim'], ['eles <b>têm</b>, eles <b>vêm</b>', 'ele <b>tem</b>, ele <b>vem</b>']])}
    <p>Na família de ter e vir, os dois têm acento, mas diferente: ele <b>mantém</b>, eles <b>mantêm</b>; ele <b>intervém</b>, eles <b>intervêm</b>.</p>
    <p><b>Fôrma</b> (de bolo) pode levar acento para não se confundir com <b>forma</b>. É opcional.</p>
    <h3>O que mudou com o Acordo Ortográfico</h3>
    ${tab(['Antes', 'Agora'], [['vôo, enjôo', '<b>voo, enjoo</b>'], ['lêem, vêem', '<b>leem, veem</b>'], ['pára (verbo parar)', '<b>para</b>'], ['pêlo, pêra, pólo', '<b>pelo, pera, polo</b>'], ['feiúra', '<b>feiura</b>'], ['idéia, jibóia', '<b>ideia, jiboia</b>'], ['lingüiça', '<b>linguiça</b>']])}
    <p>Muitos livros e placas antigos ainda trazem a forma anterior. No Brasil, só a nova vale desde janeiro de 2016.</p>
    ${resumo('i ou u forte, sozinho na sílaba e depois de vogal: acento, menos antes de nh. Guarde pôde, pôr, têm e vêm.')}`,
  banco: [
    [1, 'Por que <b>saúde</b> tem acento?', 'Porque o u é forte e está sozinho na sílaba, depois de vogal', [['Porque é proparoxítona', 'Sa-ú-de: a forte é a penúltima.'], ['Porque termina em e', 'Paroxítona terminada em e não leva acento por isso.'], ['Porque toda palavra com au tem acento', 'Causa e pauta não têm: ali o au fica junto.']], ['Separe: sa-ú-de.', 'O u se soltou do a, é forte e está sozinho.', 'As três condições: leva acento.']],
    [1, 'Complete: "Ontem ela não <b>___</b> vir."', 'pôde', [['pode', 'Sem acento, é o presente: hoje ela pode.'], ['póde', 'O som é fechado: circunflexo.'], ['podê', 'A força está na primeira sílaba.']], ['Ontem indica passado.', 'No passado, o o é fechado e leva acento: pôde.']],
    ce(1, 'Hoje se escreve <b>voo</b>, sem acento.', true, ['O Acordo Ortográfico tirou o acento de oo e de ee.', 'Assim: voo, enjoo, leem, veem.']),
    [2, 'Complete: "Meus primos <b>___</b> um cachorro."', 'têm', [['tem', 'Sem acento, é o singular: meu primo tem.'], ['teem', 'Essa grafia não existe.'], ['tém', 'O acento usado é o circunflexo.']], ['Meus primos: mais de um.', 'No plural, ter leva circunflexo: eles têm.']],
    [2, 'Qual palavra está escrita corretamente?', 'rainha', [['raínha', 'Antes de nh, o i não leva acento.'], ['ráinha', 'A força está no i, e não no a.'], ['rainhá', 'A força não está na última sílaba.']], ['Ra-i-nha: o i é forte e está sozinho.', 'Mas logo depois vem nh: sem acento.', 'É igual em moinho e bainha.']],
    [2, 'Qual opção está correta?', 'O juiz conversou com os outros juízes.', [['O juíz conversou com os outros juízes.', 'Em ju-iz, o i divide a sílaba com o z: sem acento.'], ['O juiz conversou com os outros juizes.', 'Em ju-í-zes, o i está sozinho: com acento.'], ['O juíz conversou com os outros juizes.', 'Está trocado.']], ['Ju-iz: o z está na mesma sílaba. Sem acento.', 'Ju-í-zes: o z mudou de sílaba. O í ficou sozinho: acento.']],
    [3, 'Qual opção está correta?', 'Ele mantém a horta, e os filhos mantêm o jardim.', [['Ele mantêm a horta, e os filhos mantém o jardim.', 'Está trocado: agudo no singular, circunflexo no plural.'], ['Ele mantem a horta, e os filhos mantêm o jardim.', 'Oxítona terminada em em, com duas sílabas, leva acento: mantém.'], ['Ele mantém a horta, e os filhos mantém o jardim.', 'No plural, o acento é o circunflexo: mantêm.']], ['Manter é da família de ter.', 'Um só: ele mantém, como também.', 'Mais de um: eles mantêm, como têm.']],
    [3, 'Por que <b>feiura</b> perdeu o acento e <b>saúva</b> não?', 'Porque em feiura o u vem depois de um ditongo decrescente', [['Porque feiura é proparoxítona', 'Fei-u-ra: a forte é a penúltima.'], ['Porque em saúva o u não é forte', 'Sa-Ú-va: ele é forte.'], ['Porque feiura termina em a', 'Saúva também termina em a.']], ['Fei-u-ra: antes do u há o ditongo decrescente ei (e forte, i fraco). Sem acento.', 'Sa-ú-va: antes do u há só a vogal a. Com acento.', 'Isso vale quando a forte é a penúltima.']]
  ],
  extra(el) { PT.acento(el, 'Leva acento?', [['ba-u', 1, 'baú', 'O u é forte, está sozinho e vem depois de vogal.', 'a caixa grande'], ['ra-iz', 1, 'raiz', 'O i divide a sílaba com o z: sem acento.', 'da planta'], ['ra-i-zes', 1, 'raízes', 'O i ficou sozinho na sílaba: com acento.', 'da planta'], ['mo-i-nho', 1, 'moinho', 'Logo depois vem nh: sem acento.'], ['e-go-is-ta', 2, 'egoísta', 'O i é forte e está só com o s.'], ['vi-u-va', 1, 'viúva', 'O u é forte, está sozinho e vem depois de vogal.'], ['ca-ir', 1, 'cair', 'O i divide a sílaba com o r: sem acento.'], ['en-jo-o', 1, 'enjoo', 'O Acordo tirou o acento de oo.', 'mal-estar'], ['a-ça-i', 2, 'açaí', 'O i é forte, está sozinho e vem depois de vogal.'], ['a-in-da', 1, 'ainda', 'O i divide a sílaba com o n: sem acento.']]); }
};

// ================= 19. HÍFEN =================
// [começo + palavra, forma certa, [formas erradas], por quê, grupo (0 com hífen, 1 junto, 2 junto dobrando), nível]
const HIF = [
  ['micro + ondas', 'micro-ondas', ['microondas', 'micro ondas'], 'Encontram-se dois "o" iguais: hífen.', 0, 1], ['auto + escola', 'autoescola', ['auto-escola', 'auto escola'], 'Encontram-se "o" e "e", letras diferentes: tudo junto.', 1, 1], ['mini + saia', 'minissaia', ['mini-saia', 'minisaia'], 'Vogal + s: junta e dobra o s.', 2, 1], ['super + mercado', 'supermercado', ['super-mercado', 'super mercado'], 'Encontram-se "r" e "m", letras diferentes: tudo junto.', 1, 1],
  ['anti + inflamatório', 'anti-inflamatório', ['antiinflamatório', 'anti inflamatório'], 'Encontram-se dois "i" iguais: hífen.', 0, 2], ['anti + rugas', 'antirrugas', ['anti-rugas', 'antirugas'], 'Vogal + r: junta e dobra o r.', 2, 2], ['infra + estrutura', 'infraestrutura', ['infra-estrutura', 'infra estrutura'], 'Encontram-se "a" e "e", letras diferentes: tudo junto.', 1, 2], ['anti + higiênico', 'anti-higiênico', ['antihigiênico', 'antiigiênico'], 'A palavra começa com h: hífen.', 0, 2], ['ultra + som', 'ultrassom', ['ultra-som', 'ultrasom'], 'Vogal + s: junta e dobra o s.', 2, 2], ['contra + ataque', 'contra-ataque', ['contraataque', 'contra ataque'], 'Encontram-se dois "a" iguais: hífen.', 0, 2],
  ['inter + racial', 'inter-racial', ['interracial', 'inter racial'], 'Encontram-se dois "r" iguais: hífen.', 0, 3], ['sub + região', 'sub-região', ['subregião', 'subrregião'], 'Sub antes de r pede hífen.', 0, 3], ['co + autor', 'coautor', ['co-autor', 'co autor'], 'Co- sempre se junta.', 1, 3], ['re + eleição', 'reeleição', ['re-eleição', 'releição'], 'Re- se junta, mesmo com dois "e".', 1, 3], ['auto + retrato', 'autorretrato', ['auto-retrato', 'autoretrato'], 'Vogal + r: junta e dobra o r.', 2, 3]
];
const juntaHifen = nv => {
  const [f, certa, er, por] = pick(HIF.filter(x => x[5] === nv));
  return { nv, q: `Como se escreve ${b(f)}?`, certa, erradas: er.map(e => [e, por]), passos: [`Olhe as letras que se encontram em ${f}.`, por, `Escreve-se <mark>${certa}</mark>.`] };
};
const hifen = {
  id: 'hifen', nome: 'Uso do hífen',
  texto: `<h3>Comece aqui: a lista de compras</h3>
    <p>Na lista estão <b>micro-ondas</b>, <b>antirrugas</b> e <b>pé de moleque</b>. Uma tem hífen, outra é toda junta e a terceira é separada. Parece sorteio, mas há uma ordem. Vamos por partes.</p>
    <h3>O que é prefixo</h3>
    <p><b>Prefixo</b> é um pedacinho que se põe no começo de uma palavra para mudar o sentido: <b>anti</b> (contra), <b>auto</b> (a si mesmo), <b>mini</b> (pequeno), <b>super</b> (acima, muito).</p>
    <p>Para saber se há hífen, olhe só <b>as duas letras que se encontram</b>: a última do prefixo e a primeira da palavra.</p>
    <h3>1. Letras iguais: hífen</h3>
    ${linhas([['micr<b>o-o</b>ndas', 'o encontra o'], ['contr<b>a-a</b>taque', 'a encontra a'], ['inte<b>r-r</b>acial', 'r encontra r']])}
    <h3>2. Letras diferentes: tudo junto</h3>
    ${linhas([['aut<b>oe</b>scola', 'o encontra e'], ['infr<b>ae</b>strutura', 'a encontra e'], ['supe<b>rm</b>ercado', 'r encontra m']])}
    <h3>3. Vogal com r ou s: junta e dobra</h3>
    <p>Por que dobrar? Lembre que um <b>s</b> sozinho entre vogais soa como z. "Minisaia" seria lido "minizaia". Com <b>ss</b>, o som se mantém. Com o <b>r</b> é parecido: o <b>rr</b> guarda o som forte.</p>
    ${linhas([['mini + saia = mini<b>ss</b>aia', 'dobrou o s'], ['anti + rugas = anti<b>rr</b>ugas', 'dobrou o r']])}
    <h3>4. Palavra com h: hífen</h3>
    <p>Anti-<b>h</b>igiênico, super-<b>h</b>omem. Mas, quando o h já caiu, a palavra fica junta: desumano.</p>
    <h3>Prefixos com regra própria</h3>
    ${tab(['Prefixo', 'O que fazer', 'Exemplo'], [['<b>co, re</b>', 'junta sempre', 'cooperar, reeleição'], ['<b>ex, vice, recém, além, aquém, sem</b>', 'hífen sempre', 'ex-presidente, vice-prefeito, recém-nascido, além-mar, sem-vergonha'], ['<b>circum, pan</b>', 'hífen antes de vogal, h, m e n', 'pan-americano, circum-navegação'], ['<b>pré, pró, pós</b>, com acento', 'hífen', 'pré-escolar, pós-graduação'], ['<b>pre, pro, pos</b>, sem acento', 'junta', 'preencher, promover'], ['<b>sub</b>', 'hífen antes de b, h e r', 'sub-região, mas subsolo'], ['<b>mal</b>', 'hífen antes de vogal e h', 'mal-educado, mas malfeito'], ['<b>bem</b>', 'hífen, quase sempre', 'bem-vindo, bem-estar; mas benfeitor']])}
    <p><b>Ex</b>, aqui, quer dizer "que já foi": ex-presidente.</p>
    <h3>Duas palavras que viram uma</h3>
    <p>Às vezes não há prefixo: duas palavras se unem para dar nome a outra coisa. <b>Guarda-chuva</b> não é um guarda nem é a chuva. Essas <b>palavras compostas</b> costumam ter hífen.</p>
    <p>Algumas são tão antigas no uso que se colaram: <b>girassol</b>, <b>paraquedas</b>.</p>
    <h3>Com uma palavrinha no meio, sem hífen</h3>
    <p>Se houver <b>de, a, com</b> ou parecida ligando as partes, em geral escreve-se separado: <b>pé de moleque</b>, <b>dia a dia</b>, <b>cão de guarda</b>.</p>
    <p>Há dois desvios:</p>
    <ul><li><b>nomes de plantas e bichos</b> têm hífen: bem-te-vi, couve-flor, pimenta-do-reino;</li><li>algumas exceções firmadas pelo uso: <b>cor-de-rosa</b>, <b>pé-de-meia</b> (dinheiro guardado).</li></ul>
    ${resumo('letras iguais, hífen; diferentes, junto; vogal com r ou s, junta e dobra; h, hífen. Com "de" no meio, em geral separado. Na dúvida, consulte o VOLP.')}`,
  banco: [
    [1, 'Qual é a escrita correta?', 'micro-ondas', [['microondas', 'Dois "o" se encontram: letras iguais pedem hífen.'], ['micro ondas', 'O prefixo não fica solto.'], ['micrôndas', 'Nenhuma letra é eliminada nem recebe acento.']], ['Micro termina em o; ondas começa com o.', 'Letras iguais: hífen.']],
    [1, 'Para decidir se há hífen depois de um prefixo, o que se olha primeiro?', 'As duas letras que se encontram', [['O número de sílabas da palavra', 'O tamanho não interfere.'], ['Se a palavra tem acento', 'O acento não decide o hífen.'], ['Se a palavra é longa', 'Infraestrutura é longa e não tem hífen.']], ['A última letra do prefixo encontra a primeira da palavra.', 'Iguais: hífen. Diferentes: junto.']],
    ce(1, 'Escreve-se <b>autoescola</b>, tudo junto.', true, ['Auto termina em o; escola começa com e.', 'Letras diferentes: tudo junto.']),
    [2, 'Qual é a escrita correta?', 'antissocial', [['anti-social', 'Vogal com s: junta e dobra, sem hífen.'], ['antisocial', 'Com um s só entre vogais, o som seria de z.'], ['anti social', 'O prefixo não fica solto.']], ['Anti termina em vogal; social começa com s.', 'Junta e dobra: antissocial.'], 'vogal com r ou s: junta e dobra.'],
    [2, 'Qual opção está correta?', 'Comprei pé de moleque para os pais do recém-nascido.', [['Comprei pé-de-moleque para os pais do recém-nascido.', 'Com "de" no meio, o doce se escreve sem hífen.'], ['Comprei pé de moleque para os pais do recém nascido.', 'Recém sempre pede hífen.'], ['Comprei pé-de-moleque para os pais do recém nascido.', 'As duas formas estão trocadas.']], ['Pé de moleque: há "de" no meio, sem hífen.', 'Recém-nascido: recém pede hífen sempre.']],
    ce(2, 'Em <b>reeleição</b>, faltou o hífen, porque há dois "e" juntos.', false, ['O prefixo re- não segue a regra das letras iguais.', 'Ele se junta sempre: reeleição, reescrever.', 'O mesmo vale para co-: cooperar.']),
    [3, 'Em qual opção todas estão corretas?', 'mal-educado, malfeito, bem-vindo', [['maleducado, malfeito, bem-vindo', 'Mal antes de vogal pede hífen: mal-educado.'], ['mal-educado, mal-feito, bem-vindo', 'Mal antes de consoante se junta: malfeito.'], ['mal-educado, malfeito, benvindo', 'A saudação é bem-vindo, com hífen.']], ['Mal + e, vogal: hífen.', 'Mal + f, consoante: junto.', 'Bem + vindo: hífen.']],
    [3, 'Por que <b>bem-te-vi</b> tem hífen e <b>cão de guarda</b> não tem?', 'Porque bem-te-vi é o nome de uma espécie de animal', [['Porque bem-te-vi tem três palavras', 'Cão de guarda também tem três.'], ['Porque cão de guarda começa com consoante', 'As duas começam com consoante.'], ['Porque bem-te-vi é mais curto', 'O tamanho não interfere.']], ['Expressões com "de" no meio, em geral, não têm hífen: cão de guarda.', 'Nomes de espécies de plantas e bichos têm: bem-te-vi, couve-flor.', 'Cão de guarda é uma função do cão, e não uma espécie.']]
  ],
  geradores: [juntaHifen],
  extra(el) { PT.classificar(el, 'Como se junta?', ['Com hífen', 'Tudo junto', 'Junto, dobrando r ou s'], HIF.map(([f, c, , por, g]) => [f, g, `${por} Fica <b>${c}</b>.`])); }
};

const TODOS = [fonema, vogais, encvoc, digrafos, silabas, tonica, orto, sz, gjx, hsao, eiou, homonimos, porques, prosodia, notacoes, acento1, acento2, acento3, hifen];
// finais como -são não podem quebrar no hífen no fim da linha
TODOS.forEach(t => { t.texto = t.texto.replace(/(^|[\s>(])(-[a-zçãêéíó]+)/g, '$1<span class="nb">$2</span>'); });
// ================= FONTES (nomes no rodapé; endereços no README) =================
// assunto sem fonte não entra aqui e fica sem rodapé
const ACORDO = 'Acordo Ortográfico (Decreto 6.583/2008)', VOLP = 'VOLP, Academia Brasileira de Letras', FORM = 'Formulário Ortográfico, Academia Brasileira de Letras', SENADO = 'Manual de Comunicação do Senado Federal', PRES = 'Manual de Redação da Presidência da República, 2ª edição', SC = 'Manual de redação do Governo de Santa Catarina', RS = 'Manual de Redação Oficial do Governo do Rio Grande do Sul', TCEPR = 'Guia Gramatical e Ortográfico do Tribunal de Contas do Paraná';
const FONTES = {
  encvoc: [ACORDO],
  digrafos: [ACORDO],
  silabas: [ACORDO],
  orto: [ACORDO, VOLP],
  sz: [VOLP, SC, RS, TCEPR],
  gjx: [VOLP, SC, RS, TCEPR],
  hsao: [ACORDO, VOLP, FORM, SC, RS, TCEPR],
  eiou: [ACORDO, VOLP, FORM, RS, PRES, 'Tribunal de Contas de Goiás, verbos em -ear', 'Tribunal de Justiça de Minas Gerais, verbos em -ear'],
  homonimos: [PRES],
  porques: [SENADO],
  prosodia: ['Tribunal Regional Federal da 3ª Região, Conexão Emag'],
  notacoes: [ACORDO],
  acento1: [ACORDO, SENADO],
  acento2: [ACORDO, SENADO],
  acento3: [ACORDO, 'Decreto 7.875/2012 (prazo do Acordo)', SENADO],
  hifen: [ACORDO, VOLP]
};
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
PT.modulo({ n: 1, nome: 'Fonologia', topicos: TODOS.map(comFontes) });
}
