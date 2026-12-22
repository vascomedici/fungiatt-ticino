import { PARAMETRI as P, VALLI, PAESI, GADGET, IMPREVISTI, EVENTI, FONTI, LUOGHI, GUAI, SORPRESE, RITROVI, INFRAZIONI, LUNE, TITOLI } from './dati.js';

export const SABATI = 8;
export const PARTENZE = { notte: 4.5, alba: 6.25, giorno: 8.5 };
const decimo = x => Math.round(x * 10) / 10;
const traZeroEUno = x => Math.min(1, Math.max(0, x));

const cento = x => Math.round(x * 100), piuMeno = x => (x < 0 ? '−' : '+') + Math.abs(cento(x)) + '%';
// Cosa può fare un gadget. 'per' moltiplica, 'piu' si somma alla probabilità, 'prob' è una probabilità, 'si' è acceso o spento.
// dice: [è un vantaggio, testo per il giocatore]
export const EFFETTI = {
  resa: { nome: 'Raccolto, moltiplicatore', tipo: 'per', dice: v => [v > 1, `Raccolto ${piuMeno(v - 1)}`] },
  controllo: { nome: 'Rischio di controllo, moltiplicatore', tipo: 'per', dice: v => [v < 1, `Controlli ${piuMeno(v - 1)}`] },
  fortuna: { nome: 'Peso dell’esito migliore, moltiplicatore', tipo: 'per', dice: v => [v > 1, `Fortuna ×${v} in risposte e sorprese`] },
  rischio: { nome: 'Guai nel bosco, moltiplicatore', tipo: 'per', dice: v => [v < 1, `Guai nel bosco ${piuMeno(v - 1)}`] },
  fiuto: { nome: 'Indica il sentiero più ricco', tipo: 'si', dice: () => [true, 'Fiuta il sentiero più ricco'] },
  nascondi: { nome: 'Nascondere i funghi, punti in più', tipo: 'piu', dice: v => [v > 0, `Nascondere i funghi ${piuMeno(v)}`] },
  chiacchiera: { nome: 'Attaccare bottone, punti in più', tipo: 'piu', dice: v => [v > 0, `Attaccare bottone ${piuMeno(v)}`] },
  identifica: { nome: 'Dubbi risolti nel bosco', tipo: 'prob', dice: v => [true, `Risolve ${cento(v)} dubbi su 100`] },
  riconosce: { nome: 'Verdetti giusti sui dubbi', tipo: 'prob', dice: v => [v > 0.5, `Ci azzecca ${cento(v)} volte su 100`] },
  pesa: { nome: 'Peso esatto', tipo: 'si', dice: () => [true, 'Peso esatto della gerla'] },
  luce: { nome: 'Vedi anche al buio', tipo: 'si', dice: () => [true, 'Al buio raccogli come di giorno'] },
  umidita: { nome: 'Umidità del bosco', tipo: 'si', dice: () => [true, 'Vedi l’umidità di ogni bosco'] },
};
export const conEffetto = (p, chiave) => p.zaino.find(id => GADGET[id].effetti[chiave] !== undefined);
export function effetto(p, chiave) {
  const valori = p.zaino.map(id => GADGET[id].effetti[chiave]).filter(v => v !== undefined);
  return {
    per: () => valori.reduce((a, b) => a * b, 1),
    piu: () => valori.reduce((a, b) => a + b, 0),
    prob: () => Math.max(0, ...valori),
    si: () => valori.some(Boolean),
  }[EFFETTI[chiave].tipo]();
}

