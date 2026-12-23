import { GIOCATORI, VALLI, PAESI, CONTROLLO, MOSSE, INFRAZIONI, DOMENICA, INTOSSICAZIONI, CAMBIO, COMMISSIONI, GADGET, SPECIE, SEGNI, PERSONAGGI, IMPREVISTI, FONTI, LUOGHI, PARAMETRI, RADURA, QUIZ, MEMORIA, CLASSIFICA } from './dati.js';
import * as g from './gioco.js';
import { rivali, classificaGrotto } from './simula.js';
import { leggiRecord, registra, salvaRecord, serie, eSfida, ricordaDomande } from './record.js';
import { scena, cartina, posizione, icona, fungo, primoPiano } from './disegni.js';
import { aperta, umore, entra as entraInRadura, esci } from './radura.js';
import { apriRadura, titoloFine } from './radura-vista.js';
import { aiuto, dettagli, chiudi } from './aiuti.js';
import { num, orario, riempi } from './formati.js';
import { io, SESSI, impersona, declina } from './chi.js';
import { cercaNovita } from './novita.js';
import { SERVER, ricorda, invia } from './classifica.js';
import { schermata, riquadro, invitoAperto, ilMioTavolo } from './classifica-vista.js';
import { conserva, butta, lasciata, scongela } from './ripresa.js';

const radice = document.getElementById('gioco');
let p, scelta, avversari, scheda;

// Le scelte della partita, in fila: la classifica le rigioca per contare i punti (rigioca.js)
const segna = (...mosse) => p.mosse.push(...mosse);
const segno = x => (x > 0 ? '+' : '−') + num(Math.abs(x));
const meno = x => x < 0 ? `−${num(-x)}` : num(x);
const durata = h => h < 1 ? `${h * 60} min` : `${Math.floor(h)} h${h % 1 ? ` ${h % 1 * 60}` : ''}`;
const data = (t, opzioni) => p.stagione.sabati[t].data.toLocaleDateString('it-CH', opzioni);

function mostra(html, { ora } = {}) {
  if (ora) document.body.dataset.ora = ora;
  chiudi();
  radice.innerHTML = declina(html);
  scrollTo(0, 0);
  radice.querySelector('h1, h2')?.focus();
}
// Ogni schermata della partita comincia segnando il suo nome, i suoi dati e la partita com'è in quel momento: da lì si riprende
const SCHERMI = { incarico, primiSegni, bottega, sabato, postoSegreto, perStrada, invitoQuiz, domanda, risposta, imprevisto, bosco, disastro, raccolto, controllo, esitoControllo, ritorno, esitoRitorno, domenica, dopoDomenica };
const tappa = (nome, ...dati) => conserva(p, { nome, dati, scelta, scheda, sesso: io.sesso, ora: document.body.dataset.ora });
function riprendi(x) {
  entra();
  p = scongela(x.p);
  avversari = rivali(p.seme);
  ({ scelta, scheda } = x);
  impersona({ tipo: p.giocatore, sesso: x.sesso });
  document.body.dataset.ora = x.ora;
  // se intanto il gioco è cambiato troppo, la partita vecchia non si apre più
  try { SCHERMI[x.nome](...x.dati); } catch (e) { console.error(e); butta(p.seme); copertina(); }
}

// ---- Avanti e indietro ----
// Tutto quello che non è la copertina vale un passo avanti: la casetta e il tasto indietro del telefono riportano lì, e la partita resta da parte.
const casa = () => '<button type="button" class="casa" data-casa aria-label="Torna alla copertina"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 1.5 11.6H5V21h5v-6h4v6h5v-9.4h3.5Z" fill="currentColor"/></svg></button>';
const entra = () => { if (!history.state?.dentro) history.pushState({ dentro: true }, ''); };
const aCopertina = () => { if (history.state?.dentro) history.back(); else copertina(); }; // tornando indietro la copertina la disegna popstate
if (history.state?.dentro) history.replaceState(null, ''); // pagina ricaricata a metà: si riparte dalla copertina
addEventListener('popstate', () => { if (!history.state?.dentro && !radice.querySelector('.copertina')) copertina(); });
radice.addEventListener('click', e => { if (e.target.closest('[data-casa]')) aCopertina(); });

const testata = () => `<header class="testata">${casa()}<span class="marchio">Fungiatt Ticino</span>
  <ol class="sabati" aria-label="Sabato ${Math.min(p.turno + 1, g.SABATI)} di ${g.SABATI}">${Array.from({ length: g.SABATI }, (_, i) => `<li class="${i < p.turno ? 'fatto' : i === p.turno ? 'oggi' : ''}"></li>`).join('')}</ol>
  <dl class="conti"><div><dd>${num(p.kg)}</dd><dt>kg</dt></div><div><dd>${meno(p.franchi)}</dd><dt data-corto="fr.">franchi</dt></div><div><dd>${meno(p.rep)}</dd><dt data-corto="rep.">reputazione</dt></div></dl>${aiuto('punti')}</header>`;

// azioni: [{ testo, nota, vai, principale, chiusa, rischio, etichetta }]. prato: i funghi da toccare, sopra al disegno.
function affiche({ immagine, titolo, testo = '', extra = '', azioni, ora, prato = '', cupo, classe = '' }) {
  mostra(`${testata()}<article class="affiche ${classe}"><div class="quadro">${scena(immagine, { cupo })}${prato}</div><div class="fascia">
    <h2 tabindex="-1">${titolo}</h2>${testo && `<p>${testo}</p>`}${extra}
    <div class="azioni">${azioni.map(a => `<button type="button"${a.principale ? ' class="bottone"' : ''}${a.chiusa ? ' disabled' : ''}>${a.rischio === undefined ? '' : `<em class="rischio" style="--r:${a.rischio}">${a.rischio ? `Rischio ${a.rischio}%` : 'Sicuro'}</em>`}${a.etichetta ? `<em class="rischio" style="--r:0">${a.etichetta}</em>` : ''}${a.testo}${a.nota ? `<small>${a.nota}</small>` : ''}</button>`).join('')}</div></div></article>`, { ora });
  radice.querySelectorAll('.azioni button').forEach((b, i) => b.addEventListener('click', azioni[i].vai));
}

function effetti({ rep, franchi, resa, dritta, kg, legame, chi }) {
  const voci = [
    rep && [rep > 0, `${segno(rep)} reputazione`],
    franchi && [franchi > 0, `${segno(franchi)} franchi`],
    kg && [kg > 0, `${segno(kg)} kg`],
    resa && resa !== 1 && [resa > 1, resa > 1 ? 'Bosco più generoso' : 'Bosco più avaro'],
    dritta && p.turno + 1 < g.SABATI && [true, `Dritta: ${p.dritte.map(id => VALLI[id].nome).join(' o ')}`],
    legame && chi && [legame > 0, `${PERSONAGGI[chi].nome} ${legame > 0 ? 'se ne ricorderà' : 'se la lega al dito'}`],
  ].filter(Boolean);
  return voci.length ? `<ul class="effetti">${voci.map(([bene, t]) => `<li class="${bene ? 'bene' : 'male'}">${t}</li>`).join('')}</ul>` : '';
}

const AVVERTENZA = 'È un gioco: multe e probabilità sono inventate e le regole semplificate. I funghi veri falli controllare da un esperto. Confini e laghi: © swisstopo. © Gli autori, tutti i diritti riservati. Si gioca sotto la propria responsabilità: <a href="https://github.com/vascomedici/fungiatt-ticino/blob/main/LICENSE">licenza</a>.';

