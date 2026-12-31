/* Telas: página inicial (trilha) e módulo (Aprender, Praticar, Desafio, Meus erros).
   Aula: /portugues/nome-da-aula/ (nomes em enderecos.js). Outros modos: /portugues/#m1-praticar-assunto, #m1-desafio, #m1-erros.
   Os endereços antigos (#m1-aprender-assunto) continuam funcionando e viram o endereço novo. */
'use strict';
{
const $ = id => document.getElementById(id);
const BASE = '/portugues/', aula = id => BASE + ENDERECOS[id] + '/';
function abrir(url) { if (url === location.pathname + location.hash) return; history.pushState(null, '', url); rota(); window.scrollTo(0, 0); }
// Para liberar um módulo: crie js/moduloN.js, chame PT.modulo({ n: N, ... }) e inclua o script no index.html.
const TRILHA = [
  ['Os sons e a escrita', [
    [1, 'Fonologia', 'Letras e sons, sílabas, sílaba forte, ortografia, porquês, acentuação e hífen.']]],
  ['As palavras e a frase', [
    [2, 'Morfologia', 'Como as palavras se formam e as dez classes, uma a uma: substantivo, adjetivo, pronome, artigo, numeral, advérbio, preposição, conjunção, verbo e interjeição.'],
    [3, 'Sintaxe', 'Sujeito, predicado, crase, concordância, regência, colocação dos pronomes e pontuação.']]],
  ['O sentido e o estilo', [
    [4, 'Semântica', 'Linguagem, língua, fala, escrita e o sentido das palavras.'],
    [5, 'Estilística', 'Sentido literal e figurado, figuras, vícios e funções da linguagem.']]]
];
const MODOS = [['aprender', 'Aprender'], ['praticar', 'Praticar'], ['desafio', 'Desafio'], ['erros', 'Meus erros']];

function inicio() {
  $('topo').innerHTML = '<a class="voltar" href="/"><span aria-hidden="true">←</span>Voltar para a página principal</a><h1>ELNY Português</h1><p>Aprenda português do começo, com exemplos do dia a dia, passo a passo e de graça.</p>';
  const pr = Object.values(PT.guarda.get('progresso', {})), a = pr.reduce((s, x) => s + x.a, 0), n = pr.reduce((s, x) => s + x.a + x.e + x.ns, 0), er = PT.listaErros().length;
  $('tela').innerHTML = `${n ? `<section class="card painel" aria-label="Seu progresso"><div class="num"><b>${n}</b>questões feitas</div><div class="num"><b>${Math.round(a / n * 100)}%</b>de acerto</div><div class="num"><b>${er}</b>${er ? '<a href="#m1-erros">para revisar</a>' : 'para revisar'}</div></section>` : ''}
    ${TRILHA.map(([f, ms]) => `<h2 class="faixa">${f}</h2><ol class="trilha">${ms.map(([k, nome, d]) => {
      const m = PT.modulos.find(x => x.n === k); if (!m) return `<li><div class="off"><span class="n">${k}</span><div><h3>${nome}</h3><p>${d}</p><span class="tag">Em breve</span></div></div></li>`;
      const feitos = m.topicos.filter(t => { const p = PT.pct(t.id); return p && p.n >= 8 && p.p >= 80; }).length;
      return `<li><a href="${aula(m.topicos[0].id)}"><span class="n">${k}</span><div><h3>${nome}</h3><p>${d}</p><span class="tag">${m.topicos.length} assuntos · ${feitos} dominado${feitos === 1 ? '' : 's'}</span></div></a></li>`;
    }).join('')}</ol>`).join('')}
    <p class="dica">Um assunto conta como dominado com pelo menos 8 respostas e 80% de acerto.</p>`;
}

// rodapé da aula: nomes das fontes oficiais (campo fontes do assunto); sem fontes, não aparece
function rodape(t) {
  return t.fontes && t.fontes.length ? `<p class="fontes"><b>Fontes oficiais:</b> ${t.fontes.join('; ')}.</p>` : '';
}

function tela(m, modo, id) {
  const T = m.topicos, k = Math.max(0, T.findIndex(t => t.id === id)), top = T[k];
  const ir = (mo, t) => abrir(mo === 'aprender' ? aula(t) : `${BASE}#m${m.n}-${mo}` + (mo === 'praticar' ? '-' + t : ''));
  $('topo').innerHTML = `<a class="voltar" href="${BASE}"><span aria-hidden="true">←</span>Voltar aos módulos</a><h1>${m.nome}</h1><div class="tabs" role="tablist" aria-label="Modo de estudo">${MODOS.map(([v, t]) => `<button role="tab" data-m="${v}" aria-selected="${v === modo}">${t}${v === 'erros' ? '<span id="qe"></span>' : ''}</button>`).join('')}</div>`;
  $('topo').querySelector('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) ir(b.dataset.m, top.id); };
  const comTopicos = modo === 'aprender' || modo === 'praticar';
  $('tela').innerHTML = `${comTopicos ? '<section class="card"><h2>Assuntos, na ordem de estudo</h2><div class="chips" id="chips"></div></section>' : ''}${modo === 'aprender' ? '<section class="card texto" id="texto"></section><section class="card" id="extra"></section>' : ''}<section class="card" id="area"></section>`;
  const conta = () => { const n = PT.listaErros().length; $('qe').textContent = n ? ` (${n})` : ''; };
  const chips = () => { $('chips').innerHTML = T.map((t, i) => { const p = PT.pct(t.id); const d = `${i + 1}. ${t.nome}${p ? `<small>${p.p}%</small>` : ''}`; return modo === 'aprender' ? `<a href="${aula(t.id)}"${t === top ? ' aria-current="page"' : ''}>${d}</a>` : `<button type="button" data-t="${t.id}" aria-pressed="${t === top}">${d}</button>`; }).join(''); const s = $('chips').querySelector('[aria-pressed=true],[aria-current]'); $('chips').scrollLeft = s.offsetLeft - $('chips').offsetLeft - 12; };
  const area = $('area'); conta();
  if (comTopicos) { chips(); $('chips').onclick = e => { const b = e.target.closest('button'); if (b) ir(modo, b.dataset.t); }; }
  if (modo === 'aprender') {
    $('texto').innerHTML = `<h2>${top.nome}</h2>${top.texto}${rodape(top)}`;
    $('extra').hidden = !top.extra; if (top.extra) top.extra($('extra'));
    area.innerHTML = `<h2>Exemplo resolvido passo a passo</h2><div id="ex"></div><div class="acts"><button type="button" class="go" id="agora">Praticar ${top.nome}</button></div>`;
    let vez = 0; // os três primeiros exemplos são fáceis
    PT.exemplo($('ex'), () => { const nv = vez++ < 3 ? 1 : PT.rnd(1, 3), b = top.banco.filter(q => q.nv === nv); return top.geradores && Math.random() < .5 ? PT.gerada(top, nv) : PT.pick(b.length ? b : top.banco); });
    $('agora').onclick = () => ir('praticar', top.id);
  } else if (modo === 'praticar') {
    const roda = () => PT.praticar(area, { lista: PT.sortear(top, 8), titulo: top.nome, novo: roda, fim: () => { chips(); conta();
      if (T[k + 1]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Próximo assunto: ' + T[k + 1].nome; b.onclick = () => ir('aprender', T[k + 1].id); area.querySelector('.acts').append(b); } } });
    roda();
  } else if (modo === 'desafio') {
    const gerar = () => { const um = t => t.geradores && Math.random() < .6 ? PT.gerada(t, PT.rnd(1, 3)) : PT.pick(t.banco), out = [], ids = new Set();
      const poe = t => { for (let i = 0; i < 40; i++) { const q = um(t); if (!ids.has(q.id)) { ids.add(q.id); out.push(q); return; } } };
      // todos os assuntos entram; módulo com menos de 15 assuntos dá mais voltas
      for (let v = 0; v < 6 && out.length < 15; v++) PT.embaralhar(T).forEach(t => { if (out.length < 15) poe(t); }); return PT.embaralhar(out); };
    PT.desafio(area, { gerar, chave: 'mod' + m.n, irPara: t => ir('aprender', t), fim: conta });
  } else {
    const roda = () => { const l = PT.listaErros().slice(0, 10); conta();
      if (!l.length) { area.innerHTML = '<h2>Meus erros</h2><p>Nada para revisar agora. As questões que você errar ou marcar como "não sei" aparecem aqui e só saem depois de 2 acertos.</p>'; return; }
      PT.praticar(area, { lista: l, titulo: 'Revisão dos erros', novo: roda, rotulo: 'Continuar a revisão', fim: conta }); };
    roda();
  }
}

function rota() {
  ultimo = location.href;
  const [a, modo, id] = location.hash.slice(1).split('-'), tem = (x, t) => x.topicos.some(y => y.id === t);
  const m = PT.modulos.find(x => 'm' + x.n === a && (!id || tem(x, id))) || (id && PT.modulos.find(x => tem(x, id)));
  if (m && modo !== 'aprender' && MODOS.some(x => x[0] === modo)) {
    if (location.pathname !== BASE) history.replaceState(null, '', BASE + location.hash);
    document.title = `${m.nome} | ELNY Português`; tela(m, modo, id);
  } else {
    const nome = location.pathname.slice(BASE.length).split('/')[0];
    const t = m && modo === 'aprender' ? id || m.topicos[0].id : Object.keys(ENDERECOS).find(k => ENDERECOS[k] === nome), mt = t && PT.modulos.find(x => tem(x, t));
    if (mt) {
      if (location.pathname + location.hash !== aula(t)) history.replaceState(null, '', aula(t));
      document.title = `${mt.topicos.find(x => x.id === t).nome} | ${mt.nome} | ELNY Português`; tela(mt, 'aprender', t);
    } else { document.title = 'ELNY Português'; inicio(); }
  }
  ultimo = location.href;
}
let ultimo = '';
const mudou = () => { if (location.href !== ultimo) { rota(); window.scrollTo(0, 0); } };
window.addEventListener('popstate', mudou);
window.addEventListener('hashchange', mudou);
// links para aulas e para a lista de módulos abrem sem recarregar a página
document.addEventListener('click', e => {
  const l = e.target.closest && e.target.closest('a[href^="' + BASE + '"]');
  if (!l || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || l.target) return;
  e.preventDefault(); abrir(l.getAttribute('href'));
});
rota();
}
