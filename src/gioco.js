import { PARAMETRI as P, GIOCATORI, VALLI, PAESI, GADGET, SPECIE, SEGNI, IMPREVISTI, PERSONAGGI, EVENTI, FONTI, LUOGHI, GUAI, SORPRESE, RITROVI, INFRAZIONI, COMMISSIONI, DOMENICA, OCCASIONI, LUNE, TITOLI, RADURA, QUIZ, DOMANDE } from './dati.js';

export const SABATI = 4;
const giorno = t => new Date(2027, 8, 11 + 7 * t); // da metà settembre
export const MESI = [...new Set(Array.from({ length: SABATI }, (_, t) => giorno(t).getMonth() + 1))];
// Parametri che sono probabilità o quote: da 0 a 1
export const QUOTE = ['secondo', 'locale', 'controlloInRegola', 'controlloInfrazione', 'controlloExtra', 'nascondi', 'chiacchiera', 'tossici', 'dueSegni', 'seguito', 'fuoriPosto', 'erroreOcchio', 'resaBuio', 'settimanaPiovosa', 'favonio', 'quotaTappa', 'rischioTappa', 'controlloTappa', 'sorpresa'];
export const PARTENZE = { notte: 4.5, alba: 6.25, giorno: 8.5 };
const decimo = x => Math.round(x * 10) / 10;
const traZeroEUno = x => Math.min(1, Math.max(0, x));

const cento = x => Math.round(x * 100), piuMeno = x => (x < 0 ? '−' : '+') + Math.abs(cento(x)) + '%';
// Cosa può fare un gadget, un personaggio o la domenica appena passata. 'per' moltiplica, 'piu' si somma alla probabilità, 'prob' è una probabilità, 'si' è acceso o spento.
// dice: [è un vantaggio, testo per il giocatore]. Il testo è sempre un nome, mai un verbo: le etichette si leggono in fila.
export const EFFETTI = {
  resa: { nome: 'Raccolto, moltiplicatore', tipo: 'per', dice: v => [v > 1, `Raccolto ${piuMeno(v - 1)}`] },
  controllo: { nome: 'Rischio di controllo, moltiplicatore', tipo: 'per', dice: v => [v < 1, `Controlli ${piuMeno(v - 1)}`] },
  fortuna: { nome: 'Peso dell’esito migliore, moltiplicatore', tipo: 'per', dice: v => [v > 1, `Fortuna ×${v} in risposte e sorprese`] },
  rischio: { nome: 'Guai nel bosco, moltiplicatore', tipo: 'per', dice: v => [v < 1, v === 2 ? 'Il doppio dei guai nel bosco' : `Guai nel bosco ${piuMeno(v - 1)}`] },
  fiuto: { nome: 'Sentiero più ricco in evidenza', tipo: 'si', dice: () => [true, 'Sentiero più ricco in evidenza'] },
  nascondi: { nome: 'Funghi nascosti ai controlli, punti in più', tipo: 'piu', dice: v => [v > 0, `Funghi nascosti ai controlli ${piuMeno(v)}`] },
  chiacchiera: { nome: 'Multe evitate a parole, punti in più', tipo: 'piu', dice: v => [v > 0, `Multe evitate a parole ${piuMeno(v)}`] },
  identifica: { nome: 'Funghi riconosciuti senza errori', tipo: 'prob', dice: v => [true, `${cento(v)} funghi riconosciuti su 100`] },
  riconosce: { nome: 'Pareri giusti sui funghi', tipo: 'prob', dice: v => [v > 0.5, `${cento(v)} pareri giusti su 100`] },
  pesa: { nome: 'Peso esatto', tipo: 'si', dice: () => [true, 'Peso esatto della gerla'] },
  luce: { nome: 'Raccolto pieno anche al buio', tipo: 'si', dice: () => [true, 'Raccolto pieno anche al buio'] },
  appunti: { nome: 'Segni conosciuti sempre in vista', tipo: 'si', dice: () => [true, 'Segni conosciuti sempre in vista'] },
  figuracce: { nome: 'Reputazione persa, moltiplicatore', tipo: 'per', dice: v => [v < 1, `Costo delle figuracce ${piuMeno(v - 1)}`] },
  anticipo: { nome: 'Ore di anticipo sulla strada', tipo: 'piu', dice: v => [v > 0, v === 0.5 ? 'Mezz’ora di anticipo' : `${Math.round(v * 60)} minuti di anticipo`] },
  patentino: { nome: 'Patentino già in tasca', tipo: 'si', dice: () => [true, 'Patentino per l’Italia già in tasca'] },
  controlliCH: { nome: 'Rischio di controllo in Svizzera, moltiplicatore', tipo: 'per', dice: v => [v < 1, `Controlli in Svizzera ${piuMeno(v - 1)}`] },
  sentieri: { nome: 'Sentieri in più sulla cartina', tipo: 'piu', dice: v => [v > 0, v === 1 ? 'Un sentiero in più ogni sabato' : `${v} sentieri in più ogni sabato`] },
  turista: { nome: 'Alibi da turista, infallibile in Italia', tipo: 'si', dice: () => [true, 'Alibi da turista, infallibile in Italia'] },
};
// Chi ti è amico ti aiuta, chi ce l'ha con te si fa sentire
export const tono = (p, chi) => p.storie[chi].legame > 0 ? 'amico' : 'nemico';
export const conEffetto = (p, chiave) => p.zaino.find(id => GADGET[id].effetti[chiave] !== undefined);
export function effetto(p, chiave) {
  const fonti = [GIOCATORI[p.giocatore]?.effetti ?? {}, ...p.zaino.map(id => GADGET[id].effetti), ...Object.keys(p.storie).filter(chi => p.storie[chi].legame).map(chi => PERSONAGGI[chi][tono(p, chi)].effetti ?? {}), p.oggi];
  const valori = fonti.map(e => e[chiave]).filter(v => v !== undefined);
  return {
    per: () => valori.reduce((a, b) => a * b, 1),
    piu: () => valori.reduce((a, b) => a + b, 0),
    prob: () => Math.max(0, ...valori),
    si: () => valori.some(Boolean),
  }[EFFETTI[chiave].tipo]();
}

