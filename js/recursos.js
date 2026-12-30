/* Recursos interativos do ELNY Português (somam-se ao objeto PT do motor).
   PT.sons: contar letras e sons · PT.corta: separar sílabas · PT.toque: achar a sílaba forte · PT.acento: decidir o acento
   PT.montar: juntar prefixo, base e sufixo · PT.frase: descobrir a classe de cada palavra da frase · PT.troca: trocar a palavra de ligação e ver o sentido mudar
   PT.conjuga: conjugar na linha do tempo · PT.cena: a mesma cena dita de outro jeito */
'use strict';
{
const botao = (t, c = '') => `<button type="button" class="${c}">${t}</button>`;
// percorre uma lista embaralhada; cada recurso só desenha o item atual
function roda(el, titulo, dica, itens, desenha, rotulo = 'Outra palavra') {
  let fila = PT.embaralhar(itens), i = 0;
  const vai = () => {
    el.innerHTML = `<h2>${titulo}</h2><p class="dica">${dica}</p><div class="palco"></div><div class="msg3" role="status" hidden></div><div class="acts"><button type="button" class="outro">${rotulo}</button></div>`;
    const m = el.querySelector('.msg3'), msg = (cls, t) => { m.hidden = false; m.className = 'msg3 ' + cls; m.innerHTML = t; };
    el.querySelector('.outro').onclick = () => { if (++i === fila.length) { i = 0; fila = PT.embaralhar(itens); } vai(); el.querySelector('.outro').focus({ preventScroll: true }); };
    desenha(el.querySelector('.palco'), fila[i], msg);
  };
  vai();
}

// ---------- sons de uma palavra ----------
// "ch=x u v a": cada pedaço é um grupo de letras; depois do = vem o som. "x=k+s" são dois sons; "h=" é letra sem som.
PT.lerSons = s => s.split(' ').map(p => { const [l, r] = p.split('='); return { l, sons: r === undefined ? [l] : r === '' ? [] : r.split('+') }; });
PT.contaSons = s => PT.lerSons(s).reduce((a, g) => a + g.sons.length, 0);
PT.palavraSons = s => PT.lerSons(s).map(g => g.l).join('');
PT.fichasSons = s => `<div class="fichas">${PT.lerSons(s).map(g => `<span class="${!g.sons.length ? 'mudo' : g.l.length > 1 || g.sons.length > 1 ? 'junto' : ''}">${g.l}<small>${g.sons.length === 0 ? 'sem som' : g.sons.length === 2 ? '2 sons' : '1 som'}</small></span>`).join('')}</div>`;
PT.sons = (el, itens) => roda(el, 'Quantos sons você ouve?', 'Fale a palavra em voz alta, bem devagar, e conte os sons.', itens, (p, s, msg) => {
  const w = PT.palavraSons(s), n = PT.contaSons(s);
  p.innerHTML = `<div class="fichas" aria-label="${w}">${[...w].map(c => `<span>${c}</span>`).join('')}</div><p><b>${w.length} letras.</b> E sons?</p><div class="chips">${Array.from({ length: 7 }, (_, k) => botao(k + 2)).join('')}</div>`;
  p.querySelector('.chips').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const ok = +b.textContent === n;
    p.innerHTML = PT.fichasSons(s);
    msg(ok ? 'bom' : 'mau', `${ok ? 'Isso!' : 'Ainda não.'} <b>${w}</b> tem ${w.length} letras e ${n} sons. ${n < w.length ? 'As fichas mostram onde duas letras fazem um som só, ou onde a letra não tem som.' : n > w.length ? 'Aqui o x vale por dois sons: k e s.' : 'Cada letra faz um som.'}`);
  };
});

