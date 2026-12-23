// Giocatori automatici: servono ai test e al simulatore dell'admin
import { PARAMETRI, GIOCATORI, VALLI, PAESI, IMPREVISTI, COMMISSIONI, RIVALI } from './dati.js';
import * as g from './gioco.js';
import * as q from './radura.js';

const ids = Object.keys(VALLI);
const migliore = p => scelte => scelte.reduce((a, b) => g.valoreAtteso(b, g.effetto(p, 'fortuna')) > g.valoreAtteso(a, g.effetto(p, 'fortuna')) ? b : a);
const pesca = (p, lista) => lista[Math.floor(p.caso() * lista.length)];
const massimo = (lista, f) => lista.reduce((a, b) => f(b) > f(a) ? b : a);
const limite = p => PAESI[p.uscita.paese].limite;

// Senza taccuino si va a memoria: ogni sabato qualche segno sfugge fino a sera
const dimentica = (p, memoria) => new Set(g.effetto(p, 'appunti') ? [] : Object.keys(p.taccuino).filter(() => p.caso() >= memoria));
const ricorda = p => ({ taccuino: Object.fromEntries(Object.entries(p.taccuino).filter(([s]) => !p.scordati.has(s))) });
// A che ora partire per una valle: chi abita lontano deve muoversi prima. In regola, e contando il buio e chi è già arrivato.
const oraGiusta = (p, valle, patentino) => {
  const vale = ora => { const c = g.conseguenze(p, valle, ora, patentino); return c.vietato ? -1 : (1 - c.presi) * (c.buio ? PARAMETRI.resaBuio : 1); };
  return massimo(Object.keys(g.PARTENZE), vale);
};
// Quali funghi prende: occhio è quanto spesso si accorge di un segno cattivo che conosce
const coglie = occhio => p => { const sa = ricorda(p); return p.uscita.prato.flatMap((f, i) => {
  if (f.parere?.certo) return f.parere.cattivo ? [] : [i];
  if (f.segni.some(s => sa.taccuino[s] === 'cattivo') && p.caso() < occhio) return [];
  return f.parere?.cattivo && g.nonNoti(sa, f) ? [] : [i];
}); };
const tutti = p => p.uscita.prato.map((_, i) => i);
const ignoti = p => { const sa = ricorda(p); return p.uscita.gerla.filter(f => g.nonNoti(sa, f)).length; };
// La prima attività possibile di una lista, con l'occasione del giorno davanti a tutte
const primaPossibile = (p, lista) => { const si = g.attivitaPossibili(p), o = g.occasione(p)?.attivita; return [o !== 'controllo' && o !== 'visita' && o, ...lista].find(a => si.includes(a)); };

// Attacca bottone solo chi ci riesce spesso: agli altri conviene dichiarare
const furbo = p => g.riuscita(p, 'chiacchiera') >= 0.45 ? 'chiacchiera' : 'dichiara';
// In Italia va chi il patentino ce l'ha già, o sa come cavarsela
const passaConfine = p => g.effetto(p, 'patentino') || g.effetto(p, 'turista');

