// Il posto segreto: disegno, istruzioni e comandi. Le regole stanno in radura.js, numeri e testi in dati.js.
import * as q from './radura.js';
import { RADURA } from './dati.js';
import { persona } from './disegni.js';
import { declina } from './chi.js';
import { num } from './formati.js';

const { LATO, CHI, PEZZI, PASSI } = q;
const NOMI = { renzo: ['il Renzo', 'del Renzo'], carmela: ['la Carmela', 'della Carmela'], pierina: ['la Pierina', 'della Pierina'] };
const COLORI = { renzo: '#5a3f7d', carmela: '#f2b632', pierina: '#23617d', tuo: '#b8342a' }, SCRITTE = { carmela: '#1d3733' };
const grande = t => t[0].toUpperCase() + t.slice(1);
const passi = c => PASSI[c] === 1 ? '1 passo' : `${PASSI[c]} passi`;
const porcinoDi = c => c === 'tuo' ? 'il tuo porcino' : `il porcino ${NOMI[c][1]}`;

// ---- Disegni, 100 unità per casella ----
const GENTE = {
  renzo: persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '' }),
  carmela: persona({ giacca: '#d99a26', ombra: '#ab7415', gonna: '#33415f', testa: 'foulard', colore: '#f2b632', barba: '' }),
  pierina: persona({ giacca: '#3f7a8c', ombra: '#2b5866', gonna: '#33415f', testa: 'foulard', colore: '#c23b2e', barba: '' }),
};
const X = i => i % LATO * 100, Y = i => Math.floor(i / LATO) * 100;
const riquadro = (i, dentro) => `<g transform="translate(${X(i)} ${Y(i)})">${dentro}</g>`;
const figura = c => `<ellipse cx="50" cy="90" rx="34" ry="8" fill="${COLORI[c]}" stroke="#fff6e6" stroke-width="3"/><svg x="8" y="0" width="84" height="94" viewBox="-50 -108 100 116">${GENTE[c]}</svg>`;
// Funghi semplici, senza ritagli: qui ce ne sono tanti sullo stesso foglio. Marrone il porcino, rosso a puntini quello cattivo.
const disegnaFungo = (colore, puntini = '') => `<path d="M41 50Q43 68 39 84Q50 90 61 84Q57 68 59 50Z" fill="#f4e4c4"/><path d="M53 50H59Q57 68 61 84Q56 87 51 87Q55 68 53 50Z" fill="#d3b58c"/><path d="M22 53Q21 25 50 24Q79 25 78 53Q50 62 22 53Z" fill="${colore}"/><path d="M58 24.5Q79 27 78 53Q67 57 56 57.6Q66 40 58 24.5Z" opacity=".2"/><ellipse cx="37" cy="35" rx="9" ry="4" transform="rotate(-28 37 35)" fill="#fff" opacity=".3"/>${puntini}`;
const PORCINO = disegnaFungo('#a4552b'), CATTIVO = disegnaFungo('#d1321f', '<g fill="#fff6e6"><circle cx="50" cy="31" r="4.6"/><circle cx="32" cy="43" r="4.4"/><circle cx="67" cy="41" r="4.4"/><circle cx="49" cy="50" r="3.6"/></g>');
const ABETE = '<ellipse cx="50" cy="92" rx="34" ry="6" opacity=".16"/><path d="M44 94H56V78H44Z" fill="#5a3322"/><path d="M14 82L50 26L86 82Z" fill="var(--m3)"/><path d="M50 26L86 82H54Z" fill="var(--gr)"/><path d="M23 54L50 4L77 54Z" fill="var(--m2)"/><path d="M50 4L77 54H53Z" fill="var(--m3)"/>';
// Gli indizi: una sagoma tratteggiata con un punto di domanda, perché non si sa di chi è
const sagoma = (d, y) => `<path d="${d}" fill="#fff6e6" fill-opacity=".5" stroke="#1d3733" stroke-width="4" stroke-dasharray="8 6"/><text x="50" y="${y}" text-anchor="middle" fill="#1d3733" style="font:700 30px var(--titoli)">?</text>`;
const SAGOME = { persona: sagoma('M50 12a14 14 0 1 1-.1 0ZM28 90V60Q28 44 50 44T72 60V90Z', 79), porcino: sagoma('M14 52Q16 18 50 18T86 52ZM40 52H60L65 88H35Z', 47) };
const gettone = (x, y, c, t) => `<circle cx="${x}" cy="${y}" r="14" fill="${COLORI[c]}" stroke="#fff6e6" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" fill="${SCRITTE[c] ?? '#fff6e6'}" style="font:700 17px var(--testo)">${t}</text>`;

