// Il posto segreto: disegno e comandi. Le regole stanno in radura.js, numeri e testi in dati.js.
import * as q from './radura.js';
import { SPECIE, SEGNI, RADURA } from './dati.js';
import { fungo, primoPiano, persona, guardia, figuraDi, macchinaSola } from './disegni.js';
import { declina } from './chi.js';
import { aiuto, dettagli } from './aiuti.js';
import { num } from './formati.js';

const { LARGO, ALTO } = q, PASSO = matchMedia('(prefers-reduced-motion: reduce)').matches ? 130 : 210;
const elenco = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`;
export const nome = f => SPECIE[f.specie].nome;
export const segni = f => elenco(f.segni.map(s => SEGNI[s].nome));

// ---- Disegni, 100 unità per casella ----
const figura = dentro => `<svg class="figura" viewBox="-50 -108 100 116" aria-hidden="true">${dentro}</svg>`;
const FIGURE = {
  get tu() { return figura(figuraDi()); },
  renzo: figura(persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '', gerla: true })),
  guardia: figura(guardia('#4f6b45', '#374d30', '#374d30')),
  pierina: figura(persona({ giacca: '#3f7a8c', ombra: '#2b5866', gonna: '#33415f', testa: 'foulard', colore: '#c23b2e', barba: '', mano: '<path d="M22-40H52L48-6H26Z" fill="#f08a24"/>' })),
};
const NASTRO = '<svg class="nastro" viewBox="0 0 48 40" aria-hidden="true"><path d="M24 16L4 4V30ZM24 16L44 4V30ZM20 18L12 38L22 32ZM28 18L36 38L26 32Z" fill="#c23b2e" stroke="#fff6e6" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/><circle cx="24" cy="17" r="6" fill="#8f2622"/></svg>';
// Un numero fisso per ogni casella: alberi e ciuffi d'erba cambiano forma ma non ballano
const sorte = (x, y, n) => ((x * 73 + y * 151 + x * y * 31) % 97) % n;
const ALBERI = [
  '<path d="M44 96H56V80H44Z" fill="#5a3322"/><path d="M12 84L50 22L88 84Z" fill="var(--m3)"/><path d="M50 22L88 84H54Z" fill="var(--gr)"/><path d="M22 52L50-6L78 52Z" fill="var(--m2)"/><path d="M50-6L78 52H53Z" fill="var(--m3)"/>',
  '<path d="M45 96H55V78H45Z" fill="#5a3322"/><path d="M18 86L50 8L82 86Z" fill="var(--m2)"/><path d="M50 8L82 86H54Z" fill="var(--m3)"/>',
  '<path d="M44 96H56V60H44Z" fill="#5a3322"/><path d="M10 48Q10 12 44 6Q86 2 90 42Q92 74 52 76Q12 78 10 48Z" fill="var(--chioma)"/><path d="M58 6Q88 10 90 42Q92 74 52 76Q84 48 58 6Z" fill="var(--chioma-scura)"/>',
];
const SASSI = ['<path d="M12 84L24 44L52 30L82 50L90 84Z" fill="#b9b3a4"/><path d="M52 30L82 50L90 84H58Z" fill="#8d8779"/>', '<path d="M8 84L20 58L44 50L58 84Z" fill="#a9a394"/><path d="M40 84L52 42L76 38L92 84Z" fill="#c2bcae"/><path d="M76 38L92 84H70Z" fill="#8d8779"/>'];
const ciuffo = '<path d="M30 74L34 58L38 74L43 54L47 74L52 62L54 74" fill="none" stroke="var(--m1)" stroke-width="5" stroke-linejoin="round"/>';

function terreno(r) {
  let s = `<rect width="${LARGO * 100}" height="${ALTO * 100}" fill="var(--terra)"/>`;
  for (let y = 0; y < ALTO; y++) for (let x = 0; x < LARGO; x++) {
    const c = q.suolo(r, x, y), qui = d => `<g transform="translate(${x * 100} ${y * 100})">${d}</g>`;
    if ((x + y) % 2) s += `<rect x="${x * 100}" y="${y * 100}" width="100" height="100" fill="#fff" opacity=".09"/>`;
    if (c === '~') s += qui(`<rect width="101" height="100" fill="var(--acqua)"/><path d="M12 ${sorte(x, y, 30) + 26}h34M50 ${sorte(x, y, 25) + 60}h38" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>`);
    // tra due sponde d'acqua si passa su un ponte di assi
    else if (r.mappa[y].includes('~')) s += qui('<rect width="100" height="100" fill="var(--acqua)"/><path d="M0 4H100V96H0Z" fill="#c98f52"/><path d="M0 27H100M0 50H100M0 73H100" stroke="#7b4a22" stroke-width="4"/>');
    else if ('.f'.includes(c) && !sorte(x, y, 6)) s += qui(ciuffo);
    if (c === 'M') s += qui('<path d="M0 100V40Q50 26 100 40V100Z" fill="var(--m1)" opacity=".7"/>');
  }
  return `<svg class="terreno-radura" viewBox="0 0 ${LARGO * 100} ${ALTO * 100}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}