// Generatore con seme (mulberry32): stesso seme, stessa stagione per tutti
export function creaCaso(seme) {
  let a = 0;
  for (const c of seme) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) + 1 | 0;
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function creaStagione(seme) {
  const caso = creaCaso(seme + '/meteo');
  const tra = (a, b) => a + (b - a) * caso();
  const valli = Object.entries(VALLI);
  // una settimana in più: la pioggia che conta è quella di prima
  const piogge = Array.from({ length: SABATI + 1 }, () => {
    const fronte = caso() < P.settimanaPiovosa ? tra(30, 90) : tra(0, 15);
    return Object.fromEntries(valli.map(([id]) => [id, Math.round(fronte * tra(0.4, 1.4) + (caso() < 0.2 ? tra(20, 50) : 0))]));
  });
  const sabati = Array.from({ length: SABATI }, (_, t) => {
    const favonio = caso() < P.favonio;
    return {
      data: new Date(2027, 7, 28 + 7 * t),
      favonio,
      pioggia: Object.fromEntries(valli.map(([id]) => [id, [piogge[t][id], piogge[t + 1][id]]])),
      gradi: Object.fromEntries(valli.map(([id, v]) => [id, Math.round(24.5 - 0.0062 * v.quota - 1.25 * t + tra(-1.5, 1.5) + (favonio ? 3 : 0))])),
      luna: LUNE[Math.floor(caso() * LUNE.length)],
    };
  });
  const stagione = { sabati, fonti: Object.fromEntries(FONTI.map(f => [f.id, f.verita])) };
  const estrai = lista => lista.splice(Math.floor(caso() * lista.length), 1)[0];
  // Ogni stagione una fonte ha la vena giusta e una la luna storta: sta al giocatore capire quali
  const inForma = FONTI.map(f => f.id);
  if (inForma.length > 1) { stagione.fonti[estrai(inForma)] = 0.95; stagione.fonti[estrai(inForma)] = 0.1; }
  sabati.forEach((s, t) => {
    const mese = s.data.getMonth() + 1, ordine = classifica(stagione, t), voci = [...FONTI], eventi = EVENTI.filter(e => !e.mesi || e.mesi.includes(mese));
    s.voci = Array.from({ length: Math.min(P.vociSabato, voci.length) }, () => {
      const f = estrai(voci), vera = caso() < stagione.fonti[f.id], buona = vera === (f.dice === 'bene');
      // una buona valle sta fra le prime tre, una cattiva nella metà peggiore
      return { fonte: f.id, vera, valle: buona ? ordine[Math.floor(caso() * 3)] : ordine[Math.floor(ordine.length * (0.5 + caso() / 2))], frase: Math.floor(caso() * f.frasi.length) };
    });
    s.eventi = {};
    for (let i = 0; i < P.eventiSabato && eventi.length; i++) {
      const e = estrai(eventi), libere = e.valli.filter(v => !s.eventi[v]);
      if (libere.length) s.eventi[estrai(libere)] = e.id;
    }
    // le auto al posteggio raccontano la settimana scorsa
    s.auto = Object.fromEntries(valli.map(([id, v]) => [id, Math.round(v.folla * 9 + abbondanza(stagione, Math.max(0, t - 1), id).kg / P.kgMassimi * 9 + tra(-2, 2)) | 0]));
  });
  return stagione;
}

export function abbondanza(stagione, turno, id, battuto = {}) {
  const s = stagione.sabati[turno], [scorsa, questa] = s.pioggia[id];
  const mm = (0.7 * scorsa + 0.3 * questa) * (s.favonio ? 0.65 : 1);
  const acqua = Math.min(1, mm / 50) * (mm > 95 ? 0.85 : 1);
  const temperatura = Math.exp(-(((s.gradi[id] - P.gradiIdeali) / 5.5) ** 2));
  const riposo = { 1: 0.45, 2: 0.75 }[turno - battuto[id]] ?? 1;
  return { kg: P.kgMassimi * VALLI[id].habitat * acqua * temperatura * riposo, acqua, temperatura, riposo, mm, gradi: s.gradi[id] };
}

export const classifica = (stagione, turno, battuto) =>
  Object.keys(VALLI).sort((a, b) => abbondanza(stagione, turno, b, battuto).kg - abbondanza(stagione, turno, a, battuto).kg);

// chi: i rivali giocano la stessa stagione, ma con la loro fortuna
export const nuovaPartita = (seme, chi = '') => ({
  seme, stagione: creaStagione(seme), caso: creaCaso(seme + '/partita' + chi),
  turno: 0, kg: 0, franchi: P.budget, rep: 0, micologia: 0, gadget: [], zaino: [],
  battuto: {}, dritte: [], visti: [], convalescenza: false, verbali: 0, diario: [], uscita: null,
});

// ---- Bottega e zaino ----
export function compra(p, id) {
  if (p.gadget.includes(id) || p.franchi < GADGET[id].prezzo) return false;
  p.franchi -= GADGET[id].prezzo;
  p.gadget.push(id);
  if (p.zaino.length < P.postiZaino) p.zaino.push(id);
  return true;
}
export function cambiaZaino(p, id) {
  if (p.zaino.includes(id)) p.zaino = p.zaino.filter(x => x !== id);
  else if (p.gadget.includes(id) && p.zaino.length < P.postiZaino) p.zaino.push(id);
}