// La strada passa al centro delle caselle e gira attorno agli abeti dalla parte di fuori. Un gettone per ogni passo.
function strada({ abeti }, c, { da, via, a }, leggera) {
  const tappe = [da, ...via, a], C = i => [X(i) + 50, Y(i) + 50], gettoni = [];
  let d = `M${C(da)}`;
  tappe.forEach((t, n) => {
    if (!n) return;
    const [x, y] = C(t);
    if (!abeti.includes(t)) { d += `L${x} ${y}`; if (n < tappe.length - 1) gettoni.push([x, y, n]); return; }
    const [p, s] = [C(tappe[n - 1]), C(tappe[n + 1])].map(([u, v]) => [u - x, v - y]), fuori = [p[0] + s[0], p[1] + s[1]];
    d += `L${x + p[0] / 2} ${y + p[1] / 2}Q${x - fuori[0]} ${y - fuori[1]} ${x + s[0] / 2} ${y + s[1] / 2}`;
    gettoni.push([x - fuori[0] * .33, y - fuori[1] * .33, n]);
  });
  const linea = (colore, w, altro = '') => `<path d="${d}" fill="none" stroke="${colore}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${altro}/>`;
  return { sotto: leggera ? linea('#fff6e6', 13, 'opacity=".75"') + linea(COLORI[c], 7, 'stroke-dasharray="1 12"') : linea('#fff6e6', 13) + linea(COLORI[c], 7), sopra: leggera ? '' : gettoni.map(([x, y, n]) => gettone(x, y, c, n)).join('') };
}

// Una griglia, anche solo un pezzo: serve per giocare, per le istruzioni e per l'admin.
// messi: chi è in campo. rosse: le caselle da segnare. scelta: { chi, da, vie } mentre si sceglie il porcino. largo e alto: quante caselle si vedono.
export function tavola(s, { messi = {}, rosse = [], scelta, largo = LATO, alto = LATO } = {}) {
  const gente = CHI.filter(c => messi[c]), vie = gente.filter(c => messi[c].a !== undefined).map(c => strada(s, c, messi[c])), prese = PEZZI.flatMap(c => messi[c] === undefined ? [] : c === 'tuo' ? [messi.tuo] : [messi[c].da, messi[c].a]);
  const forse = scelta ? scelta.vie.map(v => strada(s, scelta.chi, v, true).sotto).join('') : '';
  const prato = Array.from({ length: LATO * LATO }, (_, i) => `<rect x="${X(i)}" y="${Y(i)}" width="100" height="100" fill="${(i % LATO + Math.floor(i / LATO)) % 2 ? '#fff' : 'none'}" opacity=".16"/>`).join('');
  return `<svg class="tavola-radura" viewBox="0 0 ${largo * 100} ${alto * 100}" aria-hidden="true"><rect width="400" height="400" fill="var(--terra)"/>${prato}
    ${rosse.map(i => `<rect x="${X(i) + 4}" y="${Y(i) + 4}" width="92" height="92" rx="4" fill="#f3cfc4" stroke="#b8342a" stroke-width="6"/>`).join('')}
    ${s.indizi.filter(x => !prese.includes(x.casella) && x.casella !== scelta?.da).map(x => riquadro(x.casella, SAGOME[x.tipo])).join('')}
    ${forse}${vie.map(v => v.sotto).join('')}${s.abeti.map(i => riquadro(i, ABETE)).join('')}${s.cattivi.map(i => riquadro(i, CATTIVO)).join('')}
    ${gente.map(c => riquadro(messi[c].da, figura(c)) + (messi[c].a === undefined ? '' : riquadro(messi[c].a, PORCINO + gettone(80, 80, c, PASSI[c])))).join('')}
    ${messi.tuo === undefined ? '' : riquadro(messi.tuo, `<g class="mio">${PORCINO}${gettone(80, 80, 'tuo', 'tu')}</g>`)}${vie.map(v => v.sopra).join('')}
    ${scelta ? riquadro(scelta.da, figura(scelta.chi)) + scelta.vie.map(v => riquadro(v.a, `<g class="arrivo"><circle cx="50" cy="50" r="40" fill="#fff6e6" stroke="${COLORI[scelta.chi]}" stroke-width="6"/><g transform="translate(15 14) scale(.7)">${PORCINO}</g></g>`)).join('') : ''}</svg>`;
}

