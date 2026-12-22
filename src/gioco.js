import { VALLI, PAESI, IMPREVISTI, INFRAZIONI, LUNE, TITOLI } from './dati.js';

export const SABATI = 8;
export const PARTENZE = { notte: 4.5, alba: 6.25, giorno: 8.5 };
export const RITARDO_PATENTINO = 2;
const COSTO_PATENTINO = 5;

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
    const fronte = caso() < 0.55 ? tra(30, 90) : tra(0, 15);
    return Object.fromEntries(valli.map(([id]) => [id, Math.round(fronte * tra(0.4, 1.4) + (caso() < 0.2 ? tra(20, 50) : 0))]));
  });
  const sabati = Array.from({ length: SABATI }, (_, t) => {
    const favonio = caso() < 0.25;
    return {
      data: new Date(2027, 7, 28 + 7 * t),
      favonio,
      pioggia: Object.fromEntries(valli.map(([id]) => [id, [piogge[t][id], piogge[t + 1][id]]])),
      gradi: Object.fromEntries(valli.map(([id, v]) => [id, Math.round(24.5 - 0.0062 * v.quota - 1.25 * t + tra(-1.5, 1.5) + (favonio ? 3 : 0))])),
      luna: LUNE[Math.floor(caso() * LUNE.length)],
    };
  });
  const stagione = { sabati };
  sabati.forEach((s, t) => {
    // il cugino ci prende una volta su tre; le auto al posteggio raccontano la settimana scorsa
    s.cugino = caso() < 0.33 ? classifica(stagione, t)[0] : valli[Math.floor(caso() * valli.length)][0];
    s.auto = Object.fromEntries(valli.map(([id, v]) => [id, Math.round(v.folla * 9 + abbondanza(stagione, Math.max(0, t - 1), id).kg * 1.5 + tra(-2, 2)) | 0]));
  });
  return stagione;
}

export function abbondanza(stagione, turno, id, battuto = {}) {
  const s = stagione.sabati[turno], [scorsa, questa] = s.pioggia[id];
  const mm = (0.7 * scorsa + 0.3 * questa) * (s.favonio ? 0.65 : 1);
  const acqua = Math.min(1, mm / 50) * (mm > 95 ? 0.85 : 1);
  const temperatura = Math.exp(-(((s.gradi[id] - 14) / 5.5) ** 2));
  const riposo = { 1: 0.45, 2: 0.75 }[turno - battuto[id]] ?? 1;
  return { kg: 6 * VALLI[id].habitat * acqua * temperatura * riposo, acqua, temperatura, riposo, mm, gradi: s.gradi[id] };
}

export const classifica = (stagione, turno, battuto) =>
  Object.keys(VALLI).sort((a, b) => abbondanza(stagione, turno, b, battuto).kg - abbondanza(stagione, turno, a, battuto).kg);

export const nuovaPartita = seme => ({
  seme, stagione: creaStagione(seme), caso: creaCaso(seme + '/partita'),
  turno: 0, kg: 0, franchi: 0, rep: 0, micologia: 0,
  battuto: {}, dritte: [], visti: [], convalescenza: false, diario: [], uscita: null,
});

export const arrivo = (id, ora, patentino) => PARTENZE[ora] + VALLI[id].viaggio + (patentino ? RITARDO_PATENTINO : 0);

export function parti(p, { valle, ora, patentino = false }) {
  const { paese, folla } = VALLI[valle], alle = arrivo(valle, ora, patentino);
  p.uscita = {
    valle, ora, paese, patentino, arrivo: alle,
    bosco: abbondanza(p.stagione, p.turno, valle, p.battuto),
    concorrenza: folla * Math.min(0.9, Math.max(0.1, (alle - 5) / 6)),
    resa: 1, kg: 0, dubbi: null, sequestro: false,
  };
  if (patentino) p.franchi -= COSTO_PATENTINO;
  p.battuto[valle] = p.turno;
  p.dritte = [];
}

function applica(p, esito) {
  p.rep += esito.rep ?? 0;
  p.franchi += esito.franchi ?? 0;
  if (p.uscita) p.uscita.resa *= esito.resa ?? 1;
  if (esito.dritta) p.dritte = classifica(p.stagione, Math.min(p.turno + 1, SABATI - 1), p.battuto).slice(0, 1);
  return esito;
}

export function pescaImprevisto(p) {
  const { paese, arrivo } = p.uscita, mese = p.stagione.sabati[p.turno].data.getMonth();
  const possibili = IMPREVISTI.filter(i => i.quando({ paese, arrivo, mese }));
  const nuovi = possibili.filter(i => !p.visti.includes(i.id));
  const adatti = nuovi.length ? nuovi : possibili; // finiti quelli nuovi, si ripetono
  const scelto = adatti.find(i => i.subito) ?? adatti[Math.floor(p.caso() * adatti.length)];
  p.visti.push(scelto.id);
  return scelto;
}