// Cosa succede quel sabato in una valle. folla, controllo, resa e rischio moltiplicano, il resto si somma.
export const EFFETTI_EVENTO = {
  folla: { nome: 'Folla, moltiplicatore', neutro: 1, dice: v => [v < 1, v < 1 ? 'Poca concorrenza' : 'Pieno di gente'] },
  controllo: { nome: 'Controlli, moltiplicatore', neutro: 1, dice: v => [v < 1, v < 1 ? 'Pochi controlli' : 'Molti controlli'] },
  resa: { nome: 'Raccolto, moltiplicatore', neutro: 1, dice: v => [v > 1, `Raccolto ${piuMeno(v - 1)}`] },
  rischio: { nome: 'Guai nel bosco, moltiplicatore', neutro: 1, dice: v => [v < 1, `Guai nel bosco ${piuMeno(v - 1)}`] },
  ritardo: { nome: 'Ore di ritardo', neutro: 0, dice: v => [false, v < 1 ? 'Mezz’ora di ritardo' : `${v === 1 ? 'Un’ora' : v + ' ore'} di ritardo`] },
  rep: { nome: 'Reputazione', neutro: 0, dice: v => [v > 0, `${v > 0 ? '+' : '−'}${Math.abs(v)} reputazione`] },
  franchi: { nome: 'Franchi', neutro: 0, dice: v => [v > 0, `${v > 0 ? '+' : '−'}${Math.abs(v)} franchi`] },
  esperti: { nome: 'Esperti sul posto', neutro: false, dice: () => [true, 'Dubbi risolti sul posto'] },
};
export const eventoIn = (p, valle) => EVENTI.find(e => e.id === p.stagione.sabati[p.turno].eventi[valle]);
const daEvento = (e, chiave) => e?.effetti[chiave] ?? EFFETTI_EVENTO[chiave].neutro;

export const arrivo = (p, id, ora, patentino) => PARTENZE[ora] + VALLI[id].viaggio + (patentino ? P.orePatentino : 0) + daEvento(eventoIn(p, id), 'ritardo');
export const alBuio = (p, ore) => ore < P.luceDalle && !effetto(p, 'luce');

export function parti(p, { valle, ora, patentino = false }) {
  const { paese } = VALLI[valle], alle = arrivo(p, valle, ora, patentino), evento = eventoIn(p, valle);
  const folla = Math.min(1, VALLI[valle].folla * daEvento(evento, 'folla'));
  const buio = alBuio(p, alle);
  p.uscita = {
    valle, ora, paese, patentino, buio, evento, arrivo: alle,
    bosco: abbondanza(p.stagione, p.turno, valle, p.battuto),
    concorrenza: folla * Math.min(0.9, Math.max(0.1, (alle - 5) / 6)),
    resa: effetto(p, 'resa') * daEvento(evento, 'resa') * (buio ? P.resaBuio : 1), kg: 0, dubbi: null, sequestro: false,
    pesato: effetto(p, 'pesa'), occhio: 1 + (p.caso() * 2 - 1) * P.erroreOcchio,
    tappe: 0, luoghi: [], proposte: null, finito: false, incidente: false,
  };
  const u = p.uscita;
  u.resto = u.bosco.kg * (1 - u.concorrenza) * (0.85 + 0.3 * p.caso());
  u.imprevisto = pescaImprevisto(p);
  u.dopoTappa = 1 + Math.floor(p.caso() * 2);
  if (patentino) p.franchi -= P.costoPatentino;
  p.rep += daEvento(evento, 'rep');
  p.franchi += daEvento(evento, 'franchi');
  p.battuto[valle] = p.turno;
  p.dritte = [];
}

// ---- Imprevisti ----
export const adatto = ({ quando: q }, { paese, arrivo, mese }) =>
  (!q.paesi || q.paesi.includes(paese)) && (!q.mesi || q.mesi.includes(mese)) && arrivo >= (q.dalle ?? 0) && arrivo < (q.prima ?? 24);