// memoria: quanti segni si ricorda senza taccuino. quiz: quante domande sa.
// radura: quante volte risolve il rompicapo del posto segreto da solo. dove: valle e orario. sentiero e continua: come si muove nel bosco. raccoglie: quali funghi prende. domenica: come la passa.
export const STRATEGIE = {
  aCaso: {
    nome: 'Va a caso', memoria: 0, quiz: 1 / 3, dove: p => ({ valle: pesca(p, ids), ora: pesca(p, Object.keys(g.PARTENZE)) }),
    scelta: p => scelte => pesca(p, scelte), mossa: 'dichiara', raccoglie: tutti, domenica: p => pesca(p, g.attivitaPossibili(p)),
    sentiero: pesca, continua: p => p.caso() < 0.65, radura: 0.1,
  },
  onesto: {
    nome: 'Onesto e informato', memoria: 0.85, quiz: 0.75, scelta: migliore, mossa: furbo, raccoglie: coglie(1),
    domenica: p => ignoti(p) && p.uscita.gerla.length ? 'controllo' : primaPossibile(p, ['risotto', 'grotto']),
    dove: p => {
      const giorno = p.stagione.sabati[p.turno].data.getDate();
      const valle = g.classifica(p.stagione, p.turno, p.battuto).find(i => !(VALLI[i].paese === 'GR' && giorno <= 10));
      const patentino = VALLI[valle].paese === 'IT' && !passaConfine(p);
      return { valle, patentino, ora: oraGiusta(p, valle, patentino) };
    },
    sentiero: (p, vie) => massimo(vie, id => g.guadagnoAtteso(p, id)),
    continua: (p, id) => g.stima(p.uscita) < limite(p) * 0.9 && g.guadagnoAtteso(p, id) > 0,
    radura: 0.8,
  },
  tipico: {
    nome: 'Giocatore tipico', memoria: 0.7, quiz: 0.55, scelta: migliore, mossa: furbo, raccoglie: coglie(0.85),
    domenica: p => ignoti(p) > 1 ? 'controllo' : primaPossibile(p, p.turno % 2 ? ['riposo', 'grotto'] : ['risotto', 'grotto']),
    // guarda solo la pioggia di questa settimana
    dove: p => {
      const s = p.stagione.sabati[p.turno], giorno = s.data.getDate();
      const umido = i => s.pioggia[i][1];
      const evento = i => { const e = g.eventoIn(p, i)?.effetti ?? {}; return ((e.resa ?? 1) - 1) * 60 + (1 - (e.folla ?? 1)) * 20 + (e.rep ?? 0) * 6 + (e.franchi ?? 0) * 0.3 - ((e.controllo ?? 1) - 1) * 5; };
      const stima = i => umido(i) - Math.abs(s.gradi[i] - 14) * 5 - (p.battuto[i] === p.turno - 1 ? 40 : 0) + evento(i);
      const va = i => (VALLI[i].paese !== 'IT' || passaConfine(p)) && !(VALLI[i].paese === 'GR' && giorno <= 10), dritta = p.dritte.find(va);
      const valle = dritta ?? ids.filter(va).sort((a, b) => stima(b) - stima(a))[0];
      return { valle, ora: 'alba' };
    },
    // segue l'indizio una volta su due, altrimenti va dove rischia meno
    sentiero: (p, vie) => g.fiutato(p) ?? (p.caso() < 0.5 ? massimo(vie, id => g.affine(p, id)) : massimo(vie, id => -g.rischioTappa(p, id))),
    continua: (p, id) => p.uscita.tappe < 4 && g.stima(p.uscita) < limite(p) && g.rischioTappa(p, id) < 0.3,
    radura: 0.6,
  },
  frettoloso: { nome: 'Frettoloso', memoria: 0.7, quiz: 0.5, raccoglie: coglie(0.85), ...alloSbando({ fra: 2, avanti: 0.85 }) },
  distratto: { nome: 'Distratto', memoria: 0.5, quiz: 0.45, raccoglie: coglie(0.6), ...alloSbando({ fra: 5, avanti: 0.75 }) },
  bandito: {
    nome: 'Bandito', memoria: 0.7, quiz: 0.5, scelta: migliore, mossa: 'nascondi', raccoglie: coglie(0.85), domenica: p => primaPossibile(p, ['risotto', 'grotto']), ingordo: true,
    dove: p => ({ valle: g.classifica(p.stagione, p.turno, p.battuto)[0], ora: 'notte' }),
    sentiero: (p, vie) => massimo(vie, id => g.raccoltoAtteso(p, id)), continua: (p, id) => g.guadagnoAtteso(p, id) > 0,
    radura: 0.3,
  },
};

// Chi ragiona a metà: guarda solo la pioggia della settimana e va in una delle `fra` valli più bagnate, senza badare al freddo né agli eventi.
// Nel bosco segue l'indizio quando se ne ricorda e tira avanti a sentimento (`avanti`: quante volte su una).
function alloSbando({ fra, avanti }) {
  return {
    mossa: furbo, scelta: p => scelte => (p.caso() < 0.6 ? migliore(p) : l => pesca(p, l))(scelte),
    domenica: p => STRATEGIE.tipico.domenica(p),
    dove: p => {
      const s = p.stagione.sabati[p.turno], va = i => VALLI[i].paese !== 'IT' && !(VALLI[i].paese === 'GR' && s.data.getDate() <= 10);
      return { valle: pesca(p, ids.filter(va).sort((a, b) => s.pioggia[b][1] - s.pioggia[a][1]).slice(0, fra)), ora: 'alba' };
    },
    sentiero: (p, vie) => p.caso() < 0.4 ? STRATEGIE.tipico.sentiero(p, vie) : pesca(p, vie),
    continua: p => p.uscita.tappe < 4 && p.caso() < avanti,
    radura: 0.5,
  };
}

// Il rompicapo del posto segreto: a volte lo risolve da solo, se no chiede qualche aiuto o si arrende. bravura: quante volte ci riesce da solo.
export function giocaRadura(r, bravura, caso) {
  if (caso() >= bravura) {
    if (caso() < 0.3) { q.rinuncia(r); return r; }
    for (let n = 1 + Math.floor(caso() * 3); n; n--) q.aiuta(r);
  }
  for (const c of q.PEZZI) if (r.messi[c] === undefined) q.metti(r, c, r.soluzione[c]);
  return r;
}