// ---- Istruzioni: quattro pagine, ognuna con il suo disegno ----
const ESEMPIO = q.leggiScheda('f 4c p8pb 03be896'), VUOTA = { abeti: [], cattivi: [], indizi: [] };
const dritta = (da, ...tappe) => ({ da, via: tappe.slice(0, -1), a: tappe.at(-1) });
const riga = (disegno, testo, segno = '') => `<li><span class="vignetta ${segno}">${disegno}</span><p>${testo}</p></li>`;
const pagine = r => [
  ['Quattro porcini, uno è tuo', `<div class="esempio">${tavola(ESEMPIO, { messi: ESEMPIO.soluzione })}</div>
    <p>Nella radura ci sono quattro porcini. Il Renzo, la Carmela e la Pierina ne raggiungono uno a testa. <b>Il quarto è tuo.</b></p>
    <p>Devi scoprire da dove parte ognuno, a quale porcino arriva e dove sta il tuo. C’è una sola soluzione.</p>`],
  ['Quanti passi fanno', `<p><b>Il Renzo fa 3 passi, la Carmela 2, la Pierina 1.</b> Non uno di più, non uno di meno. L’ultimo passo è sul porcino.</p>
    <ul class="regole larghe">${riga(tavola(VUOTA, { messi: { renzo: dritta(0, 1, 2, 3) }, alto: 1 }), 'Camminano sempre <b>dritti</b>, mai in diagonale.')}
    ${riga(tavola({ ...VUOTA, abeti: [2] }, { messi: { renzo: dritta(0, 1, 2, 6) }, alto: 2 }), 'Girano <b>solo attorno a un abete</b>, e lì devono girare per forza. L’abete conta come un passo.')}</ul>`],
  ['Che cosa non va bene', `<ul class="regole">
    ${riga(tavola(VUOTA, { messi: { pierina: dritta(0, 1), tuo: 2 }, rosse: [1, 2], largo: 3, alto: 1 }), 'Due porcini <b>uno accanto all’altro</b>.', 'no')}
    ${riga(tavola({ ...VUOTA, cattivi: [2] }, { messi: { pierina: dritta(0, 1) }, rosse: [1, 2], largo: 3, alto: 1 }), 'Un porcino <b>accanto a un fungo cattivo</b>: non ci si fida.', 'no')}
    ${riga(tavola(VUOTA, { messi: { renzo: { da: 1 }, tuo: 2 }, rosse: [1, 2], largo: 3, alto: 1 }), 'Il porcino di un altro <b>accanto al Renzo</b>: se lo prende lui.', 'no')}
    ${riga(tavola(VUOTA, { messi: { carmela: dritta(0, 1, 2), pierina: { da: 1 } }, rosse: [1], largo: 3, alto: 1 }), 'Una strada che <b>passa sopra</b> una persona o un fungo, o che <b>incrocia</b> un’altra strada.', 'no')}
    ${riga(tavola(VUOTA, { messi: { pierina: dritta(0, 1), tuo: 6 }, largo: 3, alto: 2 }), 'In <b>diagonale</b> invece va sempre bene.', 'si')}</ul>`],
  ['Come si gioca', `<p>Le sagome sono <b>indizi</b>: di chi, lo scopri tu.</p><ul class="regole strette">
    ${riga(tavola({ ...VUOTA, indizi: [{ tipo: 'persona', casella: 0 }] }, { largo: 1, alto: 1 }), 'Da qui parte qualcuno')}
    ${riga(tavola({ ...VUOTA, indizi: [{ tipo: 'porcino', casella: 0 }] }, { largo: 1, alto: 1 }), 'Qui c’è un porcino')}</ul>
    <ol><li>Tocca la casella da cui parte il Renzo.</li><li>Si accendono i porcini che può raggiungere: tocca quello giusto.</li><li>Fai lo stesso con la Carmela e la Pierina, poi metti il tuo porcino.</li><li>Per spostare qualcuno, toccalo.</li></ol>
    <p>Se qualcosa non va, le caselle diventano rosse e ti diciamo perché. Sbagliare non costa niente.</p>
    <p class="posta"><b>In palio: ${num(RADURA.kg)} kg</b>, più ${num(RADURA.rep)} di reputazione se non chiedi aiuti. Ogni aiuto costa ${num(q.costoAiuto(r))} kg.</p>`],
];

