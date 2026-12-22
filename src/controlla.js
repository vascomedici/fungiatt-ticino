// Controlla che i dati del gioco stiano in piedi. Lo usano l'admin, il server locale e i test.
import { EFFETTI, EFFETTI_EVENTO, CONDIZIONI, MOMENTI, PARTENZE, adatto } from './gioco.js';
import { STRATEGIE } from './simula.js';
import { NOMI_SCENE } from './disegni.js';

export const SEZIONI = ['PARAMETRI', 'GADGET', 'IMPREVISTI', 'EVENTI', 'FONTI', 'LUOGHI', 'GUAI', 'SORPRESE', 'RITROVI', 'CONTROLLO', 'MOSSE', 'INFRAZIONI', 'DOMENICA', 'RIVALI', 'VALLI', 'PAESI', 'LUNE', 'TITOLI'];
// Parametri che sono probabilità o quote: da 0 a 1
export const QUOTE = ['controlloInRegola', 'controlloInfrazione', 'controlloExtra', 'nascondi', 'chiacchiera', 'dubbi', 'tossici', 'micologia', 'erroreOcchio', 'resaBuio', 'settimanaPiovosa', 'favonio', 'quotaTappa', 'rischioTappa', 'controlloTappa', 'sorpresa'];

const numero = x => typeof x === 'number' && Number.isFinite(x), pieno = x => typeof x === 'string' && x.trim() !== '';