export function pescaImprevisto(p) {
  const { paese, arrivo } = p.uscita, mese = p.stagione.sabati[p.turno].data.getMonth() + 1;
  const possibili = IMPREVISTI.filter(i => adatto(i, { paese, arrivo, mese }));
  const nuovi = possibili.filter(i => !p.visti.includes(i.id));
  const adatti = nuovi.length ? nuovi : possibili; // finiti quelli nuovi, si ripetono
  return adatti.find(i => i.subito) ?? pesca(p, adatti);
}
// Ogni imprevisto ha il suo momento: per strada, nel bosco (dopo la prima o la seconda tappa) o al ritorno
export const MOMENTI = { strada: 'Per strada', bosco: 'Nel bosco', ritorno: 'Al ritorno' };
export function imprevistoOra(p, momento) {
  const u = p.uscita, i = u.imprevisto;
  if (i?.momento !== momento || (momento === 'bosco' && u.tappe < u.dopoTappa) || (momento === 'ritorno' && !u.kg)) return null;
  u.imprevisto = null;
  p.visti.push(i.id);
  return i;
}

// Quanto vale un esito, in punti. Un raccolto medio vale circa 2 kg. resa: il bosco che resta. gerla: i funghi già presi.
export const valore = e => ((e.resa ?? 1) - 1 + (e.gerla ?? 1) - 1) * 2 * P.puntiKg + (e.rep ?? 0) * P.puntiRep + (e.franchi ?? 0) + (e.dritta ? 60 : 0);

// Probabilità reali degli esiti. La fortuna aumenta il peso del migliore.
export function probabilita({ esiti }, fortuna = 1) {
  const migliore = Math.max(...esiti.map(valore));
  const pesi = esiti.map(e => (e.p ?? 1) * (valore(e) === migliore ? fortuna : 1));
  const totale = pesi.reduce((a, b) => a + b, 0);
  return pesi.map(x => x / totale);
}
export const valoreAtteso = (scelta, fortuna) => probabilita(scelta, fortuna).reduce((s, x, i) => s + x * valore(scelta.esiti[i]), 0);

export const disponibile = (p, scelta) => !scelta.serve || p.zaino.includes(scelta.serve);

export function scegli(p, scelta) {
  let r = p.caso();
  const i = probabilita(scelta, effetto(p, 'fortuna')).findIndex(x => (r -= x) < 0), esito = scelta.esiti.at(i);
  p.rep += esito.rep ?? 0;
  p.franchi += esito.franchi ?? 0;
  p.uscita.resa *= esito.resa ?? 1;
  p.uscita.kg = decimo(p.uscita.kg * (esito.gerla ?? 1));
  if (esito.dritta) p.dritte = classifica(p.stagione, Math.min(p.turno + 1, SABATI - 1), p.battuto).slice(0, 1);
  return esito;
}

// ---- Il bosco a tappe ----
// A ogni tappa si sceglie fra due sentieri, oppure si torna. La prima è sicura, poi il rischio cresce.
export const CONDIZIONI = {
  asciutto: { nome: 'terreno asciutto', vale: b => b.mm < 35 },
  bagnato: { nome: 'terreno bagnato', vale: b => b.mm >= 50 },
  freddo: { nome: 'freddo', vale: b => b.gradi < 12 },
  caldo: { nome: 'caldo', vale: b => b.gradi > 16 },
};
export const affine = (p, id) => !!CONDIZIONI[LUOGHI[id].ama]?.vale(p.uscita.bosco);

export function proposte(p) {
  const u = p.uscita;
  if (!u.proposte) {
    const liberi = Object.keys(LUOGHI).filter(id => !u.luoghi.includes(id));
    u.proposte = [0, 1].map(() => liberi.splice(Math.floor(p.caso() * liberi.length), 1)[0]).filter(Boolean);
  }
  return u.proposte;
}
export const rischioTappa = (p, id) => p.uscita.tappe ? traZeroEUno((P.rischioTappa * p.uscita.tappe + LUOGHI[id].rischio) * effetto(p, 'rischio') * daEvento(p.uscita.evento, 'rischio')) : 0;
export const raccoltoAtteso = (p, id) => p.uscita.resto * P.quotaTappa * LUOGHI[id].resa * (affine(p, id) ? P.affinita : 1) * p.uscita.resa;
export const salvato = (p, guaio) => !!guaio.salva && p.zaino.includes(guaio.salva);
// Quanto conviene la prossima tappa, in kg: quello che trovi meno quello che rischi di perdere
export function guadagnoAtteso(p, id) {
  const perdita = GUAI.reduce((s, x) => s + (salvato(p, x) ? 0 : p.uscita.kg * x.perdi + raccoltoAtteso(p, id)), 0) / GUAI.length;
  return raccoltoAtteso(p, id) - rischioTappa(p, id) * perdita;
}
export const fiutato = p => effetto(p, 'fiuto') ? proposte(p).reduce((a, b) => raccoltoAtteso(p, b) > raccoltoAtteso(p, a) ? b : a) : null;