const oggi = () => new Date().toLocaleDateString('sv'); // AAAA-MM-GG
const partitaLibera = () => chiVa(Math.random().toString(36).slice(2));
const sfidaDelGiorno = () => { const x = lasciata('sfida', oggi()); if (x) riprendi(x); else chiVa(oggi()); };
const aSabato = x => `sabato ${Math.min(x.p.turno + 1, g.SABATI)} di ${g.SABATI}`;
function copertina() {
  const og = oggi(), r = leggiRecord(), giorni = serie(r.sfide, og), sfidaAperta = lasciata('sfida', og), liberaAperta = lasciata('libera');
  const primati = [r.record !== null && `Record: ${meno(r.record)} punti.`, giorni > 1 && `Serie: ${giorni} giorni.`, og in r.sfide && `Sfida di oggi: ${meno(r.sfide[og])}.`, sfidaAperta && `Sfida a metà: ${aSabato(sfidaAperta)}.`].filter(Boolean).join(' ');
  mostra(`<section class="copertina"><div class="paesaggio">${scena('copertina')}<h1 tabindex="-1">Fungiatt <br>Ticino</h1>
    <p class="motto">Quattro sabati, una gerla <br>e nessuna vergogna.</p>
    <div class="inizio"><button type="button" class="bottone" data-vai="sfida">${sfidaAperta ? 'Riprendi la sfida' : 'Sfida del giorno'}</button>${SERVER ? '<button type="button" class="bottone chiaro" data-vai="amici">Gioca con gli amici</button>' : ''}<button type="button" class="bottone chiaro" data-vai="libera">${liberaAperta ? 'Riprendi la partita' : 'Partita libera'}</button></div>
    ${SERVER || primati ? `<div class="primati">${SERVER ? '<button type="button" class="rimando" data-vai="classifica">Classifica di oggi</button>' : ''}${primati && `<p>${primati}</p>`}</div>` : ''}</div>
    <p class="avvertenza">Nella sfida del giorno la stagione è uguale per tutti. ${AVVERTENZA}<span class="versione"></span></p></section>`, { ora: 'alba' });
  cercaNovita(); // se intanto è uscita una versione nuova, qui si può ricaricare senza perdere niente
  const vai = { sfida: sfidaDelGiorno, libera: partitaLibera, amici: () => classifica({ scheda: ilMioTavolo() ?? 'nuova' }), classifica: () => classifica() };
  radice.querySelectorAll('[data-vai]').forEach(b => b.addEventListener('click', vai[b.dataset.vai]));
  invia().catch(() => {}); // una sfida finita senza rete parte adesso
}
// dove: { scheda } oppure { invito }
function classifica(dove) {
  entra();
  schermata({ mostra, radice, testata: `<header class="testata">${casa()}<span class="marchio">Fungiatt Ticino</span></header>`, indietro: aCopertina, gioca: sfidaDelGiorno, aMeta: !!lasciata('sfida', oggi()), giorno: oggi(), ...dove });
}
// Un invito a una tavolata si apre subito, ma mai a metà partita
function daInvito() {
  const invito = invitoAperto();
  if (!invito || !radice.querySelector('.copertina, .vera-pagina')) return;
  history.replaceState(history.state, '', location.pathname + location.search);
  classifica({ invito });
}

// ---- Chi va a funghi ----
// Tre manifesti, ognuno con la luce della sua ora di partenza. Il sesso cambia disegni e testi, non i punti.
const LUCE = { ticinese: 'alba', frontaliere: 'notte', svizzero: 'giorno' };
const pregi = o => `${o.budget === undefined ? '' : chip([o.budget > PARAMETRI.budget, `${o.budget} franchi in tasca invece di ${PARAMETRI.budget}`])}${Object.entries(o.effetti).map(([k, v]) => chip(g.EFFETTI[k].dice(v))).join('')}`;
function chiVa(seme) {
  const r = leggiRecord(), ultimo = r.chi.tipo in GIOCATORI ? r.chi.tipo : null;
  const aMeta = eSfida(seme) ? null : lasciata('libera');
  entra();
  impersona(r.chi);
  mostra(`<section class="chi-va"><header>${casa()}<h2 tabindex="-1">Chi va a funghi?</h2>
    <fieldset class="sesso"><legend class="solo-voce">Maschio o femmina</legend>${Object.entries(SESSI).map(([k, nome]) => `<label><input type="radio" name="sesso" value="${k}"${k === io.sesso ? ' checked' : ''}><span>${nome}</span></label>`).join('')}</fieldset></header>
    ${aMeta ? `<p class="a-meta"><button type="button" class="bottone">Riprendi: ${aSabato(aMeta)}</button> <span>Oppure ricomincia da capo, scegliendo chi va.</span></p>` : ''}
    <ul class="manifesti"></ul></section>`, { ora: 'giorno' });
  radice.querySelector('.a-meta .bottone')?.addEventListener('click', () => riprendi(aMeta));
  const lista = radice.querySelector('.manifesti');
  const disegna = () => {
    lista.innerHTML = declina(Object.entries(GIOCATORI).map(([tipo, o]) => `<li class="manifesto" data-chi="${tipo}"><div class="quadro" data-ora="${LUCE[tipo]}">${scena('manifesto', { chi: { tipo, sesso: io.sesso } })}</div>
      <div class="fascia"><h3>${o.nome}</h3><p>${o.testo}</p><ul class="effetti">${pregi(o)}</ul>
      <p class="nota">${tipo in r.primati ? `Record: ${meno(r.primati[tipo])} punti.${tipo === ultimo ? ' È la tua ultima scelta.' : ''}` : ''}</p>
      <button type="button" class="bottone">${o.parti}</button></div></li>`).join(''));
    lista.querySelectorAll('.bottone').forEach(b => b.addEventListener('click', () => {
      impersona({ tipo: b.closest('li').dataset.chi });
      salvaRecord({ ...r, chi: { ...io } });
      inizia(seme);
    }));
  };
  disegna();
  radice.querySelector('.sesso').addEventListener('change', e => { impersona({ sesso: e.target.value }); disegna(); });
  // sul telefono i manifesti scorrono di lato: si parte da quello dell'ultima volta
  if (ultimo) lista.scrollLeft = lista.querySelector(`[data-chi=${ultimo}]`).offsetLeft - lista.offsetLeft - (lista.clientWidth - lista.firstElementChild.offsetWidth) / 2;
}

function inizia(seme) {
  p = { ...g.nuovaPartita(seme, '', io.tipo), mosse: [] };
  avversari = rivali(seme);
  scelta = { valle: 'leventina', ora: 'alba', patentino: false };
  scheda = 'valle';
  incarico();
}

// ---- Commissione, taccuino e personaggi ----
const premio = ({ rep, franchi }) => [rep && `${segno(rep)} reputazione`, franchi && `${segno(franchi)} franchi`].filter(Boolean).join(', ');
const richiesta = c => c.testo.replaceAll('{quanto}', num(c.quanto));
function incarico() {
  tappa('incarico');
  affiche({
    classe: 'domenica una-colonna', ora: 'giorno', immagine: 'home', titolo: 'Prima, una commissione',
    testo: 'In paese si è sparsa la voce che vai a funghi, e tutti hanno bisogno di qualcosa. Puoi accontentarne uno solo.',
    azioni: p.stagione.commissioni.map(id => {
      const c = COMMISSIONI.find(x => x.id === id);
      return { testo: c.nome, nota: `${richiesta(c)} <b>${premio(c.premio)}.</b>`, vai: () => { segna(id); g.accetta(p, id); primiSegni(); } };
    }),
  });
}
function statoCommissione() {
  const c = p.commissione, fatto = g.avanzamento(p), resta = (c.entro ?? g.SABATI) - p.diario.length;
  if (c.esito) return `<p class="${c.esito === 'compiuta' ? 'bene' : 'male'}"><b>${c.nome}: ${c.esito}.</b> ${c.esito === 'compiuta' ? c.grazie : `In paese se ne parla: ${segno(c.persa)} reputazione.`}</p>`;
  return `<p><b>${c.nome}.</b> ${richiesta(c)}</p><div class="avanza" style="--fatto:${Math.min(100, fatto / c.quanto * 100).toFixed(0)}%"><i></i></div>
    <p class="nota">${num(fatto)} di ${num(c.quanto)} ${g.TRAGUARDI[c.tipo].unita}. ${resta === 1 ? 'Ultimo sabato utile.' : `Ti restano ${resta} sabati.`} Premio: ${premio(c.premio)}.</p>`;
}
const GIUDIZI = { cattivo: ['✗', 'cattivo'], buono: ['✓', 'buono'], sospetto: ['!', 'sospetto'], ignoto: ['?', 'da scoprire'] };
const noto = id => p.taccuino[id] ?? (g.sospetti(p).includes(id) ? 'sospetto' : 'ignoto'), ORDINE = ['cattivo', 'sospetto', 'ignoto', 'buono'];
const inOrdine = () => Object.keys(SEGNI).sort((a, b) => ORDINE.indexOf(noto(a)) - ORDINE.indexOf(noto(b)));
function taccuino() {
  return `<ul class="taccuino">${inOrdine().map(id =>
    `<li class="${noto(id)}" title="${SEGNI[id].nome}: ${GIUDIZI[noto(id)][1]}">${primoPiano(id)}<b aria-hidden="true">${GIUDIZI[noto(id)][0]}</b><span>${SEGNI[id].nome}<i>: ${GIUDIZI[noto(id)][1]}</i></span></li>`).join('')}</ul>`;
}
// Il taccuino si compra. A casa lo apri quando vuoi, nel bosco solo se è nello zaino. Senza, i segni si vedono la domenica sera e poi si va a memoria.
const taccuinoACasa = () => p.gadget.some(id => GADGET[id].effetti.appunti);
const ripasso = (testo = MEMORIA.sera) => {
  const noti = inOrdine().filter(s => noto(s) !== 'ignoto');
  return noti.length && !taccuinoACasa() ? `${testo ? `<h3 class="domanda">Ripasso dei segni ${aiuto('taccuino')}</h3><p>${testo}</p>` : ''}<ul class="ripasso">${noti.map(ingrandito).join('')}</ul>` : '';
};
const ingrandito = s => `<li class="${noto(s)}">${primoPiano(s)}<span><b aria-hidden="true">${GIUDIZI[noto(s)][0]}</b> ${SEGNI[s].nome}<i class="solo-voce">: segno ${GIUDIZI[noto(s)][1]}</i></span></li>`;
// Prima di partire: i segni che si sanno già dall'inizio
function primiSegni() {
  if (!Object.keys(p.taccuino).length) return bottega();
  tappa('primiSegni');
  affiche({ classe: 'una-colonna', ora: 'giorno', immagine: 'dubbi', titolo: MEMORIA.titolo, testo: riempi(MEMORIA.testo), extra: ripasso(''), azioni: [{ testo: 'In bottega', principale: true, vai: bottega }] });
}
const chipSegno = s => chip([p.taccuino[s] === 'buono', `${GIUDIZI[p.taccuino[s]][0]} ${SEGNI[s].nome}: segno ${GIUDIZI[p.taccuino[s]][1]}`]);
const scoperti = segni => segni.length ? `<ul class="effetti">${segni.map(chipSegno).join('')}</ul>` : '';
const conosciuti = () => Object.keys(p.storie).filter(chi => p.storie[chi].legame);
// Cosa ti porti dietro questo sabato, oltre allo zaino
function vantaggi() {
  const righe = [[null, p.oggi], ...conosciuti().map(chi => [PERSONAGGI[chi], PERSONAGGI[chi][g.tono(p, chi)].effetti ?? {}, PERSONAGGI[chi][g.tono(p, chi)].nota])].filter(([chi, e]) => chi || Object.keys(e).length);
  const { nome, effetti: suoi } = GIOCATORI[p.giocatore];
  return `<ul class="legami"><li><p><b>${nome}.</b> Quest’anno parti da ${p.partenza.citta}.</p><ul class="effetti">${Object.entries(suoi).map(([k, v]) => chip(g.EFFETTI[k].dice(v))).join('')}</ul></li>${righe.map(([chi, e, nota]) => `<li><p><b>${chi ? `${chi.nome}.` : 'Dalla settimana scorsa.'}</b> ${nota ?? ''}</p><ul class="effetti">${Object.entries(e).map(([k, v]) => chip(g.EFFETTI[k].dice(v))).join('')}</ul></li>`).join('')}</ul>`;
}