// Aggiunge effetti a quelli che ci sono già: i moltiplicatori si moltiplicano, il resto si sostituisce
const somma = (dove, effetti = {}) => { for (const [k, v] of Object.entries(effetti)) dove[k] = EFFETTI[k].tipo === 'per' ? v * (dove[k] ?? 1) : v; return dove; };

// Cambia la reputazione e dice di quanto. A chi è conosciuto da tutti le figuracce costano di più: il mezzo punto si arrotonda a suo favore.
function reputa(p, rep = 0) {
  const vero = rep < 0 ? -Math.ceil(-rep * effetto(p, 'figuracce') - 0.5) : rep;
  p.rep += vero;
  return vero;
}

// Generatore con seme (mulberry32): stesso seme, stessa stagione per tutti
// stato: da dove era arrivato, per riprendere una partita lasciata a metà
export function creaCaso(seme, stato) {
  let a = 0;
  for (const c of seme) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) + 1 | 0;
  a = stato ?? a;
  const caso = () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  caso.stato = () => a;
  return caso;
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
      data: giorno(t),
      favonio,
      pioggia: Object.fromEntries(valli.map(([id]) => [id, [piogge[t][id], piogge[t + 1][id]]])),
      gradi: Object.fromEntries(valli.map(([id, v]) => [id, Math.round(23.5 - 0.0062 * v.quota - 2.25 * t + tra(-1.5, 1.5) + (favonio ? 3 : 0))])),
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
  // Quali segni sono cattivi quest'anno, e quale lo diventa col primo freddo
  const segni = Object.keys(SEGNI);
  stagione.segni = { cattivi: Array.from({ length: P.segniCattivi }, () => estrai(segni)), nuovo: estrai(segni) };
  // Col primo freddo il gioco indica due sospetti: quello nuovo e uno che resta buono, in ordine fisso per non tradirsi. Anche qui un generatore a parte.
  const innocente = segni[Math.floor(creaCaso(seme + '/freddo')() * segni.length)];
  stagione.segni.sospetti = Object.keys(SEGNI).filter(s => s === stagione.segni.nuovo || s === innocente);
  const incarichi = [...COMMISSIONI];
  stagione.commissioni = Array.from({ length: Math.min(3, incarichi.length) }, () => estrai(incarichi).id);
  let occasioni = [];
  sabati.forEach(s => { if (!occasioni.length) occasioni = [...OCCASIONI]; s.occasione = estrai(occasioni).id; });
  // La domenica non si può fare tutto: in che ordine si propongono le attività. Generatore a parte, così il resto della stagione non cambia.
  const turni = creaCaso(seme + '/domenica');
  sabati.forEach(s => { s.proposte = Object.keys(DOMENICA).map(id => [turni(), id]).sort(([a], [b]) => a - b).map(([, id]) => id); });
  // Il sabato del posto segreto, uno a stagione. Si estrae per ultimo, così il resto della stagione non cambia.
  stagione.radura = RADURA.dal ? RADURA.dal - 1 + Math.floor(caso() * (RADURA.al - RADURA.dal + 1)) : null;
  // Il quiz capita in un altro sabato. Ha un generatore suo, così il resto della stagione non cambia.
  const liberi = QUIZ.dal ? Array.from({ length: QUIZ.al - QUIZ.dal + 1 }, (_, i) => QUIZ.dal - 1 + i).filter(t => t !== stagione.radura) : [];
  stagione.quiz = liberi[Math.floor(creaCaso(seme + '/quando')() * liberi.length)] ?? null;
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
// storie: a che punto sei con ogni personaggio. oggi: gli effetti della settimana prima, dritte: le valli consigliate, promesse: le dritte per la prossima uscita.
// taccuino: i segni che hai scoperto. Il giocatore li vede sempre solo se il taccuino ce l'ha nello zaino.
// giocatore: uno di GIOCATORI. La stagione è la stessa per tutti, cambiano le commissioni, i franchi e gli effetti.
// Da dove parte quest'anno: una delle sue città, sempre la stessa per lo stesso seme
const partenzaDi = (seme, giocatore) => {
  const { partenze } = GIOCATORI[giocatore] ?? Object.values(GIOCATORI)[0];
  return partenze[giocatore ? Math.floor(creaCaso(`${seme}/partenza/${giocatore}`)() * partenze.length) : 0];
};
export function nuovaPartita(seme, chi = '', giocatore = null) {
  const stagione = creaStagione(seme);
  if (giocatore) stagione.commissioni = commissioniPer(seme, giocatore);
  return {
    seme, stagione, giocatore, partenza: partenzaDi(seme, giocatore), caso: creaCaso(seme + '/partita' + chi),
    turno: 0, kg: 0, franchi: GIOCATORI[giocatore]?.budget ?? P.budget, rep: 0, gadget: [], zaino: [], storie: {}, oggi: {},
    taccuino: Object.fromEntries(stagione.segni.cattivi.slice(0, P.segniNoti).map(s => [s, 'cattivo'])), commissione: null,
    battuto: {}, dritte: [], visti: [], promesse: { effetti: {}, dritta: false }, radura: stagione.radura, quiz: stagione.quiz, serata: null, convalescenza: false, verbali: 0, diario: [], uscita: null,
  };
}

