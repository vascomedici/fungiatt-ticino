// Il posto segreto: le regole del momento in 2D, a turni e senza grafica. Numeri e testi stanno in RADURA, dentro dati.js.
// Tu fai un passo, poi si muovono il Renzo e la guardia. Stesso seme, stessa radura per tutti.
import { SPECIE, SEGNI, RADURA } from './dati.js';
import { creaCaso, creaStagione, segniCattivi } from './gioco.js';

export const LARGO = 9, ALTO = 10;
const NOTI = 3; // fuori dalla stagione il taccuino conosce tre segni cattivi e tre buoni

// . erba  A albero  S sasso  ~ acqua  f qui può spuntare un fungo  M macchina  R da dove arriva il Renzo  1-4 giro della guardia
export const RADURE = [
  ['AA.R..A.A', '.f...f...', '..A1..2fA', 'fA..S....', '...f..A.f', 'A.S......', '...4..3A.', 'f.A..f..f', '....A....', 'A.S.M.A.A'],
  ['A.R...A.A', '..f..f...', '.A..A..f.', 'f..1..2.A', '~~~..~~~~', '....f....', 'A.4...3.f', '..A.S.A..', 'f...f...A', 'A..AM...A'],
  ['A...R..AA', '.f.A..f..', '...1...A.', 'fA...2..f', '..S.A....', '.f....S.f', 'A..4.A...', '....3..f.', 'f.A....A.', 'AA..M..SA'],
  ['AA.f.R.AA', '....A...f', '.f1...2..', 'A..SS..A.', 'f..SSf...', '...SS...f', '.A4...3A.', 'f...A....', '..f...f.A', 'A.S.M..AA'],
];
const VERSI = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const chiave = (x, y) => y * LARGO + x, stessa = (a, b) => a.x === b.x && a.y === b.y;
const dentro = (x, y) => x >= 0 && y >= 0 && x < LARGO && y < ALTO;
export const suolo = (r, x, y) => dentro(x, y) ? r.mappa[y][x] : 'A';
export const pierinaIn = (r, x, y) => !!r.pierina && r.pierina.x === x && r.pierina.y === y;
export const libero = (r, x, y) => !'AS~'.includes(suolo(r, x, y)) && !pierinaIn(r, x, y);
export const fungoIn = (r, x, y) => r.funghi.find(f => !f.preso && f.x === x && f.y === y);

// Distanze a passi da una casella, girando attorno agli ostacoli. evita: altre caselle da non attraversare.
export function distanze(r, da, evita = () => false) {
  const d = new Array(LARGO * ALTO).fill(Infinity), coda = [da];
  d[chiave(da.x, da.y)] = 0;
  for (const c of coda) for (const [dx, dy] of VERSI) {
    const x = c.x + dx, y = c.y + dy;
    if (!libero(r, x, y) || d[chiave(x, y)] < Infinity || evita(x, y)) continue;
    d[chiave(x, y)] = d[chiave(c.x, c.y)] + 1;
    coda.push({ x, y });
  }
  return d;
}
// Le caselle da percorrere per arrivare a meta, compresa; null se non ci si arriva
export function percorso(r, da, meta, evita = () => false) {
  if (!libero(r, meta.x, meta.y)) return null;
  const d = distanze(r, meta, (x, y) => !(x === da.x && y === da.y) && evita(x, y)), passi = [];
  let c = da;
  if (d[chiave(da.x, da.y)] === Infinity) return null;
  while (!stessa(c, meta)) {
    const [dx, dy] = VERSI.find(([a, b]) => dentro(c.x + a, c.y + b) && d[chiave(c.x + a, c.y + b)] === d[chiave(c.x, c.y)] - 1);
    passi.push(c = { x: c.x + dx, y: c.y + dy });
  }
  return passi;
}
export const passiAllaMacchina = r => distanze(r, r.macchina)[chiave(r.tu.x, r.tu.y)];

function mescola(lista, caso) {
  const l = [...lista];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}

