// Il posto segreto: un rompicapo su una griglia di 4 caselle per 4, senza grafica. Numeri e testi stanno in RADURA, dentro dati.js.
// Il Renzo, la Carmela e la Pierina arrivano ognuno a un porcino con un numero preciso di passi. Il quarto porcino è di chi gioca.
import { SEGNI, SPECIE, RADURA } from './dati.js';
import { creaCaso, segniCattivi } from './gioco.js';
import { SCHEDE } from './schede.js';

export const LATO = 4, CASELLE = LATO * LATO;
// Le schede sono fatte per questi passi: se cambiano, vanno rigenerate
export const PASSI = { renzo: 3, carmela: 2, pierina: 1 };
export const CHI = Object.keys(PASSI), PEZZI = [...CHI, 'tuo'];

// ---- Caselle: da 0 a 15, riga per riga ----
const VERSI = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const verso = (i, d) => { const x = i % LATO + VERSI[d][0], y = Math.floor(i / LATO) + VERSI[d][1]; return x >= 0 && y >= 0 && x < LATO && y < LATO ? y * LATO + x : -1; };
const VICINE = Array.from({ length: CASELLE }, (_, i) => [0, 1, 2, 3].map(d => verso(i, d)).filter(k => k >= 0));
// Accanto vuol dire sopra, sotto o di lato. In diagonale no.
export const accanto = (a, b) => VICINE[a].includes(b);
// Lo stesso posto girato o visto allo specchio: otto versioni di ogni scheda
export function gira(i, v) {
  let x = i % LATO, y = Math.floor(i / LATO);
  if (v > 3) x = LATO - 1 - x;
  for (let k = v % 4; k; k--) [x, y] = [LATO - 1 - y, x];
  return y * LATO + x;
}

// Tutte le strade di un personaggio da una casella: dritto, e di lato solo quando arriva a un abete. L'abete conta come un passo.
// via: le caselle in mezzo, comprese quelle degli abeti. a: dove arriva, cioè il suo porcino.
export function strade({ abeti, cattivi }, chi, da) {
  const trovate = [], passo = (qui, d, restano, via) => {
    const poi = verso(qui, d);
    if (poi < 0 || cattivi.includes(poi) || poi === da || via.includes(poi)) return;
    const abete = abeti.includes(poi);
    if (restano === 1) { if (!abete) trovate.push({ da, a: poi, via }); return; }
    for (const e of abete ? [(d + 1) % 4, (d + 3) % 4] : [d]) passo(poi, e, restano - 1, [...via, poi]);
  };
  for (let d = 0; d < 4; d++) passo(da, d, PASSI[chi], []);
  return trovate;
}

// Quello che non va, con le caselle da mostrare. messi: { renzo: { da, a, via }, carmela, pierina, tuo: casella }, anche solo in parte.
export function guai({ cattivi, indizi }, messi) {
  const no = [], persone = CHI.filter(c => messi[c]), porcini = PEZZI.filter(c => messi[c] !== undefined).map(c => [c, messi[c].a ?? messi[c]]);
  const occupate = [...persone.map(c => [c, messi[c].da, 'persona']), ...porcini.map(p => [...p, 'porcino'])];
  for (const chi of persone) for (const [altro, i, cosa] of occupate) if (messi[chi].via.includes(i)) no.push({ tipo: 'passa', chi, altro, cosa, caselle: [i] });
  persone.forEach((chi, n) => persone.slice(n + 1).forEach(altro => {
    const insieme = messi[chi].via.filter(i => messi[altro].via.includes(i));
    if (insieme.length) no.push({ tipo: 'incrocio', chi, altro, caselle: insieme });
  }));
  porcini.forEach(([chi, i], n) => {
    const male = cattivi.filter(c => accanto(i, c));
    if (male.length) no.push({ tipo: 'cattivo', chi, caselle: [i, ...male] });
    for (const [altro, j] of porcini.slice(n + 1)) if (accanto(i, j)) no.push({ tipo: 'vicini', chi, altro, caselle: [i, j] });
    if (messi.renzo && chi !== 'renzo' && accanto(i, messi.renzo.da)) no.push({ tipo: 'renzo', chi, caselle: [i, messi.renzo.da] });
  });
  // un indizio è sbagliato se lì c'è dell'altro, o se sono già tutti in campo e lì non c'è nessuno
  for (const { tipo, casella } of indizi) {
    const qui = occupate.find(o => o[1] === casella), tutti = tipo === 'persona' ? persone.length === CHI.length : porcini.length === PEZZI.length;
    if (qui ? qui[2] !== tipo : tutti || persone.some(c => messi[c].via.includes(casella))) no.push({ tipo: 'indizio', cosa: tipo, caselle: [casella] });
  }
  return no;
}