// ---- Commissione ----
// Cosa può chiedere una commissione: come si conta e in che unità
const inDiario = (p, f) => p.diario.reduce((s, d) => s + f(d), 0), diversi = lista => new Set(lista).size;
export const TRAGUARDI = {
  kg: { nome: 'Chili in totale', unita: 'kg', conta: p => decimo(inDiario(p, d => d.kg)) },
  gerla: { nome: 'Chili in un solo sabato', unita: 'kg', conta: p => Math.max(0, ...p.diario.map(d => d.kg)) },
  specie: { nome: 'Funghi di una specie', unita: 'pezzi', conta: (p, c) => inDiario(p, d => d.specie?.[c.quale] ?? 0) },
  valli: { nome: 'Valli diverse', unita: 'valli', conta: p => diversi(p.diario.filter(d => d.valle).map(d => d.valle)) },
  luoghi: { nome: 'Posti diversi nel bosco', unita: 'posti', conta: p => diversi(p.diario.flatMap(d => d.luoghi ?? [])) },
  segni: { nome: 'Segni cattivi scoperti', unita: 'segni', conta: p => Object.values(p.taccuino).filter(x => x === 'cattivo').length },
  puliti: { nome: 'Sabati senza verbali, incidenti e ospedali', unita: 'sabati', conta: p => p.diario.filter(d => !d.salta && !d.sequestro && !d.incidente).length },
  franchi: { nome: 'Franchi da parte', unita: 'franchi', conta: p => Math.max(0, p.franchi) },
  rep: { nome: 'Reputazione', unita: 'punti', conta: p => Math.max(0, p.rep) },
};
// Due commissioni sono proprie del personaggio, la terza la può ricevere chiunque. Se si può, chiedono tre cose diverse.
// L'estrazione è la stessa per tutti e va per tipo: fra un personaggio e l'altro cambia la storia, non la difficoltà.
export function commissioniPer(seme, giocatore) {
  const caso = creaCaso(`${seme}/commissioni`), prese = [], perTipo = [...COMMISSIONI].sort((a, b) => a.tipo < b.tipo ? -1 : a.tipo > b.tipo ? 1 : 0);
  for (const chi of [giocatore, giocatore, undefined]) {
    const libere = perTipo.filter(c => c.chi === chi && !prese.includes(c)), diverse = libere.filter(c => !prese.some(x => x.tipo === c.tipo)), fra = diverse.length ? diverse : libere;
    prese.push(fra[Math.floor(caso() * fra.length)]);
  }
  return prese.map(c => c.id);
}
export const accetta = (p, id) => { p.commissione = { ...COMMISSIONI.find(c => c.id === id), esito: null }; };
export const avanzamento = p => TRAGUARDI[p.commissione.tipo].conta(p, p.commissione);
// Si controlla a fine settimana: compiuta, mancata o ancora aperta
function verificaCommissione(p) {
  const c = p.commissione;
  if (!c || c.esito) return null;
  if (avanzamento(p) >= c.quanto) {
    c.esito = 'compiuta';
    reputa(p, c.premio.rep);
    p.franchi += c.premio.franchi ?? 0;
  } else if (p.diario.length >= (c.entro ?? SABATI)) {
    c.esito = 'mancata';
    c.persa = reputa(p, -P.repMancata);
  }
  return c.esito;
}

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
  esperti: { nome: 'Esperti sul posto', neutro: false, dice: () => [true, 'Funghi riconosciuti sul posto'] },
};
export const eventoIn = (p, valle) => EVENTI.find(e => e.id === p.stagione.sabati[p.turno].eventi[valle]);
const daEvento = (e, chiave) => e?.effetti[chiave] ?? EFFETTI_EVENTO[chiave].neutro;

export function arrivo(p, id, ora, patentino) {
  const { paese } = VALLI[id], alle = PARTENZE[ora] + p.partenza.viaggio[id] + (patentino && !effetto(p, 'patentino') ? P.orePatentino : 0) + daEvento(eventoIn(p, id), 'ritardo');
  // Chi va forte arriva prima, ma non prima che sia permesso e ci si veda: in quel caso aspetta in macchina
  const presto = alle - effetto(p, 'anticipo'), soglia = paese === 'TI' ? 7 : P.luceDalle;
  return alle >= soglia ? Math.max(soglia, presto) : presto;
}
export const alBuio = (p, ore) => ore < P.luceDalle && !effetto(p, 'luce');

// Quanta parte del bosco si sono già presi gli altri, da 0 a 1: dipende da quanta gente ci va e da quando arrivi
export const concorrenza = (p, id, alle) => Math.min(1, VALLI[id].folla * daEvento(eventoIn(p, id), 'folla')) * Math.min(0.9, Math.max(0.1, (alle - 5) / 6));
// Cosa comporta partire a una certa ora, prima di farlo
export function conseguenze(p, id, ora, patentino) {
  const alle = arrivo(p, id, ora, patentino);
  return { alle, buio: alBuio(p, alle), vietato: VALLI[id].paese === 'TI' && alle < 7, presi: concorrenza(p, id, alle) };
}