// ---------- separar em sílabas ----------
PT.corta = (el, itens) => roda(el, 'Separe as sílabas', 'Toque na letra que começa uma sílaba nova. Toque de novo para desfazer.', itens, (p, [sil, por], msg) => {
  const certas = sil.split('-'), w = certas.join(''), alvo = new Set(), corte = new Set(); let k = 0;
  certas.slice(0, -1).forEach(s => alvo.add(k += s.length));
  p.innerHTML = `<div class="fichas corte">${[...w].map((c, i) => i ? `<button type="button" data-i="${i}" aria-pressed="false" aria-label="Cortar antes da letra ${c}">${c}</button>` : `<span>${c}</span>`).join('')}</div><button type="button" class="btn go">Conferir</button>`;
  p.querySelector('.corte').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, on = !corte.has(i); on ? corte.add(i) : corte.delete(i); b.classList.toggle('novo', on); b.setAttribute('aria-pressed', on); };
  p.querySelector('.go').onclick = () => {
    const meu = [...w].map((c, i) => (corte.has(i) ? '-' : '') + c).join('');
    if (meu === sil) { p.querySelectorAll('button').forEach(b => { b.disabled = true; }); return msg('bom', `Certo: <b>${sil}</b>. ${por}`); }
    const sem = meu.split('-').find(s => !/[aeiouáéíóúâêôãõà]/.test(s));
    msg('mau', sem ? `Você fez <b>${meu}</b>. O pedaço "${sem}" ficou sem vogal, e toda sílaba precisa de uma.` : corte.size < alvo.size ? `Você fez <b>${meu}</b>. Falta cortar: fale devagar e veja onde a voz para.` : corte.size > alvo.size ? `Você fez <b>${meu}</b>. Há corte demais: algum pedaço sai junto na fala.` : `Você fez <b>${meu}</b>. O número de sílabas está certo, mas um corte está no lugar errado.`);
  };
});

// ---------- sílaba forte ----------
// [sílabas, índice da forte, comentário, dica de sentido]
PT.toque = (el, titulo, itens) => roda(el, titulo, 'Fale a palavra em voz alta e toque na sílaba mais forte.', itens, (p, [sil, forte, por, sentido], msg) => {
  p.innerHTML = `${sentido ? `<p>${sentido}</p>` : ''}<div class="fichas">${sil.split('-').map(s => botao(s)).join('')}</div>`;
  const bs = [...p.querySelectorAll('button')];
  bs.forEach((b, i) => { b.onclick = () => { bs.forEach(x => x.classList.remove('errada')); if (i === forte) { b.classList.add('certa'); bs.forEach(x => { x.disabled = true; }); msg('bom', por); } else { b.classList.add('errada'); msg('mau', 'Ainda não. Exagere uma sílaba de cada vez: só a certa soa natural.'); } }; });
});

// ---------- leva acento? ----------
// [sílabas sem acento, índice da forte, palavra certa, por quê, dica de sentido]
PT.acento = (el, titulo, itens) => roda(el, titulo, 'A palavra aparece sem acento de propósito. Primeiro ache a sílaba forte; depois decida.', itens, (p, [sil, forte, certa, por, sentido], msg) => {
  const leva = /[áéíóúâêô]/.test(certa);
  p.innerHTML = `<p><b>1.</b> Toque na sílaba forte${sentido ? ` (${sentido})` : ''}:</p><div class="fichas">${sil.split('-').map(s => botao(s)).join('')}</div><div class="p2" hidden><p><b>2.</b> Precisa de acento?</p><div class="chips">${botao('Sim')}${botao('Não')}</div></div>`;
  const bs = [...p.querySelectorAll('.fichas button')], p2 = p.querySelector('.p2');
  bs.forEach((b, i) => { b.onclick = () => { bs.forEach(x => x.classList.remove('errada')); if (i !== forte) { b.classList.add('errada'); return msg('mau', 'Essa não é a mais forte. Fale a palavra de novo.'); } b.classList.add('certa'); bs.forEach(x => { x.disabled = true; }); p2.hidden = false; msg('', 'Certo, essa é a forte. Agora olhe como a palavra termina.'); }; });
  p2.onclick = e => { const b = e.target.closest('button'); if (!b) return; const ok = (b.textContent === 'Sim') === leva; p2.querySelectorAll('button').forEach(x => { x.disabled = true; }); msg(ok ? 'bom' : 'mau', `${ok ? 'Certo!' : 'Não foi dessa vez.'} Escreve-se <b>${certa}</b>. ${por}`); };
});