// ---- Bottega ----
const chip = ([bene, testo]) => `<li class="${bene ? 'bene' : 'male'}">${testo}</li>`;
const posti = () => `<ul class="posti">${Array.from({ length: PARAMETRI.postiZaino }, (_, i) => p.zaino[i]
  ? `<li>${icona(p.zaino[i])}<span>${GADGET[p.zaino[i]].nome}</span></li>` : '<li class="libero"><span>Posto libero</span></li>').join('')}</ul>`;

function bottega() {
  tappa('bottega');
  const pieno = p.zaino.length >= PARAMETRI.postiZaino;
  mostra(`${testata()}<section class="bottega"><header><h2 tabindex="-1">Bottega dell’Alfio</h2>
    <p>«Tutto in azione», giura lui. I prezzi sono gli stessi dal 1994. Quello che compri è tuo, ma nello zaino ci stanno ${PARAMETRI.postiZaino} cose: prima di ogni sabato puoi cambiarle.</p></header>
    <div class="banco"><h3>Nello zaino</h3>${posti()}<button type="button" class="bottone">Alla cartina</button></div>
    <ul class="scaffale">${Object.entries(GADGET).map(([id, o]) => {
      const mio = p.gadget.includes(id), dentro = p.zaino.includes(id), mancano = o.prezzo - p.franchi;
      const sblocca = IMPREVISTI.flatMap(i => i.scelte).filter(s => s.serve === id).length;
      const [testo, chiuso] = dentro ? ['Togli dallo zaino'] : mio ? pieno ? ['Zaino pieno', true] : ['Metti nello zaino'] : mancano > 0 ? [`Ti mancano ${mancano} franchi`, true] : ['Compra'];
      return `<li class="${dentro ? 'dentro' : ''}"><div class="vetrina">${icona(id)}<b>${mio ? 'Tuo' : `${o.prezzo} fr.`}</b></div>
        <h3>${o.nome}</h3><p>${o.testo}</p>
        <ul class="effetti">${Object.entries(o.effetti).map(([k, v]) => chip(g.EFFETTI[k].dice(v))).join('')}${sblocca ? chip([true, sblocca === 1 ? 'Una risposta in più negli incontri' : `${sblocca} risposte in più negli incontri`]) : ''}</ul>
        <button type="button" data-gadget="${id}" aria-label="${testo}: ${o.nome}"${chiuso ? ' disabled' : ''}>${testo}</button></li>`;
    }).join('')}</ul></section>`, { ora: 'giorno' });
  radice.querySelector('.banco .bottone').addEventListener('click', sabato);
  radice.querySelectorAll('[data-gadget]').forEach(b => b.addEventListener('click', () => {
    const { gadget: id } = b.dataset, y = scrollY;
    segna('+' + id);
    if (p.gadget.includes(id)) g.cambiaZaino(p, id); else g.compra(p, id);
    bottega();
    scrollTo(0, y);
    radice.querySelector(`[data-gadget=${id}]`).focus({ preventScroll: true });
  }));
}