// In stagione arrivano i segni e il taccuino della partita. umore: amico, neutro o nemico, cioè come sta la Pierina con te.
export function nuovaRadura(seme, { cattivi, taccuino, umore = 'neutro' } = {}) {
  const caso = creaCaso(seme + '/radura'), pesca = l => l[Math.floor(caso() * l.length)];
  const scelta = pesca(RADURE), specchio = caso() < 0.5, mappa = scelta.map(r => specchio ? [...r].reverse().join('') : r);
  const trova = c => { const y = mappa.findIndex(r => r.includes(c)); return { x: mappa[y].indexOf(c), y }; };
  const r = { seme, umore, mappa, macchina: trova('M'), pierina: null, passi: RADURA.passi, controlli: 0, turno: 0, gerla: [], tregua: 0, fine: null };

  const tappe = ['1', '2', '3', '4'].map(trova);
  r.guardia = { i: 0, giro: tappe.flatMap((t, i) => percorso(r, t, tappe[(i + 1) % 4])) };
  if (caso() < 0.5) r.guardia.giro.reverse();
  // parte lontano da te
  r.guardia.i = r.guardia.giro.reduce((m, c, i, g) => c.y < g[m].y ? i : m, 0);
  r.renzo = { ...trova('R'), attesa: 0, kg: 0, presi: 0 };
  r.tu = { ...r.macchina };

  const ordine = Object.keys(SEGNI);
  cattivi ??= creaStagione(seme).segni.cattivi;
  const buoni = ordine.filter(s => !cattivi.includes(s));
  r.taccuino = taccuino ? { ...taccuino } : Object.fromEntries([...mescola(cattivi, caso).slice(0, NOTI).map(s => [s, 'cattivo']), ...mescola(buoni, caso).slice(0, NOTI).map(s => [s, 'buono'])]);
  const posti = mappa.flatMap((riga, y) => [...riga].flatMap((c, x) => c === 'f' ? [{ x, y }] : []));
  r.funghi = mescola(posti, caso).slice(0, RADURA.funghi).map((p, i) => {
    const specie = pesca(Object.keys(SPECIE)), cattivo = i < RADURA.cattivi, segni = [pesca(cattivo ? cattivi : buoni)];
    const altrove = buoni.filter(s => SEGNI[s].zona !== SEGNI[segni[0]].zona);
    if (caso() < 0.5 && altrove.length) segni.push(pesca(altrove));
    const nastro = umore === 'amico' && !cattivo && i < RADURA.cattivi + RADURA.segnati, peso = SPECIE[specie].peso * (0.75 + caso() / 2) * RADURA.kgFungo * (nastro ? RADURA.pesoSegnati : 1);
    return { ...p, specie, cattivo, segni: ordine.filter(s => segni.includes(s)), kg: Math.max(1, Math.round(peso * 10)) / 10, preso: null, visto: false, nastro };
  });
  if (umore === 'nemico') sbarra(r);
  guarda(r);
  return r;
}

// La Pierina si mette dove ti allunga di più i giri, senza chiudere del tutto niente a nessuno
function sbarra(r) {
  const giri = () => { const d = distanze(r, r.macchina); return d[chiave(r.renzo.x, r.renzo.y)] < Infinity ? r.funghi.reduce((s, f) => s + d[chiave(f.x, f.y)], 0) : Infinity; };
  let peggio = giri(), posto = null;
  for (let y = 0; y < ALTO; y++) for (let x = 0; x < LARGO; x++) {
    const qui = { x, y };
    if (!libero(r, x, y) || fungoIn(r, x, y) || [r.macchina, r.renzo, ...r.guardia.giro].some(c => stessa(c, qui))) continue;
    r.pierina = qui;
    const tanto = giri();
    if (tanto < Infinity && tanto > peggio) { peggio = tanto; posto = qui; }
  }
  r.pierina = posto;
}

// I segni si vedono da una casella di distanza, anche in diagonale. Quelli di un fungo col nastrino sono buoni di sicuro.
function guarda(r) {
  const nuovi = r.funghi.filter(f => !f.preso && !f.visto && Math.max(Math.abs(f.x - r.tu.x), Math.abs(f.y - r.tu.y)) <= 1);
  nuovi.forEach(f => { f.visto = true; if (f.nastro) f.segni.forEach(s => { r.taccuino[s] = 'buono'; }); });
  return nuovi;
}

// ---- Guardia ----
const passoGuardia = ({ giro, i }, k = 0) => giro[(i + k) % giro.length];
export const guardiaIn = r => passoGuardia(r.guardia);
export const prossimiPassi = (r, n = 3) => Array.from({ length: n }, (_, k) => passoGuardia(r.guardia, k + 1));
// Guarda nella direzione in cui sta per andare: una casella davanti, poi tre. Gli alberi coprono, i sassi no.
export function vista(r, k = 0) {
  const g = passoGuardia(r.guardia, k), poi = passoGuardia(r.guardia, k + 1), dx = poi.x - g.x, dy = poi.y - g.y, viste = [];
  for (let d = 1; d <= RADURA.vista; d++) for (const l of d === 1 ? [0] : [-1, 0, 1]) {
    const x = g.x + dx * d - dy * l, y = g.y + dy * d + dx * l;
    if (!dentro(x, y) || suolo(r, x, y) === 'A') continue;
    let coperta = false;
    for (let e = 1; e < d; e++) { const m = Math.round(l * e / d); if (suolo(r, g.x + dx * e - dy * m, g.y + dy * e + dx * m) === 'A') coperta = true; }
    if (!coperta) viste.push({ x, y });
  }
  return viste;
}
// Dove la guardia ti vedrà dopo la tua prossima mossa: è quello che si mostra a chi gioca
export const pericolo = r => r.tregua > 1 ? [] : [...vista(r, 1), passoGuardia(r.guardia, 1)];
export const pericolosa = (r, x, y) => pericolo(r).some(c => c.x === x && c.y === y);

// ---- Un turno ----
export const puoiAndare = (r, x, y) => !r.fine && libero(r, x, y) && !stessa(r.renzo, { x, y }) && !stessa(guardiaIn(r), { x, y });