const pezzo = (id, x, y, dentro, classe = '') => `<div class="pezzo ${classe}" data-id="${id}" style="--x:${x};--y:${y};z-index:${y * 3 + 2}">${dentro}</div>`;
const personaggio = (id, { x, y }) => pezzo(id, x, y, `<i class="base"></i>${FIGURE[id]}<b class="fumetto" aria-hidden="true" hidden></b>`, 'chi ' + id);

function disegna(r) {
  let s = terreno(r) + '<div class="viste"></div><div class="orme"></div>';
  for (let y = 0; y < ALTO; y++) for (let x = 0; x < LARGO; x++) {
    const c = q.suolo(r, x, y);
    if (c === 'A') s += pezzo('', x, y, `<svg viewBox="0 -10 100 110" aria-hidden="true"><ellipse cx="52" cy="93" rx="36" ry="7" opacity=".16"/>${ALBERI[sorte(x, y, 3)]}</svg>`, 'albero');
    if (c === 'S') s += pezzo('', x, y, `<svg viewBox="0 -10 100 110" aria-hidden="true"><ellipse cx="52" cy="86" rx="44" ry="8" opacity=".16"/>${SASSI[sorte(x, y, 2)]}</svg>`);
  }
  s += pezzo('macchina', r.macchina.x, r.macchina.y, macchinaSola(), 'macchina');
  r.funghi.forEach((f, i) => { s += pezzo('f' + i, f.x, f.y, `<div class="sagoma">${fungo(f.specie)}</div><div class="scoperto">${fungo(f.specie, f.segni)}</div>${f.nastro ? NASTRO : ''}`, 'fungo-radura'); });
  if (r.pierina) s += personaggio('pierina', r.pierina);
  return s + ['renzo', 'guardia', 'tu'].map(id => personaggio(id, { x: 0, y: 0 })).join('');
}
const casella = c => `<i style="--x:${c.x};--y:${c.y}"></i>`;

// Le regole in breve: nel cartello d'inizio e sotto al «?»
const regole = r => `<ul class="regole">
  <li>${FIGURE.tu}<p>Tocca dove vuoi andare<span class="tasti">, o usa le frecce</span>. A ogni passo si muovono anche gli altri.</p></li>
  <li><span class="mostra-fungo"><span class="sagoma">${fungo('varese')}</span></span><p>I segni si vedono da vicino. Se passi su un fungo, lo raccogli.</p></li>
  ${r.umore === 'neutro' ? '' : `<li>${r.umore === 'amico' ? NASTRO : FIGURE.pierina}<p>${RADURA[r.umore].nota}</p></li>`}
  <li>${FIGURE.guardia}<p>Se con la mossa finisci sul giallo, la guardia ti ferma.</p></li>
  <li>${FIGURE.renzo}<p>Il Renzo va al fungo più vicino a lui.${RADURA.repRenzo && r.stagione ? ` Se fai più chili di lui, +${num(RADURA.repRenzo)} reputazione.` : ''}</p></li>
  <li>${macchinaSola()}<p>Torna alla macchina prima del buio, o perdi metà gerla.</p></li></ul>`;