// chi: il nome di un rivale. giocatore: uno di GIOCATORI.
export function gioca(seme, s, gadget = [], chi = '', giocatore = null) {
  const p = g.nuovaPartita(seme, chi, giocatore);
  p.storia = []; // punti dopo ogni domenica
  // una delle tre offerte, a caso ma sempre la stessa per lo stesso seme. I rivali non prendono commissioni.
  if (!chi) g.accetta(p, p.stagione.commissioni[Math.floor(g.creaCaso(seme + '/accetta')() * 3)]);
  gadget.forEach(id => g.compra(p, id));
  const evento = momento => { const i = g.imprevistoOra(p, momento); if (i) g.scegli(p, s.scelta(p)(i.scelte.filter(x => g.disponibile(p, x)))); };
  // i rivali al quiz fanno le domande, non rispondono
  const quiz = momento => { if (!chi && g.quizOra(p, momento)) g.apriQuiz(p).domande.forEach((d, n) => g.rispondi(p, n, p.caso() < (d.difficile ? Math.max(1 / 3, s.quiz - 0.2) : s.quiz) ? d.giusta : null)); };
  for (let vivo = true; vivo;) {
    p.scordati = dimentica(p, s.memoria);
    if (p.convalescenza) { vivo = g.saltaSabato(p); p.storia.push(g.punti(p)); continue; }
    // il posto segreto è del giocatore: i rivali quel sabato vanno in valle come sempre
    if (!chi && q.aperta(p)) {
      q.esci(p, giocaRadura(q.entra(p), s.radura, g.creaCaso(seme + '/rompicapo')));
      g.portaACasa(p);
      g.domenica(p, s.domenica(p), pesca(p, Object.keys(p.storie)));
      p.storia.push(g.punti(p));
      vivo = g.prossimoSabato(p);
      continue;
    }
    g.parti(p, s.dove(p));
    const u = p.uscita;
    quiz('strada');
    evento('strada');
    while (!u.finito) {
      const id = s.sentiero(p, g.proposte(p));
      if (u.tappe && !s.continua(p, id)) break;
      g.avanza(p, id);
      g.raccogli(p, s.raccoglie(p));
      if (!u.finito) evento('bosco');
    }
    if (!u.incidente) {
      if (!s.ingordo && g.sembraTroppo(u)) g.lasciaEccesso(p);
      if (g.arrivaControllo(p)) g.affrontaControllo(p, typeof s.mossa === 'function' ? s.mossa(p) : s.mossa);
    }
    quiz('ritorno');
    evento('ritorno');
    g.portaACasa(p);
    p.passi = (p.passi ?? 0) + u.tappe;
    p.incidenti = (p.incidenti ?? 0) + u.incidente;
    g.domenica(p, s.domenica(p), pesca(p, Object.keys(p.storie)));
    p.storia.push(g.punti(p));
    vivo = g.prossimoSabato(p);
  }
  return p;
}

// I personaggi del paese giocano la stessa stagione del giocatore
export const rivali = seme => RIVALI.map(r => ({ ...r, storia: gioca(seme, STRATEGIE[r.strategia], [], '/' + r.id).storia }));
// Classifica dopo un certo numero di sabati, dal primo all'ultimo. Chi è segnato come «primo» lo è sempre, almeno di un punto.
export const classificaGrotto = (avversari, sabati, tuoi) => inFila(avversari.map(r => ({ ...r, punti: r.storia[sabati - 1] })), [{ id: 'tu', nome: 'Tu', punti: tuoi }]);
// Paese e gente vera in una fila sola. A pari punti la gente vera sta davanti, nell'ordine in cui arriva. Chi non ha ancora giocato (punti null) va in fondo, senza posto.
export function inFila(paese, veri) {
  const mortali = [...veri.filter(v => v.punti !== null), ...paese.filter(r => !r.primo)].sort((a, b) => b.punti - a.punti), davanti = mortali[0]?.punti ?? -Infinity;
  return [...paese.filter(r => r.primo).map(r => ({ ...r, punti: Math.max(r.punti, davanti + 1) })), ...mortali, ...veri.filter(v => v.punti === null)];
}

// Senza un personaggio preciso si gioca a turno con tutti
export function simula(chi, quante, gadget = [], giocatore = null) {
  const tipi = giocatore ? [giocatore] : Object.keys(GIOCATORI);
  const strategia = typeof chi === 'string' ? STRATEGIE[chi] : chi;
  const partite = Array.from({ length: quante }, (_, i) => gioca('s' + i, strategia, gadget, '', tipi[i % tipi.length]));
  const media = f => partite.reduce((s, p) => s + f(p), 0) / quante;
  return {
    punti: media(g.punti), kg: media(p => p.kg), franchi: media(p => p.franchi), rep: media(p => p.rep),
    verbali: media(p => p.diario.filter(d => d.sequestro && !d.radura).length), ospedale: media(p => p.diario.filter(d => d.salta).length),
    tappe: media(p => p.passi / p.diario.filter(d => !d.salta && !d.radura).length), guai: media(p => p.incidenti),
    commissione: media(p => p.commissione?.esito === 'compiuta'), storie: media(p => Object.values(p.storie).filter(s => s.puntata === 3).length),
    // per ogni commissione: quante volte è riuscita e quante è capitata
    incarichi: Object.fromEntries(COMMISSIONI.map(({ id }) => { const sue = partite.filter(p => p.commissione?.id === id); return [id, [sue.filter(p => p.commissione.esito === 'compiuta').length, sue.length]]; })),
    // quota di stagioni in cui compare ogni imprevisto
    visti: Object.fromEntries(IMPREVISTI.map(({ id }) => [id, media(p => p.visti.includes(id))])),
  };
}