// Tutti i modi giusti di riempire una scheda. Se è fatta bene, ce n'è uno solo.
export function risolvi(s) {
  const libere = Array.from({ length: CASELLE }, (_, i) => i).filter(i => !s.abeti.includes(i) && !s.cattivi.includes(i)), trovate = [];
  const usate = m => PEZZI.filter(c => m[c] !== undefined).flatMap(c => c === 'tuo' ? [m.tuo] : [m[c].da, m[c].a]);
  const prova = (messi, n) => {
    if (n === PEZZI.length) { trovate.push(messi); return; }
    const chi = PEZZI[n], prese = usate(messi), resta = libere.filter(i => !prese.includes(i));
    for (const v of chi === 'tuo' ? resta : resta.flatMap(i => strade(s, chi, i)).filter(v => !prese.includes(v.a))) {
      const ora = { ...messi, [chi]: v };
      if (!guai(s, ora).length) prova(ora, n + 1);
    }
  };
  prova({}, 0);
  return trovate;
}

// ---- Schede ----
// Ogni scheda è una riga di cifre esadecimali, una per casella: abeti, funghi cattivi, indizi (p persona, f porcino) e soluzione
const cifre = t => [...t].map(c => parseInt(c, 16));
export function leggiScheda(riga, v = 0) {
  const [abeti, cattivi, indizi, fine] = riga.split(' '), g = t => cifre(t).map(i => gira(i, v)), s = { abeti: g(abeti), cattivi: g(cattivi), indizi: indizi.match(/../g).map(x => ({ tipo: x[0] === 'p' ? 'persona' : 'porcino', casella: g(x[1])[0] })) };
  const f = g(fine);
  s.soluzione = accorda(s, { ...Object.fromEntries(CHI.map((c, n) => [c, { da: f[n * 2], a: f[n * 2 + 1] }])), tuo: f[6] });
  return s;
}
// Se fra due punti ci sono più strade, si tiene la combinazione che va più d'accordo con il resto
function accorda(s, messi) {
  const vie = CHI.filter(c => messi[c]).map(c => strade(s, c, messi[c].da).filter(v => v.a === messi[c].a).map(v => [c, v]));
  const insiemi = vie.reduce((l, scelte) => l.flatMap(m => scelte.map(([c, v]) => ({ ...m, [c]: v }))), [messi]);
  return insiemi.map(m => [guai(s, m).length, m]).sort((a, b) => a[0] - b[0])[0][1];
}

// umore: amico, neutro o nemico, cioè come sta la Pierina con te. Se ti è amica, è già al suo posto.
export function nuovaRadura(seme, { umore = 'neutro', scheda } = {}) {
  const caso = creaCaso(seme + '/radura'), n = Math.floor(caso() * SCHEDE.length), v = Math.floor(caso() * 8);
  const r = { ...leggiScheda(SCHEDE[scheda ?? n], v), seme, umore, messi: {}, fissi: [], aiuti: 0, fine: null };
  if (umore === 'amico') fissa(r, 'pierina');
  return r;
}