export function parti(p, { valle, ora, patentino: chiesto = false }) {
  const { paese } = VALLI[valle], suo = paese === 'IT' && effetto(p, 'patentino'), patentino = chiesto || suo;
  const alle = arrivo(p, valle, ora, patentino), evento = eventoIn(p, valle);
  const buio = alBuio(p, alle);
  p.uscita = {
    valle, ora, paese, patentino, buio, evento, arrivo: alle,
    bosco: abbondanza(p.stagione, p.turno, valle, p.battuto),
    concorrenza: concorrenza(p, valle, alle),
    resa: effetto(p, 'resa') * daEvento(evento, 'resa') * (buio ? P.resaBuio : 1), kg: 0, prato: [], gerla: [], sequestro: false,
    pesato: effetto(p, 'pesa'), occhio: 1 + (p.caso() * 2 - 1) * P.erroreOcchio,
    tappe: 0, luoghi: [], proposte: null, finito: false, incidente: false,
  };
  const u = p.uscita;
  u.resto = u.bosco.kg * (1 - u.concorrenza) * (0.85 + 0.3 * p.caso());
  u.imprevisti = [pescaImprevisto(p)];
  const altro = p.caso() < P.secondo && secondoImprevisto(p, u.imprevisti[0]);
  if (altro) u.imprevisti.push(altro);
  u.dopoTappa = 1 + Math.floor(p.caso() * 2);
  if (patentino && !suo) p.franchi -= P.costoPatentino;
  reputa(p, daEvento(evento, 'rep'));
  p.franchi += daEvento(evento, 'franchi');
  p.battuto[valle] = p.turno;
  p.dritte = [];
}

// ---- Imprevisti ----
// confine: capita solo a chi per tornare a casa passa la dogana. valli: capita solo lì.
export const oltreConfine = (partenza, paese) => (partenza.paese === 'IT') !== (paese === 'IT');
export const adatto = ({ quando: q }, { valle, paese, arrivo, mese, confine }) =>
  (!q.confine || confine) && (!q.valli || q.valli.includes(valle)) && (!q.paesi || q.paesi.includes(paese)) && (!q.mesi || q.mesi.includes(mese)) && arrivo >= (q.dalle ?? 0) && arrivo < (q.prima ?? 24);

// Le storie vanno avanti una puntata alla volta, e cambiano se il personaggio ti è amico oppure no
const inStoria = (p, { storia, puntata, tono: serve }) => {
  if (!storia) return true;
  const s = p.storie[storia];
  return puntata === (s?.puntata ?? 0) + 1 && (!s || s.turno < p.turno) && (!serve || serve === tono(p, storia));
};
// Quelli di una valle sola uscirebbero quasi mai: quando ce n'è uno, ogni tanto passa davanti agli altri
const pescaLocale = (p, lista) => { const qui = lista.filter(i => i.quando.valli); return pesca(p, qui.length && p.caso() < P.locale ? qui : lista); };
export function pescaImprevisto(p) {
  const { valle, paese, arrivo } = p.uscita, mese = p.stagione.sabati[p.turno].data.getMonth() + 1;
  const confine = oltreConfine(p.partenza, paese), possibili = IMPREVISTI.filter(i => adatto(i, { valle, paese, arrivo, mese, confine }) && inStoria(p, i));
  const nuovi = possibili.filter(i => !p.visti.includes(i.id));
  const adatti = nuovi.length ? nuovi : possibili; // finiti quelli nuovi, si ripetono
  const subito = adatti.find(i => i.subito), seguiti = adatti.filter(i => i.puntata > 1), inizi = adatti.filter(i => i.puntata === 1), altri = adatti.filter(i => !(i.puntata > 1));
  if (subito) return subito;
  // una storia comincia appena può, così c'è il tempo di finirla
  if (!Object.keys(p.storie).length && inizi.length) return pesca(p, inizi);
  return seguiti.length && (!altri.length || p.caso() < P.seguito) ? pesca(p, seguiti) : pescaLocale(p, altri);
}
// La stagione è corta: certi sabati capita anche un secondo imprevisto, mai di una storia e mai nello stesso momento del primo
export function secondoImprevisto(p, primo) {
  const { valle, paese, arrivo } = p.uscita, mese = p.stagione.sabati[p.turno].data.getMonth() + 1;
  const l = IMPREVISTI.filter(i => !i.storia && !i.subito && i.momento !== primo.momento && !p.visti.includes(i.id) && adatto(i, { valle, paese, arrivo, mese, confine: oltreConfine(p.partenza, paese) }));
  return l.length ? pescaLocale(p, l) : null;
}
// Ogni imprevisto ha il suo momento: per strada, nel bosco (dopo la prima o la seconda tappa) o al ritorno
export const MOMENTI = { strada: 'Per strada', bosco: 'Nel bosco', ritorno: 'Al ritorno' };
export function imprevistoOra(p, momento) {
  const u = p.uscita, i = u.imprevisti.find(x => x.momento === momento);
  if (!i || (momento === 'bosco' && u.tappe < u.dopoTappa) || (momento === 'ritorno' && !u.kg)) return null;
  u.imprevisti = u.imprevisti.filter(x => x !== i);
  u.storia = i.storia;
  if (i.storia) p.storie[i.storia] = { legame: p.storie[i.storia]?.legame ?? 0, puntata: i.puntata, turno: p.turno };
  p.visti.push(i.id);
  return i;
}