export const rischioDubbi = p => traZeroEUno(P.dubbi - P.micologia * p.micologia * P.dubbi);
// A occhio: mezzo chilo in più o in meno cambia tutto davanti al controllore
export const stima = u => u.pesato ? u.kg : Math.round(u.kg * u.occhio * 2) / 2;

export function avanza(p, id) {
  const u = p.uscita, r = { luogo: id, kg: 0 }, atteso = raccoltoAtteso(p, id), sfortuna = p.caso() < rischioTappa(p, id);
  u.tappe++;
  u.luoghi.push(id);
  u.proposte = null;
  if (sfortuna) {
    r.guaio = GUAI[Math.floor(p.caso() * GUAI.length)];
    r.salvo = salvato(p, r.guaio);
    if (!r.salvo) {
      r.perso = decimo(u.kg * r.guaio.perdi);
      u.kg = decimo(u.kg - r.perso);
      u.finito = u.incidente = true;
      return r;
    }
  }
  r.kg = decimo(atteso * (0.6 + 0.8 * p.caso()));
  r.testo = pesca(p, RITROVI[r.kg < 0.2 ? 'niente' : r.kg < 0.6 ? 'pochi' : r.kg < 1.2 ? 'bene' : 'tanti']);
  u.resto *= 1 - P.quotaTappa;
  u.kg = decimo(u.kg + r.kg);
  if (!u.dubbi && !u.identificati && p.caso() < rischioDubbi(p)) trovaDubbi(p, r);
  if (p.caso() < P.sorpresa * effetto(p, 'fortuna')) {
    r.sorpresa = pesca(p, SORPRESE);
    u.kg = decimo(u.kg + (r.sorpresa.kg ?? 0));
    p.rep += r.sorpresa.rep ?? 0;
    p.franchi += r.sorpresa.franchi ?? 0;
  }
  if (u.tappe >= P.tappeMassime) u.finito = true;
  return r;
}
const pesca = (p, lista) => lista[Math.floor(p.caso() * lista.length)];

function trovaDubbi(p, r) {
  const u = p.uscita, dubbi = { kg: decimo(0.4 + p.caso()), tossico: p.caso() < P.tossici }, brava = effetto(p, 'riconosce');
  if (daEvento(u.evento, 'esperti') || p.caso() < effetto(p, 'identifica')) {
    // il libro non sbaglia: i buoni vanno nella gerla, gli altri restano nel bosco
    u.identificati = r.identificati = dubbi;
    if (!dubbi.tossico) u.kg = decimo(u.kg + dubbi.kg);
    return;
  }
  if (brava) dubbi.verdetto = { tossico: p.caso() < brava ? dubbi.tossico : !dubbi.tossico, sicurezza: 90 + Math.floor(p.caso() * 10) };
  u.dubbi = r.dubbi = dubbi;
}

// Con il bilancino lo sai, senza lo sospetti
export const sembraTroppo = u => u.pesato ? u.kg > PAESI[u.paese].limite : stima(u) >= PAESI[u.paese].limite;

export function lasciaEccesso(p) {
  const { limite } = PAESI[p.uscita.paese];
  // senza bilancino ti fermi «più o meno» al limite: di solito sotto, a volte sopra
  const soglia = p.uscita.pesato ? limite : decimo(limite * (1 + (p.caso() * 1.6 - 1) * P.erroreOcchio));
  p.uscita.kg = Math.min(p.uscita.kg, soglia);
}

// ---- Controlli ----
export function infrazioni(p) {
  const { paese, arrivo, patentino, kg } = p.uscita, giorno = p.stagione.sabati[p.turno].data.getDate();
  return [
    paese === 'TI' && arrivo < 7 && 'notte',
    paese === 'GR' && giorno <= 10 && 'divieto',
    paese === 'IT' && !patentino && 'patentino',
    kg > PAESI[paese].limite && 'peso',
  ].filter(Boolean);
}