// Quanti funghi ti sei perso col buio
export const lasciati = r => { const n = r.gerla.length - q.salvati(r).length; return n === 1 ? 'Un fungo è rimasto tra le felci. ' : n ? `${n} funghi sono rimasti tra le felci. ` : ''; };
export const titoloFine = (r, kg) => r.fine === 'buio' ? 'Ti ha preso il buio' : !r.gerla.length ? 'Una bella passeggiata' : kg > r.renzo.kg ? 'Più del Renzo' : kg >= 1 ? 'Gerla dignitosa' : 'Il Renzo ride';

// Apre la radura dentro radice. testo: la prima riga del racconto. spiega: mostra le regole prima di cominciare.
// appunti: il taccuino c'è, altrimenti si va a memoria. comandi: pulsanti in più. fine(r): cosa c'è nel cartello finale, { titolo, dentro, azioni }.
export function apriRadura(radice, r, { testo, spiega = true, appunti = true, comandi = [], fine }) {
  radice.innerHTML = `<section class="gioco-radura">
    <header class="testata"><h1>${RADURA.nome}</h1><dl class="conti"></dl>${aiuto('radura')}</header>
    <div class="campo" tabindex="0" role="application" aria-label="Radura, ${LARGO} caselle per ${ALTO}. Muoviti con le frecce, aspetta con la barra spaziatrice.">${disegna(r)}</div>
    <div class="pannello"><p class="voce" role="status" aria-live="polite"></p>${appunti ? '<ul class="taccuino" aria-label="Taccuino dei segni"></ul>' : ''}
      <div class="comandi">${['Aspetta un turno', ...comandi.map(c => c.testo)].map(t => `<button type="button" class="bottone chiaro">${t}</button>`).join('')}</div></div></section>`;
  scrollTo(0, 0);
  dettagli.radura = () => campo.isConnected ? regole(r) : '';
  const $ = s => radice.querySelector(s), campo = $('.campo'), nodo = id => campo.querySelector(`[data-id=${id}]`), di = t => { $('.voce').textContent = declina(t); };
  const ferma = () => { clearTimeout(orologio); orologio = null; meta = null; campo.querySelector('.meta')?.remove(); };
  let meta = null, orologio = null, fumetti = {}, giocata = false, letto = '';

  function posa(id, { x, y }, gira) {
    const n = nodo(id), prima = +n.style.getPropertyValue('--x'), f = n.querySelector('.fumetto'), lato = gira ?? Math.sign(x - prima);
    n.style.setProperty('--x', x); n.style.setProperty('--y', y); n.style.zIndex = y * 3 + (id === 'tu' ? 4 : 3);
    if (lato) n.classList.toggle('a-sinistra', lato < 0);
    n.classList.toggle('sul-bordo', y === 0);
    f.textContent = declina(fumetti[id] ?? ''); f.hidden = !fumetti[id];
  }
  function aggiorna(prima) {
    const casa = q.passiAllaMacchina(r), g = q.guardiaIn(r), [poi] = q.prossimiPassi(r, 1);
    posa('tu', r.tu, prima ? 1 : undefined); posa('renzo', r.renzo, prima ? -1 : undefined); posa('guardia', g, Math.sign(poi.x - g.x));
    if (r.pierina) posa('pierina', r.pierina, Math.sign(r.tu.x - r.pierina.x));
    r.funghi.forEach((f, i) => {
      const n = nodo('f' + i);
      n.classList.toggle('visto', f.visto); n.classList.toggle('preso', !!f.preso); n.classList.toggle('vicino', !f.preso && accanto(f));
    });
    campo.querySelector('.viste').innerHTML = r.fine ? '' : q.pericolo(r).map(casella).join('');
    campo.querySelector('.orme').innerHTML = r.fine ? '' : q.prossimiPassi(r).map(casella).join('');
    campo.classList.toggle('in-tregua', r.tregua > 1);
    const kg = Math.round(r.gerla.reduce((s, f) => s + f.kg, 0) * 10) / 10;
    $('.conti').innerHTML = `<div class="${r.passi <= casa + 3 && !r.fine ? 'stretto' : ''}"><dd>${r.passi}</dd><dt>passi</dt></div><div><dd>${casa}</dd><dt>alla macchina</dt></div><div><dd>${num(kg)}</dd><dt>kg</dt></div>`;
    // la luce cala con i passi
    document.body.dataset.ora = r.passi > RADURA.passi * 0.47 ? 'giorno' : r.passi > 0 ? 'alba' : 'notte';
    $('.comandi button').disabled = !!r.fine;
    const ora = JSON.stringify(r.taccuino), peso = s => ({ cattivo: 0, buono: 2 }[r.taccuino[s]] ?? 1);
    if (appunti && ora !== letto) $('.taccuino').innerHTML = Object.keys(SEGNI).sort((a, b) => peso(a) - peso(b)).map(s => `<li class="${r.taccuino[s] ?? ''}">${primoPiano(s)}<b aria-hidden="true">${{ cattivo: '✗', buono: '✓' }[r.taccuino[s]] ?? '?'}</b><span>${SEGNI[s].nome}: ${r.taccuino[s] ?? 'non lo conosci'}</span></li>`).join('');
    letto = ora;
  }
  const accanto = f => Math.max(Math.abs(f.x - r.tu.x), Math.abs(f.y - r.tu.y)) <= 1;

  // Due righe e basta: prima quello che serve per decidere. Del Renzo parla già il fumetto.
  function racconta(fatti) {
    const frasi = [], c = t => fatti.filter(f => f.tipo === t).map(f => f.fungo), qui = r.funghi.filter(f => !f.preso && f.visto && accanto(f)), casa = q.passiAllaMacchina(r);
    fumetti = {};
    for (const f of c('preso')) frasi.push(`Preso: ${nome(f)}, ${num(f.kg)} kg.`);
    for (const f of c('controllo')) {
      fumetti.guardia = RADURA.battute.guardia;
      frasi.push(`La guardia ti ferma: ${RADURA.fermo} passi persi ${f ? `e un sequestro, ${nome(f)}.` : 'a spiegare che sei qui per l’aria buona.'}`);
    }
    if (qui.length && !c('controllo').length) frasi.push(`Qui accanto: ${qui.length > 1 ? qui.map(segni).join('; ') : `${nome(qui[0])} con ${segni(qui[0])}`}.`);
    for (const f of c('renzo')) { fumetti.renzo = RADURA.battute.renzo; if (!frasi.length) frasi.push(`Il Renzo si è preso ${f.visto ? `${nome(f)}, il fungo che guardavi tu.` : 'un fungo. Ha anche salutato.'}`); }
    if (!r.fine && r.passi === casa + 3 && !frasi.length) frasi.push(`Si fa tardi: ${casa} passi alla macchina, te ne restano ${r.passi}.`);
    return frasi.join(' ');
  }

  // ---- Mosse ----
  function turno(dx, dy) {
    const fatti = q.muovi(r, dx, dy);
    if (!fatti) { no(r.tu.x + dx, r.tu.y + dy); return null; }
    const detto = racconta(fatti);
    aggiorna();
    di(r.fine === 'macchina' ? 'Motore acceso, si torna a casa.' : r.fine ? 'Buio pesto. La macchina era da qualche parte.' : detto || (r.tregua > 1 ? 'La guardia sta ancora scrivendo. Per ora non ti guarda.' : dx || dy ? '' : 'Aspetti. Gli altri no.'));
    if (r.fine) { ferma(); setTimeout(() => { if (campo.isConnected) cartello(fine(r)); }, 650); }
    return fatti;
  }
  // Perché di lì non si passa
  function no(x, y) {
    if (q.pierinaIn(r, x, y)) { fumetti = { pierina: RADURA.battute.pierina }; aggiorna(); return di('La Pierina non si sposta. Ti tocca girarle intorno.'); }
    di({ A: 'Un albero. Ti copre, ma non ti fa passare.', S: 'Un sasso. La guardia ci vede sopra.', '~': 'Acqua. {Gli scarponi sono nuovi|Gli scarponi sono nuovi|Le calze sono bianche}.' }[q.suolo(r, x, y)] ?? 'C’è già qualcuno.');
  }
  // Verso la casella toccata, un passo alla volta. Ci si ferma quando succede qualcosa o quando si finirebbe sotto gli occhi della guardia.
  function cammina(primo) {
    orologio = null;
    if (!meta || r.fine || !campo.isConnected) return;
    const ingombro = (x, y) => !(x === meta.x && y === meta.y) && (q.fungoIn(r, x, y) || !q.puoiAndare(r, x, y));
    const giallo = (x, y) => Math.abs(x - r.tu.x) + Math.abs(y - r.tu.y) === 1 && q.pericolosa(r, x, y);
    const via = q.percorso(r, r.tu, meta, (x, y) => ingombro(x, y) || giallo(x, y)) ?? q.percorso(r, r.tu, meta, ingombro);
    if (!via) { ferma(); return di('Di lì non si passa.'); }
    const [c] = via, ultimo = via.length === 1;
    if (!q.puoiAndare(r, c.x, c.y)) { ferma(); return di('C’è già qualcuno.'); }
    if (giallo(c.x, c.y) && !(primo && ultimo)) { ferma(); return di(q.pericolosa(r, r.tu.x, r.tu.y) ? 'La guardia arriva: togliti dal giallo, non basta aspettare.' : 'Se vai avanti ti vede la guardia. Aspetta, o cambia giro.'); }
    const fatti = turno(c.x - r.tu.x, c.y - r.tu.y);
    if (r.fine || !meta) return;
    if (ultimo || fatti.length) return ferma();
    orologio = setTimeout(cammina, PASSO);
  }
  function vai(x, y) {
    const inMoto = !!orologio;
    ferma();
    if (r.fine || !giocata) return;
    if (x === r.tu.x && y === r.tu.y) { if (!inMoto) turno(0, 0); return; }
    if (!q.libero(r, x, y)) return no(x, y);
    meta = { x, y };
    campo.insertAdjacentHTML('beforeend', `<i class="meta" style="--x:${x};--y:${y}"></i>`);
    cammina(true);
  }
  campo.addEventListener('click', e => {
    if (e.target.closest('.cartello')) return;
    const b = campo.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * LARGO), y = Math.floor((e.clientY - b.top) / b.height * ALTO);
    if (x >= 0 && y >= 0 && x < LARGO && y < ALTO) vai(x, y);
  });
  const TASTI = { arrowup: [0, -1], arrowright: [1, 0], arrowdown: [0, 1], arrowleft: [-1, 0], w: [0, -1], d: [1, 0], s: [0, 1], a: [-1, 0], ' ': [0, 0] };
  document.addEventListener('keydown', function tasto(e) {
    if (!campo.isConnected) return document.removeEventListener('keydown', tasto);
    const t = TASTI[e.key.toLowerCase()];
    if (!t || !giocata || r.fine || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.spiega') || (e.key === ' ' && e.target.closest?.('button'))) return;
    e.preventDefault(); ferma(); turno(...t);
  });
  radice.querySelectorAll('.comandi button').forEach((b, i) => b.addEventListener('click', () => { ferma(); if (i) comandi[i - 1].vai(); else if (giocata) turno(0, 0); }));

  function cartello({ titolo, dentro, azioni }) {
    campo.insertAdjacentHTML('beforeend', declina(`<div class="cartello"><h2 tabindex="-1">${titolo}</h2>${dentro}<div class="scelte">${azioni.map(a => `<button type="button" class="bottone${a.principale ? '' : ' chiaro'}">${a.testo}</button>`).join('')}</div></div>`));
    const c = campo.querySelector('.cartello');
    c.querySelectorAll('.scelte button').forEach((b, i) => b.addEventListener('click', () => azioni[i].vai(c)));
    c.querySelector('h2').focus({ preventScroll: true });
  }
  const comincia = () => { giocata = true; di(`${r.funghi.length} funghi, ${r.passi} passi prima del buio e il Renzo che arriva dall’altra parte.`); campo.focus({ preventScroll: true }); };
  aggiorna(true);
  di(testo);
  if (spiega) cartello({ titolo: 'Come funziona', dentro: regole(r), azioni: [{ testo: 'Entra nella radura', principale: true, vai: c => { c.remove(); comincia(); } }] }); else comincia();
}