// Quanto vale un esito, in punti. Un raccolto medio vale circa 2 kg. resa: il bosco che resta. gerla: i funghi già presi.
export const valore = e => ((e.resa ?? 1) - 1 + (e.gerla ?? 1) - 1) * 2 * P.puntiKg + (e.rep ?? 0) * P.puntiRep + (e.franchi ?? 0) + (e.dritta ? 60 : 0) + (e.segno ? 60 : 0) + (e.legame ?? 0) * 40;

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
  const i = probabilita(scelta, effetto(p, 'fortuna')).findIndex(x => (r -= x) < 0), scritto = scelta.esiti.at(i), rep = reputa(p, scritto.rep);
  const esito = rep === (scritto.rep ?? 0) ? scritto : { ...scritto, rep };
  p.franchi += esito.franchi ?? 0;
  p.uscita.resa *= esito.resa ?? 1;
  if (esito.gerla !== undefined) alleggerisci(p.uscita, p.uscita.kg * esito.gerla);
  if (esito.legame && p.uscita.storia) p.storie[p.uscita.storia].legame += esito.legame;
  p.uscita.scoperto = esito.segno ? insegna(p) : null;
  if (esito.dritta) dritta(p, 1);
  return esito;
}

// ---- Il bosco a tappe ----
// A ogni tappa si sceglie fra due sentieri (la Panda ne trova uno in più), oppure si torna. La prima è sicura, poi il rischio cresce.
export const CONDIZIONI = {
  asciutto: { nome: 'terreno asciutto', vale: b => b.mm < 35 },
  bagnato: { nome: 'terreno bagnato', vale: b => b.mm >= 50 },
  freddo: { nome: 'freddo', vale: b => b.gradi < 12 },
  caldo: { nome: 'caldo', vale: b => b.gradi > 16 },
};
// La nuvola sulla cartina: piccola se il terreno è umido, grande se è bagnato, nessuna se è asciutto. È lo stesso terreno che si trova nel bosco.
export function nuvola(p, id) {
  const b = abbondanza(p.stagione, p.turno, id);
  return CONDIZIONI.asciutto.vale(b) ? null : CONDIZIONI.bagnato.vale(b) ? 'grande' : 'piccola';
}
// true: è il suo momento. false: è il momento sbagliato. null: il posto va bene sempre.
export const affine = (p, id) => LUOGHI[id].ama ? CONDIZIONI[LUOGHI[id].ama].vale(p.uscita.bosco) : null;
const adattezza = (p, id) => ({ true: P.affinita, false: P.fuoriPosto })[affine(p, id)] ?? 1;

export function proposte(p) {
  const u = p.uscita;
  if (!u.proposte) {
    const liberi = Object.keys(LUOGHI).filter(id => !u.luoghi.includes(id));
    u.proposte = Array.from({ length: 2 + effetto(p, 'sentieri') }, () => liberi.splice(Math.floor(p.caso() * liberi.length), 1)[0]).filter(Boolean);
  }
  return u.proposte;
}
export const rischioTappa = (p, id) => p.uscita.tappe ? traZeroEUno((P.rischioTappa * p.uscita.tappe + LUOGHI[id].rischio) * effetto(p, 'rischio') * daEvento(p.uscita.evento, 'rischio')) : 0;
export const raccoltoAtteso = (p, id) => p.uscita.resto * P.quotaTappa * LUOGHI[id].resa * adattezza(p, id) * p.uscita.resa;
export const salvato = (p, guaio) => !!guaio.salva && p.zaino.includes(guaio.salva);
// Quanto conviene la prossima tappa, in kg: quello che trovi meno quello che rischi di perdere
export function guadagnoAtteso(p, id) {
  const perdita = GUAI.reduce((s, x) => s + (salvato(p, x) ? 0 : p.uscita.kg * x.perdi + raccoltoAtteso(p, id)), 0) / GUAI.length;
  return raccoltoAtteso(p, id) - rischioTappa(p, id) * perdita;
}
export const fiutato = p => effetto(p, 'fiuto') ? proposte(p).reduce((a, b) => raccoltoAtteso(p, b) > raccoltoAtteso(p, a) ? b : a) : null;

// A occhio: mezzo chilo in più o in meno cambia tutto davanti al controllore
export const stima = u => u.pesato ? u.kg : Math.round(u.kg * u.occhio * 2) / 2;

export function avanza(p, id) {
  const u = p.uscita, r = { luogo: id, kg: 0 }, atteso = raccoltoAtteso(p, id), sfortuna = p.caso() < rischioTappa(p, id);
  u.tappe++;
  u.luoghi.push(id);
  u.proposte = null;
  u.prato = [];
  if (sfortuna) {
    r.guaio = GUAI[Math.floor(p.caso() * GUAI.length)];
    r.salvo = salvato(p, r.guaio);
    if (!r.salvo) {
      r.perso = decimo(u.kg * r.guaio.perdi);
      alleggerisci(u, u.kg - r.perso);
      u.finito = u.incidente = true;
      return r;
    }
  }
  r.kg = decimo(atteso * (0.6 + 0.8 * p.caso()));
  r.testo = pesca(p, RITROVI[r.kg < 0.2 ? 'niente' : r.kg < 0.6 ? 'pochi' : r.kg < 1.2 ? 'bene' : 'tanti']);
  u.resto *= 1 - P.quotaTappa;
  r.funghi = u.prato = spuntano(p, id, r.kg);
  if (p.caso() < P.sorpresa * effetto(p, 'fortuna')) {
    r.sorpresa = pesca(p, SORPRESE);
    u.kg = decimo(u.kg + (r.sorpresa.kg ?? 0));
    reputa(p, r.sorpresa.rep);
    p.franchi += r.sorpresa.franchi ?? 0;
  }
  if (u.tappe >= P.tappeMassime) u.finito = true;
  return r;
}
const pesca = (p, lista) => lista[Math.floor(p.caso() * lista.length)];