// ---- Mosse ----
export const pezzoIn = (r, i) => PEZZI.find(c => r.messi[c] !== undefined && (c === 'tuo' ? r.messi.tuo === i : r.messi[c].da === i || r.messi[c].a === i));
// Una casella dove chi può stare: vuota, oppure già sua
export const libera = (r, i, chi) => !r.abeti.includes(i) && !r.cattivi.includes(i) && [undefined, chi].includes(pezzoIn(r, i));
// Dove può arrivare chi parte da lì: una voce per ogni porcino possibile
export function arrivi(r, chi, da) {
  if (!libera(r, da, chi)) return [];
  const viste = new Map();
  for (const s of strade(r, chi, da)) if (libera(r, s.a, chi) && !viste.has(s.a)) viste.set(s.a, s);
  return [...viste.values()];
}
function sistema(r) {
  r.messi = accorda(r, r.messi);
  if (PEZZI.every(c => r.messi[c] !== undefined) && !guai(r, r.messi).length) r.fine = 'risolto';
}
// dove: una delle voci di arrivi, oppure una casella per il tuo porcino
export function metti(r, chi, dove) {
  if (r.fine || r.fissi.includes(chi)) return false;
  r.messi[chi] = dove;
  sistema(r);
  return true;
}
export function togli(r, chi) {
  if (r.fine || r.fissi.includes(chi) || r.messi[chi] === undefined) return false;
  delete r.messi[chi];
  sistema(r);
  return true;
}
export function daCapo(r) { for (const c of PEZZI) togli(r, c); }
// Mette al posto giusto un personaggio, che da lì non si muove più. Chi gli stava sui piedi torna in mano.
function fissa(r, chi) {
  const giusto = r.soluzione[chi];
  for (const i of [giusto.da, giusto.a]) { const c = pezzoIn(r, i); if (c) delete r.messi[c]; }
  r.messi[chi] = giusto;
  r.fissi.push(chi);
  sistema(r);
}
// Un aiuto: il primo personaggio ancora fuori posto. Se ci sono già tutti, conferma il primo. Il tuo porcino lo trovi da te.
export const aiutabili = r => r.fine ? [] : CHI.filter(c => !r.fissi.includes(c));
export function aiuta(r) {
  const chi = aiutabili(r).find(c => r.messi[c]?.da !== r.soluzione[c].da || r.messi[c].a !== r.soluzione[c].a) ?? aiutabili(r)[0];
  if (!chi) return null;
  r.aiuti++;
  fissa(r, chi);
  return chi;
}
export function rinuncia(r) {
  if (r.fine) return;
  r.messi = { ...r.soluzione };
  r.fine = 'rinuncia';
}

// ---- Quanto vale ----
const decimo = x => Math.round(x * 10) / 10;
export const costoAiuto = r => r.umore === 'nemico' ? RADURA.kgAiutoNemico : RADURA.kgAiuto;
export function premio(r) {
  if (r.fine === 'rinuncia') return { kg: RADURA.kgRinuncia, rep: 0 };
  return { kg: decimo(Math.max(RADURA.kgRinuncia, RADURA.kg - r.aiuti * costoAiuto(r))), rep: r.aiuti ? 0 : RADURA.rep };
}

// ---- Il posto segreto nella stagione ----
export const aperta = p => p.radura === p.turno;
export const umore = p => { const l = p.storie.pierina?.legame ?? 0; return l > 0 ? 'amico' : l < 0 ? 'nemico' : 'neutro'; };
// Prende il posto dell'uscita di quel sabato: niente meteo, zaino, imprevisti o controlli sulla strada
export function entra(p) {
  p.uscita = { valle: null, radura: 'aperto', paese: 'TI', gerla: [], kg: 0, prato: [], luoghi: [], tappe: 0, pesato: true, sequestro: false, incidente: false };
  p.dritte = [];
  p.radura = null;
  return nuovaRadura(p.seme, { umore: umore(p) });
}
// I funghi del posto segreto sono tutti buoni, ma chi gioca non lo sa: i segni si controllano la domenica come sempre
export function esci(p, r) {
  const u = p.uscita, { kg, rep } = premio(r), caso = creaCaso(p.seme + '/gerla'), pesca = l => l[Math.floor(caso() * l.length)], cattivi = segniCattivi(p), buoni = Object.keys(SEGNI).filter(s => !cattivi.includes(s));
  const quanti = Math.max(1, Math.round(kg / RADURA.kgFungo));
  u.gerla = Array.from({ length: quanti }, () => ({ specie: pesca(Object.keys(SPECIE)), cattivo: false, segni: [pesca(buoni)], kg: kg / quanti }));
  u.kg = kg;
  u.radura = r.fine === 'rinuncia' ? 'rinuncia' : r.aiuti ? 'aiutato' : 'risolto';
  p.rep += rep;
  return { kg, rep };
}
