// Dashboard: modifica in memoria gli stessi oggetti che usa la logica di gioco, quindi il simulatore vede subito le modifiche.
// Il salvataggio passa dal server locale (npm start). Online si può solo provare.
import * as modulo from './dati.js';
import { EFFETTI, EFFETTI_EVENTO, CONDIZIONI, MOMENTI, MESI, SABATI, TRAGUARDI, probabilita, valore, valoreAtteso } from './gioco.js';
import { scena, icona, fungo, NOMI_SCENE, NOMI_FORME } from './disegni.js';
import { STRATEGIE, simula } from './simula.js';
import { leggiScheda } from './radura.js';
import { SCHEDE } from './schede.js';
import { tavola } from './radura-vista.js';
import { declina } from './chi.js';
import { controlla, SEZIONI, QUOTE, SPIEGATI, MOMENTI_QUIZ } from './controlla.js';

const dati = Object.fromEntries(SEZIONI.map(s => [s, modulo[s]]));
const $ = s => document.querySelector(s), pagina = $('#pagina');
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const num = (x, d = 0) => x.toLocaleString('it-CH', { maximumFractionDigits: d, minimumFractionDigits: d });
const nudo = x => declina(esc(x)); // nelle liste i testi si leggono al maschile, senza varianti
const segno = x => (x > 0 ? '+' : x < 0 ? '−' : '') + num(Math.abs(x));
const leggi = via => via.split('.').reduce((o, k) => o?.[k], dati);
function scrivi(via, v) {
  const passi = via.split('.'), k = passi.pop(), o = leggi(passi.join('.'));
  if (v === undefined) delete o[k]; else o[k] = v;
}