export function scegli(p, scelta) {
  let r = p.caso() * scelta.esiti.reduce((s, e) => s + (e.p ?? 1), 0);
  return applica(p, scelta.esiti.find(e => (r -= e.p ?? 1) < 0) ?? scelta.esiti.at(-1));
}

export function raccogli(p) {
  const u = p.uscita, arrotonda = x => Math.round(x * 10) / 10;
  u.kg = arrotonda(u.bosco.kg * (1 - u.concorrenza) * u.resa * (0.85 + 0.3 * p.caso()));
  if (p.caso() < 0.65 - 0.15 * p.micologia) u.dubbi = { kg: arrotonda(0.4 + p.caso()), tossico: p.caso() < 0.4 };
  return u;
}

export const lasciaEccesso = p => { p.uscita.kg = Math.min(p.uscita.kg, PAESI[p.uscita.paese].limite); };

export function infrazioni(p) {
  const { paese, arrivo, patentino, kg } = p.uscita, giorno = p.stagione.sabati[p.turno].data.getDate();
  return [
    paese === 'TI' && arrivo < 7 && 'notte',
    paese === 'GR' && giorno <= 10 && 'divieto',
    paese === 'IT' && !patentino && 'patentino',
    kg > PAESI[paese].limite && 'peso',
  ].filter(Boolean);
}

export const arrivaControllo = p => {
  const n = infrazioni(p).length;
  return p.caso() < (n ? 0.3 + 0.1 * n : 0.12);
};

// mossa: 'dichiara' | 'nascondi' | 'chiacchiera'
export function affrontaControllo(p, mossa) {
  const u = p.uscita, colpe = infrazioni(p);
  if (!colpe.length) { p.rep += 3; return { esito: 'regola', rep: 3 }; }
  if (mossa === 'nascondi' && p.caso() < 0.45) { p.rep += 3; return { esito: 'salvo', rep: 3 }; }
  if (mossa === 'chiacchiera' && p.caso() < 0.3) { p.rep += 2; return { esito: 'salvo', rep: 2 }; }
  const molt = { dichiara: 1, chiacchiera: 1.5, nascondi: 2 }[mossa];
  const multa = Math.round(colpe.reduce((s, c) => s + INFRAZIONI[c].multa, 0) * molt / 10) * 10;
  const rep = mossa === 'nascondi' ? -5 : mossa === 'chiacchiera' ? -2 : 0;
  p.franchi -= multa;
  p.rep += rep;
  u.sequestro = true;
  if (mossa === 'nascondi' || colpe.some(c => INFRAZIONI[c].tutto)) { u.kg = 0; u.dubbi = null; } else lasciaEccesso(p);
  return { esito: 'multa', franchi: -multa, rep };
}

export function portaACasa(p) {
  p.kg = Math.round((p.kg + p.uscita.kg) * 10) / 10;
}

// attivita: 'controllo' | 'risotto' | 'grotto' | 'sopralluogo'. Se non li controlli e non li mangi, i dubbi finiscono nel compost.
export function domenica(p, attivita) {
  const { dubbi } = p.uscita ?? {}, prima = p.kg;
  const tieni = () => { p.kg = Math.round((p.kg + dubbi.kg) * 10) / 10; };
  const fatto = { attivita, tossico: dubbi?.tossico, rep: 0, franchi: 0 };
  if (attivita === 'controllo') { p.micologia++; if (!dubbi.tossico) tieni(); }
  if (attivita === 'risotto') {
    if (dubbi.tossico) { p.convalescenza = true; fatto.rep = -4; } else { tieni(); fatto.rep = 2; }
  }
  if (attivita === 'grotto') { fatto.rep = 4; fatto.franchi = -25; }
  if (attivita === 'sopralluogo') p.dritte = classifica(p.stagione, p.turno + 1, p.battuto).slice(0, 2).sort();
  p.rep += fatto.rep;
  p.franchi += fatto.franchi;
  fatto.kg = Math.round((p.kg - prima) * 10) / 10;
  p.diario.push({ valle: p.uscita?.valle, kg: p.uscita?.kg ?? 0, sequestro: !!p.uscita?.sequestro, intossicato: p.convalescenza });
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

export const punti = p => Math.round(p.kg * 100 + p.rep * 25 + p.franchi);
export const titolo = p => TITOLI.find(([soglia]) => punti(p) >= soglia);