// ---- Funghi da riconoscere ----
// Un fungo è cattivo se ha almeno un segno cattivo. Quali lo sono cambia a ogni stagione, e uno si aggiunge col primo freddo.
export const primoFreddo = p => P.cambioSegni > 1 && p.turno + 1 >= P.cambioSegni;
export const segniCattivi = p => primoFreddo(p) ? [...p.stagione.segni.cattivi, p.stagione.segni.nuovo] : p.stagione.segni.cattivi;
// I due segni indicati dal primo freddo, finché non si scopre qual è quello cattivo
export const sospetti = p => primoFreddo(p) ? p.stagione.segni.sospetti.filter(s => !p.taccuino[s]) : [];
// Scoperto un sospetto, si capisce anche l'altro
const impara = (p, segno) => { const dubbi = sospetti(p); for (const s of dubbi.includes(segno) ? dubbi : [segno]) p.taccuino[s] = segniCattivi(p).includes(s) ? 'cattivo' : 'buono'; };
// Chi ne sa ti insegna un segno nuovo, meglio se cattivo
export function insegna(p) {
  const ignoti = Object.keys(SEGNI).filter(s => !p.taccuino[s]), cattivi = ignoti.filter(s => segniCattivi(p).includes(s)), segno = pesca(p, cattivi.length ? cattivi : ignoti) ?? null;
  if (segno) impara(p, segno);
  return segno;
}
// Da un fungo sicuramente buono impari che i suoi segni sono buoni; da uno cattivo solo se il colpevole può essere uno
function deduci(p, { segni, cattivo }) {
  const colpevoli = segni.filter(s => p.taccuino[s] !== 'buono');
  if (!cattivo) segni.forEach(s => impara(p, s)); else if (colpevoli.length === 1) impara(p, colpevoli[0]);
}
export const nonNoti = (p, fungo) => !fungo.segni.some(s => p.taccuino[s] === 'cattivo') && fungo.segni.some(s => !p.taccuino[s]);

function spuntano(p, id, kg) {
  if (kg < 0.2) return [];
  const qui = Object.keys(SPECIE).filter(s => SPECIE[s].dove.includes(id)), cattivi = segniCattivi(p), ordine = Object.keys(SEGNI), buoni = ordine.filter(s => !cattivi.includes(s));
  const esperti = daEvento(p.uscita.evento, 'esperti'), libro = effetto(p, 'identifica'), app = effetto(p, 'riconosce');
  const funghi = Array.from({ length: Math.min(5, Math.max(2, Math.round(kg / 0.3))) }, () => {
    const specie = pesca(p, qui), cattivo = p.caso() < P.tossici, segni = [pesca(p, cattivo ? cattivi : buoni)];
    // il secondo segno sta in un altro punto del fungo, così nel disegno si vedono tutti e due
    const altrove = buoni.filter(s => SEGNI[s].zona !== SEGNI[segni[0]].zona);
    if (p.caso() < P.dueSegni && altrove.length) segni.push(pesca(p, altrove));
    const f = { specie, cattivo, segni: ordine.filter(s => segni.includes(s)), peso: SPECIE[specie].peso * (0.75 + p.caso() / 2) };
    if (esperti || p.caso() < libro) f.parere = { chi: esperti ? 'esperti' : 'libro', cattivo, certo: true };
    else if (app) f.parere = { chi: 'app', cattivo: p.caso() < app ? cattivo : !cattivo, sicurezza: 90 + Math.floor(p.caso() * 10) };
    return f;
  });
  const totale = funghi.reduce((s, f) => s + f.peso, 0);
  funghi.forEach(f => { f.kg = kg * f.peso / totale; if (f.parere?.certo) deduci(p, f); });
  return funghi;
}
// quali: posizioni dei funghi da mettere nella gerla. Gli altri restano lì.
export function raccogli(p, quali) {
  const u = p.uscita, presi = u.prato.filter((_, i) => quali.includes(i));
  u.gerla.push(...presi);
  u.kg = decimo(u.kg + presi.reduce((s, f) => s + f.kg, 0));
  u.prato = [];
  return presi;
}
// Quando la gerla si alleggerisce, cadono gli ultimi funghi messi dentro
function alleggerisci(u, kg) {
  const prima = u.kg;
  u.kg = decimo(Math.max(0, kg));
  if (u.kg < prima) u.gerla = u.gerla.slice(0, Math.round(u.gerla.length * u.kg / prima));
}

// Con il bilancino lo sai, senza lo sospetti
export const sembraTroppo = u => u.pesato ? u.kg > PAESI[u.paese].limite : stima(u) >= PAESI[u.paese].limite;

export function lasciaEccesso(p) {
  const { limite } = PAESI[p.uscita.paese];
  // senza bilancino ti fermi «più o meno» al limite: di solito sotto, a volte sopra
  const soglia = p.uscita.pesato ? limite : decimo(limite * (1 + (p.caso() * 1.6 - 1) * P.erroreOcchio));
  alleggerisci(p.uscita, Math.min(p.uscita.kg, soglia));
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
  return traZeroEUno((n ? P.controlloInfrazione + P.controlloExtra * (n - 1) : P.controlloInRegola) * effetto(p, 'controllo') * (p.uscita.paese === 'IT' ? 1 : effetto(p, 'controlliCH')) * daEvento(p.uscita.evento, 'controllo') + giro);
}
export const arrivaControllo = p => p.caso() < rischioControllo(p);
export const riuscita = (p, mossa) => mossa === 'dichiara' ? 0 : mossa === 'chiacchiera' && p.uscita?.paese === 'IT' && effetto(p, 'turista') ? 1 : traZeroEUno(P[mossa] + effetto(p, mossa));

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
  const rep = reputa(p, { dichiara: 0, chiacchiera: -2, nascondi: -5 }[mossa]);
  p.franchi -= multa;
  u.sequestro = true;
  if (mossa === 'nascondi' || colpe.some(c => INFRAZIONI[c].tutto)) alleggerisci(u, 0); else alleggerisci(u, Math.min(u.kg, PAESI[u.paese].limite));
  return { esito: 'multa', franchi: -multa, rep, recidivo };
}