export function controlla(d) {
  const errori = [], serve = (ok, testo) => { if (!ok) errori.push(testo); return ok; };
  if (!serve(d && typeof d === 'object' && SEZIONI.every(s => d[s]) && Object.keys(d).length === SEZIONI.length, 'Mancano delle sezioni nei dati.')) return errori;

  // I testi finiscono nella pagina così come sono: niente codice HTML
  (function visita(x, dove) {
    if (typeof x === 'string') {
      serve(pieno(x), `${dove}: c’è un testo vuoto.`);
      serve(!/[<>]/.test(x), `${dove}: nei testi non si possono usare < e >.`);
      for (const [, k] of x.matchAll(/\{(\w+)\}/g)) serve(k in d.PARAMETRI || (k === 'valle' && dove.startsWith('Dati › FONTI')), `${dove}: {${k}} non è un parametro.`);
    } else if (typeof x === 'number') serve(numero(x), `${dove}: numero non valido.`);
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => visita(v, `${dove} › ${v?.titolo ?? v?.nome ?? (/^\d+$/.test(k) ? +k + 1 : k)}`));
    else serve(typeof x === 'boolean', `${dove}: manca un valore.`);
  })(d, 'Dati');

  for (const [k, v] of Object.entries(d.PARAMETRI)) serve(numero(v) && v >= 0 && (!QUOTE.includes(k) || v <= 1), `Parametro ${k}: valore fuori scala.`);
  serve(Number.isInteger(d.PARAMETRI.postiZaino) && d.PARAMETRI.postiZaino >= 1, 'Lo zaino deve avere almeno un posto.');

  for (const [id, o] of Object.entries(d.GADGET)) {
    serve(/^[a-z][a-z0-9]*$/.test(id), `Gadget ${id}: codice non valido.`);
    serve(pieno(o.nome) && pieno(o.testo), `Gadget ${id}: servono nome e descrizione.`);
    serve(Number.isInteger(o.prezzo) && o.prezzo >= 0, `${o.nome}: il prezzo deve essere un numero intero.`);
    for (const [k, v] of Object.entries(o.effetti ?? {})) {
      const tipo = EFFETTI[k]?.tipo;
      serve(tipo === 'si' ? v === true : tipo === 'per' ? numero(v) && v > 0 && v <= 10 : tipo === 'prob' ? numero(v) && v >= 0 && v <= 1 : tipo === 'piu' && numero(v) && Math.abs(v) <= 1, `${o.nome}: effetto «${EFFETTI[k]?.nome ?? k}» fuori scala.`);
    }
  }

  if (!serve(Array.isArray(d.IMPREVISTI) && d.IMPREVISTI.every(i => Array.isArray(i.scelte) && i.quando && i.scelte.every(s => Array.isArray(s.esiti))), 'Imprevisti: struttura non valida.')) return errori;
  serve(new Set(d.IMPREVISTI.map(i => i.id)).size === d.IMPREVISTI.length, 'Due imprevisti hanno lo stesso codice.');
  for (const i of d.IMPREVISTI) {
    serve(pieno(i.titolo) && pieno(i.testo), `Imprevisto ${i.id}: servono titolo e testo.`);
    serve(NOMI_SCENE.includes(i.scena), `${i.titolo}: scena sconosciuta.`);
    serve(i.momento in MOMENTI, `${i.titolo}: manca il momento in cui capita.`);
    serve(i.scelte.some(s => !s.serve), `${i.titolo}: serve almeno una risposta senza gadget.`);
    for (const s of i.scelte) {
      serve(!s.serve || s.serve in d.GADGET, `${i.titolo}: «${s.testo}» chiede un gadget che non esiste.`);
      serve(s.esiti.length > 0, `${i.titolo}: «${s.testo}» non ha esiti.`);
      for (const e of s.esiti) serve((e.p === undefined || (numero(e.p) && e.p > 0)) && (e.resa === undefined || (numero(e.resa) && e.resa >= 0)) && (e.gerla === undefined || (numero(e.gerla) && e.gerla >= 0)), `${i.titolo}: «${s.testo}» ha un peso o un raccolto non valido.`);
    }
  }
  const unici = (lista, nome) => serve(Array.isArray(lista) && lista.length > 0 && new Set(lista.map(x => x.id)).size === lista.length, `${nome}: serve almeno una voce e i codici devono essere diversi.`);
  if (unici(d.EVENTI, 'Eventi')) for (const e of d.EVENTI) {
    serve(Array.isArray(e.valli) && e.valli.length > 0 && e.valli.every(v => v in d.VALLI), `${e.nome}: scegli almeno una valle.`);
    for (const [k, v] of Object.entries(e.effetti ?? {})) {
      const t = EFFETTI_EVENTO[k];
      serve(t && (t.neutro === false ? v === true : numero(v) && (t.neutro !== 1 || (v >= 0 && v <= 10)) && (k !== 'ritardo' || (v >= 0 && v <= 6))), `${e.nome}: effetto «${t?.nome ?? k}» fuori scala.`);
    }
  }
  if (unici(d.FONTI, 'Voci di paese')) for (const f of d.FONTI) {
    serve(['bene', 'male'].includes(f.dice) && numero(f.verita) && f.verita >= 0 && f.verita <= 1, `${f.nome}: affidabilità non valida.`);
    serve(Array.isArray(f.frasi) && f.frasi.length > 0 && f.frasi.every(x => String(x).includes('{valle}')), `${f.nome}: ogni frase deve contenere {valle}.`);
  }
  serve(Number.isInteger(d.PARAMETRI.tappeMassime) && d.PARAMETRI.tappeMassime >= 1 && Object.keys(d.LUOGHI).length > d.PARAMETRI.tappeMassime, 'Servono più sentieri che tappe, altrimenti a un certo punto non c’è più scelta.');
  for (const l of Object.values(d.LUOGHI)) serve(l.resa > 0 && numero(l.rischio) && Math.abs(l.rischio) <= 1 && (l.ama === undefined || l.ama in CONDIZIONI) && NOMI_SCENE.includes(l.scena), `${l.nome}: valori non validi.`);
  if (serve(Array.isArray(d.GUAI) && d.GUAI.length > 0, 'Serve almeno un guaio.')) for (const x of d.GUAI) serve(x.perdi >= 0 && x.perdi <= 1 && NOMI_SCENE.includes(x.scena) && (!x.salva || (x.salva in d.GADGET && pieno(x.salvo))), `${x.titolo}: controlla la perdita, il gadget che salva e il suo testo.`);
  serve(Array.isArray(d.SORPRESE) && d.SORPRESE.length > 0, 'Serve almeno una sorpresa.');
  serve(['niente', 'pochi', 'bene', 'tanti'].every(k => Array.isArray(d.RITROVI[k]) && d.RITROVI[k].length > 0), 'Ogni tipo di ritrovamento deve avere almeno una frase.');
  if (unici(d.RIVALI, 'Rivali')) serve(d.RIVALI.filter(r => r.primo).length <= 1, 'Rivali: solo uno può essere sempre primo.');
  if (Array.isArray(d.RIVALI)) for (const r of d.RIVALI) serve(r.strategia in STRATEGIE, `${r.nome}: modo di giocare sconosciuto.`);
  for (const [id, v] of Object.entries(d.VALLI)) {
    if (!serve(v.paese in d.PAESI && numero(v.viaggio) && v.folla >= 0 && v.folla <= 1 && v.habitat > 0, `${v.nome ?? id}: valori non validi.`)) continue;
    for (const [ora, h] of Object.entries(PARTENZE)) for (const mese of [8, 9, 10]) serve(d.IMPREVISTI.some(i => adatto(i, { paese: v.paese, arrivo: h + v.viaggio, mese })), `Nessun imprevisto possibile in ${v.nome}, partenza ${ora}, mese ${mese}.`);
  }
  serve(Array.isArray(d.LUNE) && d.LUNE.length > 0, 'Serve almeno un detto sulla luna.');
  serve(Array.isArray(d.TITOLI) && d.TITOLI.length > 1 && d.TITOLI.every(([s], i) => numero(s) && (!i || s < d.TITOLI[i - 1][0])), 'I titoli finali devono avere soglie decrescenti.');
  for (const { scena } of Object.values(d.DOMENICA).flatMap(a => Object.values(a.esiti ?? {}))) serve(NOMI_SCENE.includes(scena), `Domenica: scena ${scena} sconosciuta.`);
  return errori;
}