// Perché così non va, in una frase
function spiegaGuaio({ tipo, chi, altro, cosa }) {
  const di = c => c === 'tuo' ? 'il tuo' : `quello ${NOMI[c][1]}`;
  return {
    passa: () => `La strada ${NOMI[chi][1]} passa sopra ${cosa === 'persona' ? NOMI[altro][0] : porcinoDi(altro)}.`,
    incrocio: () => `Le strade ${NOMI[chi][1]} e ${NOMI[altro][1]} si incrociano.`,
    cattivo: () => `${grande(porcinoDi(chi))} è accanto a un fungo cattivo.`,
    vicini: () => `Due porcini sono accanto: ${di(chi)} e ${di(altro)}.`,
    renzo: () => `${grande(porcinoDi(chi))} è accanto al Renzo: se lo prende lui.`,
    indizio: () => cosa === 'persona' ? 'Dalla casella con la sagoma di una persona deve partire qualcuno.' : 'Sulla casella con la sagoma di un porcino deve esserci un porcino.',
  }[tipo]();
}

export const titoloFine = r => r.fine === 'rinuncia' ? 'Il tuo era lì' : r.aiuti ? 'Risolto, con un aiutino' : 'Risolto senza aiuti';

// Apre il posto segreto dentro radice. testo: la prima riga. spiega: mostra le istruzioni prima di cominciare, e quando si chiudono chiama lette.
// casa: il pulsante per uscire. cambiato: chiamata a ogni mossa. comandi: pulsanti in più. fine(r): cosa c'è alla fine sotto la griglia, { titolo, dentro, azioni }.
export function apriRadura(radice, r, { testo = '', spiega = true, lette = () => {}, casa = '', cambiato = () => {}, comandi = [], fine }) {
  document.body.dataset.ora = 'giorno';
  radice.innerHTML = `<section class="gioco-radura">
    <header class="testata">${casa}<h1>${RADURA.nome}</h1><button type="button" class="apri-regole">Regole</button></header>
    <div class="istruzioni" hidden></div>
    <div class="campo"><div class="disegno"></div><div class="caselle" role="group" aria-label="Radura, quattro caselle per quattro">${Array.from({ length: q.CASELLE }, (_, i) => `<button type="button" data-i="${i}" tabindex="${i ? -1 : 0}"></button>`).join('')}</div></div>
    <div class="pannello"><p class="voce" role="status" aria-live="polite"></p><div class="chi-dove" role="group" aria-label="Chi vuoi mettere"></div><div class="comandi"></div></div></section>`;
  scrollTo(0, 0);
  const $ = s => radice.querySelector(s), bottoni = [...radice.querySelectorAll('.caselle button')];
  const prossimo = () => PEZZI.find(c => r.messi[c] === undefined) ?? null;
  let mano = prossimo(), scelta = null, sicuro = false, avviso = '';

  const domanda = () => !mano ? '' : mano === 'tuo' ? 'E il tuo porcino, dov’è? Tocca una casella.' : `Da dove parte ${NOMI[mano][0]}? Fa ${passi(mano)}.`;
  function cosaCe(i) {
    const c = q.pezzoIn(r, i), indizio = r.indizi.find(x => x.casella === i);
    return scelta?.vie.some(v => v.a === i) ? 'porcino raggiungibile' : c ? (c !== 'tuo' && r.messi[c].da === i ? NOMI[c][0] : porcinoDi(c)) : r.abeti.includes(i) ? 'abete' : r.cattivi.includes(i) ? 'fungo cattivo' : indizio ? `indizio, ${indizio.tipo === 'persona' ? 'da qui parte qualcuno' : 'qui c’è un porcino'}` : 'vuota';
  }
  function aggiorna() {
    cambiato();
    const no = r.fine ? [] : q.guai(r, r.messi), messi = { ...r.messi };
    if (scelta) delete messi[scelta.chi];
    $('.disegno').innerHTML = tavola(r, { messi, scelta, rosse: scelta ? [] : [...new Set(no.flatMap(x => x.caselle))] });
    bottoni.forEach((b, i) => b.setAttribute('aria-label', `Riga ${Math.floor(i / LATO) + 1}, colonna ${i % LATO + 1}: ${cosaCe(i)}`));
    $('.campo').classList.toggle('risolto', r.fine === 'risolto');
    if (r.fine) return esito();
    const male = !avviso && !scelta && no.length;
    $('.voce').classList.toggle('male', !!male);
    $('.voce').textContent = declina(avviso ? avviso : scelta ? `A quale porcino arriva ${NOMI[mano][0]}? Tocca un cerchio.` : male ? spiegaGuaio(no[0]) + (mano ? '' : ' Tocca chi vuoi spostare.') : domanda());
    $('.chi-dove').innerHTML = PEZZI.map(c => `<button type="button" data-chi="${c}" aria-pressed="${mano === c}" class="${r.messi[c] === undefined ? '' : 'messo'}" ${r.fissi.includes(c) ? 'disabled' : ''}><svg viewBox="0 0 100 100" aria-hidden="true">${c === 'tuo' ? PORCINO : figura(c)}</svg><b>${c === 'tuo' ? 'Il tuo' : grande(c)}</b><span>${r.fissi.includes(c) ? 'a posto' : c === 'tuo' ? 'porcino' : passi(c)}</span></button>`).join('');
    const costo = num(q.costoAiuto(r));
    pulsanti(sicuro ? [{ testo: 'Mi arrendo', vai: () => { q.rinuncia(r); mano = null; aggiorna(); } }, { testo: 'Ci provo ancora', principale: true, vai: () => { sicuro = false; avviso = ''; aggiorna(); } }]
      : [{ testo: 'Un aiuto', nota: `−${costo} kg`, spento: !q.aiutabili(r).length, vai: aiuto }, { testo: 'Da capo', vai: () => { q.daCapo(r); ricomincia(); } }, { testo: 'Rinuncia', vai: () => { sicuro = true; avviso = `Vuoi vedere la soluzione? Torni a casa con ${num(RADURA.kgRinuncia)} kg.`; mano = null; scelta = null; aggiorna(); } }, ...comandi]);
    if (sicuro) mano = prossimo();
  }
  function pulsanti(l) {
    const dove = $('.pannello .comandi');
    dove.innerHTML = l.map(b => `<button type="button" class="bottone${b.principale ? '' : ' chiaro'}" ${b.spento ? 'disabled' : ''}>${b.testo}${b.nota ? `<small>${b.nota}</small>` : ''}</button>`).join('');
    dove.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', l[i].vai));
  }
  function ricomincia() { scelta = null; avviso = ''; mano = prossimo(); aggiorna(); }
  function aiuto() {
    const chi = q.aiuta(r);
    ricomincia();
    if (chi && !r.fine) { avviso = `${grande(NOMI[chi][0])} è al posto giusto e da lì non si muove. ${domanda()}`; aggiorna(); }
  }
  function esito() {
    const { titolo, dentro, azioni } = fine(r);
    $('.pannello').innerHTML = declina(`<div class="esito"><h2 tabindex="-1">${titolo}</h2>${dentro}<div class="comandi"></div></div>`);
    pulsanti(azioni);
    $('.apri-regole').hidden = true;
    $('.esito h2').focus({ preventScroll: true });
    $('.esito').scrollIntoView({ block: 'nearest' });
  }

  function tocca(i) {
    if (r.fine) return;
    sicuro = false; avviso = '';
    if (scelta) {
      const via = scelta.vie.find(v => v.a === i), stessa = i === scelta.da;
      scelta = null;
      if (via) { q.metti(r, mano, via); mano = prossimo(); }
      if (via || stessa) return aggiorna();
    }
    const c = q.pezzoIn(r, i);
    if (r.fissi.includes(c)) { avviso = `${grande(NOMI[c][0])} è già al posto giusto.`; return aggiorna(); }
    if (c) { q.togli(r, c); mano = c; return aggiorna(); }
    if (r.abeti.includes(i)) avviso = 'Qui c’è un abete: scegli un’altra casella.';
    else if (r.cattivi.includes(i)) avviso = 'Qui c’è un fungo cattivo: scegli un’altra casella.';
    else if (mano === 'tuo') { q.metti(r, 'tuo', i); mano = prossimo(); }
    else if (mano) {
      const vie = q.arrivi(r, mano, i);
      if (vie.length) scelta = { chi: mano, da: i, vie }; else avviso = `Da lì ${NOMI[mano][0]} non riesce a fare ${passi(mano)}: scegli un’altra casella.`;
    }
    aggiorna();
  }
  $('.caselle').addEventListener('click', e => { const i = e.target.dataset.i; if (i !== undefined) tocca(+i); });
  // con le frecce ci si sposta da una casella all'altra, con Invio o spazio si tocca
  $('.caselle').addEventListener('keydown', e => {
    const i = +e.target.dataset.i, k = { ArrowUp: i - LATO, ArrowDown: i + LATO, ArrowLeft: i % LATO ? i - 1 : -1, ArrowRight: i % LATO < LATO - 1 ? i + 1 : -1 }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    if (bottoni[k]) { bottoni.forEach((b, n) => { b.tabIndex = n === k ? 0 : -1; }); bottoni[k].focus(); }
  });
  $('.chi-dove').addEventListener('click', e => { const c = e.target.closest('button')?.dataset.chi; if (c) { mano = c; scelta = null; avviso = ''; sicuro = false; aggiorna(); } });

  // ---- Istruzioni ----
  function istruzioni(n, prima) {
    const tutte = pagine(r), dove = $('.istruzioni'), ultima = n === tutte.length - 1;
    const chiudi = () => { dove.hidden = true; dove.innerHTML = ''; $('.campo').hidden = $('.pannello').hidden = $('.apri-regole').hidden = false; scrollTo(0, 0); bottoni.find(b => b.tabIndex === 0).focus({ preventScroll: true }); };
    if (n < 0 || n >= tutte.length) { if (prima) lette(); return chiudi(); }
    $('.campo').hidden = $('.pannello').hidden = $('.apri-regole').hidden = true;
    const [titolo, dentro] = tutte[n], via = prima ? 'Comincia' : 'Torna al gioco';
    dove.innerHTML = declina(`<p class="pagina">Istruzioni, ${n + 1} di ${tutte.length}</p><h2 tabindex="-1">${titolo}</h2>${dentro}
      <div class="comandi">${n ? '<button type="button" class="bottone chiaro" data-va="-1">Indietro</button>' : `<button type="button" class="bottone chiaro" data-va="9">${prima ? 'Salta' : via}</button>`}<button type="button" class="bottone" data-va="1">${ultima ? via : 'Avanti'}</button></div>`);
    dove.hidden = false;
    dove.querySelectorAll('[data-va]').forEach(b => b.addEventListener('click', () => istruzioni(b.dataset.va === '9' ? 9 : n + +b.dataset.va, prima)));
    scrollTo(0, 0);
    dove.querySelector('h2').focus({ preventScroll: true });
  }
  $('.apri-regole').addEventListener('click', () => istruzioni(0, false));
  avviso = [testo, !spiega && 'Per ripassare tocca «Regole».', domanda()].filter(Boolean).join(' ');
  aggiorna();
  if (spiega) istruzioni(0, true);
}