// ---------- montar palavras ----------
// item: { base, d: sentido da base, pre: [prefixos], suf: [sufixos], r: { 'in|mente': [palavra, sentido] }, n: { 'en|': aviso quando não forma palavra } }
PT.montar = (el, titulo, dica, itens) => roda(el, titulo, dica, itens, (p, it, msg) => {
  let a = '', z = '';
  const grupo = (l, nome, lista, v, mostra) => !lista.length ? '' : `<p class="dica rot">${nome}</p><div class="chips" data-l="${l}">${['', ...lista].map(x => `<button type="button" data-v="${x}" aria-pressed="${x === v}"${x ? '' : ' class="sem"'}>${x ? mostra(x) : l === 'a' ? 'sem prefixo' : 'sem sufixo'}</button>`).join('')}</div>`;
  // a palavra pode mudar ao receber o sufixo (certo + eza = certeza): o miolo sai da palavra pronta
  const miolo = () => { if (!z) return it.base; const k = it.r[a + '|' + z] ? a + '|' + z : Object.keys(it.r).find(x => x.split('|')[1] === z), pre = k.split('|')[0]; return it.r[k][0].slice(pre.length, -z.length); };
  const des = () => {
    const mi = miolo(), muda = mi !== it.base ? ` <span class="dica">Repare: antes de -${z}, <b>${it.base}</b> vira <b>${mi}-</b>.</span>` : '';
    p.innerHTML = `<div class="fichas">${a ? `<span class="junto">${a}<small>prefixo</small></span>` : ''}<span>${mi}<small>${muda ? 'de ' + it.base : 'palavra'}</small></span>${z ? `<span class="junto">${z}<small>sufixo</small></span>` : ''}</div>
      ${grupo('a', 'Antes da palavra:', it.pre, a, x => x + '-')}${grupo('z', 'Depois da palavra:', it.suf, z, x => '-' + x)}`;
    const k = a + '|' + z, r = it.r[k];
    if (!a && !z) msg('', `<b>${it.base}</b>: ${it.d} Agora toque em um pedaço para juntar.`);
    else if (r) msg('bom', `<b>${r[0]}</b>: ${r[1]}${muda}`);
    else msg('mau', (it.n && it.n[k]) || 'Essa combinação não forma palavra. Troque um dos pedaços.');
  };
  p.onclick = e => { const b = e.target.closest('button'); if (!b) return; const l = b.parentNode.dataset.l, v = b.dataset.v; if (l === 'a') a = v; else z = v; des(); p.querySelector(`[data-l="${l}"] [data-v="${v}"]`).focus({ preventScroll: true }); };
  des();
});

// ---------- descobrir a classe ----------
// nomes: { sub: 'substantivo', ... } · porque: { sub: 'dá nome a algo.' } · item: ['O/art jantar/sub esfriou/ver', { 1: 'motivo próprio' }]
PT.frase = (el, titulo, dica, nomes, porque, itens) => roda(el, titulo, dica, itens, (p, [f, meu = {}], msg) => {
  const ps = f.split(' ').map(x => x.split('/')), feitas = new Set(); let at = -1;
  p.innerHTML = `<div class="fichas frase">${ps.map(([w], i) => `<button type="button" data-i="${i}">${w}</button>`).join('')}</div><div class="chips" hidden>${Object.keys(nomes).map(k => `<button type="button" data-k="${k}">${nomes[k]}</button>`).join('')}</div>`;
  const fs = p.querySelector('.frase'), cs = p.querySelector('.chips'), limpa = i => ps[i][0].replace(/[!?,.]/g, '');
  fs.onclick = e => { const b = e.target.closest('button'); if (!b || feitas.has(+b.dataset.i)) return; at = +b.dataset.i; fs.querySelectorAll('button').forEach(x => { x.classList.toggle('junto', x === b); x.classList.remove('errada'); }); cs.hidden = false; msg('', `O que <b>${limpa(at)}</b> faz nesta frase? Escolha a classe.`); };
  cs.onclick = e => {
    const b = e.target.closest('button'); if (!b || at < 0) return;
    const c = ps[at][1], alvo = fs.children[at], w = limpa(at);
    if (b.dataset.k !== c) { alvo.classList.add('errada'); return msg('mau', `Ainda não. ${nomes[b.dataset.k][0].toUpperCase() + nomes[b.dataset.k].slice(1)}: ${porque[b.dataset.k]} Não é o que <b>${w}</b> faz aqui.`); }
    feitas.add(at); alvo.classList.remove('junto', 'errada'); alvo.classList.add('certa'); alvo.innerHTML = `${ps[at][0]}<small>${nomes[c]}</small>`; cs.hidden = true;
    msg('bom', `Isso: <b>${w}</b> é ${nomes[c]}. ${meu[at] || nomes[c][0].toUpperCase() + nomes[c].slice(1) + ': ' + porque[c]}${feitas.size === ps.length ? ' <b>Frase completa!</b>' : ''}`); at = -1;
  };
}, 'Outra frase');

