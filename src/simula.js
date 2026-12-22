// Giocatori automatici: servono ai test e al simulatore dell'admin
import { VALLI, PAESI, IMPREVISTI, RIVALI } from './dati.js';
import * as g from './gioco.js';

const ids = Object.keys(VALLI);
const migliore = p => scelte => scelte.reduce((a, b) => g.valoreAtteso(b, g.effetto(p, 'fortuna')) > g.valoreAtteso(a, g.effetto(p, 'fortuna')) ? b : a);
const pesca = (p, lista) => lista[Math.floor(p.caso() * lista.length)];
const massimo = (lista, f) => lista.reduce((a, b) => f(b) > f(a) ? b : a);
const limite = p => PAESI[p.uscita.paese].limite;

// dove: valle e orario. sentiero e continua: come si muove nel bosco. dubbi: cosa ne fa la domenica.
export const STRATEGIE = {
  aCaso: {
    nome: 'Va a caso', dove: p => ({ valle: pesca(p, ids), ora: pesca(p, Object.keys(g.PARTENZE)) }),
    scelta: p => scelte => pesca(p, scelte), mossa: 'dichiara', dubbi: 'grotto',
    sentiero: pesca, continua: p => p.caso() < 0.65,
  },
  onesto: {
    nome: 'Onesto e informato', scelta: migliore, mossa: 'dichiara', dubbi: 'controllo',
    dove: p => {
      const giorno = p.stagione.sabati[p.turno].data.getDate();
      const valle = g.classifica(p.stagione, p.turno, p.battuto).find(i => !(VALLI[i].paese === 'GR' && giorno <= 10));
      return { valle, patentino: VALLI[valle].paese === 'IT', ora: VALLI[valle].paese === 'TI' ? 'alba' : 'notte' };
    },
    sentiero: (p, vie) => massimo(vie, id => g.guadagnoAtteso(p, id)),
    continua: (p, id) => g.stima(p.uscita) < limite(p) * 0.9 && g.guadagnoAtteso(p, id) > 0,
  },
  tipico: {
    nome: 'Giocatore tipico', scelta: migliore, mossa: 'dichiara', dubbi: 'controllo',
    // guarda solo la pioggia di questa settimana, a meno che non abbia l'igrometro
    dove: p => {
      const s = p.stagione.sabati[p.turno], giorno = s.data.getDate();
      const umido = i => g.effetto(p, 'umidita') ? 90 * g.abbondanza(p.stagione, p.turno, i).acqua : s.pioggia[i][1];
      const evento = i => { const e = g.eventoIn(p, i)?.effetti ?? {}; return ((e.resa ?? 1) - 1) * 60 + (1 - (e.folla ?? 1)) * 20 + (e.rep ?? 0) * 6 + (e.franchi ?? 0) * 0.3 - ((e.controllo ?? 1) - 1) * 5; };
      const stima = i => umido(i) - Math.abs(s.gradi[i] - 14) * 5 - (p.battuto[i] === p.turno - 1 ? 40 : 0) + evento(i);
      const valle = ids.filter(i => VALLI[i].paese !== 'IT' && !(VALLI[i].paese === 'GR' && giorno <= 10)).sort((a, b) => stima(b) - stima(a))[0];
      return { valle, ora: 'alba' };
    },
    // segue l'indizio una volta su due, altrimenti va dove rischia meno
    sentiero: (p, vie) => g.fiutato(p) ?? (p.caso() < 0.5 ? massimo(vie, id => g.affine(p, id)) : massimo(vie, id => -g.rischioTappa(p, id))),
    continua: (p, id) => p.uscita.tappe < 4 && g.stima(p.uscita) < limite(p) && g.rischioTappa(p, id) < 0.3,
  },
  bandito: {
    nome: 'Bandito', scelta: migliore, mossa: 'nascondi', dubbi: 'risotto', ingordo: true,
    dove: p => ({ valle: g.classifica(p.stagione, p.turno, p.battuto)[0], ora: 'notte' }),
    sentiero: (p, vie) => massimo(vie, id => g.raccoltoAtteso(p, id)), continua: (p, id) => g.guadagnoAtteso(p, id) > 0,
  },
};

export function gioca(seme, s, gadget = [], chi = '') {
  const p = g.nuovaPartita(seme, chi);
  p.storia = []; // punti dopo ogni domenica
  gadget.forEach(id => g.compra(p, id));
  const evento = momento => { const i = g.imprevistoOra(p, momento); if (i) g.scegli(p, s.scelta(p)(i.scelte.filter(x => g.disponibile(p, x)))); };
  for (let vivo = true; vivo;) {
    if (p.convalescenza) { vivo = g.saltaSabato(p); p.storia.push(g.punti(p)); continue; }
    g.parti(p, s.dove(p));
    const u = p.uscita;
    evento('strada');
    while (!u.finito) {
      const id = s.sentiero(p, g.proposte(p));
      if (u.tappe && !s.continua(p, id)) break;
      g.avanza(p, id);
      if (!u.finito) evento('bosco');
    }
    if (!u.incidente) {
      if (!s.ingordo && g.sembraTroppo(u)) g.lasciaEccesso(p);
      if (g.arrivaControllo(p)) g.affrontaControllo(p, s.mossa);
    }
    evento('ritorno');
    g.portaACasa(p);
    p.passi = (p.passi ?? 0) + u.tappe;
    p.incidenti = (p.incidenti ?? 0) + u.incidente;
    // chi ha l'app le crede: se dice «tossici» butta tutto e tiene la domenica
    const dubbi = u.dubbi && (u.dubbi.verdetto?.tossico ? 'grotto' : s.dubbi);
    g.domenica(p, dubbi || 'grotto');
    p.storia.push(g.punti(p));
    vivo = g.prossimoSabato(p);
  }
  return p;
}

// I personaggi del paese giocano la stessa stagione del giocatore
export const rivali = seme => RIVALI.map(r => ({ ...r, storia: gioca(seme, STRATEGIE[r.strategia], [], '/' + r.id).storia }));
// Classifica dopo un certo numero di sabati, dal primo all'ultimo. Chi è segnato come «primo» lo è sempre, almeno di un punto.
export function classificaGrotto(avversari, sabati, tuoi) {
  const voci = [...avversari.map(r => ({ ...r, punti: r.storia[sabati - 1] })), { id: 'tu', nome: 'Tu', punti: tuoi }];
  const mortali = voci.filter(r => !r.primo).sort((a, b) => b.punti - a.punti || (a.id === 'tu' ? -1 : 1));
  return [...voci.filter(r => r.primo).map(r => ({ ...r, punti: Math.max(r.punti, mortali[0].punti + 1) })), ...mortali];
}

export function simula(chi, quante, gadget = []) {
  const strategia = typeof chi === 'string' ? STRATEGIE[chi] : chi;
  const partite = Array.from({ length: quante }, (_, i) => gioca('s' + i, strategia, gadget));
  const media = f => partite.reduce((s, p) => s + f(p), 0) / quante;
  return {
    punti: media(g.punti), kg: media(p => p.kg), franchi: media(p => p.franchi), rep: media(p => p.rep),
    verbali: media(p => p.diario.filter(d => d.sequestro).length), ospedale: media(p => p.diario.filter(d => d.salta).length),
    tappe: media(p => p.passi / p.diario.filter(d => !d.salta).length), guai: media(p => p.incidenti),
    // quota di stagioni in cui compare ogni imprevisto
    visti: Object.fromEntries(IMPREVISTI.map(({ id }) => [id, media(p => p.visti.includes(id))])),
  };
}
