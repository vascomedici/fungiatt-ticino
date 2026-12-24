// Controlla che i dati del gioco stiano in piedi. Lo usano l'admin, il server locale e i test.
import { QUOTE, EFFETTI, EFFETTI_EVENTO, CONDIZIONI, MOMENTI, PARTENZE, SABATI, MESI, TRAGUARDI, adatto, oltreConfine } from './gioco.js';
import { STRATEGIE } from './simula.js';
import { pulito } from './parolacce.js';
import { NOMI_SCENE, NOMI_FORME, SEGNI_DISEGNATI, NOMI_GIOCATORI } from './disegni.js';

export const SEZIONI = ['PARAMETRI', 'GIOCATORI', 'GADGET', 'SPECIE', 'SEGNI', 'IMPREVISTI', 'PERSONAGGI', 'EVENTI', 'FONTI', 'LUOGHI', 'GUAI', 'SORPRESE', 'RITROVI', 'CONTROLLO', 'MOSSE', 'INFRAZIONI', 'COMMISSIONI', 'DOMENICA', 'OCCASIONI', 'INTOSSICAZIONI', 'CAMBIO', 'MEMORIA', 'RADURA', 'QUIZ', 'DOMANDE', 'AIUTI', 'CLASSIFICA', 'RIVALI', 'VALLI', 'PAESI', 'LUNE', 'TITOLI'];
export { QUOTE };

// Segnaposto ammessi solo in una sezione, oltre ai nomi dei parametri
const SEGNAPOSTO = { valle: 'FONTI', quanto: 'COMMISSIONI', segno: 'INTOSSICAZIONI' };
// I «?» che il gioco mostra
export const SPIEGATI = ['punti', 'ora', 'pioggia', 'gradi', 'posteggio', 'controlli', 'voci', 'zaino', 'taccuino', 'commissione', 'grotto', 'tappa', 'peso', 'domenica', 'radura', 'classifica'];
// Il quiz può capitare andando in valle o tornando a casa
export const MOMENTI_QUIZ = ['strada', 'ritorno'];
const ATTIVITA = ['controllo', 'risotto', 'grotto', 'vendi', 'sopralluogo', 'riposo', 'visita'];

const numero = x => typeof x === 'number' && Number.isFinite(x), pieno = x => typeof x === 'string' && x.trim() !== '';