// ---- Campi: data-via dice quale valore modificano ----
const TIPI = {
  testo: (via, v) => `<input type="text" data-via="${via}" data-tipo="testo" value="${esc(v)}">`,
  area: (via, v) => `<textarea rows="2" data-via="${via}" data-tipo="testo">${esc(v)}</textarea>`,
  num: (via, v, o) => `<input type="number" step="${o.passo ?? 1}" data-via="${via}" data-tipo="num"${o.facoltativo ? ' data-facoltativo' : ''} value="${v ?? ''}" placeholder="${o.vuoto ?? ''}">`,
  quota: (via, v) => `<span class="cursore"><input type="range" min="0" max="100" data-via="${via}" data-tipo="quota" value="${Math.round(v * 100)}" aria-hidden="true" tabindex="-1"><input type="number" min="0" max="100" data-via="${via}" data-tipo="quota" value="${+(v * 100).toFixed(1)}"><i>%</i></span>`,
  colore: (via, v) => `<input type="color" data-via="${via}" data-tipo="testo" value="${esc(v)}">`,
  si: (via, v) => `<input type="checkbox" data-via="${via}" data-tipo="si"${v ? ' checked' : ''}>`,
  uno: (via, v, o) => `<select data-via="${via}" data-tipo="uno">${o.voci.map(([k, t]) => `<option value="${esc(k)}"${k === (v ?? '') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`,
};
const campo = (etichetta, via, tipo = 'testo', o = {}) => `<label class="campo ${tipo} ${o.classe ?? ''}"><span>${etichetta}</span>${TIPI[tipo](via, leggi(via), o)}${o.aiuto ? `<small>${o.aiuto}</small>` : ''}</label>`;
const fra = (via, voci) => `<span class="fra">${voci.map(([v, t]) => `<label><input type="checkbox" data-via="${via}" data-tipo="lista" value="${v}"${(leggi(via) ?? []).map(String).includes(String(v)) ? ' checked' : ''}>${t}</label>`).join('')}</span>`;
const azione = (nome, testo, arg = '', classe = '') => `<button type="button" data-fai="${nome}" data-arg="${esc(arg)}" class="${classe}">${testo}</button>`;

// ---- Sezioni ----
const PARAM = {
  'Controlli e multe': {
    controlloInRegola: ['Ti controllano, se sei in regola'], controlloInfrazione: ['Ti controllano, con un’infrazione'], controlloExtra: ['In più per ogni altra infrazione'], controlloTappa: ['In più per ogni tappa dopo la seconda'],
    nascondi: ['Funghi nascosti ai controlli, riuscita', 'Il thermos si aggiunge qui'], chiacchiera: ['Multa evitata a parole, riuscita', 'Il nocino si aggiunge qui'],
    multaNascondi: ['Multa se ti scoprono a nascondere', 'Moltiplica la multa base'], multaChiacchiera: ['Multa se il bottone non attacca', 'Moltiplica la multa base'], recidiva: ['Aumento per ogni verbale già preso', '0,5 vuol dire metà multa in più ogni volta'],
  },
  'Funghi da riconoscere': {
    tossici: ['Un fungo è cattivo'], dueSegni: ['Un fungo ha due segni invece di uno'], segniCattivi: ['Segni cattivi ogni stagione'], segniNoti: ['Segni cattivi già noti all’inizio'],
    cambioSegni: ['Primo freddo, dal sabato numero', 'Un segno buono diventa cattivo, e il gioco indica due sospetti. 0 vuol dire mai'], lezione: ['Segni spiegati a ogni controllo'],
  },
  'Mangiare e imparare': {
    cattiviOspedale: ['Funghi cattivi a cena per finire in ospedale', 'Con meno è solo mal di pancia. Con il risotto ne basta uno'], repPancia: ['Reputazione persa col mal di pancia'], repOspedale: ['Reputazione persa in ospedale'], franchigia: ['Franchi pagati in ospedale'],
    kgRisotto: ['Chili che servono per il risotto'], repRisotto: ['Reputazione dal risotto riuscito'], kgVisita: ['Chili che porti in visita'],
  },
  'Personaggi e commissioni': { seguito: ['Una storia già cominciata va avanti', 'Ogni sabato in cui è possibile'], secondo: ['Capita anche un secondo imprevisto', 'Mai di una storia, e in un altro momento della giornata'], locale: ['Gli imprevisti di una valle sola passano davanti', 'Quando ce n’è uno per la valle scelta'], repMancata: ['Reputazione persa se manchi la commissione'] },
  'Bosco a tappe': {
    kgMassimi: ['Chili nel bosco in una giornata perfetta'], quotaTappa: ['Parte che raccogli a ogni tappa'], affinita: ['Raccolto nel posto giusto', 'Moltiplicatore quando il sentiero è adatto a pioggia o temperatura'], fuoriPosto: ['Raccolto nella giornata sbagliata', 'Quando al sentiero serve un altro tempo'],
    rischioTappa: ['Rischio in più a ogni tappa', 'La prima è sempre sicura'], tappeMassime: ['Tappe al massimo'], sorpresa: ['Sorpresa, a ogni tappa'],
  },
  'Cartina e indizi': {
    eventiSabato: ['Eventi ogni sabato', 'Al massimo uno per valle'], vociSabato: ['Voci ogni sabato'], opzioniDomenica: ['Proposte ogni domenica', 'Al massimo. Controllo e grotto ci sono sempre'], gradiIdeali: ['Temperatura ideale, °C'], erroreOcchio: ['Errore di peso a occhio', 'Massimo, in più o in meno'], luceDalle: ['Ora in cui fa chiaro', '6,5 vuol dire 6:30'], resaBuio: ['Raccolto al buio senza lampada'],
    settimanaPiovosa: ['Settimana di pioggia vera'], favonio: ['Sabato di favonio'],
  },
  'Soldi e punti': {
    budget: ['Franchi all’inizio'], postiZaino: ['Posti nello zaino'], prezzoKg: ['Prezzo di un chilo al ristorante'], costoGrotto: ['Costo del grotto'], repGrotto: ['Reputazione dal grotto'],
    costoPatentino: ['Costo del patentino'], orePatentino: ['Ore perse per il patentino'], puntiKg: ['Punti per chilo'], puntiRep: ['Punti per reputazione'],
  },
};
const mesi = MESI.map(m => [m, new Date(2027, m - 1).toLocaleDateString('it-CH', { month: 'long' })]);
const QUANDO_QUIZ = { strada: 'All’andata', ritorno: 'Al ritorno' };
const UMORI = { neutro: 'La Pierina non sa niente', amico: 'La Pierina ti è amica', nemico: 'La Pierina ce l’ha con te' };
const REGOLE_RADURA = {
  dal: ['Dal sabato numero', '0 vuol dire mai'], al: ['Al sabato numero', 'Se ne sceglie uno a caso fra i due'], kg: ['Chili a chi lo risolve da solo'], rep: ['Reputazione a chi lo risolve da solo'],
  kgAiuto: ['Chili persi per ogni aiuto'], kgAiutoNemico: ['Chili persi per ogni aiuto, se la Pierina ce l’ha con te'], kgRinuncia: ['Chili a chi rinuncia', 'È anche il minimo per chi chiede tanti aiuti'], kgFungo: ['Peso di un fungo, kg', 'Decide quanti funghi finiscono nella gerla'],
};
let aperto = 0, freq, ultimaPagina, giocatore = Object.keys(dati.GIOCATORI)[0]; // giocatore: chi usa il simulatore
const VARIANTI = 'Se un testo cambia da un personaggio all’altro, scrivi le varianti fra graffe: {lui|lei} oppure {ticinese|frontaliere|svizzero tedesco}. Si possono mettere una dentro l’altra.';

const chip = (e) => { const v = Math.round(valore(e)); return `<b class="punti ${v > 0 ? 'su' : v < 0 ? 'giu' : ''}">${segno(v)}</b>`; };
function esitiBarra(via) {
  const s = leggi(via), q = probabilita(s);
  return `<div class="odds" data-odds="${via}"><div class="nastro">${q.map((x, i) => `<i style="flex:${x}" class="${valore(s.esiti[i]) >= 0 ? 'su' : 'giu'}" title="${esc(s.esiti[i].testo)}">${Math.round(x * 100)}%</i>`).join('')}</div><span>In media ${segno(Math.round(valoreAtteso(s)))} punti</span></div>`;
}

const PAGINE = {
  simulatore: ['Simulatore', () => `<h1>Simulatore</h1><p class="intro">I giocatori automatici giocano 500 stagioni ciascuno, sempre le stesse. Così vedi subito l’effetto di una modifica, anche prima di salvarla.</p>
    <label class="campo chi-gioca"><span>Con quale personaggio</span><select id="giocatore">${Object.entries(dati.GIOCATORI).map(([k, o]) => `<option value="${k}"${k === giocatore ? ' selected' : ''}>${nudo(o.nome)}</option>`).join('')}</select></label>
    <section><h2>Punti medi</h2><div id="barre">Calcolo…</div></section>
    <section><h2>Equilibrio fra i personaggi</h2><p>Punti medi senza gadget. Nessuno dei tre dovrebbe staccare gli altri.</p>${azione('equilibrio', 'Calcola', '', 'forte')}<div id="equilibrio"></div></section>
    <section><h2>Quanto vale ogni gadget</h2><p>Punti in più o in meno a fine stagione comprandolo subito, prezzo compreso. Un buon gadget serve a qualcuno, non a tutti.</p>${azione('gadget', 'Calcola', '', 'forte')}<div id="valori"></div></section>`, disegnaBarre],

  giocatori: ['Chi va a funghi', () => `<h1>Chi va a funghi</h1><p class="intro">I tre personaggi fra cui si sceglie all’inizio. Maschio o femmina cambia solo disegni e testi. ${VARIANTI}</p>
    <div class="griglia">${Object.keys(dati.GIOCATORI).map(k => { const v = `GIOCATORI.${k}`; return `<section class="scheda"><div class="anteprima">${scena('manifesto', { chi: { tipo: k, sesso: 'm' } })}</div>
      ${campo('Nome', `${v}.nome`)}${campo('Descrizione', `${v}.testo`, 'area')}<div class="riga">${campo('Pulsante', `${v}.parti`, 'testo', { classe: 'largo' })}${campo('Franchi', `${v}.budget`, 'num', { facoltativo: true, vuoto: String(dati.PARAMETRI.budget) })}</div>
      <h3>Pregi e difetti</h3>${editorEffetti(v, EFFETTI)}</section>`; }).join('')}</div>
    <section class="scheda"><h2>Da dove partono</h2><p>Ogni stagione ne esce una a caso fra quelle del personaggio. I numeri sono le ore di strada fino a ogni valle: chi arriva tardi trova meno funghi.</p>${Object.entries(dati.GIOCATORI).map(([k, o]) => `<h3>${nudo(o.nome)}</h3>${o.partenze.map((c, i) => { const v = `GIOCATORI.${k}.partenze.${i}`; return `<fieldset class="risposta"><legend>${esc(c.citta)}</legend><div class="riga">${campo('Città', `${v}.citta`)}${campo('Si trova in', `${v}.paese`, 'uno', { voci: [['CH', 'Svizzera'], ['IT', 'Italia']] })}</div>
      <div class="ore-viaggio">${Object.entries(dati.VALLI).map(([id, x]) => campo(esc(x.nome), `${v}.viaggio.${id}`, 'num', { passo: 0.25 })).join('')}</div>${o.partenze.length > 1 ? `<p class="comandi">${azione('via', 'Elimina partenza', v, 'togli')}</p>` : ''}</fieldset>`; }).join('')}<p class="comandi">${azione('nuovaPartenza', 'Nuova partenza', `GIOCATORI.${k}.partenze`)}</p>`).join('')}</section>`],

  imprevisti: ['Imprevisti', () => {
    const i = dati.IMPREVISTI[aperto], v = `IMPREVISTI.${aperto}`;
    const gadget = [['', 'Sempre disponibile'], ...Object.entries(dati.GADGET).map(([k, g]) => [k, 'Serve: ' + g.nome])];
    return `<h1>Imprevisti</h1><p class="intro">Ogni sabato ne può uscire uno. ${VARIANTI} «Bosco ×» agisce su quello che resta da trovare, «Gerla ×» sui funghi già presi. Il peso dice quanto è probabile un esito rispetto agli altri della stessa risposta.</p>
    <div class="due"><ul class="elenco">${dati.IMPREVISTI.map((x, k) => `<li><button type="button" data-fai="apri" data-arg="${k}" aria-current="${k === aperto}">${nudo(x.titolo)}<small>${x.storia ? `${esc(dati.PERSONAGGI[x.storia]?.nome ?? '?')}, puntata ${x.puntata ?? '?'}${x.tono ? `, da ${x.tono}` : ''}. ` : ''}${freq ? `${Math.round(freq[x.id] * 100) || 0} stagioni su 100` : '&nbsp;'}</small></button></li>`).join('')}<li>${azione('nuovoImprevisto', 'Nuovo imprevisto', '', 'forte')}</li></ul>
    <div class="scheda"><div class="anteprima">${scena(i.scena)}</div>
      ${campo('Titolo', `${v}.titolo`)}${campo('Domanda', `${v}.testo`, 'area')}
      <div class="riga">${campo('Scena', `${v}.scena`, 'uno', { voci: NOMI_SCENE.map(n => [n, n]) })}${campo('Momento', `${v}.momento`, 'uno', { voci: Object.entries(MOMENTI) })}${campo('Dalle ore', `${v}.quando.dalle`, 'num', { passo: 0.5, facoltativo: true, vuoto: '0' })}${campo('Prima delle', `${v}.quando.prima`, 'num', { passo: 0.5, facoltativo: true, vuoto: '24' })}</div>
      <div class="riga"><div class="campo"><span>Dove (nessuno: ovunque)</span>${fra(`${v}.quando.paesi`, Object.entries(dati.PAESI).map(([k, p]) => [k, p.nome]))}</div><div class="campo"><span>Quando (nessuno: sempre)</span>${fra(`${v}.quando.mesi`, mesi)}</div>${campo('Solo a chi torna passando la dogana', `${v}.quando.confine`, 'si')}</div>
      <div class="campo"><span>Solo in queste valli (nessuna: ovunque)</span>${fra(`${v}.quando.valli`, Object.entries(dati.VALLI).map(([k, x]) => [k, x.nome]))}</div>
      <div class="riga">${campo('Storia di', `${v}.storia`, 'uno', { voci: [['', 'Nessuno, è un imprevisto qualunque'], ...Object.entries(dati.PERSONAGGI).map(([k, c]) => [k, c.nome])] })}${i.storia ? campo('Puntata', `${v}.puntata`, 'num') + campo('Capita se', `${v}.tono`, 'uno', { voci: [['', 'In ogni caso'], ['amico', 'Ti è amico'], ['nemico', 'Ce l’ha con te']] }) : ''}</div>
      <h2>Risposte</h2>${i.scelte.map((s, n) => { const w = `${v}.scelte.${n}`; return `<fieldset class="risposta"><legend>Risposta ${n + 1}</legend>
        <div class="riga">${campo('Testo', `${w}.testo`, 'testo', { classe: 'largo' })}${campo('Gadget', `${w}.serve`, 'uno', { voci: gadget })}</div>
        ${esitiBarra(w)}
        ${s.esiti.map((e, m) => { const z = `${w}.esiti.${m}`; return `<div class="esito">${campo(`Esito ${m + 1}`, `${z}.testo`, 'area')}
          <div class="riga">${campo('Peso', `${z}.p`, 'num', { facoltativo: true, vuoto: '1' })}${campo('Bosco ×', `${z}.resa`, 'num', { passo: 0.05, facoltativo: true, vuoto: '1' })}${campo('Gerla ×', `${z}.gerla`, 'num', { passo: 0.05, facoltativo: true, vuoto: '1' })}${campo('Reputazione', `${z}.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${z}.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${i.storia ? campo('Legame', `${z}.legame`, 'num', { facoltativo: true, vuoto: '0' }) : ''}${campo('Dritta', `${z}.dritta`, 'si')}${campo('Insegna un segno', `${z}.segno`, 'si')}<div class="campo"><span>Punti</span><span data-punti="${z}">${chip(e)}</span></div>${s.esiti.length > 1 ? azione('via', 'Togli esito', z, 'togli') : ''}</div></div>`; }).join('')}
        <p class="comandi">${azione('nuovoEsito', 'Aggiungi esito', w)}${i.scelte.length > 1 ? azione('via', 'Elimina risposta', w, 'togli') : ''}</p></fieldset>`; }).join('')}
      <p class="comandi">${azione('nuovaRisposta', 'Aggiungi risposta', v, 'forte')}${azione('duplica', 'Duplica imprevisto', aperto)}${dati.IMPREVISTI.length > 1 ? azione('via', 'Elimina imprevisto', v, 'togli') : ''}</p></div></div>`;
  }],

  gadget: ['Gadget', () => `<h1>Gadget</h1><p class="intro">Ogni gadget ha un prezzo, degli effetti sulle probabilità e può sbloccare risposte negli imprevisti.</p>
    <div class="griglia">${Object.entries(dati.GADGET).map(([id, o]) => {
      const v = `GADGET.${id}`, salva = dati.GUAI.filter(x => x.salva === id).map(x => declina(x.titolo));
      const usi = dati.IMPREVISTI.flatMap(i => i.scelte.filter(s => s.serve === id).map(() => declina(i.titolo)));
      return `<section class="scheda"><div class="testa">${icona(id)}<div>${campo('Nome', `${v}.nome`)}${campo('Prezzo in franchi', `${v}.prezzo`, 'num')}</div></div>${campo('Descrizione', `${v}.testo`, 'area')}
        ${editorEffetti(v, EFFETTI)}
        ${salva.length ? `<p class="usi">Salva da: ${salva.map(esc).join(', ')}.</p>` : ''}<p class="usi">${usi.length ? `Sblocca risposte in: ${usi.map(esc).join(', ')}.` : 'Non sblocca risposte. Puoi collegarlo dalla sezione Imprevisti.'}</p>
        <p class="comandi">${azione('via', 'Elimina gadget', v, 'togli')}</p></section>`;
    }).join('')}</div><p class="comandi">${azione('nuovoGadget', 'Nuovo gadget', '', 'forte')}</p>`],

  funghi: ['Funghi e segni', () => `<h1>Funghi e segni</h1><p class="intro">Le specie sono inventate e devono restarlo: nessuno deve poter usare il gioco come guida nel bosco vero. Quali segni sono cattivi lo decide il caso, a ogni stagione.</p>
    <div class="griglia">${Object.entries(dati.SPECIE).map(([k, s], i) => { const v = `SPECIE.${k}`, segni = Object.keys(dati.SEGNI); return `<section class="scheda"><div class="testa"><div data-fungo="${k}" data-segno="${segni[i % segni.length]}">${fungo(k, [segni[i % segni.length]])}</div><div>${campo('Nome', `${v}.nome`)}<div class="riga">${campo('Forma', `${v}.forma`, 'uno', { voci: NOMI_FORME.map(f => [f, f]) })}${campo('Colore', `${v}.colore`, 'colore')}${campo('Peso ×', `${v}.peso`, 'num', { passo: 0.1 })}</div></div></div>
      <div class="campo"><span>Dove cresce</span>${fra(`${v}.dove`, Object.entries(dati.LUOGHI).map(([l, x]) => [l, x.nome]))}</div><p class="comandi">${azione('via', 'Elimina specie', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('nuovaSpecie', 'Nuova specie', '', 'forte')}</p>
    <section class="scheda"><h2>Segni</h2><p>Il disegno è fisso, il nome no. Si legge dopo «aveva» e «quello con».</p><div class="segni">${Object.keys(dati.SEGNI).map(k => `<div>${fungo(null, [k])}${campo('Nome', `SEGNI.${k}.nome`)}</div>`).join('')}</div></section>
    <section class="scheda"><h2>Quando ne mangi uno cattivo</h2><p>{segno} diventa il nome del segno.</p>${foglie('INTOSSICAZIONI')}<h2>Il primo freddo</h2>${foglie('CAMBIO')}</section>
    <section class="scheda"><h2>A memoria, senza taccuino</h2><p>Chi non compra il taccuino vede i segni solo all’inizio e la domenica sera.</p>${foglie('MEMORIA')}</section>`],

  personaggi: ['Personaggi', () => `<h1>Personaggi</h1><p class="intro">Ogni personaggio ha una storia in tre puntate. Il legame sale o scende con le risposte e con le visite: sopra lo zero ti è amico, sotto ce l’ha con te.</p>
    ${Object.entries(dati.PERSONAGGI).map(([k, c]) => { const v = `PERSONAGGI.${k}`; return `<section class="scheda"><h2>${esc(c.nome)}</h2>${campo('Nome', `${v}.nome`)}
      <div class="fianco">${Object.entries({ amico: 'Ti è amico', nemico: 'Ce l’ha con te' }).map(([t, titolo]) => `<div><h3>${titolo}</h3>${campo('Che cosa fa per te', `${v}.${t}.nota`, 'area')}${editorEffetti(`${v}.${t}`, EFFETTI)}${campo('Finale di stagione', `${v}.${t}.finale`, 'area')}</div>`).join('')}</div>
      <h3>Se vai a trovarlo la domenica</h3>${campo('Racconto', `${v}.visita.testo`, 'area')}<div class="riga">${campo('Reputazione', `${v}.visita.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${v}.visita.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Dritta', `${v}.visita.dritta`, 'si')}${campo('Insegna un segno', `${v}.visita.segno`, 'si')}</div>
      <h3>Le puntate</h3><ul class="puntate">${dati.IMPREVISTI.map((i, n) => [i, n]).filter(([i]) => i.storia === k).sort(([a], [b]) => a.puntata - b.puntata).map(([i, n]) => `<li><button type="button" data-fai="vaiImprevisto" data-arg="${n}">${i.puntata}. ${nudo(i.titolo)}</button> ${i.tono ? `se ${i.tono === 'amico' ? 'ti è amico' : 'ce l’ha con te'}` : ''}</li>`).join('')}</ul></section>`; }).join('')}`],

  domenica: ['Commissioni e domenica', () => { const attivita = Object.entries(dati.DOMENICA).map(([k, a]) => [k, a.testo]); return `<h1>Commissioni e domenica</h1><p class="intro">All’inizio il giocatore sceglie una commissione fra tre: due del suo personaggio e una del paese. Perché i punti restino simili, dai agli altri due personaggi una commissione dello stesso tipo e con lo stesso premio. {quanto} nel testo diventa la quantità richiesta.</p>
    <div class="griglia">${dati.COMMISSIONI.map((c, i) => { const v = `COMMISSIONI.${i}`; return `<section class="scheda">${campo('Nome', `${v}.nome`)}${campo('Per chi', `${v}.chi`, 'uno', { voci: [['', 'Chiunque, è del paese'], ...Object.entries(dati.GIOCATORI).map(([k, o]) => [k, declina(o.nome)])] })}${campo('Richiesta', `${v}.testo`, 'area')}<div class="riga">${campo('Che cosa si conta', `${v}.tipo`, 'uno', { voci: Object.entries(TRAGUARDI).map(([k, t]) => [k, t.nome]) })}${c.tipo === 'specie' ? campo('Specie', `${v}.quale`, 'uno', { voci: Object.entries(dati.SPECIE).map(([k, s]) => [k, s.nome]) }) : ''}</div>
      <div class="riga">${campo('Quanto', `${v}.quanto`, 'num', { passo: 0.1 })}${campo('Entro il sabato n.', `${v}.entro`, 'num', { facoltativo: true, vuoto: String(SABATI) })}${campo('Reputazione', `${v}.premio.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${v}.premio.franchi`, 'num', { facoltativo: true, vuoto: '0' })}</div>${campo('Ringraziamento', `${v}.grazie`, 'area')}<p class="usi" data-riuscita="${c.id}"></p><p class="comandi">${azione('via', 'Elimina commissione', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('aggiungi', 'Nuova commissione', 'COMMISSIONI', 'forte')}</p>
    <section class="scheda"><h2>Le attività della domenica</h2>${Object.keys(dati.DOMENICA).map(k => `<fieldset class="risposta"><legend>${esc(dati.DOMENICA[k].testo)}</legend>${foglie(`DOMENICA.${k}`)}<h3>Effetti sul sabato dopo</h3>${editorEffetti(`DOMENICA.${k}`, EFFETTI, 'domani')}</fieldset>`).join('')}</section>
    <section class="scheda"><h2>Occasioni</h2><p>Ogni domenica ne capita una e rende speciale un’attività.</p>${dati.OCCASIONI.map((o, i) => { const v = `OCCASIONI.${i}`; return `<fieldset class="risposta"><legend>${esc(o.nome)}</legend><div class="riga">${campo('Nome', `${v}.nome`)}${campo('Attività', `${v}.attivita`, 'uno', { voci: attivita })}</div>${campo('Testo', `${v}.testo`, 'area')}<div class="riga">${campo('Reputazione', `${v}.premio.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${v}.premio.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Segni insegnati', `${v}.premio.segni`, 'num', { facoltativo: true, vuoto: '0' })}</div>${editorEffetti(v, EFFETTI)}<p class="comandi">${azione('via', 'Elimina occasione', v, 'togli')}</p></fieldset>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuova occasione', 'OCCASIONI', 'forte')}</p></section>`; }, mostraRiuscite],

  bosco: ['Bosco', () => {
    const gadget = [['', 'Niente'], ...Object.entries(dati.GADGET).map(([k, x]) => [k, x.nome])], scene = NOMI_SCENE.map(n => [n, n]);
    return `<h1>Bosco</h1><p class="intro">A ogni tappa il giocatore sceglie fra due sentieri o torna a casa. Il rischio del sentiero si somma a quello della tappa.</p>
    <div class="griglia">${Object.keys(dati.LUOGHI).map(k => { const v = `LUOGHI.${k}`; return `<section class="scheda"><h2>${esc(dati.LUOGHI[k].nome)}</h2>${campo('Nome', `${v}.nome`)}${campo('Indizio', `${v}.indizio`, 'area')}
      <div class="riga">${campo('Raccolto ×', `${v}.resa`, 'num', { passo: 0.05 })}${campo('Rischio, da −1 a 1', `${v}.rischio`, 'num', { passo: 0.01 })}</div><div class="riga">${campo('Rende di più con', `${v}.ama`, 'uno', { voci: [['', 'Niente in particolare'], ...Object.entries(CONDIZIONI).map(([c, x]) => [c, x.nome])] })}${campo('Scena', `${v}.scena`, 'uno', { voci: scene })}</div>
      <p class="comandi">${azione('via', 'Elimina', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('nuovoLuogo', 'Nuovo sentiero', '', 'forte')}</p>
    <section class="scheda"><h2>Guai</h2>${dati.GUAI.map((x, i) => { const v = `GUAI.${i}`; return `<fieldset class="risposta"><legend>${nudo(x.titolo)}</legend><div class="riga">${campo('Titolo', `${v}.titolo`)}${campo('Scena', `${v}.scena`, 'uno', { voci: scene })}${campo('Ti salva', `${v}.salva`, 'uno', { voci: gadget })}</div>${campo('Parte di gerla persa', `${v}.perdi`, 'quota')}${campo('Racconto', `${v}.testo`, 'area')}${x.salva ? campo('Racconto se ti salvi', `${v}.salvo`, 'area') : ''}<p class="comandi">${azione('via', 'Elimina guaio', v, 'togli')}</p></fieldset>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuovo guaio', 'GUAI', 'forte')}</p></section>
    <section class="scheda"><h2>Sorprese</h2>${dati.SORPRESE.map((_, i) => { const v = `SORPRESE.${i}`; return `<div class="riga">${campo('Testo', `${v}.testo`, 'testo', { classe: 'largo' })}${campo('Kg', `${v}.kg`, 'num', { passo: 0.1, facoltativo: true, vuoto: '0' })}${campo('Reputazione', `${v}.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${v}.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${azione('via', 'Togli', v, 'togli')}</div>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuova sorpresa', 'SORPRESE', 'forte')}</p></section>
    <section class="scheda"><h2>Che cosa trovi</h2>${Object.entries({ niente: 'Quasi niente', pochi: 'Pochi', bene: 'Un bel po’', tanti: 'Tantissimi' }).map(([k, t]) => `<h3>${t}</h3>${frasi(`RITROVI.${k}`)}`).join('')}</section>`;
  }],

  eventi: ['Eventi e voci', () => `<h1>Eventi e voci</h1><p class="intro">Quello che si vede e si sente sulla cartina prima di partire, oltre alla meteo.</p>
    <div class="griglia">${dati.EVENTI.map((e, i) => { const v = `EVENTI.${i}`; return `<section class="scheda"><div class="testa">${icona(e.id)}<div>${campo('Nome', `${v}.nome`)}${campo('Testo', `${v}.testo`, 'area')}</div></div>
      ${editorEffetti(v, EFFETTI_EVENTO)}<div class="campo"><span>Valli possibili</span>${fra(`${v}.valli`, Object.entries(dati.VALLI).map(([k, x]) => [k, x.nome]))}</div><div class="campo"><span>Mesi (nessuno: sempre)</span>${fra(`${v}.mesi`, mesi)}</div>
      <p class="comandi">${azione('via', 'Elimina evento', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('aggiungi', 'Nuovo evento', 'EVENTI', 'forte')}</p>
    <section class="scheda"><h2>Voci di paese</h2><p>Una buona valle è fra le prime tre del sabato, una cattiva nella metà peggiore. Ogni stagione una fonte a caso sale al 95% e un’altra scende al 10%.</p>${dati.FONTI.map((f, i) => { const v = `FONTI.${i}`; return `<fieldset class="risposta"><legend>${esc(f.nome)}</legend><div class="riga">${campo('Nome', `${v}.nome`)}${campo('Parla di', `${v}.dice`, 'uno', { voci: [['bene', 'valli buone'], ['male', 'valli da evitare']] })}</div>${campo('Dice la verità', `${v}.verita`, 'quota')}${frasi(`${v}.frasi`)}<p class="comandi">${azione('via', 'Elimina fonte', v, 'togli')}</p></fieldset>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuova fonte', 'FONTI', 'forte')}</p></section>
    <section class="scheda"><h2>Rivali al grotto</h2>${dati.RIVALI.map((_, i) => { const v = `RIVALI.${i}`; return `<div class="riga">${campo('Nome', `${v}.nome`)}${campo('Come gioca', `${v}.strategia`, 'uno', { voci: Object.entries(STRATEGIE).map(([k, s]) => [k, s.nome]) })}${campo('Stagioni giocate, conta la migliore', `${v}.giocate`, 'num', { facoltativo: true, vuoto: '1' })}${campo('Battuta', `${v}.battuta`, 'testo', { classe: 'largo' })}${azione('via', 'Togli', v, 'togli')}</div>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuovo rivale', 'RIVALI', 'forte')}</p></section>`],

  classifica: ['Classifica', () => `<h1>Classifica condivisa</h1><p class="intro">I nomi della classifica pubblica si compongono da questi tre elenchi: fungo, carattere e paese. Così nessuno può scriverci quello che vuole. Chi sceglie un nome già preso riceve un numero: _1, _2. Il nome libero esiste solo alle tavolate, e passa da un filtro.</p>
    <section class="scheda"><h2>Testi</h2>${campo('Titolo', 'CLASSIFICA.titolo')}${campo('Invito a sfidare gli amici', 'CLASSIFICA.invito', 'area')}${campo('I tuoi dati', 'CLASSIFICA.privacy', 'area', { aiuto: 'Deve dire la verità: se cambia quello che il server conserva, va cambiato anche qui.' })}</section>
    ${Object.entries({ funghi: ['Funghi', 'Con l’articolo davanti.'], caratteri: ['Caratteri', 'Uguali al maschile e al femminile: ribelle, tenace.'], paesi: ['Paesi', 'Con la preposizione davanti: di Airolo.'] }).map(([k, [nome, nota]]) => `<section class="scheda"><h2>${nome}</h2><p>${nota} Chi ha già scelto un nome lo tiene fino alla prossima partita. Conviene aggiungere in fondo: spostando le voci cambiano i nomi.</p>${frasi(`CLASSIFICA.${k}`)}</section>`).join('')}`],

  radura: ['Posto segreto', () => `<h1>Posto segreto</h1><p class="intro">Una volta a stagione, al posto dell’uscita, c’è un rompicapo: capire dove partono e dove arrivano il Renzo (3 passi), la Carmela (2) e la Pierina (1), e dove sta il porcino del giocatore. Ogni scheda ha una sola soluzione.</p>
    <section class="scheda"><h2>Provalo</h2><p>Con le modifiche salvate. Se la Pierina è amica è già al suo posto, se è arrabbiata gli aiuti costano di più.</p>
      <p class="comandi">${Object.entries({ neutro: 'Pierina neutra', amico: 'Pierina amica', nemico: 'Pierina arrabbiata' }).map(([u, t]) => `<a href="radura.html?pierina=${u}" target="fungiatt-radura">${t}</a>`).join('')}</p></section>
    <section class="scheda"><h2>Regole</h2>${Object.entries(REGOLE_RADURA).map(([k, [nome, aiuto]]) => campo(nome, `RADURA.${k}`, 'num', { passo: /kg/.test(k) ? 0.1 : 1, aiuto, classe: 'disteso' })).join('')}</section>
    <section class="scheda"><h2>Testi</h2>${campo('Nome sulla cartina', 'RADURA.nome')}${campo('Motto', 'RADURA.motto')}${campo('Regola', 'RADURA.regola', 'area')}${campo('Finale di chi lo risolve', 'RADURA.finaleRisolto', 'area')}${campo('Finale di chi rinuncia', 'RADURA.finaleRinuncia', 'area')}</section>
    ${Object.entries(UMORI).map(([u, t]) => `<section class="scheda"><h2>${t}</h2>${campo('Titolo', `RADURA.${u}.titolo`)}${campo('Annuncio', `RADURA.${u}.testo`, 'area')}${campo('Nota nella radura', `RADURA.${u}.nota`, 'area')}${campo('Finale di stagione', `RADURA.${u}.finale`, 'area')}</section>`).join('')}
    <section class="scheda"><h2>Le ${SCHEDE.length} schede</h2><p>Tocca una scheda per provarla. In partita possono uscire anche girate o allo specchio. Per rifarle da capo: <code>node strumenti/genera-schede.mjs</code></p>
      <ul class="schede-radura">${SCHEDE.map((s, n) => `<li><a href="radura.html?scheda=${n}" target="fungiatt-radura" aria-label="Prova la scheda ${n + 1}">${tavola(leggiScheda(s))}<span>${n + 1}</span></a></li>`).join('')}</ul></section>`],

  quiz: ['Quiz', () => {
    const chi = Object.entries(dati.PERSONAGGI).map(([k, c]) => [k, c.nome]), scene = NOMI_SCENE.map(n => [n, n]), momenti = MOMENTI_QUIZ.map(m => [m, QUANDO_QUIZ[m]]), valli = Object.entries(dati.VALLI).map(([k, x]) => [k, x.nome]);
    return `<h1>Quiz</h1><p class="intro">Una volta a stagione, in un sabato senza posto segreto, tre personaggi fanno una domanda a testa. La scusa dipende dalla valle scelta. Se si può, una domanda è della valle. Una su tre è tosta.</p>
    <section class="scheda"><h2>Regole</h2>${campo('Dal sabato numero', 'QUIZ.dal', 'num', { aiuto: '0 vuol dire mai', classe: 'disteso' })}${campo('Al sabato numero', 'QUIZ.al', 'num', { classe: 'disteso' })}${campo('Reputazione in più per la domanda tosta', 'QUIZ.repDifficile', 'num', { classe: 'disteso' })}${campo('Reputazione con tre risposte su tre', 'QUIZ.repTre', 'num', { classe: 'disteso' })}${campo('Reputazione se la dritta non serve', 'QUIZ.rep', 'num', { classe: 'disteso' })}${campo('Testo se la dritta l’hai già', 'QUIZ.doppione', 'area')}${campo('Testo se la stagione è finita', 'QUIZ.finita', 'area')}</section>
    <section class="scheda"><h2>Che cosa vale una risposta giusta</h2><p>All’andata la dritta vale per oggi, al ritorno per la prossima uscita.</p>${chi.map(([k, nome]) => `<fieldset class="risposta"><legend>${esc(nome)}</legend><div class="fianco">${MOMENTI_QUIZ.map(m => { const v = `QUIZ.dritte.${k}.${m}`; return `<div><h3>${QUANDO_QUIZ[m]}</h3>${campo('Che cosa dice', `${v}.testo`, 'area')}<div class="riga">${campo('Insegna un segno', `${v}.segno`, 'si')}${m === 'ritorno' ? campo('Valle sicura', `${v}.dritta`, 'si') : ''}</div>${editorEffetti(v, EFFETTI)}</div>`; }).join('')}</div></fieldset>`).join('')}</section>
    <h2>Una storia per ogni valle</h2><div class="griglia">${valli.map(([k, nome]) => { const v = `QUIZ.incontri.${k}`; return `<section class="scheda"><h2>${esc(nome)}</h2>${campo('Titolo', `${v}.titolo`)}${campo('Racconto', `${v}.testo`, 'area')}<div class="riga">${campo('Quando', `${v}.momento`, 'uno', { voci: momenti })}${campo('Scena', `${v}.scena`, 'uno', { voci: scene })}</div>
      ${[0, 1, 2].map(n => `<div class="riga">${campo(`Domanda ${n + 1}`, `${v}.chi.${n}`, 'uno', { voci: chi })}${campo('Come entra in scena', `${v}.passaggi.${n}`, 'testo', { classe: 'largo' })}</div>`).join('')}${campo('Se ne sai almeno due', `${v}.bene`, 'area')}${campo('Se ne sai meno', `${v}.male`, 'area')}</section>`; }).join('')}</div>
    ${chi.map(([c, nome]) => `<h2>Domande: ${esc(nome)}</h2><p class="intro">${dati.DOMANDE.filter(d => d.chi === c && !d.difficile).length} normali e ${dati.DOMANDE.filter(d => d.chi === c && d.difficile).length} toste.</p><div class="griglia">${dati.DOMANDE.map((d, i) => { if (d.chi !== c) return ''; const v = `DOMANDE.${i}`; return `<section class="scheda">${campo('Domanda', `${v}.testo`, 'area')}${campo('Risposta giusta', `${v}.giusta`)}${campo('Sbagliata', `${v}.sbagliate.0`)}${campo('Sbagliata', `${v}.sbagliate.1`)}${campo('Spiegazione', `${v}.spiegazione`, 'area')}${campo('Lo sapevi?', `${v}.curiosita`, 'area', { aiuto: 'Una curiosità vera, che si legge nella fonte. Vuoto: non compare' })}${campo('Chi la fa', `${v}.chi`, 'uno', { voci: chi })}${campo('Tosta', `${v}.difficile`, 'si')}${campo('Fonte', `${v}.fonte`, 'testo', { aiuto: 'L’indirizzo della pagina: nel gioco si può aprire' })}
      <div class="campo"><span>È di casa in</span>${fra(`${v}.valli`, valli)}</div><p class="comandi">${azione('via', 'Elimina domanda', v, 'togli')}</p></section>`; }).join('')}</div>`).join('')}<p class="comandi">${azione('aggiungi', 'Nuova domanda', 'DOMANDE', 'forte')}</p>`;
  }],

  aiuti: ['Spiegazioni', () => `<h1>Spiegazioni</h1><p class="intro">Quello che si legge toccando i «?» nel gioco. Un parametro fra graffe, come {resaBuio}, diventa il suo valore. Se cambi una regola che non è un parametro, controlla anche il testo.</p>
    <div class="griglia">${SPIEGATI.map(k => `<section class="scheda">${campo('Titolo', `AIUTI.${k}.titolo`)}${campo('Testo', `AIUTI.${k}.testo`, 'area')}</section>`).join('')}</div>`],

  probabilita: ['Probabilità', () => `<h1>Probabilità e regole</h1><p class="intro">I numeri che governano il gioco, senza gadget.</p>${Object.entries(PARAM).map(([gruppo, voci]) => `<section class="scheda"><h2>${gruppo}</h2>
    ${Object.entries(voci).map(([k, [nome, aiuto]]) => campo(nome, `PARAMETRI.${k}`, QUOTE.includes(k) ? 'quota' : 'num', { passo: 0.5, aiuto, classe: 'disteso' })).join('')}</section>`).join('')}
    <section class="scheda"><h2>Multe</h2>${Object.entries(dati.INFRAZIONI).map(([k, i]) => `<div class="riga">${campo('Infrazione', `INFRAZIONI.${k}.testo`, 'testo', { classe: 'largo' })}${campo('Franchi', `INFRAZIONI.${k}.multa`, 'num')}${campo('Sequestro totale', `INFRAZIONI.${k}.tutto`, 'si')}</div>`).join('')}</section>`],

  valli: ['Valli', () => `<h1>Valli</h1><p class="intro">Folla: quanta gente ci va, da 0 a 100%. Bosco: quanto è generoso, 1 è la norma.</p><section class="scheda">${Object.entries(dati.VALLI).map(([k, x]) => `<div class="riga valle">${campo('Nome', `VALLI.${k}.nome`)}${campo('Motto', `VALLI.${k}.motto`, 'testo', { classe: 'largo' })}${campo('Quota', `VALLI.${k}.quota`, 'num', { passo: 50 })}${campo('Folla', `VALLI.${k}.folla`, 'num', { passo: 0.05 })}${campo('Bosco', `VALLI.${k}.habitat`, 'num', { passo: 0.05 })}</div>`).join('')}</section>
    <section class="scheda"><h2>Regole mostrate</h2>${Object.keys(dati.PAESI).map(k => `<div class="riga">${campo('Paese', `PAESI.${k}.nome`)}${campo('Limite, kg', `PAESI.${k}.limite`, 'num', { passo: 0.5 })}${campo('Regola', `PAESI.${k}.regola`, 'testo', { classe: 'largo' })}</div>`).join('')}</section>`],

  testi: ['Altri testi', () => `<h1>Altri testi</h1><p class="intro">Un parametro fra graffe, come {costoGrotto}, diventa il suo valore nel gioco. ${VARIANTI}</p>
    ${Object.entries({ CH: 'Controllore in Svizzera', IT: 'Forestali in Italia' }).map(([k, t]) => `<section class="scheda"><h2>${t}</h2>${campo('Titolo', `CONTROLLO.${k}.titolo`)}${campo('Domanda', `CONTROLLO.${k}.testo`, 'area')}${campo('Terza risposta', `CONTROLLO.${k}.terza`)}${campo('Se riesce', `CONTROLLO.${k}.terzaBene`, 'area')}${campo('Se va male', `CONTROLLO.${k}.terzaMale`, 'area')}</section>`).join('')}
    <section class="scheda"><h2>Risposte ai controlli</h2>${foglie('MOSSE')}</section>
    <section class="scheda"><h2>Detti sulla luna</h2>${dati.LUNE.map((_, i) => campo(`Detto ${i + 1}`, `LUNE.${i}`)).join('')}</section>
    <section class="scheda"><h2>Titoli finali</h2>${dati.TITOLI.map((t, i) => `<div class="riga">${campo('Da punti', `TITOLI.${i}.0`, 'num', { passo: 100 })}${campo('Titolo', `TITOLI.${i}.1`)}${campo('Motto', `TITOLI.${i}.2`, 'testo', { classe: 'largo' })}</div>`).join('')}</section>`],
};
const frasi = via => leggi(via).map((_, i) => `<div class="effetto">${campo(`Frase ${i + 1}`, `${via}.${i}`)}${azione('via', 'Togli', `${via}.${i}`, 'togli')}</div>`).join('') + `<p class="comandi">${azione('aggiungi', 'Aggiungi frase', via)}</p>`;
// Effetti: quelli presenti si modificano, gli altri si aggiungono dal menu. chiave: dove stanno nei dati.
function editorEffetti(via, catalogo, chiave = 'effetti') {
  const presenti = leggi(via)[chiave] ?? {}, forma = e => e.tipo === 'si' || e.neutro === false ? 'si' : e.tipo === 'prob' ? 'quota' : 'num';
  return `${Object.keys(presenti).map(k => { const w = `${via}.${chiave}.${k}`; return `<div class="effetto">${forma(catalogo[k]) === 'si' ? `<div class="campo"><span>${catalogo[k].nome}</span><b>Attivo</b></div>` : campo(catalogo[k].nome, w, forma(catalogo[k]), { passo: ['ritardo', 'anticipo'].includes(k) ? 0.5 : k === 'sentieri' ? 1 : catalogo[k].neutro === 0 ? 1 : 0.05 })}${azione('togliEffetto', 'Togli', w, 'togli')}</div>`; }).join('')}
    <label class="campo"><span>Aggiungi un effetto</span><select data-effetto="${via}" data-chiave="${chiave}"><option value="">Scegli…</option>${Object.entries(catalogo).filter(([k]) => !(k in presenti)).map(([k, e]) => `<option value="${k}">${e.nome}</option>`).join('')}</select></label>`;
}
// Tutti i testi dentro un ramo dei dati, un campo ciascuno
const NOMI = { dichiara: 'Dichiara', nascondi: 'Nascondi', chiacchiera: 'Attacca bottone', con: 'con', testo: 'risposta', nota: 'nota', bene: 'se riesce', male: 'se va male', esiti: '', buoni: 'buoni', tossici: 'velenosi', sempre: '', titolo: 'titolo', vendi: 'Vendi', controllo: 'Controllo', risotto: 'Risotto', grotto: 'Grotto', sopralluogo: 'Sopralluogo', riposo: 'Divano', visita: 'Visita', pancia: 'Mal di pancia', ospedale: 'Ospedale', cartina: 'sulla cartina', bosco: 'nel bosco', domenica: 'la domenica', sera: 'il ripasso della sera' };
function foglie(via, passi = []) {
  return Object.entries(leggi(via)).filter(([k]) => k !== 'scena' && k !== 'domani').map(([k, v]) => {
    const qui = [...passi, NOMI[k] ?? dati.GADGET[k]?.nome ?? k].filter(Boolean);
    return typeof v === 'string' ? campo(esc(qui.join(', ')), `${via}.${k}`, v.length > 70 ? 'area' : 'testo') : foglie(`${via}.${k}`, qui);
  }).join('');
}

// ---- Simulatore ----
const respiro = () => new Promise(ok => setTimeout(ok));
const tutti = () => Object.fromEntries(Object.keys(STRATEGIE).map(k => [k, simula(k, 500, [], giocatore)]));
let base, base300; // risultati della versione salvata
function disegnaBarre() {
  setTimeout(() => {
    if (!$('#barre')) return;
    const ora = tutti(), max = Math.max(...Object.values(ora).map(r => r.punti), ...Object.values(base).map(r => r.punti));
    freq = ora.tipico.visti;
    $('#barre').innerHTML = `<table class="tabella"><thead><tr><th>Giocatore</th><th class="lunga">Punti${modificato() ? ', la tacca è la versione salvata' : ''}</th><th>Differenza</th><th>Kg</th><th>Verbali</th><th>Tappe</th><th>Incidenti</th><th>Ospedale</th><th>Commissioni</th><th>Storie finite</th><th>Franchi finali</th></tr></thead><tbody>${Object.entries(ora).map(([k, r]) => {
      const d = Math.round(r.punti - base[k].punti);
      return `<tr title="${STRATEGIE[k].nome}: ${num(r.punti)} punti, prima ${num(base[k].punti)}"><th>${STRATEGIE[k].nome}</th><td class="lunga"><span class="stecca"><i style="width:${Math.max(0, r.punti / max * 100)}%"></i>${modificato() ? `<u style="left:${Math.max(0, base[k].punti / max * 100)}%"></u>` : ''}</span><b>${r.punti < 0 ? segno(Math.round(r.punti)) : num(r.punti)}</b></td><td>${d ? segno(d) : '='}</td><td>${num(r.kg, 1)}</td><td>${num(r.verbali, 1)}</td><td>${num(r.tappe, 1)}</td><td>${num(r.guai, 1)}</td><td>${num(r.ospedale, 1)}</td><td>${Math.round(r.commissione * 100)}%</td><td>${num(r.storie, 1)}</td><td>${segno(Math.round(r.franchi))}</td></tr>`;
    }).join('')}</tbody></table>`;
  });
}
// Quante volte il giocatore tipico riesce in ogni commissione, senza farci caso. Le proprie capitano solo al loro personaggio.
function contaRiuscite() {
  const somma = {};
  for (const tipo of Object.keys(dati.GIOCATORI)) for (const [id, [ok, n]] of Object.entries(simula('tipico', 300, [], tipo).incarichi)) somma[id] = [(somma[id]?.[0] ?? 0) + ok, (somma[id]?.[1] ?? 0) + n];
  return somma;
}
function mostraRiuscite() {
  setTimeout(() => {
    if (ultimaPagina !== 'domenica' || controlla(dati).length) return;
    const conti = contaRiuscite();
    pagina.querySelectorAll('[data-riuscita]').forEach(n => {
      const [riuscite, volte] = conti[n.dataset.riuscita] ?? [0, 0];
      n.textContent = volte ? `Il giocatore tipico ci riesce ${Math.round(riuscite / volte * 100)} volte su 100, senza farci apposta.` : '';
    });
  });
}
async function calcolaGadget() {
  const nomi = Object.keys(STRATEGIE), senza = nomi.map(k => simula(k, 300, [], giocatore).punti), righe = [];
  for (const [id, o] of Object.entries(dati.GADGET)) {
    righe.push(`<tr><th>${esc(o.nome)}</th>${nomi.map((k, i) => { const v = Math.round(simula(k, 300, [id], giocatore).punti - senza[i]), f = Math.min(1, Math.abs(v) / 200); return `<td style="background:color-mix(in srgb, ${v > 0 ? '#3a7f9c' : '#c9772b'} ${Math.round(f * 55)}%, #f1ece0)">${segno(v)}</td>`; }).join('')}</tr>`);
    if (!$('#valori')) return;
    $('#valori').innerHTML = `<table class="tabella calore"><thead><tr><th>Gadget</th>${nomi.map(k => `<th>${STRATEGIE[k].nome}</th>`).join('')}</tr></thead><tbody>${righe.join('')}</tbody></table>`;
    await respiro();
  }
}

async function calcolaEquilibrio() {
  const nomi = Object.keys(STRATEGIE), righe = [];
  for (const [tipo, o] of Object.entries(dati.GIOCATORI)) {
    righe.push(`<tr><th>${nudo(o.nome)}</th>${nomi.map(k => `<td>${num(simula(k, 500, [], tipo).punti)}</td>`).join('')}</tr>`);
    if (!$('#equilibrio')) return;
    $('#equilibrio').innerHTML = `<table class="tabella"><thead><tr><th>Personaggio</th>${nomi.map(k => `<th>${STRATEGIE[k].nome}</th>`).join('')}</tr></thead><tbody>${righe.join('')}</tbody></table>`;
    await respiro();
  }
}

// ---- Stato, salvataggio, azioni ----
const impronta = () => JSON.stringify(dati);
let salvato = impronta(), puoSalvare = false, timer;
const modificato = () => impronta() !== salvato;
function aggiorna(messaggio) {
  const errori = controlla(dati), mod = modificato();
  $('#stato').innerHTML = messaggio ? esc(messaggio) : errori.length ? `<b>Da sistemare:</b> ${esc(errori[0])}${errori.length > 1 ? ` (e ${errori.length - 1} in più)` : ''}` : !puoSalvare ? 'Qui puoi solo provare. Per salvare avvia il gioco sul tuo computer con npm start.' : mod ? 'Modifiche non salvate' : 'Tutto salvato';
  $('#stato').className = errori.length ? 'errore' : '';
  $('#salva').hidden = !puoSalvare;
  $('#salva').disabled = !mod || errori.length > 0;
  $('#annulla').disabled = !mod;
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (errori.length) return;
    const r = simula('tipico', 300, [], giocatore), d = Math.round(r.punti - base300);
    freq = r.visti;
    if (ultimaPagina === 'domenica') mostraRiuscite();
    $('#polso').innerHTML = `<b>${num(r.punti)}</b> punti medi<br>${nudo(dati.GIOCATORI[giocatore].nome)}, giocatore tipico${d ? `<br><strong>${segno(d)}</strong> con le modifiche` : ''}`;
    if (ultimaPagina === 'simulatore') disegnaBarre();
  }, 350);
}
function mostra() {
  const id = PAGINE[location.hash.slice(1)] ? location.hash.slice(1) : 'simulatore', y = id === ultimaPagina ? scrollY : 0;
  aperto = Math.min(aperto, dati.IMPREVISTI.length - 1);
  ultimaPagina = id;
  $('#sezioni').innerHTML = Object.entries(PAGINE).map(([k, [nome]]) => `<li><a href="#${k}"${k === id ? ' aria-current="page"' : ''}>${nome}</a></li>`).join('');
  pagina.innerHTML = PAGINE[id][1]();
  scrollTo(0, y);
  PAGINE[id][2]?.();
}
const codice = (nome, occupati) => { let c = nome, n = 2; while (occupati.includes(c)) c = nome + n++; return c; };

const FAI = {
  apri: k => { aperto = +k; mostra(); scrollTo(0, 0); },
  vaiImprevisto: k => { aperto = +k; location.hash = 'imprevisti'; },
  gadget: calcolaGadget,
  equilibrio: calcolaEquilibrio,
  nuovaSpecie: () => { dati.SPECIE[codice('specie', Object.keys(dati.SPECIE))] = { nome: 'Nuova specie', forma: NOMI_FORME[0], colore: '#a4552b', peso: 1, dove: Object.keys(dati.LUOGHI).slice(0, 1) }; mostra(); },
  nuovoImprevisto: () => {
    dati.IMPREVISTI.push({ id: codice('nuovo', dati.IMPREVISTI.map(i => i.id)), titolo: 'Nuovo imprevisto', testo: 'Che cosa succede?', scena: 'raccolto', momento: 'strada', quando: {}, scelte: [{ testo: 'Prima risposta', esiti: [{ testo: 'Che cosa ne esce?' }] }] });
    aperto = dati.IMPREVISTI.length - 1; mostra(); scrollTo(0, 0);
  },
  duplica: k => { const c = structuredClone(dati.IMPREVISTI[k]); c.id = codice(c.id, dati.IMPREVISTI.map(i => i.id)); c.titolo += ' (copia)'; dati.IMPREVISTI.splice(aperto = +k + 1, 0, c); mostra(); scrollTo(0, 0); },
  nuovaRisposta: via => { leggi(via).scelte.push({ testo: 'Nuova risposta', esiti: [{ testo: 'Che cosa ne esce?' }] }); mostra(); },
  nuovoEsito: via => { leggi(via).esiti.push({ testo: 'Un altro finale' }); mostra(); },
  // un elemento nuovo in un elenco, già valido
  aggiungi: via => {
    const lista = leggi(via), id = codice('nuovo', lista.map(x => x.id));
    lista.push({
      GUAI: () => ({ titolo: 'Nuovo guaio', scena: 'niente', perdi: 0.5, testo: 'Che cosa va storto?' }), SORPRESE: () => ({ testo: 'E una cosa inaspettata.', rep: 1 }),
      EVENTI: () => ({ id, nome: 'Nuovo evento', testo: 'Che cosa succede in valle?', valli: Object.keys(dati.VALLI).slice(0, 1), effetti: {} }),
      FONTI: () => ({ id, nome: 'Nuova fonte', dice: 'bene', verita: 0.5, frasi: ['«Vai in {valle}».'] }), RIVALI: () => ({ id, nome: 'Nuovo rivale', strategia: 'tipico', battuta: '«Ci vediamo al grotto».' }),
      COMMISSIONI: () => ({ id, nome: 'Nuova commissione', testo: 'Che cosa ti chiedono? Servono {quanto} kg.', tipo: 'kg', quanto: 5, premio: { rep: 5 }, grazie: 'Come ti ringraziano?' }),
      DOMANDE: () => ({ id, chi: Object.keys(dati.PERSONAGGI)[0], testo: 'Nuova domanda?', giusta: 'Quella giusta', sbagliate: ['Una sbagliata', 'Un’altra sbagliata'], spiegazione: 'Perché è così?', fonte: 'https://' }),
      OCCASIONI: () => ({ id, nome: 'Nuova occasione', testo: 'Che cosa succede oggi?', attivita: 'grotto', premio: { rep: 2 } }),
    }[via]?.() ?? (via.startsWith('FONTI') ? '«Vai in {valle}».' : 'Una frase nuova.'));
    mostra();
  },
  nuovaPartenza: via => { const l = leggi(via); l.push({ ...structuredClone(l[0]), citta: 'Nuova città' }); mostra(); },
  nuovoLuogo: () => { dati.LUOGHI[codice('sentiero', Object.keys(dati.LUOGHI))] = { nome: 'Nuovo sentiero', indizio: 'Che cosa si nota da qui?', scena: 'raccolto', resa: 1, rischio: 0 }; mostra(); },
  nuovoGadget: () => { dati.GADGET[codice('gadget', Object.keys(dati.GADGET))] = { nome: 'Nuovo gadget', prezzo: 30, testo: 'A che cosa serve?', effetti: {} }; mostra(); scrollTo(0, document.body.scrollHeight); },
  togliEffetto: via => { scrivi(via); mostra(); },
  via: via => { const passi = via.split('.'), k = passi.pop(), o = leggi(passi.join('.')); if (Array.isArray(o)) o.splice(+k, 1); else delete o[k]; mostra(); },
};

pagina.addEventListener('input', e => {
  const c = e.target, { via, tipo } = c.dataset;
  // cambia il personaggio del simulatore: anche la versione salvata va rifatta con lui
  if (c.id === 'giocatore') { giocatore = c.value; const ora = impronta(); ripristina(salvato); prendiBase(); ripristina(ora); mostra(); return aggiorna(); }
  if (c.dataset.effetto) {
    const evento = c.dataset.effetto.startsWith('EVENTI'), e = (evento ? EFFETTI_EVENTO : EFFETTI)[c.value];
    (leggi(c.dataset.effetto)[c.dataset.chiave] ??= {})[c.value] = evento ? { 1: 1.2, 0: 1, false: true }[e.neutro] : { sentieri: 1, anticipo: 0.5 }[c.value] ?? { si: true, per: 1.1, piu: 0.1, prob: 0.5 }[e.tipo];
    mostra();
    return aggiorna();
  }
  if (!via) return;
  if (tipo === 'lista') { const v = [...pagina.querySelectorAll(`[data-via="${via}"]:checked`)].map(x => /^\d+$/.test(x.value) ? +x.value : x.value); scrivi(via, v.length ? v : /^EVENTI.*\.valli$|\.dove$/.test(via) ? [] : undefined); }
  else if (tipo === 'si') scrivi(via, c.checked || (/\.(dritta|segno|confine)$/.test(via) ? undefined : false));
  else if (tipo === 'uno') {
    scrivi(via, c.value || undefined);
    // un guaio con un gadget che salva ha bisogno anche del suo racconto
    if (via.endsWith('.salva')) { const x = leggi(via.slice(0, -6)); if (!c.value) delete x.salvo; else x.salvo ??= `Per fortuna avevi con te: ${dati.GADGET[c.value].nome}.`; mostra(); }
    // una puntata appartiene a un personaggio, un imprevisto qualunque no
    if (via.endsWith('.storia')) { const x = leggi(via.slice(0, -7)); if (c.value) x.puntata ??= 1; else { delete x.puntata; delete x.tono; x.scelte.forEach(s => s.esiti.forEach(e => { delete e.legame; })); } mostra(); }
    if (/^COMMISSIONI\.\d+\.tipo$/.test(via)) { const x = leggi(via.slice(0, -5)); if (c.value === 'specie') x.quale ??= Object.keys(dati.SPECIE)[0]; else delete x.quale; mostra(); }
  }
  else if (tipo === 'testo') scrivi(via, c.value || (via.endsWith('.curiosita') ? undefined : ''));
  else {
    // un campo obbligatorio svuotato resta non valido e blocca il salvataggio
    const v = c.value === '' ? ('facoltativo' in c.dataset ? undefined : null) : tipo === 'quota' ? +(c.value / 100).toFixed(4) : +c.value;
    scrivi(via, v);
    if (tipo === 'quota') pagina.querySelectorAll(`[data-via="${via}"]`).forEach(x => { if (x !== c) x.value = c.value; });
  }
  if (via.endsWith('.scena') && via.startsWith('IMPREVISTI')) pagina.querySelector('.anteprima').innerHTML = scena(c.value);
  if (via.endsWith('.titolo') && via.startsWith('IMPREVISTI')) pagina.querySelector('.elenco [aria-current=true]').firstChild.textContent = declina(c.value);
  if (via.startsWith('SPECIE.')) { const n = pagina.querySelector(`[data-fungo="${via.split('.')[1]}"]`); n.innerHTML = fungo(n.dataset.fungo, [n.dataset.segno]); }
  pagina.querySelectorAll('[data-odds]').forEach(n => { n.outerHTML = esitiBarra(n.dataset.odds); });
  pagina.querySelectorAll('[data-punti]').forEach(n => { n.innerHTML = chip(leggi(n.dataset.punti)); });
  aggiorna();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fai]');
  if (!b) return;
  // Per eliminare servono due clic
  if (b.dataset.fai === 'via' && !b.dataset.sicuro) { b.dataset.sicuro = 1; b.textContent = 'Sicuro? Clicca ancora'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sicuro; mostra(); } }, 4000); return; }
  FAI[b.dataset.fai](b.dataset.arg);
  if (!['apri', 'gadget', 'equilibrio'].includes(b.dataset.fai)) aggiorna();
});
function ripristina(testo) {
  for (const [k, v] of Object.entries(JSON.parse(testo))) {
    if (Array.isArray(v)) dati[k].splice(0, Infinity, ...v);
    else { Object.keys(dati[k]).forEach(x => delete dati[k][x]); Object.assign(dati[k], v); }
  }
}
$('#annulla').addEventListener('click', () => { ripristina(salvato); mostra(); aggiorna(); });
$('#salva').addEventListener('click', async () => {
  const corpo = impronta();
  $('#salva').disabled = true;
  try {
    const r = await fetch('/api/dati', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: corpo }), esito = await r.json();
    if (!r.ok) return aggiorna('Non salvato. ' + esito.errori[0]);
    salvato = corpo;
    prendiBase();
    mostra();
    aggiorna(modificato() ? undefined : 'Salvato in src/dati.js. Ricarica il gioco per provarlo.');
  } catch { aggiorna('Non salvato: il server locale non risponde. Le modifiche sono ancora qui.'); $('#salva').disabled = false; }
});
addEventListener('beforeunload', e => { if (modificato()) e.preventDefault(); });
addEventListener('hashchange', mostra);

function prendiBase() { base = tutti(); base300 = simula('tipico', 300, [], giocatore).punti; freq = base.tipico.visti; }
prendiBase();
mostra();
fetch('/api/dati').then(r => r.ok && r.json()).then(r => { puoSalvare = !!r?.salva; }).catch(() => {}).finally(() => aggiorna());