export function portaACasa(p) {
  p.kg = decimo(p.kg + p.uscita.kg);
}

// ---- Domenica ----
// Quello che si può fare oggi: poche proposte, diverse ogni domenica. Le attività senza sabato dopo non servono l'ultima domenica.
// Controllo e grotto ci sono sempre, poi l'attività di cui parla l'occasione, e il ristorante per chi deve mettere da parte dei soldi.
export function attivitaPossibili(p) {
  const ultimo = p.turno === SABATI - 1, si = {
    controllo: p.uscita.gerla.length > 0, risotto: p.kg >= P.kgRisotto, grotto: true, vendi: p.kg >= 1 && !ultimo,
    sopralluogo: !ultimo, riposo: !ultimo, visita: Object.keys(p.storie).length > 0 && p.kg >= P.kgVisita,
  };
  const soldi = p.commissione?.tipo === 'franchi' && !p.commissione.esito, prima = ['controllo', 'grotto', occasione(p)?.attivita, soldi && 'vendi'];
  const proposte = [...new Set([...prima, ...p.stagione.sabati[p.turno].proposte])].filter(id => si[id]).slice(0, P.opzioniDomenica);
  return Object.keys(DOMENICA).filter(id => proposte.includes(id));
}
export const occasione = p => OCCASIONI.find(o => o.id === p.stagione.sabati[p.turno].occasione);
const dritta = (p, quante) => { p.dritte = classifica(p.stagione, Math.min(p.turno + 1, SABATI - 1), p.battuto).slice(0, quante).sort(); };

// I funghi cattivi si scoprono sempre: al controllo, oppure a cena. chi: il personaggio da visitare.
export function domenica(p, attivita, chi) {
  const u = p.uscita, prima = p.kg, cattivi = u.gerla.filter(f => f.cattivo), segni = [...new Set(u.gerla.flatMap(f => f.segni))];
  const f = { attivita, cattivi: cattivi.length, rep: 0, franchi: 0, danno: 0, conto: 0, scoperti: [], malanno: null };
  const scopri = segno => { if (segno && !p.taccuino[segno]) { impara(p, segno); f.scoperti.push(segno); } }, lezione = () => { const s = insegna(p); if (s) f.scoperti.push(s); };
  const tolti = decimo(Math.min(u.kg, cattivi.reduce((s, x) => s + x.kg, 0)));
  f.kgCattivi = tolti;
  p.kg = decimo(p.kg - tolti);
  if (attivita === 'controllo') {
    // prima i segni cattivi che hai nella gerla, poi gli altri, poi quelli che non hai ancora incontrato
    const cattivo = s => segniCattivi(p).includes(s), daSpiegare = segni.sort((a, b) => cattivo(b) - cattivo(a));
    for (let i = 0; i < P.lezione; i++) { const s = daSpiegare.find(x => !p.taccuino[x]); if (s) scopri(s); else lezione(); }
  } else if (cattivi.length) {
    f.malanno = attivita === 'risotto' || cattivi.length >= P.cattiviOspedale ? 'ospedale' : 'pancia';
    f.colpevole = cattivi[0].segni.find(s => segniCattivi(p).includes(s));
    scopri(f.colpevole);
    f.danno = f.malanno === 'ospedale' ? P.repOspedale : P.repPancia;
    p.convalescenza = f.malanno === 'ospedale';
    if (p.convalescenza) f.conto = P.franchigia;
  } else segni.forEach(scopri); // tutto digerito: erano buoni

  p.oggi = { ...DOMENICA[attivita].domani };
  if (attivita === 'risotto') { p.kg = decimo(Math.max(0, p.kg - P.kgRisotto)); if (!f.malanno) f.rep += P.repRisotto; }
  if (attivita === 'grotto') { f.rep += P.repGrotto; f.franchi -= P.costoGrotto; }
  if (attivita === 'vendi') { p.kg = decimo(Math.max(0, p.kg - 1)); f.franchi += P.prezzoKg; }
  if (attivita === 'sopralluogo') { dritta(p, 2); f.dritta = true; }
  if (attivita === 'visita') {
    const v = PERSONAGGI[chi].visita;
    p.kg = decimo(Math.max(0, p.kg - P.kgVisita));
    p.storie[chi].legame += 2;
    f.chi = chi;
    f.rep += v.rep ?? 0;
    f.franchi += v.franchi ?? 0;
    if (v.segno) lezione();
    if (v.dritta) { dritta(p, 1); f.dritta = true; }
  }
  const o = occasione(p);
  if (o?.attivita === attivita && !f.malanno) {
    f.occasione = o;
    f.rep += o.premio.rep ?? 0;
    f.franchi += o.premio.franchi ?? 0;
    for (let i = 0; i < (o.premio.segni ?? 0); i++) lezione();
    somma(p.oggi, o.effetti);
  }
  reputa(p, f.rep);
  f.danno = -reputa(p, -f.danno);
  p.franchi += f.franchi - f.conto;
  f.kg = decimo(p.kg - prima + tolti);
  const specie = {};
  u.gerla.filter(x => !x.cattivo).forEach(x => { specie[x.specie] = (specie[x.specie] ?? 0) + 1; });
  p.diario.push({ valle: u.valle, radura: u.radura, kg: decimo(u.kg - tolti), luoghi: u.luoghi, specie, sequestro: u.sequestro, incidente: u.incidente });
  f.commissione = verificaCommissione(p);
  return f;
}