export function controlla(d) {
  const errori = [], serve = (ok, testo) => { if (!ok) errori.push(testo); return ok; };
  if (!serve(d && typeof d === 'object' && SEZIONI.every(s => d[s]) && Object.keys(d).length === SEZIONI.length, 'Mancano delle sezioni nei dati.')) return errori;

  // I testi finiscono nella pagina così come sono: niente codice HTML
  (function visita(x, dove) {
    if (typeof x === 'string') {
      serve(pieno(x), `${dove}: c’è un testo vuoto.`);
      serve(!/[<>]/.test(x), `${dove}: nei testi non si possono usare < e >.`);
      let resto = x;
      for (let prima; prima !== resto;) { prima = resto; resto = resto.replace(/\{(?:\w+|[^{}|]*(?:\|[^{}|]*){1,2})\}/g, ''); }
      serve(!/[{}|]/.test(resto), `${dove}: le varianti si scrivono {lui|lei} oppure {ticinese|frontaliere|svizzero}.`);
      for (const [, k] of x.matchAll(/\{(\w+)\}/g)) serve(k in d.PARAMETRI || (SEGNAPOSTO[k] && dove.startsWith('Dati › ' + SEGNAPOSTO[k])), `${dove}: {${k}} non è un parametro.`);
    } else if (typeof x === 'number') serve(numero(x), `${dove}: numero non valido.`);
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => visita(v, `${dove} › ${v?.titolo ?? v?.nome ?? (/^\d+$/.test(k) ? +k + 1 : k)}`));
    else serve(typeof x === 'boolean', `${dove}: manca un valore.`);
  })(d, 'Dati');

  for (const [k, v] of Object.entries(d.PARAMETRI)) serve(numero(v) && v >= 0 && (!QUOTE.includes(k) || v <= 1), `Parametro ${k}: valore fuori scala.`);
  const intero = (k, da, a) => serve(Number.isInteger(d.PARAMETRI[k]) && d.PARAMETRI[k] >= da && d.PARAMETRI[k] <= a, `Parametro ${k}: serve un numero intero fra ${da} e ${a}.`);
  // almeno un segno deve restare buono, anche dopo il primo freddo
  intero('segniCattivi', 1, Object.keys(d.SEGNI).length - 2); intero('segniNoti', 0, d.PARAMETRI.segniCattivi); intero('cambioSegni', 0, SABATI + 1); intero('opzioniDomenica', 4, Object.keys(d.DOMENICA).length); intero('lezione', 0, 10); intero('cattiviOspedale', 1, 99);
  serve(Number.isInteger(d.PARAMETRI.postiZaino) && d.PARAMETRI.postiZaino >= 1, 'Lo zaino deve avere almeno un posto.');

  const effettiValidi = (effetti, nome) => {
    for (const [k, v] of Object.entries(effetti ?? {})) {
      const tipo = EFFETTI[k]?.tipo;
      serve(tipo === 'si' ? v === true : tipo === 'per' ? numero(v) && v > 0 && v <= 10 : tipo === 'prob' ? numero(v) && v >= 0 && v <= 1 : tipo === 'piu' && numero(v) && Math.abs(v) <= 1, `${nome}: effetto «${EFFETTI[k]?.nome ?? k}» fuori scala.`);
    }
  };
  serve(Object.keys(d.GIOCATORI).join() === NOMI_GIOCATORI.join(), 'Chi gioca: i personaggi devono essere quelli disegnati, nello stesso ordine.');
  for (const o of Object.values(d.GIOCATORI)) {
    serve(['nome', 'testo', 'parti'].every(k => pieno(o[k])), 'Chi gioca: servono nome, descrizione e scritta sul bottone.');
    serve(o.budget === undefined || (Number.isInteger(o.budget) && o.budget >= 0), `${o.nome}: i franchi iniziali devono essere un numero intero.`);
    serve(Number.isInteger(o.effetti?.sentieri ?? 0) && (o.effetti?.sentieri ?? 0) >= 0, `${o.nome}: i sentieri in più devono essere un numero intero.`);
    effettiValidi(o.effetti, o.nome);
    if (serve(Array.isArray(o.partenze) && o.partenze.length > 0, `${o.nome}: serve almeno una città di partenza.`)) for (const c of o.partenze) {
      serve(pieno(c.citta) && ['CH', 'IT'].includes(c.paese), `${o.nome}: ogni partenza ha bisogno di una città e di un paese.`);
      serve(Object.keys(d.VALLI).every(v => numero(c.viaggio?.[v]) && c.viaggio[v] > 0 && c.viaggio[v] <= 8), `${o.nome}, ${c.citta}: le ore di viaggio vanno da 0 a 8, per ogni valle.`);
    }
  }
  for (const [id, o] of Object.entries(d.GADGET)) {
    serve(/^[a-z][a-z0-9]*$/.test(id), `Gadget ${id}: codice non valido.`);
    serve(pieno(o.nome) && pieno(o.testo), `Gadget ${id}: servono nome e descrizione.`);
    serve(Number.isInteger(o.prezzo) && o.prezzo >= 0, `${o.nome}: il prezzo deve essere un numero intero.`);
    effettiValidi(o.effetti, o.nome);
  }

  for (const [id, s] of Object.entries(d.SEGNI)) serve(SEGNI_DISEGNATI.includes(id) && pieno(s.nome) && pieno(s.zona), `Segno ${s.nome ?? id}: manca il nome o il disegno.`);
  for (const s of Object.values(d.SPECIE)) serve(pieno(s.nome) && NOMI_FORME.includes(s.forma) && /^#[0-9a-f]{6}$/i.test(s.colore) && s.peso > 0 && s.peso <= 5 && Array.isArray(s.dove) && s.dove.length > 0 && s.dove.every(l => l in d.LUOGHI), `${s.nome}: controlla forma, colore, peso e dove cresce.`);
  for (const [id, l] of Object.entries(d.LUOGHI)) serve(Object.values(d.SPECIE).some(s => s.dove?.includes(id)), `${l.nome}: qui non cresce nessun fungo.`);

  for (const [id, c] of Object.entries(d.PERSONAGGI)) {
    for (const t of ['amico', 'nemico']) { serve(pieno(c[t]?.nota) && pieno(c[t]?.finale), `${c.nome}: servono nota e finale, da amico e da nemico.`); effettiValidi(c[t]?.effetti, c.nome); }
    serve(pieno(c.visita?.testo), `${c.nome}: manca il testo della visita.`);
    const puntate = Array.isArray(d.IMPREVISTI) ? d.IMPREVISTI.filter(i => i.storia === id) : [], ha = (n, tono) => puntate.some(i => i.puntata === n && (!i.tono || i.tono === tono));
    serve(puntate.some(i => i.puntata === 1 && !i.tono) && [2, 3].every(n => ha(n, 'amico') && ha(n, 'nemico')), `${c.nome}: la storia deve avere tre puntate, e dalla seconda una versione per gli amici e una per i nemici.`);
  }

  if (!serve(Array.isArray(d.IMPREVISTI) && d.IMPREVISTI.every(i => Array.isArray(i.scelte) && i.quando && i.scelte.every(s => Array.isArray(s.esiti))), 'Imprevisti: struttura non valida.')) return errori;
  serve(new Set(d.IMPREVISTI.map(i => i.id)).size === d.IMPREVISTI.length, 'Due imprevisti hanno lo stesso codice.');
  for (const i of d.IMPREVISTI) {
    serve(pieno(i.titolo) && pieno(i.testo), `Imprevisto ${i.id}: servono titolo e testo.`);
    serve(NOMI_SCENE.includes(i.scena), `${i.titolo}: scena sconosciuta.`);
    serve(i.momento in MOMENTI, `${i.titolo}: manca il momento in cui capita.`);
    serve(i.quando.valli === undefined || (Array.isArray(i.quando.valli) && i.quando.valli.length > 0 && i.quando.valli.every(v => v in d.VALLI)), `${i.titolo}: valle sconosciuta.`);
    serve(i.scelte.some(s => !s.serve), `${i.titolo}: serve almeno una risposta senza gadget.`);
    serve(i.storia ? i.storia in d.PERSONAGGI && [1, 2, 3].includes(i.puntata) && [undefined, 'amico', 'nemico'].includes(i.tono) : !i.puntata && !i.tono && i.scelte.every(s => s.esiti.every(e => e.legame === undefined)), `${i.titolo}: personaggio, puntata e legame non vanno d’accordo.`);
    for (const s of i.scelte) {
      serve(!s.serve || s.serve in d.GADGET, `${i.titolo}: «${s.testo}» chiede un gadget che non esiste.`);
      serve(s.esiti.length > 0, `${i.titolo}: «${s.testo}» non ha esiti.`);
      for (const e of s.esiti) serve((e.p === undefined || (numero(e.p) && e.p > 0)) && (e.resa === undefined || (numero(e.resa) && e.resa >= 0)) && (e.gerla === undefined || (numero(e.gerla) && e.gerla >= 0)) && (e.legame === undefined || numero(e.legame)), `${i.titolo}: «${s.testo}» ha un peso o un raccolto non valido.`);
    }
  }
  const unici = (lista, nome) => serve(Array.isArray(lista) && lista.length > 0 && new Set(lista.map(x => x.id)).size === lista.length, `${nome}: serve almeno una voce e i codici devono essere diversi.`);
  const premioValido = x => x && typeof x === 'object' && Object.values(x).every(numero);
  if (unici(d.COMMISSIONI, 'Commissioni')) {
    serve(d.COMMISSIONI.every(c => c.chi === undefined || c.chi in d.GIOCATORI) && d.COMMISSIONI.some(c => !c.chi), 'Commissioni: ne serve almeno una che possa capitare a tutti.');
    for (const [id, o] of Object.entries(d.GIOCATORI)) serve(d.COMMISSIONI.filter(c => c.chi === id).length >= 2, `Commissioni: ne servono almeno due proprie per ${o.nome}.`);
    for (const c of d.COMMISSIONI) serve(pieno(c.nome) && pieno(c.testo) && pieno(c.grazie) && c.tipo in TRAGUARDI && c.quanto > 0 && (c.tipo === 'specie' ? c.quale in d.SPECIE : c.quale === undefined) && (c.entro === undefined || (Number.isInteger(c.entro) && c.entro >= 1 && c.entro <= SABATI)) && premioValido(c.premio), `${c.nome}: controlla richiesta, scadenza (da 1 a ${SABATI} sabati) e premio.`);
  }
  if (unici(d.OCCASIONI, 'Occasioni della domenica')) for (const o of d.OCCASIONI) { serve(o.attivita in d.DOMENICA && premioValido(o.premio), `${o.nome}: controlla attività e premio.`); effettiValidi(o.effetti, o.nome); }
  if (serve(ATTIVITA.every(a => pieno(d.DOMENICA[a]?.testo) && pieno(d.DOMENICA[a]?.nota) && d.DOMENICA[a].esiti) && Object.keys(d.DOMENICA).length === ATTIVITA.length, 'Domenica: manca un’attività.')) for (const a of ATTIVITA) effettiValidi(d.DOMENICA[a].domani, d.DOMENICA[a].testo);
  for (const m of ['pancia', 'ospedale']) serve(pieno(d.INTOSSICAZIONI[m]?.titolo) && pieno(d.INTOSSICAZIONI[m]?.testo) && NOMI_SCENE.includes(d.INTOSSICAZIONI[m]?.scena), 'Intossicazioni: servono scena, titolo e testo.');
  serve(pieno(d.CAMBIO.titolo) && pieno(d.CAMBIO.testo), 'Primo freddo: servono titolo e testo.');
  const q = d.RADURA, entro = (k, da, a) => serve(Number.isInteger(q[k]) && q[k] >= da && q[k] <= a, `Posto segreto, ${k}: serve un numero intero fra ${da} e ${a}.`);
  entro('dal', 0, SABATI); entro('al', q.dal || 0, SABATI);
  serve(q.kg > 0 && q.kg <= 10 && q.kgRinuncia > 0 && q.kgRinuncia <= q.kg && ['kgAiuto', 'kgAiutoNemico'].every(k => q[k] >= 0 && q[k] <= q.kg), 'Posto segreto: i chili devono essere fra 0 e 10, e chi rinuncia o chiede aiuto non può guadagnarci.');
  serve(q.kgFungo > 0 && q.kgFungo <= 5 && numero(q.rep) && Array.isArray(q.pos) && q.pos.length === 2 && ['nome', 'motto', 'regola', 'finaleRisolto', 'finaleRinuncia'].every(k => pieno(q[k])), 'Posto segreto: controlla nome, testi, peso e reputazione.');
  for (const t of ['amico', 'neutro', 'nemico']) serve(['titolo', 'testo', 'nota', 'finale'].every(k => pieno(q[t]?.[k])), 'Posto segreto: servono titolo, testo, nota e finale per ogni umore della Pierina.');
  serve(['titolo', 'testo', 'cartina', 'bosco', 'domenica', 'sera'].every(k => pieno(d.MEMORIA[k])), 'Taccuino: servono tutti i testi.');
  const z = d.QUIZ;
  serve(Number.isInteger(z.dal) && Number.isInteger(z.al) && z.dal >= 0 && z.dal <= z.al && z.al <= SABATI && z.dal <= SABATI, `Quiz: i sabati devono essere numeri interi fra 0 e ${SABATI}, il primo non dopo il secondo.`);
  serve(numero(z.rep) && numero(z.repDifficile) && numero(z.repTre) && pieno(z.doppione) && pieno(z.finita), 'Quiz: controlla la reputazione e i testi al posto della dritta.');
  for (const [chi, c] of Object.entries(d.PERSONAGGI)) for (const m of MOMENTI_QUIZ) {
    const x = z.dritte?.[chi]?.[m];
    if (serve(pieno(x?.testo) && (x.segno || x.dritta || Object.keys(x.effetti ?? {}).length > 0), `Quiz, ${c.nome}: serve una dritta con il suo testo, all’andata e al ritorno.`)) effettiValidi(x.effetti, `Quiz, ${c.nome}`);
    serve(!x?.dritta || m === 'ritorno', `Quiz, ${c.nome}: la valle da provare si può dire solo al ritorno.`);
  }
  for (const [id, v] of Object.entries(d.VALLI)) {
    const x = z.incontri?.[id];
    serve(x && MOMENTI_QUIZ.includes(x.momento) && NOMI_SCENE.includes(x.scena) && ['titolo', 'testo', 'bene', 'male'].every(k => pieno(x[k])), `Quiz, ${v.nome}: servono momento, scena, titolo, racconto e i due finali.`);
    serve(Array.isArray(x?.chi) && x.chi.length === 3 && new Set(x.chi).size === 3 && x.chi.every(c => c in d.PERSONAGGI) && Array.isArray(x.passaggi) && x.passaggi.length === 3 && x.passaggi.every(pieno), `Quiz, ${v.nome}: servono tre personaggi diversi, ognuno con la sua frase.`);
  }
  if (unici(d.DOMANDE, 'Domande')) {
    for (const x of d.DOMANDE) serve(x.chi in d.PERSONAGGI && ['testo', 'giusta', 'spiegazione', 'fonte'].every(k => pieno(x[k])) && Array.isArray(x.sbagliate) && x.sbagliate.length === 2 && new Set([x.giusta, ...x.sbagliate]).size === 3 && x.sbagliate.every(pieno) && (x.valli === undefined || (Array.isArray(x.valli) && x.valli.every(v => v in d.VALLI))), `Domanda «${x.testo}»: servono chi la fa, tre risposte diverse, spiegazione e fonte.`);
    for (const x of d.DOMANDE) serve(x.curiosita === undefined || pieno(x.curiosita), `Domanda «${x.testo}»: la curiosità è vuota. Scrivila o toglila.`);
    for (const x of d.DOMANDE) serve(d.DOMANDE.find(y => y.testo === x.testo) === x, `La domanda «${x.testo}» c’è due volte.`);
    // la fonte nel gioco è un link: chi legge deve poter andare a controllare
    for (const x of d.DOMANDE) serve(/^https?:\/\/[^\s"<>]+\.[^\s"<>]+$/.test(x.fonte), `Domanda «${x.testo}»: la fonte dev’essere l’indirizzo di una pagina, con https:// davanti.`);
    for (const [chi, c] of Object.entries(d.PERSONAGGI)) for (const tosta of [false, true]) serve(d.DOMANDE.some(x => x.chi === chi && !!x.difficile === tosta), `${c.nome}: serve almeno una domanda ${tosta ? 'tosta' : 'normale'}.`);
  }
  for (const k of SPIEGATI) serve(pieno(d.AIUTI[k]?.titolo) && pieno(d.AIUTI[k]?.testo), `Spiegazione «${k}»: servono titolo e testo.`);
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
  // i nomi della classifica pubblica escono da questi elenchi: qualunque combinazione deve potersi leggere ad alta voce
  for (const k of ['funghi', 'caratteri', 'paesi']) {
    const l = d.CLASSIFICA[k];
    if (serve(Array.isArray(l) && l.length >= 2 && l.every(pieno) && new Set(l).size === l.length, `Classifica, ${k}: servono almeno due voci, tutte diverse.`)) for (const x of l) serve(x.length <= 24 && pulito(x), `Classifica: «${x}» non va bene in un nome.`);
  }
  serve(['titolo', 'invito', 'privacy'].every(k => pieno(d.CLASSIFICA[k])), 'Classifica: servono titolo, invito e testo sui dati.');
  if (unici(d.RIVALI, 'Rivali')) for (const r of d.RIVALI) {
    serve(r.strategia in STRATEGIE, `${r.nome}: modo di giocare sconosciuto.`);
    serve(r.giocate === undefined || (Number.isInteger(r.giocate) && r.giocate >= 1 && r.giocate <= 50), `${r.nome}: le stagioni giocate vanno da 1 a 50.`);
  }
  for (const [id, v] of Object.entries(d.VALLI)) {
    if (!serve(v.paese in d.PAESI && v.folla >= 0 && v.folla <= 1 && v.habitat > 0, `${v.nome ?? id}: valori non validi.`)) continue;
    for (const c of Object.values(d.GIOCATORI).flatMap(o => o.partenze ?? [])) for (const [ora, h] of Object.entries(PARTENZE)) for (const mese of MESI) serve(d.IMPREVISTI.some(i => !i.storia && adatto(i, { valle: id, paese: v.paese, arrivo: h + c.viaggio?.[id], mese, confine: oltreConfine(c, v.paese) })), `Nessun imprevisto possibile in ${v.nome}, da ${c.citta}, partenza ${ora}, mese ${mese}.`);
  }
  serve(Array.isArray(d.LUNE) && d.LUNE.length > 0, 'Serve almeno un detto sulla luna.');
  serve(Array.isArray(d.TITOLI) && d.TITOLI.length > 1 && d.TITOLI.every(([s], i) => numero(s) && (!i || s < d.TITOLI[i - 1][0])), 'I titoli finali devono avere soglie decrescenti.');
  for (const { scena } of Object.values(d.DOMENICA).flatMap(a => Object.values(a.esiti ?? {}))) serve(NOMI_SCENE.includes(scena), `Domenica: scena ${scena} sconosciuta.`);
  return errori;
}
