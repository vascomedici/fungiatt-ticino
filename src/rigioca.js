// Rigioca una stagione a partire dalle scelte fatte, senza schermate. Lo usa il server della classifica: riceve le scelte e i punti li conta lui.
// L'ordine è lo stesso di main.js, perché da quello dipende il caso. Se cambia il giro delle schermate, va cambiato anche qui.
import { PARAMETRI, GIOCATORI, GADGET, VALLI } from './dati.js';
import * as g from './gioco.js';
import * as q from './radura.js';

export const MOSSE_CONTROLLO = ['dichiara', 'nascondi', 'chiacchiera'];
const finoA = n => Array.from({ length: n }, (_, i) => i);

// scegli: riceve le scelte permesse in quel momento e ne restituisce una
export function rigioca(seme, tipo, scegli) {
  const p = g.nuovaPartita(seme, '', tipo);
  g.accetta(p, scegli(p.stagione.commissioni));
  for (let vivo = true; vivo;) {
    if (p.convalescenza) { vivo = g.saltaSabato(p); continue; }
    sabato(p, scegli);
    g.portaACasa(p);
    const cosa = scegli(g.attivitaPossibili(p));
    g.domenica(p, cosa, cosa === 'visita' ? scegli(Object.keys(p.storie)) : undefined);
    vivo = g.prossimoSabato(p);
  }
  return p;
}

function sabato(p, scegli) {
  for (;;) {
    // in bottega si torna quante volte si vuole: «+codice» compra, mette nello zaino o toglie
    const pieno = p.zaino.length >= PARAMETRI.postiZaino;
    const bottega = Object.keys(GADGET).filter(id => p.gadget.includes(id) ? p.zaino.includes(id) || !pieno : p.franchi >= GADGET[id].prezzo);
    const m = scegli([...Object.keys(VALLI), ...(q.aperta(p) ? ['segreto'] : []), ...bottega.map(id => '+' + id)]);
    if (m === 'segreto') return radura(p, scegli);
    if (m in VALLI) return uscita(p, m, scegli);
    const id = m.slice(1);
    if (p.gadget.includes(id)) g.cambiaZaino(p, id); else g.compra(p, id);
  }
}

// Del rompicapo contano solo gli aiuti chiesti e se uno si è arreso. La soluzione sta comunque nel browser di chi gioca, quindi rifare ogni mossa non fermerebbe nessuno.
function radura(p, scegli) {
  const r = q.entra(p), aiuti = scegli(finoA(q.aiutabili(r).length + 1)), arreso = scegli([0, 1]);
  for (let n = aiuti; n; n--) q.aiuta(r);
  if (arreso) q.rinuncia(r);
  for (const c of q.PEZZI) if (r.messi[c] === undefined) q.metti(r, c, r.soluzione[c]);
  q.esci(p, r);
}

function uscita(p, valle, scegli) {
  const ora = scegli(Object.keys(g.PARTENZE)), patentino = VALLI[valle].paese === 'IT' && !!scegli([0, 1]);
  g.parti(p, { valle, ora, patentino });
  const u = p.uscita;
  const imprevisto = i => { if (i) g.scegli(p, i.scelte[scegli(finoA(i.scelte.length).filter(n => g.disponibile(p, i.scelte[n])))]); };
  const quiz = () => g.apriQuiz(p).domande.forEach((d, n) => g.rispondi(p, n, d.risposte[scegli(finoA(d.risposte.length))]));

  if (g.quizOra(p, 'strada')) quiz();
  imprevisto(g.imprevistoOra(p, 'strada'));

  for (let appenaCapitato = false; ;) {
    if (!u.finito) g.fiutato(p); // col fiuto i sentieri si estraggono prima dell'imprevisto
    const i = u.finito || !u.tappe || appenaCapitato ? null : g.imprevistoOra(p, 'bosco'), vie = u.finito || i ? [] : g.proposte(p);
    // i funghi presi, uno per bit
    const presi = u.prato.length ? scegli(finoA(2 ** u.prato.length)) : 0;
    g.raccogli(p, finoA(u.prato.length).filter(n => presi >> n & 1));
    if (i) { imprevisto(i); appenaCapitato = true; continue; }
    const via = scegli(u.tappe ? [...vie, 'basta'] : vie);
    if (via === 'basta') break;
    const r = g.avanza(p, via);
    if (r.guaio && !r.salvo) return ritorno();
    appenaCapitato = false;
  }
  if (g.sembraTroppo(u) && scegli(['tieni', 'lascia']) === 'lascia') g.lasciaEccesso(p);
  if (g.arrivaControllo(p)) g.affrontaControllo(p, g.infrazioni(p).length ? scegli(MOSSE_CONTROLLO) : undefined);
  ritorno();

  function ritorno() {
    if (g.quizOra(p, 'ritorno')) quiz(); else imprevisto(g.imprevistoOra(p, 'ritorno'));
  }
}

// Le scelte in fila, come le ha segnate la partita. Una scelta non permessa, mancante o di troppo è un errore.
export function rileggi(seme, tipo, mosse) {
  if (!Object.hasOwn(GIOCATORI, tipo)) throw new RangeError('Personaggio sconosciuto');
  let n = 0;
  const p = rigioca(seme, tipo, permesse => {
    const m = mosse[n++];
    if (!permesse.includes(m)) throw new RangeError(`Scelta ${n} non permessa`);
    return m;
  });
  if (n !== mosse.length) throw new RangeError('Scelte di troppo');
  return p;
}