// Restituisce false a stagione finita. Un'intossicazione brucia il sabato successivo.
export function prossimoSabato(p) {
  const prima = primoFreddo(p);
  p.uscita = null;
  p.turno++;
  // col primo freddo i due sospetti sono da riscoprire, gli altri segni restano come li conosci
  p.cambio = !prima && primoFreddo(p) && p.turno < SABATI;
  if (p.cambio) p.stagione.segni.sospetti.forEach(s => delete p.taccuino[s]);
  // le dritte promesse aspettano la prima uscita vera: in ospedale e al posto segreto non servirebbero
  if (p.turno < SABATI && !p.convalescenza && p.radura !== p.turno) {
    somma(p.oggi, p.promesse.effetti);
    if (p.promesse.dritta) p.dritte = [...new Set([...p.dritte, classifica(p.stagione, p.turno, p.battuto)[0]])].sort();
    p.promesse = { effetti: {}, dritta: false };
  }
  return p.turno < SABATI;
}
export function saltaSabato(p) {
  p.convalescenza = false;
  // dall'ospedale al posto segreto non ci si va: ti aspetta il sabato dopo
  if (p.radura === p.turno) p.radura++;
  if (p.quiz === p.turno) p.quiz++;
  if (p.quiz !== null && p.quiz === p.radura) p.quiz++;
  p.oggi = {};
  p.diario.push({ salta: true, kg: 0 });
  verificaCommissione(p);
  return prossimoSabato(p);
}

// ---- Il quiz ----
// Una volta a stagione, all'andata o al ritorno: tre domande in fila. Dove, perché e da chi dipende dalla valle scelta.
// Ogni risposta giusta vale la dritta di chi l'ha fatta: all'andata per oggi, al ritorno per la prossima uscita. Sbagliare non costa niente.
// Una domanda su tre è tosta, non si sa quale: vale anche un po' di reputazione.
export const quizOra = (p, momento) => p.quiz === p.turno && !!p.uscita.valle && QUIZ.incontri[p.uscita.valle].momento === momento;
const mescola = (lista, caso) => lista.map(x => [caso(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

// Ogni personaggio ha i suoi mazzi di domande, mescolati una volta per settimana. La partita numero n prende l'n-esima carta: uguale per tutti, e quasi mai già vista. Qualcuna può tornare, perché quella della valle passa davanti alle altre.
export function apriQuiz(p) {
  const { valle } = p.uscita, incontro = QUIZ.incontri[valle], caso = creaCaso(p.seme + '/quiz'), tosta = Math.floor(caso() * incontro.chi.length);
  const [, serie, numero] = /^(.*)\/(\d+)$/.exec(p.seme) ?? [, p.seme, 1];
  let diQui = false; // una domanda, se si può, è della valle in cui sei
  const domande = incontro.chi.map((chi, n) => {
    const difficile = n === tosta, mazzo = mescola(DOMANDE.filter(d => d.chi === chi && !!d.difficile === difficile), creaCaso(`${serie}/mazzo/${chi}/${difficile}`));
    const locali = diQui ? [] : mazzo.filter(d => d.valli?.includes(valle)), fila = [...locali, ...mazzo.filter(d => !locali.includes(d))];
    const d = fila[(numero - 1) % fila.length];
    diQui ||= locali.includes(d);
    return { ...d, risposte: mescola([d.giusta, ...d.sbagliate], caso) };
  });
  // prende il posto dell'imprevisto che sarebbe capitato adesso, ma le storie vanno avanti lo stesso
  p.uscita.imprevisti = p.uscita.imprevisti.filter(i => i.momento !== incontro.momento || i.storia);
  p.quiz = null;
  return p.serata = { valle, momento: incontro.momento, domande, giuste: 0 };
}
export function rispondi(p, n, risposta) {
  const { domande, momento } = p.serata, { chi, giusta, difficile } = domande[n], esito = { giusta: risposta === giusta, rep: 0, scoperti: [], effetti: {}, dritta: false };
  if (!esito.giusta) return esito;
  p.serata.giuste++;
  if (difficile) esito.rep += QUIZ.repDifficile;
  if (p.serata.giuste === domande.length) esito.rep += QUIZ.repTre;
  const dono = QUIZ.dritte[chi][momento], oggi = momento === 'strada';
  if (dono.segno) { const s = insegna(p); if (s) esito.scoperti.push(s); }
  if (oggi || p.turno + 1 < SABATI) {
    if (dono.dritta) p.promesse.dritta = esito.dritta = true;
    // quello che hai già nello zaino non serve due volte
    esito.effetti = Object.fromEntries(Object.entries(dono.effetti ?? {}).filter(([k]) => !(oggi && EFFETTI[k].tipo === 'si' && effetto(p, k))));
    somma(oggi ? p.oggi : p.promesse.effetti, esito.effetti);
    if (oggi && esito.effetti.pesa) p.uscita.pesato = true;
  }
  esito.doppione = !esito.scoperti.length && !esito.dritta && !Object.keys(esito.effetti).length;
  if (esito.doppione) esito.rep += QUIZ.rep;
  p.rep += esito.rep;
  return esito;
}

export const punti = p => Math.round(p.kg * P.puntiKg + p.rep * P.puntiRep + p.franchi);
export const titolo = p => TITOLI.find(([soglia]) => punti(p) >= soglia) ?? TITOLI.at(-1);