// Fa un passo di (dx, dy), oppure aspetta con (0, 0). Restituisce cosa è successo, in ordine; null se di lì non si passa.
export function muovi(r, dx, dy) {
  const x = r.tu.x + dx, y = r.tu.y + dy, fatti = [], fermo = !dx && !dy;
  if (r.fine || Math.abs(dx) + Math.abs(dy) > 1 || (!fermo && !puoiAndare(r, x, y))) return null;
  r.tu = { x, y }; r.passi--; r.turno++;
  if (r.tregua) r.tregua--;
  const f = fungoIn(r, x, y);
  if (f) { f.preso = 'tu'; r.gerla.push(f); fatti.push({ tipo: 'preso', fungo: f }); }
  if (!fermo && stessa(r.tu, r.macchina)) { r.fine = 'macchina'; return [...fatti, { tipo: 'macchina' }]; }

  muoviRenzo(r, fatti);
  // La guardia non ti passa sopra: se sei sulla sua strada si ferma, e ti ha già visto
  const addosso = stessa(passoGuardia(r.guardia, 1), r.tu);
  if (!addosso) r.guardia.i = (r.guardia.i + 1) % r.guardia.giro.length;
  if (!r.tregua && (addosso || vista(r).some(c => stessa(c, r.tu)))) {
    const grosso = [...r.gerla].sort((a, b) => b.kg - a.kg)[0] ?? null;
    r.gerla = r.gerla.filter(q => q !== grosso);
    r.passi = Math.max(0, r.passi - RADURA.fermo); r.tregua = RADURA.tregua; r.controlli++;
    fatti.push({ tipo: 'controllo', fungo: grosso });
  }
  for (const n of guarda(r)) fatti.push({ tipo: 'visto', fungo: n });
  if (r.passi <= 0) { r.fine = 'buio'; fatti.push({ tipo: 'buio' }); }
  return fatti;
}

// Va sempre verso il fungo più vicino a lui e prende tutto, anche i cattivi. Poi torna da dov'è venuto.
// I funghi col nastrino della Pierina non li tocca: di lei ha paura
function muoviRenzo(r, fatti) {
  const z = r.renzo;
  if (z.attesa) { z.attesa--; return; }
  const d = distanze(r, z), resta = r.funghi.filter(f => !f.preso && !f.nastro).sort((a, b) => d[chiave(a.x, a.y)] - d[chiave(b.x, b.y)] || chiave(a.x, a.y) - chiave(b.x, b.y));
  const passo = resta[0] && percorso(r, z, resta[0])?.[0];
  if (!passo || stessa(passo, r.tu)) return;
  z.x = passo.x; z.y = passo.y;
  const f = fungoIn(r, z.x, z.y);
  if (f && !f.nastro) { f.preso = 'renzo'; z.attesa = RADURA.pausaRenzo; z.presi++; z.kg = Math.round((z.kg + f.kg) * 10) / 10; fatti.push({ tipo: 'renzo', fungo: f }); }
}

// Conto finale: col buio metà della gerla si perde per strada; i funghi cattivi non pesano sul piatto ma sullo stomaco
// Quello che porti a casa: se ti prende il buio, gli ultimi funghi raccolti restano tra le felci
export const salvati = r => r.fine === 'buio' ? r.gerla.slice(0, Math.floor(r.gerla.length / 2)) : r.gerla;
export function conto(r) {
  const somma = l => Math.round(l.reduce((s, f) => s + f.kg, 0) * 10) / 10, l = salvati(r);
  return { tutto: somma(l), kg: somma(l.filter(f => !f.cattivo)), cattivi: l.filter(f => f.cattivo).length, renzo: r.renzo.kg };
}

// ---- Il posto segreto nella stagione ----
export const aperta = p => p.radura === p.turno;
export const umore = p => { const l = p.storie.pierina?.legame ?? 0; return l > 0 ? 'amico' : l < 0 ? 'nemico' : 'neutro'; };
// Prende il posto dell'uscita di quel sabato: niente meteo, zaino, imprevisti o controlli sulla strada
export function entra(p) {
  p.uscita = { valle: null, radura: true, paese: 'TI', gerla: [], kg: 0, prato: [], luoghi: [], tappe: 0, pesato: true, sequestro: false, incidente: false };
  p.dritte = [];
  p.radura = null;
  return Object.assign(nuovaRadura(p.seme, { cattivi: segniCattivi(p), taccuino: p.taccuino, umore: umore(p) }), { stagione: true });
}
// Quello che hai nella gerla va a casa come ogni sabato: se è buono si scopre la domenica
export function esci(p, r) {
  const u = p.uscita, kg = conto(r).tutto, meglio = kg > r.renzo.kg;
  u.gerla = salvati(r);
  u.kg = kg;
  u.sequestro = r.controlli > 0;
  u.incidente = r.fine === 'buio';
  Object.assign(p.taccuino, r.taccuino);
  if (meglio) p.rep += RADURA.repRenzo;
  return { kg, renzo: r.renzo.kg, meglio };
}
