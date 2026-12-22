// Giocatori automatici: servono ai test e al simulatore dell'admin
import { GIOCATORI, VALLI, PAESI, IMPREVISTI, COMMISSIONI, RIVALI } from './dati.js';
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
// dove: valle e orario. sentiero e continua: come si muove nel bosco. raccoglie: quali funghi prende. domenica: come la passa.
export const STRATEGIE = {
  aCaso: {
    nome: 'Va a caso', memoria: 0, quiz: 1 / 3, dove: p => ({ valle: pesca(p, ids), ora: pesca(p, Object.keys(g.PARTENZE)) }),
    scelta: p => scelte => pesca(p, scelte), mossa: 'dichiara', raccoglie: tutti, domenica: p => pesca(p, g.attivitaPossibili(p)),
    sentiero: pesca, continua: p => p.caso() < 0.65, radura: { attento: false, legge: false },
  },
  onesto: {
    nome: 'Onesto e informato', memoria: 0.85, quiz: 0.75, scelta: migliore, mossa: furbo, raccoglie: coglie(1),
    domenica: p => ignoti(p) && p.uscita.gerla.length ? 'controllo' : primaPossibile(p, ['risotto', 'grotto']),
    dove: p => {
      const giorno = p.stagione.sabati[p.turno].data.getDate();
      const valle = g.classifica(p.stagione, p.turno, p.battuto).find(i => !(VALLI[i].paese === 'GR' && giorno <= 10));
      return { valle, patentino: VALLI[valle].paese === 'IT' && !passaConfine(p), ora: VALLI[valle].paese === 'TI' ? 'alba' : 'notte' };
    },
    sentiero: (p, vie) => massimo(vie, id => g.guadagnoAtteso(p, id)),
    continua: (p, id) => g.stima(p.uscita) < limite(p) * 0.9 && g.guadagnoAtteso(p, id) > 0,
    radura: { attento: true, legge: true },
  },
  tipico: {
    nome: 'Giocatore tipico', memoria: 0.7, quiz: 0.55, scelta: migliore, mossa: furbo, raccoglie: coglie(0.85),
    domenica: p => ignoti(p) > 1 ? 'controllo' : primaPossibile(p, p.turno % 2 ? ['riposo', 'grotto'] : ['risotto', 'grotto']),
    // guarda solo la pioggia di questa settimana, a meno che non abbia l'igrometro
    dove: p => {
      const s = p.stagione.sabati[p.turno], giorno = s.data.getDate();
      const umido = i => g.effetto(p, 'umidita') ? 90 * g.abbondanza(p.stagione, p.turno, i).acqua : s.pioggia[i][1];
      const evento = i => { const e = g.eventoIn(p, i)?.effetti ?? {}; return ((e.resa ?? 1) - 1) * 60 + (1 - (e.folla ?? 1)) * 20 + (e.rep ?? 0) * 6 + (e.franchi ?? 0) * 0.3 - ((e.controllo ?? 1) - 1) * 5; };
      const stima = i => umido(i) - Math.abs(s.gradi[i] - 14) * 5 - (p.battuto[i] === p.turno - 1 ? 40 : 0) + evento(i);
      const va = i => (VALLI[i].paese !== 'IT' || passaConfine(p)) && !(VALLI[i].paese === 'GR' && giorno <= 10), dritta = p.dritte.find(va);
      const valle = dritta ?? ids.filter(va).sort((a, b) => stima(b) - stima(a))[0];
      return { valle, ora: 'alba' };
    },
    // segue l'indizio una volta su due, altrimenti va dove rischia meno
    sentiero: (p, vie) => g.fiutato(p) ?? (p.caso() < 0.5 ? massimo(vie, id => g.affine(p, id)) : massimo(vie, id => -g.rischioTappa(p, id))),
    continua: (p, id) => p.uscita.tappe < 4 && g.stima(p.uscita) < limite(p) && g.rischioTappa(p, id) < 0.3,
    radura: { attento: true, legge: true },
  },
  bandito: {
    nome: 'Bandito', memoria: 0.7, quiz: 0.5, scelta: migliore, mossa: 'nascondi', raccoglie: coglie(0.85), domenica: p => primaPossibile(p, ['risotto', 'grotto']), ingordo: true,
    dove: p => ({ valle: g.classifica(p.stagione, p.turno, p.battuto)[0], ora: 'notte' }),
    sentiero: (p, vie) => massimo(vie, id => g.raccoltoAtteso(p, id)), continua: (p, id) => g.guadagnoAtteso(p, id) > 0,
    radura: { attento: false, legge: true },
  },
};

// Un giro nel posto segreto: va alla sagoma più vicina, guarda i segni, decide e torna in tempo.
// attento: evita le caselle gialle. legge: lascia lì i funghi con un segno cattivo che conosce.
export function giocaRadura(r, { attento, legge }) {
  const casa = q.distanze(r, r.macchina), qui = f => q.chiave(f.x, f.y), lasciati = new Set();
  while (!r.fine) {
    if (legge) for (const f of r.funghi) if (f.visto && f.segni.some(s => r.taccuino[s] === 'cattivo')) lasciati.add(f);
    const d = q.distanze(r, r.tu), mete = r.funghi.filter(f => !f.preso && !lasciati.has(f) && d[qui(f)] + casa[qui(f)] + 2 < r.passi);
    const meta = mete.length ? massimo(mete, f => -d[qui(f)]) : r.macchina;
    if (meta === r.macchina && !casa[qui(r.tu)]) { r.fine = 'macchina'; break; }
    const giallo = (x, y) => attento && Math.abs(x - r.tu.x) + Math.abs(y - r.tu.y) === 1 && q.pericolosa(r, x, y);
    const c = q.percorso(r, r.tu, meta, (x, y) => !(x === meta.x && y === meta.y) && (q.fungoIn(r, x, y) || !q.puoiAndare(r, x, y)) || giallo(x, y))?.[0];
    if (c && q.puoiAndare(r, c.x, c.y) && !giallo(c.x, c.y)) q.muovi(r, c.x - r.tu.x, c.y - r.tu.y); else q.muovi(r, 0, 0);
  }
  return r;
}
// Come va in media a un giocatore tipico, a seconda dell'umore della Pierina
export function simulaRadure(umore, quante = 200, modo = STRATEGIE.tipico.radura) {
  const giri = Array.from({ length: quante }, (_, i) => giocaRadura(q.nuovaRadura('b' + i, { umore }), modo)), media = f => giri.reduce((s, r) => s + f(r), 0) / quante;
  return { kg: media(r => q.conto(r).kg), cattivi: media(r => q.conto(r).cattivi), renzo: media(r => r.renzo.kg), meglio: media(r => q.conto(r).tutto > r.renzo.kg), controlli: media(r => r.controlli), buio: media(r => r.fine === 'buio') };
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
    if (!chi && s.radura && q.aperta(p)) {
      const r = q.entra(p);
      p.scordati.forEach(x => delete r.taccuino[x]);
      q.esci(p, giocaRadura(r, s.radura));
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
export function classificaGrotto(avversari, sabati, tuoi) {
  const voci = [...avversari.map(r => ({ ...r, punti: r.storia[sabati - 1] })), { id: 'tu', nome: 'Tu', punti: tuoi }];
  const mortali = voci.filter(r => !r.primo).sort((a, b) => b.punti - a.punti || (a.id === 'tu' ? -1 : 1));
  return [...voci.filter(r => r.primo).map(r => ({ ...r, punti: Math.max(r.punti, mortali[0].punti + 1) })), ...mortali];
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