export function rischioControllo(p) {
  const n = infrazioni(p).length;
  // più resti in giro, più è facile incontrarli
  const giro = P.controlloTappa * Math.max(0, p.uscita.tappe - 2);
  return traZeroEUno((n ? P.controlloInfrazione + P.controlloExtra * (n - 1) : P.controlloInRegola) * effetto(p, 'controllo') * daEvento(p.uscita.evento, 'controllo') + giro);
}
export const arrivaControllo = p => p.caso() < rischioControllo(p);
export const riuscita = (p, mossa) => mossa === 'dichiara' ? 0 : traZeroEUno(P[mossa] + effetto(p, mossa));

// mossa: 'dichiara' | 'nascondi' | 'chiacchiera'
export function affrontaControllo(p, mossa) {
  const u = p.uscita, colpe = infrazioni(p);
  if (!colpe.length) { p.rep += 3; return { esito: 'regola', rep: 3 }; }
  if (p.caso() < riuscita(p, mossa)) {
    const rep = mossa === 'nascondi' ? 3 : 2;
    p.rep += rep;
    return { esito: 'salvo', rep };
  }
  const molt = { dichiara: 1, chiacchiera: P.multaChiacchiera, nascondi: P.multaNascondi }[mossa];
  const recidivo = p.verbali > 0;
  const multa = Math.round(colpe.reduce((s, c) => s + INFRAZIONI[c].multa, 0) * molt * (1 + P.recidiva * p.verbali++) / 10) * 10;
  const rep = { dichiara: 0, chiacchiera: -2, nascondi: -5 }[mossa];
  p.franchi -= multa;
  p.rep += rep;
  u.sequestro = true;
  if (mossa === 'nascondi' || colpe.some(c => INFRAZIONI[c].tutto)) { u.kg = 0; u.dubbi = null; } else u.kg = Math.min(u.kg, PAESI[u.paese].limite);
  return { esito: 'multa', franchi: -multa, rep, recidivo };
}

export function portaACasa(p) {
  p.kg = decimo(p.kg + p.uscita.kg);
}

// ---- Domenica ----
// attivita: 'controllo' | 'risotto' | 'grotto' | 'vendi' | 'sopralluogo'. Se non li controlli e non li mangi, i dubbi finiscono nel compost.
export function domenica(p, attivita) {
  const { dubbi } = p.uscita ?? {}, prima = p.kg;
  const tieni = () => { p.kg = decimo(p.kg + dubbi.kg); };
  const fatto = { attivita, tossico: dubbi?.tossico, rep: 0, franchi: 0 };
  if (attivita === 'controllo') { p.micologia++; if (!dubbi.tossico) tieni(); }
  if (attivita === 'risotto') {
    if (dubbi.tossico) { p.convalescenza = true; fatto.rep = -4; } else { tieni(); fatto.rep = 2; }
  }
  if (attivita === 'grotto') { fatto.rep = P.repGrotto; fatto.franchi = -P.costoGrotto; }
  if (attivita === 'vendi' && p.kg >= 1) { p.kg = decimo(p.kg - 1); fatto.franchi = P.prezzoKg; }
  if (attivita === 'sopralluogo') p.dritte = classifica(p.stagione, p.turno + 1, p.battuto).slice(0, 2).sort();
  p.rep += fatto.rep;
  p.franchi += fatto.franchi;
  fatto.kg = decimo(p.kg - prima);
  p.diario.push({ valle: p.uscita?.valle, kg: p.uscita?.kg ?? 0, sequestro: !!p.uscita?.sequestro, incidente: !!p.uscita?.incidente });
  return fatto;
}

// Restituisce false a stagione finita. Un'intossicazione brucia il sabato successivo.
export function prossimoSabato(p) {
  p.uscita = null;
  p.turno++;
  return p.turno < SABATI;
}
export function saltaSabato(p) {
  p.convalescenza = false;
  p.diario.push({ salta: true, kg: 0 });
  return prossimoSabato(p);
}

export const punti = p => Math.round(p.kg * P.puntiKg + p.rep * P.puntiRep + p.franchi);
export const titolo = p => TITOLI.find(([soglia]) => punti(p) >= soglia) ?? TITOLI.at(-1);