function sabato() {
  tappa('sabato');
  // prima dell'ospedale: i due sospetti li deve sapere anche chi salta il sabato
  if (p.cambio) {
    p.cambio = false;
    return affiche({ immagine: 'niente', titolo: CAMBIO.titolo, testo: CAMBIO.testo, extra: `<ul class="ripasso">${g.sospetti(p).map(ingrandito).join('')}</ul>`, azioni: [{ testo: p.convalescenza ? 'Avanti' : 'Alla cartina', principale: true, vai: sabato }] });
  }
  if (p.convalescenza) {
    return affiche({
      immagine: 'ospedale', titolo: 'Sabato in corsia',
      testo: 'Il risotto era buonissimo. I funghi, meno. Mentre gli altri sono nel bosco, tu prendi i medicamenti e guardi una flebo. Nella vita vera, al primo dubbio chiama Tox Info Suisse: 145.',
      extra: p.turno + 1 < g.SABATI ? ripasso() : '',
      azioni: [{ testo: 'Dimettiti', principale: true, vai: () => g.saltaSabato(p) ? sabato() : finale() }],
    });
  }
  const s = p.stagione.sabati[p.turno], segreto = aperta(p);
  if (segreto && p.avvisato !== p.turno) {
    p.avvisato = p.turno;
    const come = RADURA[umore(p)];
    return affiche({
      immagine: umore(p) === 'amico' ? 'pierina' : 'radura', titolo: come.titolo, testo: come.testo,
      extra: `<ul class="effetti">${chip([true, 'Solo oggi'])}${chip([true, 'Un rompicapo da risolvere'])}${chip([true, `In palio ${num(RADURA.kg)} kg`])}<li>Meteo e zaino non contano</li></ul>`,
      azioni: [{ testo: 'Vai al posto segreto', principale: true, vai: () => postoSegreto() }, { testo: 'Prima guardo la cartina', nota: 'Ci resta segnato, se cambi idea.', vai: sabato }],
    });
  }
  scelta.segreto &&= segreto;
  mostra(`${testata()}<section class="tavola"><div class="riquadro">
    <div class="foglio">${cartina({ nuvole: Object.fromEntries(Object.keys(VALLI).map(id => [id, g.nuvola(p, id)])), favonio: s.favonio })}${Object.entries(VALLI).map(([id, v]) =>
      `<button type="button" class="pin ${v.paese}${p.dritte.includes(id) ? ' dritta' : ''}" data-valle="${id}" style="${posizione(id)}"><span>${v.nome}</span>${s.eventi[id] ? `<i class="segnale">${icona(s.eventi[id])}</i>` : ''}</button>`).join('')}${segreto ? `<button type="button" class="pin segreto" data-valle="segreto" style="${posizione('segreto')}"><span>${RADURA.nome}</span><i class="segnale">${icona('segreto')}</i></button>` : ''}</div>
    <details class="legenda"${matchMedia('(max-width: 900px), (max-height: 500px)').matches ? '' : ' open'}><summary>Legenda</summary><p><span><i style="background:var(--rosso)"></i>Ticino</span><span><i style="background:var(--giallo)"></i>Grigioni italiano</span><span><i style="background:var(--verde);border-radius:2px"></i>Oltre confine</span>${p.dritte.length ? '<span>★ dritta affidabile</span>' : ''}<span>Nuvola: bosco umido. Grande: bagnato</span><span>Cerchio giallo: succede qualcosa</span></p></details></div>
    <div class="schede" role="group" aria-label="Prima di partire">${Object.entries({ valle: 'Valle', voci: 'Voci', zaino: 'Zaino', appunti: 'Appunti', ...(p.turno && { grotto: 'Grotto' }) }).map(([id, nome]) => `<button type="button" data-apri="${id}">${nome}</button>`).join('')}</div>
    <div class="sotto"><div class="voci"></div><div class="zaino"><h3>Nello zaino ${aiuto('zaino')}</h3>${posti()}<button type="button">Apri la bottega</button>${vantaggi()}</div>
    <div class="incarico"><h3>Commissione ${aiuto('commissione')}</h3>${statoCommissione()}</div><div class="appunti"><h3>Taccuino dei segni ${aiuto('taccuino')}</h3>${taccuinoACasa() ? taccuino() : `<p>${MEMORIA.cartina}</p>`}</div>
    ${p.turno ? `<div class="grotto"><h3>Classifica del grotto ${aiuto('grotto')}</h3>${grotto()}</div>` : ''}</div><form class="bollettino"></form></section>`, { ora: scelta.ora });
  radice.querySelector('.zaino > button').addEventListener('click', bottega);
  radice.querySelectorAll('[data-apri]').forEach(b => b.addEventListener('click', () => {
    apri(b.dataset.apri);
    // Se tra le schede e la partenza resta poco posto, la cartina scorre via e il testo si legge.
    const schede = b.parentElement.getBoundingClientRect();
    if (schede.top > 0 && radice.querySelector('.parti').getBoundingClientRect().top - schede.bottom < 220)
      scrollBy({ top: schede.top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  apri(scheda);
  radice.querySelectorAll('.pin').forEach(b => b.addEventListener('click', () => { scelta.segreto = b.dataset.valle === 'segreto'; if (!scelta.segreto) scelta.valle = b.dataset.valle; apri('valle'); bollettino(); }));
  const modulo = radice.querySelector('.bollettino');
  modulo.addEventListener('change', e => {
    if (e.target.name === 'ora') scelta.ora = document.body.dataset.ora = e.target.value;
    else scelta.patentino = e.target.checked;
    const { name, value } = e.target;
    bollettino();
    modulo.querySelector(`[name=${name}]${name === 'ora' ? `[value=${value}]` : ''}`).focus();
  });
  modulo.addEventListener('submit', e => { e.preventDefault(); if (scelta.segreto) postoSegreto(); else partenza(); });
  bollettino();
}

// Sul telefono cartina e partenza restano ferme, il resto si guarda una scheda alla volta
function apri(id) {
  scheda = id;
  radice.querySelector('.tavola').dataset.scheda = id;
  radice.querySelectorAll('[data-apri]').forEach(b => b.setAttribute('aria-pressed', b.dataset.apri === id));
}

// Una voce di paese, con quante volte la fonte ci ha preso finora
function voce({ fonte, valle, frase }) {
  const f = FONTI.find(x => x.id === fonte), passate = p.stagione.sabati.slice(0, p.turno).flatMap(s => s.voci).filter(v => v.fonte === fonte);
  const giuste = passate.filter(v => v.vera).length;
  return `<li><b>${f.nome}.</b> ${f.frasi[frase].replaceAll('{valle}', VALLI[valle].nome)}${passate.length ? ` <small class="${giuste * 2 >= passate.length ? 'bene' : 'male'}">Finora ${giuste} su ${passate.length}</small>` : ''}</li>`;
}

const generosita = x => x >= 1.2 ? 'Molto alta' : x >= 1.1 ? 'Alta' : x >= 0.95 ? 'Nella norma' : 'Bassa';
const ORE = { notte: 'Da contrabbandiere', alba: 'Da persona seria', giorno: 'Dopo il cappuccino' };
function bollettino() {
  const { valle, ora } = scelta, v = VALLI[valle], s = p.stagione.sabati[p.turno], paese = PAESI[v.paese];
  const estero = v.paese === 'IT', patentino = estero && scelta.patentino, [scorsa, questa] = s.pioggia[valle], evento = g.eventoIn(p, valle);
  radice.querySelectorAll('.pin').forEach(b => b.setAttribute('aria-pressed', b.dataset.valle === (scelta.segreto ? 'segreto' : valle)));
  radice.querySelector('.voci').innerHTML = declina(`<h3>Voci di paese ${aiuto('voci')}</h3><ul><li>${s.luna}</li>${s.voci.map(voce).join('')}</ul>`);
  if (scelta.segreto) {
    const come = RADURA[umore(p)];
    radice.querySelector('.bollettino').innerHTML = declina(`<div class="valle"><p class="data">${data(p.turno, { weekday: 'long', day: 'numeric', month: 'long' })}, solo oggi</p>
      <h2 tabindex="-1" aria-live="polite">${RADURA.nome}</h2><p class="motto">${RADURA.motto}</p><p class="regola">${RADURA.regola} ${aiuto('radura')}</p><p class="dal-vivo">${come.nota}</p></div>
      <div class="parti"><p class="in-breve">Meteo, ora e zaino qui non contano. ${leggiRecord().regole ? 'Le regole le conosci già, e se serve le ritrovi lì.' : 'Le regole te le spieghiamo appena arrivi.'}</p><button class="bottone">Vai al posto segreto</button></div>`);
    return;
  }
  const arrivo = id => { const h = g.arrivo(p, valle, id, patentino); return `arrivi alle ${orario(h)}${g.alBuio(p, h) ? ', al buio' : ''}`; };
  radice.querySelector('.bollettino').innerHTML = declina(`<div class="valle">
    <p class="data">${data(p.turno, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <h2 tabindex="-1" aria-live="polite">${v.nome}</h2><p class="motto">${v.motto}</p>
    ${evento ? `<div class="evento">${icona(evento.id)}<div><h3>${evento.nome}</h3><p>${evento.testo}</p><ul class="effetti">${Object.entries(evento.effetti).map(([k, x]) => chip(g.EFFETTI_EVENTO[k].dice(x))).join('')}</ul></div></div>` : ''}
    <p class="regola"><b>${paese.nome}.</b> ${paese.regola} ${aiuto('controlli')}</p>
    <dl class="indizi">
      <div class="pioggia"><dt>Pioggia ${aiuto('pioggia')}</dt>${[['Settimana scorsa', scorsa], ['Questa settimana', questa]].map(([t, mm]) => `<dd class="barra" style="--mm:${Math.min(125, mm)}"><span>${t}</span><i></i>${mm} mm</dd>`).join('')}</div>
      <div><dt>Nel bosco ${aiuto('gradi')}</dt><dd>${s.gradi[valle]} °C, favonio ${s.favonio ? 'forte: asciuga tutto' : 'assente'}</dd></div>
      <div><dt>Generosità del bosco</dt><dd>${generosita(v.habitat)}</dd></div>
      <div><dt>Sabato scorso ${aiuto('posteggio')}</dt><dd>${s.auto[valle] > 0 ? s.auto[valle] : 'Nessuna'} auto al posteggio${p.turno - p.battuto[valle] <= 2 ? '. Ci sei stat{o|a} da poco: il bosco deve riprendersi' : ''}</dd></div>
    </dl></div><div class="parti">
    <fieldset class="ore"><legend>A che ora parti da ${p.partenza.citta}? ${aiuto('ora')}</legend>${Object.entries(ORE).map(([id, nome]) =>
      `<label><input type="radio" name="ora" value="${id}"${id === ora ? ' checked' : ''}><b>${orario(g.PARTENZE[id])}</b> <span>${nome}</span><small>${arrivo(id)}</small></label>`).join('')}
    ${estero && g.effetto(p, 'patentino') ? '<label><input type="checkbox" checked disabled> Hai il patentino<small>Fatto in primavera, valido fino a dicembre</small></label>' : estero ? `<label><input type="checkbox" name="patentino"${patentino ? ' checked' : ''}> Fai il patentino<small>${PARAMETRI.costoPatentino} franchi, ${PARAMETRI.orePatentino} ore: vuole lo SPID</small></label>` : ''}</fieldset>
    <p class="in-breve">Da ${p.partenza.citta} ${arrivo(ora)}. ${aiuto('ora')}</p>
    <button class="bottone">Parti per ${v.nome}</button></div>`);
}

// Sotto alla spiegazione dell'ora, il conto per la valle scelta
dettagli.ora = () => {
  const { valle } = scelta, patentino = VALLI[valle].paese === 'IT' && scelta.patentino;
  return `<h4>Da ${p.partenza.citta} per ${VALLI[valle].nome}, oggi</h4><ul>${Object.keys(ORE).map(id => {
    const c = g.conseguenze(p, valle, id, patentino);
    return `<li><b>${orario(g.PARTENZE[id])}</b>, ${ORE[id].toLowerCase()}: ${[`arrivi alle ${orario(c.alle)}`, c.buio && 'è buio', c.vietato && 'è vietato', `gli altri si sono già presi il ${Math.round(c.presi * 100)}%`].filter(Boolean).join(', ')}.</li>`;
  }).join('')}</ul>`;
};
dettagli.punti = () => `<p><b>Adesso: ${meno(g.punti(p))} punti.</b></p>`;

// Il posto segreto prende il posto dell'uscita: si va, si raccoglie e si torna alla domenica di sempre. gia: il rompicapo lasciato a metà.
function postoSegreto(gia) {
  scheda = 'valle';
  scelta.segreto = false;
  const come = RADURA[umore(p)], r = gia ?? entraInRadura(p);
  apriRadura(radice, r, {
    testo: come.nota, casa: casa(), cambiato: () => tappa('postoSegreto', r),
    // le istruzioni si aprono da sole solo la prima volta, poi stanno sotto «Regole»
    spiega: !leggiRecord().regole,
    lette: () => salvaRecord({ ...leggiRecord(), regole: true }),
    fine: () => {
      segna('segreto', r.aiuti, r.fine === 'rinuncia' ? 1 : 0);
      const { kg, rep } = esci(p, r), n = taccuinoACasa() ? p.uscita.gerla.filter(f => g.nonNoti(p, f)).length : 0;
      return {
        titolo: titoloFine(r),
        dentro: `<p class="peso">${num(kg)}<small> kg</small></p><p>${r.fine === 'rinuncia' ? RADURA.finaleRinuncia : RADURA.finaleRisolto}</p>${n ? `<p>${n === 1 ? 'Un fungo ha un segno' : `${n} funghi hanno segni`} che non conosci: ci pensi domenica.</p>` : ''}${effetti({ rep })}
          <ul class="bottino">${p.uscita.gerla.map(f => `<li>${fungo(f.specie, f.segni)}<span>${SPECIE[f.specie].nome}</span></li>`).join('')}</ul>`,
        azioni: [{ testo: 'Torna a casa', principale: true, vai: aCasa }],
      };
    },
  });
}

function partenza() {
  scheda = 'valle';
  const estero = VALLI[scelta.valle].paese === 'IT', patentino = estero && scelta.patentino;
  segna(scelta.valle, scelta.ora, ...(estero ? [patentino ? 1 : 0] : []));
  g.parti(p, { ...scelta, patentino });
  if (g.quizOra(p, 'strada')) quiz(); else perStrada();
}
// dopoQuiz: il racconto da cui si riparte, se per strada c'è stato il quiz
function perStrada(dopoQuiz) {
  tappa('perStrada', dopoQuiz);
  const i = g.imprevistoOra(p, 'strada'), { evento: e } = p.uscita;
  if (i && dopoQuiz) affiche({ ...dopoQuiz, azioni: [{ testo: 'Avanti', principale: true, vai: () => imprevisto(i, 'bosco') }] });
  else if (i) imprevisto(i, 'bosco');
  else bosco(dopoQuiz ?? { immagine: 'raccolto', titolo: e ? e.nome : 'Si entra nel bosco', testo: e ? `${e.testo} Poi, finalmente, il bosco.` : 'Posteggio, {scarponi|scarponi|ciabatte}, silenzio. Da che parte cominci?' });
}

// ---- Il quiz ----
// Tre domande in fila, una volta a stagione. La scusa per farle dipende dalla valle. Quello che si vince resta segnato in p.serata.
const SU_TRE = ['Nessuna su tre', 'Una su tre', 'Due su tre', 'Tre su tre'];
const buonNome = rep => rep ? chip([rep > 0, `${segno(rep)} reputazione`]) : '', tosta = testo => testo + (QUIZ.repDifficile ? `: ${segno(QUIZ.repDifficile)} reputazione` : '');
const daDove = d => `<p class="nota">Fonte: <a href="${d.fonte}" target="_blank" rel="noopener">${new URL(d.fonte).hostname.replace(/^www\d*\./, '')}</a></p>`;
const senzaDomani = () => p.serata.momento === 'ritorno' && p.turno + 1 >= g.SABATI; // l'ultimo sabato non c'è una prossima uscita
function quiz() {
  const r = leggiRecord(), { domande } = g.apriQuiz(p, eSfida(p.seme) ? [] : r.viste);
  Object.assign(p.serata, { vinte: [], rep: 0 });
  salvaRecord(ricordaDomande(r, domande.map(d => d.id)));
  invitoQuiz();
}
function invitoQuiz() {
  tappa('invitoQuiz');
  const { valle, momento } = p.serata, i = QUIZ.incontri[valle];
  affiche({
    immagine: i.scena, titolo: i.titolo, testo: i.testo,
    extra: `<ul class="effetti">${[[true, senzaDomani() ? 'Ogni risposta giusta fa bene alla reputazione' : `Ogni risposta giusta è una dritta per ${momento === 'strada' ? 'oggi' : 'la prossima uscita'}`], [true, tosta('Una domanda su tre è tosta')], QUIZ.repTre && [true, `Tre su tre: ${segno(QUIZ.repTre)} reputazione`]].filter(Boolean).map(chip).join('')}<li>Sbagliare non costa niente</li></ul>`,
    azioni: [{ testo: 'Sentiamo le domande', principale: true, vai: () => domanda(0) }],
  });
}
function domanda(n) {
  tappa('domanda', n);
  const { valle, domande } = p.serata, d = domande[n];
  affiche({
    classe: 'quiz', immagine: 'chiede_' + d.chi, titolo: QUIZ.incontri[valle].passaggi[n], testo: d.testo, extra: d.difficile ? `<ul class="effetti">${chip([true, tosta('Domanda tosta')])}</ul>` : '',
    azioni: d.risposte.map((x, quale) => ({ testo: x, vai: () => { segna(quale); risposta(n, x, g.rispondi(p, n, x)); } })),
  });
}
// x: la risposta data. e: che cosa ha portato.
function risposta(n, x, e) {
  tappa('risposta', n, x, e);
  const { domande, momento, vinte } = p.serata, d = domande[n], dono = QUIZ.dritte[d.chi][momento];
  const dritte = [...Object.entries(e.effetti).map(([k, v]) => g.EFFETTI[k].dice(v)), e.dritta && [true, 'Una valle sicura, segnata sulla cartina']].filter(Boolean).map(chip).join(''), chips = dritte + buonNome(e.rep);
  vinte.push(dritte, ...e.scoperti.map(chipSegno));
  p.serata.rep += e.rep;
  affiche({
    classe: 'quiz esito', immagine: 'chiede_' + d.chi, titolo: `${e.giusta ? 'Giusto' : 'No'}: ${d.giusta}`, testo: d.spiegazione,
    extra: (d.curiosita ? `<p><b>Lo sapevi?</b> ${d.curiosita}</p>` : '') + (e.giusta ? `<p><b>${PERSONAGGI[d.chi].nome.split(',')[0]}.</b> ${!e.doppione ? dono.testo : senzaDomani() ? QUIZ.finita : QUIZ.doppione}</p>${e.scoperti.length ? `<ul class="ripasso">${e.scoperti.map(ingrandito).join('')}</ul>` : ''}${chips && `<ul class="effetti">${chips}</ul>`}` : `<p class="nota">Hai detto: ${x}.</p>`) + daDove(d),
    azioni: [{ testo: n + 1 < domande.length ? 'Prossima domanda' : 'Com’è andata?', principale: true, vai: n + 1 < domande.length ? () => domanda(n + 1) : fineQuiz }],
  });
}
function fineQuiz() {
  const { valle, momento, giuste, vinte, rep } = p.serata, i = QUIZ.incontri[valle];
  const racconto = { immagine: i.scena, titolo: SU_TRE[giuste], testo: giuste > 1 ? i.bene : i.male, extra: giuste ? `<p><b>Ti porti via:</b></p><ul class="effetti">${vinte.join('')}${buonNome(rep)}</ul>` : '' };
  if (momento === 'strada') perStrada(racconto); else esitoRitorno(racconto);
}

// dopo: riceve il racconto dell'esito e decide come si continua
// dopo: la schermata che racconta com'è finita
function imprevisto(i, dopo) {
  tappa('imprevisto', i, dopo);
  affiche({
    immagine: i.scena, titolo: i.titolo, testo: i.testo,
    extra: i.puntata > 1 ? `<ul class="effetti"><li>${PERSONAGGI[i.storia].nome} si ricorda di te. Puntata ${i.puntata} di 3</li></ul>` : '',
    azioni: i.scelte.map((s, n) => ({
      testo: s.testo, chiusa: !g.disponibile(p, s),
      nota: s.serve && (g.disponibile(p, s) ? `Grazie a: ${GADGET[s.serve].nome}` : `${p.gadget.includes(s.serve) ? 'L’hai lasciato a casa' : 'Ti serve'}: ${GADGET[s.serve].nome}`),
      vai: () => {
        segna(n);
        const prima = p.uscita.kg, e = g.scegli(p, s);
        SCHERMI[dopo]({ immagine: i.scena, titolo: s.testo, testo: e.testo, extra: effetti({ ...e, chi: i.storia }) + scoperti([p.uscita.scoperto].filter(Boolean)) + persi(p.uscita, prima - p.uscita.kg) }, true);
      },
    })),
  });
}

// ---- Il bosco a tappe ----
// Il peso come lo vede il giocatore: esatto col bilancino, altrimenti a occhio
const persi = (u, kg) => kg > 0 ? `<ul class="effetti">${chip([false, u.pesato ? `${segno(-kg)} kg` : kg < 0.3 ? 'Persi pochi etti' : `Persi circa ${num(Math.round(kg * 2) / 2)} kg`])}</ul>` : '';
const quanto = u => u.pesato ? `${num(u.kg)} kg` : g.stima(u) ? `Circa ${num(g.stima(u))} kg` : 'Pochi etti';
// presi: il peso dei funghi del prato che stai per cogliere
function pannello(presi = 0) {
  const u = { ...p.uscita, kg: p.uscita.kg + presi }, { limite } = PAESI[u.paese], kg = g.stima(u);
  return `<div class="gerla${u.pesato ? '' : ' occhio'}${g.sembraTroppo(u) ? ' troppa' : ''}">
      <div class="misura" style="--pieno:${Math.min(100, kg / limite * 66.7).toFixed(1)}%"><i></i><u></u></div>
      <p>${u.kg ? `<b>${quanto(u)}</b> ${presi ? 'con questi' : 'in gerla'}` : '<b>Gerla vuota</b>'}, limite ${limite} kg ${aiuto('peso')}</p></div>`;
}
function terreno() {
  const u = p.uscita, { mm, gradi } = u.bosco;
  return `<p class="terreno">Ore ${orario(u.arrivo + u.tappe * 0.75)}. Terreno ${mm < 35 ? 'asciutto' : mm < 50 ? 'umido il giusto' : 'bagnato'}, ${gradi} °C: ${gradi < 12 ? 'fa freddo' : gradi > 16 ? 'fa caldo' : 'si sta bene'}. ${aiuto('tappa')}</p>`;
}

// Un fungo da toccare: il nome non basta, bisogna guardare il disegno
const PARERI = { esperti: () => 'I micologi', libro: () => 'Il libro', app: () => nomeGadget('riconosce') };
function carta({ specie, segni, kg, parere }) {
  const giudizio = parere && `${parere.cattivo ? 'cattivo' : 'buono'}${parere.certo ? '' : ` al ${parere.sicurezza}%`}`;
  return `<button type="button" aria-pressed="true" style="--g:${Math.min(1, 0.72 + kg * 0.6).toFixed(2)}" aria-label="${SPECIE[specie].nome}, con ${segni.map(s => SEGNI[s].nome).join(' e ')}${parere ? `. ${PARERI[parere.chi]()}: ${giudizio}` : ''}">
    ${parere ? `<em class="${parere.cattivo ? 'male' : 'bene'}${parere.certo ? '' : ' forse'}">${giudizio}</em>` : ''}${fungo(specie, segni)}<span>${SPECIE[specie].nome}</span></button>`;
}

// saltaAvviso: vero quando si torna da un imprevisto appena risolto
function bosco(racconto, saltaAvviso) {
  tappa('bosco', racconto, saltaAvviso);
  const { immagine, titolo, testo, extra = '' } = racconto, u = p.uscita, ugo = u.finito ? null : g.fiutato(p), c = p.commissione, quanti = u.prato.length;
  // la commissione aperta si vede sul sentiero giusto
  const serve = id => c.esito ? '' : c.tipo === 'specie' && SPECIE[c.quale].dove.includes(id) ? ` <b>Qui cresce: ${SPECIE[c.quale].nome}.</b>` : c.tipo === 'luoghi' && !u.luoghi.includes(id) && !p.diario.some(d => d.luoghi?.includes(id)) ? ' <b>Posto nuovo per il plastico.</b>' : '';
  const presi = () => [...radice.querySelectorAll('.prato button')].flatMap((b, i) => b.getAttribute('aria-pressed') === 'true' ? [i] : []);
  const poi = vai => () => { if (quanti) segna(presi().reduce((s, i) => s + 2 ** i, 0)); g.raccogli(p, presi()); vai(); };
  const avviso = u.finito || !u.tappe || saltaAvviso ? null : g.imprevistoOra(p, 'bosco');
  const vie = u.finito || avviso ? [] : g.proposte(p).map(id => {
    const l = LUOGHI[id], r = Math.round(g.rischioTappa(p, id) * 100);
    return { testo: l.nome, nota: `${l.indizio}${id === ugo ? ` <b>${g.conEffetto(p, 'fiuto') ? `${nomeGadget('fiuto').split(',')[0]} tira` : 'La dritta dice'} di qua.</b>` : ''}${serve(id)}`, rischio: r, vai: poi(() => passo(id)) };
  });
  affiche({
    classe: 'tappa', immagine, titolo, testo, cupo: Math.min(1, u.tappe / PARAMETRI.tappeMassime),
    prato: quanti ? `<div class="prato" role="group" aria-label="Funghi trovati">${u.prato.map(carta).join('')}</div>` : '',
    extra: `${quanti ? `<p class="istruzione">${p.turno || u.tappe > 1 ? 'Tocca quelli da non cogliere.' : 'Guardali bene prima di coglierli. Un fungo con un segno cattivo non si raccoglie: toccalo per lasciarlo lì.'}${g.effetto(p, 'appunti') ? '' : ` ${MEMORIA.bosco}`} ${aiuto('taccuino')}</p>${g.effetto(p, 'appunti') ? taccuino() : ''}` : ''}${extra}<div class="peso-gerla"></div>${terreno()}<h3 class="domanda${vie.length ? ' ovvia' : ''}">${avviso ? 'Qualcosa si muove.' : u.finito ? 'Si è fatto tardi: basta così.' : u.tappe ? 'Ancora una tappa?' : 'Da dove cominci?'}</h3>`,
    azioni: avviso ? [{ testo: 'Ferm{o|a}. Che cos’è?', principale: true, vai: poi(() => imprevisto(avviso, 'bosco')) }] : [...vie, u.tappe && { testo: 'Torna alla macchina', principale: true, vai: poi(() => { segna('basta'); raccolto(); }) }].filter(Boolean),
  });
  const pesa = () => { radice.querySelector('.peso-gerla').innerHTML = pannello(presi().reduce((s, i) => s + u.prato[i].kg, 0)); };
  radice.querySelectorAll('.prato button').forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); pesa(); }));
  pesa();
}

function passo(id) {
  segna(id);
  const u = p.uscita, giusto = g.affine(p, id), r = g.avanza(p, id), l = LUOGHI[id];
  if (r.guaio && !r.salvo) return disastro(r);
  const s = r.sorpresa, racconto = {
    immagine: r.guaio?.scena ?? l.scena, titolo: r.guaio?.titolo ?? l.nome,
    testo: [r.guaio?.salvo, r.testo, s?.testo].filter(Boolean).join(' '),
    extra: `<ul class="effetti">${[
      chip([r.kg >= 0.2, u.pesato ? `+${num(r.kg)} kg` : r.kg < 0.2 ? 'Quasi niente' : r.kg < 0.6 ? 'Un pugno di funghi' : r.kg < 1.2 ? 'Un bel mucchio' : 'Una montagna']),
      giusto !== null && chip([giusto, giusto ? `Posto giusto: ${g.CONDIZIONI[l.ama].nome}` : `Giornata sbagliata: qui serve ${g.CONDIZIONI[l.ama].nome}`]),
      s?.kg && chip([true, `+${num(s.kg)} kg`]), s?.rep && chip([s.rep > 0, `${segno(s.rep)} reputazione`]), s?.franchi && chip([s.franchi > 0, `${segno(s.franchi)} franchi`]),
    ].filter(Boolean).join('')}</ul>`,
  };
  bosco(racconto);
}

function disastro({ guaio, perso }) {
  tappa('disastro', { guaio, perso });
  const u = p.uscita;
  affiche({
    immagine: guaio.scena, titolo: guaio.titolo, testo: guaio.testo, cupo: 1,
    extra: `${persi(u, perso)}<p>${u.kg ? `Ti resta: ${quanto(u).toLowerCase()}.` : 'Torni con la gerla vuota.'} Per oggi il bosco ha vinto.</p>`,
    azioni: [{ testo: 'Torna a casa come puoi', principale: true, vai: ritorno }],
  });
}

function ritorno() {
  tappa('ritorno');
  if (g.quizOra(p, 'ritorno')) return quiz();
  const i = g.imprevistoOra(p, 'ritorno');
  if (i) imprevisto(i, 'esitoRitorno'); else aCasa();
}
function esitoRitorno(racconto) {
  tappa('esitoRitorno', racconto);
  affiche({ ...racconto, azioni: [{ testo: 'Torna a casa', principale: true, vai: aCasa }] });
}

// Dove sei rispetto ai personaggi, che giocano la stessa stagione
function grotto(battute) {
  const sabati = Math.min(p.turno, g.SABATI), ora = classificaGrotto(avversari, sabati, g.punti(p));
  return `<ol class="classifica">${ora.map(r => `<li class="${r.id === 'tu' ? 'tu' : ''}"><b>${r.nome}</b><span>${r.punti < 0 ? '−' : ''}${Math.abs(r.punti).toLocaleString('it-CH')}</span>${battute && r.battuta ? `<small>${r.battuta}</small>` : ''}</li>`).join('')}</ol>`;
}

function perche({ bosco: b, concorrenza: c, buio }) {
  return [
    b.mm < 20 ? 'Terreno secco come un biscotto della nonna.' : b.mm < 40 ? 'Un po’ di umidità, ma non abbastanza.' : b.mm > 95 ? 'Troppa acqua: metà era già marcia.' : 'Acqua al punto giusto.',
    b.gradi > 18 ? `${b.gradi} °C: troppo caldo, i porcini sono al lido.` : b.gradi < 10 ? `${b.gradi} °C: troppo freddo, spuntano solo i ghiaccioli.` : `${b.gradi} °C: temperatura da porcini.`,
    c < 0.12 ? 'Nel bosco non c’era anima viva.' : c < 0.3 ? 'Qualcuno era già passato.' : 'Posteggio pieno, bosco vuoto.',
    buio && 'Era buio: metà erano pigne.',
    b.riposo < 1 && 'Ci eri appena stat{o|a}: il bosco va lasciato riposare.',
  ].filter(Boolean).map(t => `<li>${t}</li>`).join('');
}

const percento = x => `${Math.round(x * 100)} volte su 100`;
const nomeGadget = chiave => GADGET[g.conEffetto(p, chiave)]?.nome;

function raccolto() {
  tappa('raccolto');
  const u = p.uscita, limite = PAESI[u.paese].limite, troppi = g.sembraTroppo(u), kg = g.stima(u), resta = u.resto * u.resa;
  const avanti = () => g.arrivaControllo(p) ? controllo() : ritorno();
  affiche({
    immagine: kg < 0.8 ? 'niente' : 'raccolto',
    titolo: kg < 0.8 ? 'Magra figura' : troppi ? 'La gerla scoppia' : 'Bel cestino',
    extra: `<p class="peso">${u.pesato || !u.kg ? num(u.kg) : kg ? `<small>circa </small>${num(kg)}` : `<small>meno di </small>${num(0.5)}`}<small> kg</small></p>
      ${u.pesato ? '' : '<p>Pesati a occhio. Il controllore, invece, ha la bilancia.</p>'}
      <ul class="perche">${perche(u)}<li>${resta > 0.5 ? `Nel bosco ne restavano ancora circa ${num(resta)} kg. Per dire.` : 'Nel bosco non restava quasi più niente: ti sei fermat{o|a} al momento giusto.'}</li></ul>`,
    azioni: troppi ? [
      { testo: u.pesato ? `Tieni ${limite} kg e lascia il resto` : `Lascia giù qualcosa, fino a circa ${limite} kg`, nota: u.pesato ? 'Legale, elegante, doloroso.' : 'Sempre a occhio: di solito basta.', vai: () => { segna('lascia'); g.lasciaEccesso(p); avanti(); } },
      { testo: 'Porta via tutto', nota: u.pesato ? `Sei ${num(u.kg - limite)} kg sopra il limite. Chi vuoi che controlli?` : `Il limite è ${limite} kg. Magari sei in regola. Magari.`, vai: () => { segna('tieni'); avanti(); } },
    ] : [{ testo: 'Metti in moto', principale: true, vai: avanti }],
  });
}

const guardia = () => { const dove = p.uscita.paese === 'IT' ? 'IT' : 'CH'; return { c: CONTROLLO[dove], immagine: 'controllo' + dove }; };
const mosseControllo = c => ({
  dichiara: MOSSE.dichiara,
  nascondi: { ...MOSSE.nascondi, ...MOSSE.nascondi.con[g.conEffetto(p, 'nascondi')] },
  chiacchiera: { testo: c.terza, nota: MOSSE.chiacchiera.nota, bene: c.terzaBene, male: c.terzaMale },
});
function controllo() {
  tappa('controllo');
  const u = p.uscita, { c, immagine } = guardia(), colpe = g.infrazioni(p);
  if (!colpe.length) {
    const r = g.affrontaControllo(p);
    return affiche({ immagine, titolo: c.titolo, testo: `${c.testo} Pesa, conta, ripesa. È tutto in regola: quasi gli dispiace.`, extra: effetti(r), azioni: [{ testo: 'Saluta e vai', principale: true, vai: ritorno }] });
  }
  affiche({
    immagine, titolo: c.titolo, testo: c.testo,
    extra: `<p>Hai sulla coscienza: ${colpe.map(k => INFRAZIONI[k].testo + (k === 'peso' ? ` (${num(u.kg)} kg su ${PAESI[u.paese].limite})` : '')).join(', ')}.${p.verbali ? ' E sei recidiv{o|a}: la multa sale.' : ''}</p>`,
    azioni: Object.entries(mosseControllo(c)).map(([nome, m]) => ({
      testo: m.testo, nota: nome === 'dichiara' ? riempi(m.nota) : g.riuscita(p, nome) === 1 ? 'Riesce sempre.' : `Riesce ${percento(g.riuscita(p, nome))}. ${riempi(m.nota)}`,
      vai: () => { segna(nome); esitoControllo(nome, g.affrontaControllo(p, nome)); },
    })),
  });
}
function esitoControllo(nome, r) {
  tappa('esitoControllo', nome, r);
  const { c, immagine } = guardia(), m = mosseControllo(c)[nome], salvo = r.esito === 'salvo';
  affiche({
    immagine, titolo: salvo ? 'Passata liscia' : 'Verbale',
    testo: salvo ? m.bene : `${m.male} ${p.uscita.kg ? 'L’eccesso resta a loro.' : 'Sequestrano tutta la gerla.'}`,
    extra: effetti(r), azioni: [{ testo: 'Torna a casa', principale: true, vai: ritorno }],
  });
}

function aCasa() {
  g.portaACasa(p);
  domenica();
}
function domenica() {
  tappa('domenica');
  const u = p.uscita, { gerla, kg, pesato } = u, sa = taccuinoACasa(), ignoti = gerla.filter(f => g.nonNoti(p, f)).length, o = g.occasione(p);
  const oggi = [premio(o.premio), o.premio.segni && `${o.premio.segni} segni in più`, ...Object.entries(o.effetti ?? {}).map(([k, v]) => g.EFFETTI[k].dice(v)[1].toLowerCase())].filter(Boolean).join(', ');
  affiche({
    classe: 'domenica', ora: 'giorno', immagine: gerla.length && (ignoti || !sa) ? 'dubbi' : 'grotto', titolo: 'Cosa fai domenica?',
    testo: `${kg && !pesato ? `La bilancia di casa dice ${num(kg)} kg. ` : ''}${!gerla.length ? 'Niente funghi sul tavolo, e nemmeno un alibi.' : !sa ? riempi(MEMORIA.domenica) : ignoti ? `${ignoti === 1 ? 'Un fungo ha un segno' : `${ignoti} funghi hanno segni`} che non conosci. Se non passi dal controllo, li mangi a cena: uno cattivo è mal di pancia, da ${PARAMETRI.cattiviOspedale} in su è ospedale.` : 'I funghi li conosci tutti, almeno di vista.'} ${aiuto('domenica')}`,
    extra: `${gerla.length ? `<ul class="tavolo" aria-label="Funghi sul tavolo">${gerla.map(f => `<li title="${SPECIE[f.specie].nome}"><span class="solo-voce">${SPECIE[f.specie].nome}, con ${f.segni.map(x => SEGNI[x].nome).join(' e ')}</span>${fungo(f.specie, f.segni)}</li>`).join('')}</ul>${sa ? taccuino() : ''}` : ''}
      <h3 class="domanda">Scegli una cosa sola</h3>`,
    azioni: g.attivitaPossibili(p).map(id => ({
      testo: DOMENICA[id].testo, etichetta: id === o.attivita ? `Oggi ${oggi}` : '',
      // l'occasione del giorno sta dentro la sua attività: da sola non si capiva a cosa servisse
      nota: `${id === o.attivita ? `<span><b>${o.nome}.</b> ${o.testo}</span>` : ''}${riempi(DOMENICA[id].nota)}${Object.entries(DOMENICA[id].domani ?? {}).map(([k, v]) => ` <b>${g.EFFETTI[k].dice(v)[1]}.</b>`).join('')}`,
      vai: id === 'visita' ? visita : () => { segna(id); dopoDomenica(g.domenica(p, id)); },
    })),
  });
}

function visita() {
  affiche({
    immagine: 'visita', titolo: 'Da chi vai?', testo: 'Un cestino di funghi apre quasi tutte le porte.',
    azioni: [...Object.keys(p.storie).map(chi => ({
      testo: PERSONAGGI[chi].nome, nota: p.storie[chi].legame > 0 ? 'Ti vuole bene.' : p.storie[chi].legame < 0 ? 'Ce l’ha con te: meglio rimediare.' : 'Non ha ancora deciso cosa pensare di te.',
      vai: () => { segna('visita', chi); dopoDomenica(g.domenica(p, 'visita', chi)); },
    })), { testo: 'Ci ripenso', vai: domenica }],
  });
}

// notte: il mal di pancia arriva dopo
function dopoDomenica(r, notte) {
  tappa('dopoDomenica', r, notte);
  const { esiti } = DOMENICA[r.attivita], e = esiti.sempre ?? esiti[(r.attivita === 'controllo' ? r.cattivi : r.malanno) ? 'tossici' : 'buoni'], c = p.commissione;
  const avanti = { testo: p.turno + 1 < g.SABATI ? 'Al prossimo sabato' : 'Tira le somme', principale: true, vai: () => g.prossimoSabato(p) ? sabato() : finale() };
  const chiusura = r.commissione ? `<h3 class="domanda">Commissione ${r.commissione}</h3>${statoCommissione()}${r.commissione === 'compiuta' ? effetti(c.premio) : ''}` : '';
  const sera = p.turno + 1 < g.SABATI ? ripasso() : '';
  const malanno = () => {
    const m = INTOSSICAZIONI[r.malanno], di = x => x.replaceAll('{segno}', SEGNI[r.colpevole].nome);
    affiche({ immagine: m.scena, titolo: di(m.titolo), testo: di(m.testo), extra: effetti({ rep: -r.danno, franchi: -r.conto, kg: -r.kgCattivi }) + scoperti(r.scoperti.filter(s => s === r.colpevole)) + chiusura + sera, azioni: [avanti] });
  };
  if (notte) return malanno();
  affiche({
    immagine: e.scena, titolo: e.titolo, testo: [r.chi ? PERSONAGGI[r.chi].visita.testo : e.testo, r.occasione && `${r.occasione.nome}: ${r.occasione.testo}`].filter(Boolean).join(' '),
    extra: effetti({ ...r, legame: r.chi ? 2 : 0, kg: r.kg - (r.malanno ? 0 : r.kgCattivi) }) + scoperti(r.malanno ? r.scoperti.filter(s => s !== r.colpevole) : r.scoperti) + (r.malanno ? '' : chiusura + sera),
    azioni: [r.malanno ? { testo: 'Poi, nella notte…', principale: true, vai: () => dopoDomenica(r, true) } : avanti],
  });
}

const simbolo = d => d.salta ? '🤢' : d.sequestro ? '🚔' : d.incidente ? '🤕' : d.kg >= 2 ? '🍄' : d.kg >= 0.8 ? '🟫' : '🍂';
function finale() {
  const [, nome, motto] = g.titolo(p), totale = g.punti(p), { dopo, nuovo, ripetuta } = registra(leggiRecord(), p.seme, totale, p.giocatore), primato = dopo.primati[p.giocatore];
  salvaRecord(dopo);
  butta(p.seme);
  const vera = SERVER && eSfida(p.seme);
  if (vera && !ripetuta) ricorda({ giorno: p.seme, tipo: p.giocatore, mosse: p.mosse, punti: totale });
  const giorni = serie(dopo.sfide, p.seme), stato = p.diario.some(d => d.radura); // al posto segreto ci sei stato
  affiche({
    classe: 'chiusura', ora: 'alba', immagine: 'finale', titolo: nome, testo: motto,
    extra: `<p class="peso">${meno(totale)}<small> punti</small></p>
      <ul class="effetti">${[nuovo && chip([true, 'Nuovo record']), !nuovo && primato !== undefined && `<li>Record: ${meno(primato)}</li>`, giorni > 1 && chip([true, `${giorni} giorni di fila`]), ripetuta && `<li>Sfida già giocata: vale il primo risultato, ${meno(dopo.sfide[p.seme])}</li>`].filter(Boolean).join('')}</ul>
      ${vera ? `<h3 class="domanda">${CLASSIFICA.titolo} ${aiuto('classifica')}</h3><div class="vera"></div>` : `<h3 class="domanda">Classifica del grotto ${aiuto('grotto')}</h3>${grotto(true)}`}
      <h3 class="domanda">Cosa resta in paese</h3><ul class="perche">${conosciuti().filter(chi => chi !== 'pierina' || !stato).map(chi => `<li>${PERSONAGGI[chi][g.tono(p, chi)].finale}</li>`).join('')}${stato ? `<li>${RADURA[umore(p)].finale}</li>` : ''}<li>${p.commissione.nome}: ${p.commissione.esito === 'compiuta' ? p.commissione.grazie : 'mancata. Aspettano ancora.'}</li>${p.serata ? `<li>Quiz, ${VALLI[p.serata.valle].nome}: ${SU_TRE[p.serata.giuste].toLowerCase()}.</li>` : ''}</ul>
      <h3 class="domanda">La tua stagione</h3>
      <table class="diario"><tbody>${p.diario.map((d, t) => `<tr><td>${data(t, { day: 'numeric', month: 'long' })}</td><td>${d.salta ? 'In ospedale' : d.radura ? RADURA.nome + { risolto: ', senza aiuti', aiutato: ', con un aiuto', rinuncia: ', con rinuncia' }[d.radura] : VALLI[d.valle].nome + (d.sequestro ? ', con verbale' : d.incidente ? ', con incidente' : '')}</td><td>${num(d.kg)} kg</td></tr>`).join('')}</tbody></table>
      <p class="nota">Punti: ${PARAMETRI.puntiKg} al kg, ${PARAMETRI.puntiRep} per punto di reputazione, più i franchi rimasti (o meno i debiti). ${AVVERTENZA}</p>`,
    azioni: [
      { testo: 'Condividi il risultato', principale: true, vai: condividi },
      { testo: 'Gioca un’altra stagione', vai: partitaLibera },
    ],
  });
  if (vera) riquadro(radice.querySelector('.vera'), { giorno: p.seme, scheda: ilMioTavolo(), corta: true }).disegna();
}

// Secondo dietro a chi è sempre primo è il massimo possibile: tanto vale dirlo
function posto() {
  const c = classificaGrotto(avversari, g.SABATI, g.punti(p)), n = c.findIndex(r => r.id === 'tu') + 1;
  return `${n}° al grotto${n === 2 && c[0].primo ? `, dietro solo a ${c[0].nome.replace(/^Il /, 'il ').replace(/^La /, 'la ')}` : ''}`;
}

async function condividi(e) {
  const bottone = e.currentTarget, sfida = /^\d{4}-/.test(p.seme) ? ` · sfida del ${p.seme.split('-').reverse().join('.')}` : '';
  const testo = declina([`Fungiatt Ticino${sfida}`, p.diario.map(simbolo).join(''), `${GIOCATORI[p.giocatore].nome}, ${g.titolo(p)[1]}: ${g.punti(p)} punti, ${num(p.kg)} kg, ${posto()}${p.commissione.esito === 'compiuta' ? ', commissione compiuta' : ''}`, /^(localhost|127\.)/.test(location.hostname) ? '' : location.href].filter(Boolean).join('\n'));
  try {
    if (navigator.share) await navigator.share({ text: testo });
    else { await navigator.clipboard.writeText(testo); bottone.textContent = 'Copiato: incollalo dove vuoi'; }
  } catch (errore) {
    if (errore.name !== 'AbortError') bottone.textContent = 'Condivisione non riuscita, riprova';
  }
}

// Parallasse: i piani del paesaggio seguono il puntatore
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  radice.addEventListener('pointermove', e => {
    const k = e.clientX / innerWidth - 0.5;
    radice.querySelectorAll('.scena [data-p]').forEach(n => n.setAttribute('transform', `translate(${(-k * n.dataset.p).toFixed(1)} 0)`));
  });
}

copertina();
daInvito();
addEventListener('hashchange', daInvito);