// ---------- trocar a palavra e ver o sentido mudar ----------
// item: ['Café ___ açúcar', [['com', 'o açúcar está no café.'], ['sem', 'não há açúcar.']]]
PT.troca = (el, titulo, dica, itens) => roda(el, titulo, dica, itens, (p, [f, ops], msg) => {
  p.innerHTML = `<p class="enun">${f.replace('___', '<mark class="vaga">____</mark>')}</p><div class="chips">${ops.map(([w], i) => `<button type="button" data-i="${i}" aria-pressed="false">${w}</button>`).join('')}</div>`;
  const cs = p.querySelector('.chips'), v = p.querySelector('.vaga');
  cs.onclick = e => { const b = e.target.closest('button'); if (!b) return; const [w, d] = ops[+b.dataset.i]; cs.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); v.textContent = w; msg('bom', `<b>${w[0].toUpperCase() + w.slice(1)}</b>: ${d}`); };
}, 'Outra frase');

// ---------- conjugar na linha do tempo ----------
// verbos: [{ inf, rad, comp, pre: [6 formas], ... }] · tempos: [{ k, nome, x: lugar na linha, f: 'Ontem, {s} {v}.', d, talvez }]
PT.conjuga = (el, titulo, dica, verbos, tempos, comeco) => {
  const PS = ['eu', 'tu', 'ele, ela, você', 'nós', 'vós', 'eles, elas, vocês'], SU = ['eu', 'tu', 'ela', 'nós', 'vós', 'elas'];
  const at = { v: 0, p: 0, t: Math.max(0, tempos.findIndex(x => x.k === comeco)) };
  const grupo = (l, nome, lista) => `<p class="dica rot">${nome}</p><div class="chips" data-l="${l}">${lista.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === at[l]}">${x}</button>`).join('')}</div>`;
  el.innerHTML = `<h2>${titulo}</h2><p class="dica">${dica}</p><div class="palco"></div>`;
  const p = el.querySelector('.palco');
  const des = () => {
    const v = verbos[at.v], t = tempos[at.t], w = v[t.k][at.p], igual = v.rad.length > 1 && w.indexOf(v.rad) === 0;
    p.innerHTML = `<div class="fichas"><span>${SU[at.p]}<small>quem</small></span>${igual ? `<span>${v.rad}<small>miolo</small></span>${w.length > v.rad.length ? `<span class="junto">${w.slice(v.rad.length)}<small>final</small></span>` : ''}` : `<span class="junto">${w}<small>${v.rad.length > 1 ? 'o miolo mudou' : 'forma própria'}</small></span>`}</div>
      <div class="ltempo" role="img" aria-label="${t.nome}: ${t.d}"><i class="${t.talvez ? 'talvez' : ''}" style="left:${t.x}%"></i><span>antes</span><span>agora</span><span>depois</span></div>
      <div class="msg3" role="status"><b>${t.f.replace('{s}', SU[at.p]).replace('{v}', w + v.comp).replace(/^./, c => c.toUpperCase())}</b><br>${t.nome[0].toUpperCase() + t.nome.slice(1)}: ${t.d}${t.k === 'mqp' ? ` No dia a dia: "já ${['tinha', 'tinhas', 'tinha', 'tínhamos', 'tínheis', 'tinham'][at.p]} ${v.inf.slice(0, -2) + (v.inf.slice(-2) === 'ar' ? 'ado' : 'ido')}${v.comp}".` : ''}</div>
      ${grupo('t', 'Quando:', tempos.map(x => x.nome))}${grupo('p', 'Quem:', PS)}${grupo('v', 'Verbo:', verbos.map(x => x.inf))}`;
  };
  p.onclick = e => { const b = e.target.closest('button'); if (!b) return; const l = b.parentNode.dataset.l, i = +b.dataset.i; at[l] = i; des(); p.querySelector(`[data-l="${l}"] [data-i="${i}"]`).focus({ preventScroll: true }); };
  des();
};

// ---------- a mesma cena dita de outro jeito ----------
// item: [[nome do botão, frase, comentário], ...]
PT.cena = (el, titulo, dica, itens) => roda(el, titulo, dica, itens, (p, ops, msg) => {
  p.innerHTML = `<p class="enun"></p><div class="chips">${ops.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="false">${n}</button>`).join('')}</div>`;
  const cs = p.querySelector('.chips'), f = p.querySelector('.enun');
  const vai = i => { cs.querySelectorAll('button').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); f.innerHTML = ops[i][1]; msg('', ops[i][2]); };
  cs.onclick = e => { const b = e.target.closest('button'); if (b) vai(+b.dataset.i); };
  vai(0);
}, 'Outra cena');
}
