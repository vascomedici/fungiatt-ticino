// Dashboard: modifica in memoria gli stessi oggetti che usa la logica di gioco, quindi il simulatore vede subito le modifiche.
// Il salvataggio passa dal server locale (npm start). Online si può solo provare.
import * as modulo from './dati.js';
import { EFFETTI, EFFETTI_EVENTO, CONDIZIONI, MOMENTI, probabilita, valore, valoreAtteso } from './gioco.js';
import { scena, icona, NOMI_SCENE } from './disegni.js';
import { STRATEGIE, simula } from './simula.js';
import { controlla, SEZIONI, QUOTE } from './controlla.js';

const dati = Object.fromEntries(SEZIONI.map(s => [s, modulo[s]]));
const $ = s => document.querySelector(s), pagina = $('#pagina');
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const num = (x, d = 0) => x.toLocaleString('it-CH', { maximumFractionDigits: d, minimumFractionDigits: d });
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
    nascondi: ['Nascondere i funghi riesce', 'Il thermos si aggiunge qui'], chiacchiera: ['Attaccare bottone riesce', 'Il nocino si aggiunge qui'],
    multaNascondi: ['Multa se ti scoprono a nascondere', 'Moltiplica la multa base'], multaChiacchiera: ['Multa se il bottone non attacca', 'Moltiplica la multa base'], recidiva: ['Aumento per ogni verbale già preso', '0,5 vuol dire metà multa in più ogni volta'],
  },
  'Funghi dubbi': { dubbi: ['Ne trovi, a ogni tappa'], tossici: ['Quelli dubbi sono velenosi'], micologia: ['Dubbi in meno per ogni domenica al controllo'] },
  'Bosco a tappe': {
    kgMassimi: ['Chili nel bosco in una giornata perfetta'], quotaTappa: ['Parte che raccogli a ogni tappa'], affinita: ['Raccolto nel posto giusto', 'Moltiplicatore quando il sentiero è adatto a pioggia o temperatura'],
    rischioTappa: ['Rischio in più a ogni tappa', 'La prima è sempre sicura'], tappeMassime: ['Tappe al massimo'], sorpresa: ['Sorpresa, a ogni tappa'],
  },
  'Cartina e indizi': {
    eventiSabato: ['Eventi ogni sabato', 'Al massimo uno per valle'], vociSabato: ['Voci ogni sabato'], gradiIdeali: ['Temperatura ideale, °C'], erroreOcchio: ['Errore di peso a occhio', 'Massimo, in più o in meno'], luceDalle: ['Ora in cui fa chiaro', '6,5 vuol dire 6:30'], resaBuio: ['Raccolto al buio senza lampada'],
    settimanaPiovosa: ['Settimana di pioggia vera'], favonio: ['Sabato di favonio'],
  },
  'Soldi e punti': {
    budget: ['Franchi all’inizio'], postiZaino: ['Posti nello zaino'], prezzoKg: ['Prezzo di un chilo al ristorante'], costoGrotto: ['Costo del grotto'], repGrotto: ['Reputazione dal grotto'],
    costoPatentino: ['Costo del patentino'], orePatentino: ['Ore perse per il patentino'], puntiKg: ['Punti per chilo'], puntiRep: ['Punti per reputazione'],
  },
};
let aperto = 0, freq, ultimaPagina;

const chip = (e) => { const v = Math.round(valore(e)); return `<b class="punti ${v > 0 ? 'su' : v < 0 ? 'giu' : ''}">${segno(v)}</b>`; };
function esitiBarra(via) {
  const s = leggi(via), q = probabilita(s);
  return `<div class="odds" data-odds="${via}"><div class="nastro">${q.map((x, i) => `<i style="flex:${x}" class="${valore(s.esiti[i]) >= 0 ? 'su' : 'giu'}" title="${esc(s.esiti[i].testo)}">${Math.round(x * 100)}%</i>`).join('')}</div><span>In media ${segno(Math.round(valoreAtteso(s)))} punti</span></div>`;
}

const PAGINE = {
  simulatore: ['Simulatore', () => `<h1>Simulatore</h1><p class="intro">Quattro giocatori automatici giocano 500 stagioni ciascuno, sempre le stesse. Così vedi subito l’effetto di una modifica, anche prima di salvarla.</p>
    <section><h2>Punti medi</h2><div id="barre">Calcolo…</div></section>
    <section><h2>Quanto vale ogni gadget</h2><p>Punti in più o in meno a fine stagione comprandolo subito, prezzo compreso. Un buon gadget serve a qualcuno, non a tutti.</p>${azione('gadget', 'Calcola', '', 'forte')}<div id="valori"></div></section>`, disegnaBarre],

  imprevisti: ['Imprevisti', () => {
    const i = dati.IMPREVISTI[aperto], v = `IMPREVISTI.${aperto}`;
    const gadget = [['', 'Sempre disponibile'], ...Object.entries(dati.GADGET).map(([k, g]) => [k, 'Serve: ' + g.nome])];
    return `<h1>Imprevisti</h1><p class="intro">Ogni sabato ne può uscire uno. «Bosco ×» agisce su quello che resta da trovare, «Gerla ×» sui funghi già presi. Il peso dice quanto è probabile un esito rispetto agli altri della stessa risposta.</p>
    <div class="due"><ul class="elenco">${dati.IMPREVISTI.map((x, k) => `<li><button type="button" data-fai="apri" data-arg="${k}" aria-current="${k === aperto}">${esc(x.titolo)}<small>${freq ? `${Math.round(freq[x.id] * 100) || 0} stagioni su 100` : '&nbsp;'}</small></button></li>`).join('')}<li>${azione('nuovoImprevisto', 'Nuovo imprevisto', '', 'forte')}</li></ul>
    <div class="scheda"><div class="anteprima">${scena(i.scena)}</div>
      ${campo('Titolo', `${v}.titolo`)}${campo('Domanda', `${v}.testo`, 'area')}
      <div class="riga">${campo('Scena', `${v}.scena`, 'uno', { voci: NOMI_SCENE.map(n => [n, n]) })}${campo('Momento', `${v}.momento`, 'uno', { voci: Object.entries(MOMENTI) })}${campo('Dalle ore', `${v}.quando.dalle`, 'num', { passo: 0.5, facoltativo: true, vuoto: '0' })}${campo('Prima delle', `${v}.quando.prima`, 'num', { passo: 0.5, facoltativo: true, vuoto: '24' })}</div>
      <div class="riga"><div class="campo"><span>Dove (nessuno: ovunque)</span>${fra(`${v}.quando.paesi`, Object.entries(dati.PAESI).map(([k, p]) => [k, p.nome]))}</div><div class="campo"><span>Quando (nessuno: sempre)</span>${fra(`${v}.quando.mesi`, [[8, 'agosto'], [9, 'settembre'], [10, 'ottobre']])}</div></div>
      <h2>Risposte</h2>${i.scelte.map((s, n) => { const w = `${v}.scelte.${n}`; return `<fieldset class="risposta"><legend>Risposta ${n + 1}</legend>
        <div class="riga">${campo('Testo', `${w}.testo`, 'testo', { classe: 'largo' })}${campo('Gadget', `${w}.serve`, 'uno', { voci: gadget })}</div>
        ${esitiBarra(w)}
        ${s.esiti.map((e, m) => { const z = `${w}.esiti.${m}`; return `<div class="esito">${campo(`Esito ${m + 1}`, `${z}.testo`, 'area')}
          <div class="riga">${campo('Peso', `${z}.p`, 'num', { facoltativo: true, vuoto: '1' })}${campo('Bosco ×', `${z}.resa`, 'num', { passo: 0.05, facoltativo: true, vuoto: '1' })}${campo('Gerla ×', `${z}.gerla`, 'num', { passo: 0.05, facoltativo: true, vuoto: '1' })}${campo('Reputazione', `${z}.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${z}.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Dritta', `${z}.dritta`, 'si')}<div class="campo"><span>Punti</span><span data-punti="${z}">${chip(e)}</span></div>${s.esiti.length > 1 ? azione('via', 'Togli esito', z, 'togli') : ''}</div></div>`; }).join('')}
        <p class="comandi">${azione('nuovoEsito', 'Aggiungi esito', w)}${i.scelte.length > 1 ? azione('via', 'Elimina risposta', w, 'togli') : ''}</p></fieldset>`; }).join('')}
      <p class="comandi">${azione('nuovaRisposta', 'Aggiungi risposta', v, 'forte')}${azione('duplica', 'Duplica imprevisto', aperto)}${dati.IMPREVISTI.length > 1 ? azione('via', 'Elimina imprevisto', v, 'togli') : ''}</p></div></div>`;
  }],

  gadget: ['Gadget', () => `<h1>Gadget</h1><p class="intro">Ogni gadget ha un prezzo, degli effetti sulle probabilità e può sbloccare risposte negli imprevisti.</p>
    <div class="griglia">${Object.entries(dati.GADGET).map(([id, o]) => {
      const v = `GADGET.${id}`, salva = dati.GUAI.filter(x => x.salva === id).map(x => x.titolo);
      const usi = dati.IMPREVISTI.flatMap(i => i.scelte.filter(s => s.serve === id).map(() => i.titolo));
      return `<section class="scheda"><div class="testa">${icona(id)}<div>${campo('Nome', `${v}.nome`)}${campo('Prezzo in franchi', `${v}.prezzo`, 'num')}</div></div>${campo('Descrizione', `${v}.testo`, 'area')}
        ${editorEffetti(v, EFFETTI)}
        ${salva.length ? `<p class="usi">Salva da: ${salva.map(esc).join(', ')}.</p>` : ''}<p class="usi">${usi.length ? `Sblocca risposte in: ${usi.map(esc).join(', ')}.` : 'Non sblocca risposte. Puoi collegarlo dalla sezione Imprevisti.'}</p>
        <p class="comandi">${azione('via', 'Elimina gadget', v, 'togli')}</p></section>`;
    }).join('')}</div><p class="comandi">${azione('nuovoGadget', 'Nuovo gadget', '', 'forte')}</p>`],

  bosco: ['Bosco', () => {
    const gadget = [['', 'Niente'], ...Object.entries(dati.GADGET).map(([k, x]) => [k, x.nome])], scene = NOMI_SCENE.map(n => [n, n]);
    return `<h1>Bosco</h1><p class="intro">A ogni tappa il giocatore sceglie fra due sentieri o torna a casa. Il rischio del sentiero si somma a quello della tappa.</p>
    <div class="griglia">${Object.keys(dati.LUOGHI).map(k => { const v = `LUOGHI.${k}`; return `<section class="scheda"><h2>${esc(dati.LUOGHI[k].nome)}</h2>${campo('Nome', `${v}.nome`)}${campo('Indizio', `${v}.indizio`, 'area')}
      <div class="riga">${campo('Raccolto ×', `${v}.resa`, 'num', { passo: 0.05 })}${campo('Rischio, da −1 a 1', `${v}.rischio`, 'num', { passo: 0.01 })}</div><div class="riga">${campo('Rende di più con', `${v}.ama`, 'uno', { voci: [['', 'Niente in particolare'], ...Object.entries(CONDIZIONI).map(([c, x]) => [c, x.nome])] })}${campo('Scena', `${v}.scena`, 'uno', { voci: scene })}</div>
      <p class="comandi">${azione('via', 'Elimina', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('nuovoLuogo', 'Nuovo sentiero', '', 'forte')}</p>
    <section class="scheda"><h2>Guai</h2>${dati.GUAI.map((x, i) => { const v = `GUAI.${i}`; return `<fieldset class="risposta"><legend>${esc(x.titolo)}</legend><div class="riga">${campo('Titolo', `${v}.titolo`)}${campo('Scena', `${v}.scena`, 'uno', { voci: scene })}${campo('Ti salva', `${v}.salva`, 'uno', { voci: gadget })}</div>${campo('Parte di gerla persa', `${v}.perdi`, 'quota')}${campo('Racconto', `${v}.testo`, 'area')}${x.salva ? campo('Racconto se ti salvi', `${v}.salvo`, 'area') : ''}<p class="comandi">${azione('via', 'Elimina guaio', v, 'togli')}</p></fieldset>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuovo guaio', 'GUAI', 'forte')}</p></section>
    <section class="scheda"><h2>Sorprese</h2>${dati.SORPRESE.map((_, i) => { const v = `SORPRESE.${i}`; return `<div class="riga">${campo('Testo', `${v}.testo`, 'testo', { classe: 'largo' })}${campo('Kg', `${v}.kg`, 'num', { passo: 0.1, facoltativo: true, vuoto: '0' })}${campo('Reputazione', `${v}.rep`, 'num', { facoltativo: true, vuoto: '0' })}${campo('Franchi', `${v}.franchi`, 'num', { facoltativo: true, vuoto: '0' })}${azione('via', 'Togli', v, 'togli')}</div>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuova sorpresa', 'SORPRESE', 'forte')}</p></section>
    <section class="scheda"><h2>Che cosa trovi</h2>${Object.entries({ niente: 'Quasi niente', pochi: 'Pochi', bene: 'Un bel po’', tanti: 'Tantissimi' }).map(([k, t]) => `<h3>${t}</h3>${frasi(`RITROVI.${k}`)}`).join('')}</section>`;
  }],

  eventi: ['Eventi e voci', () => `<h1>Eventi e voci</h1><p class="intro">Quello che si vede e si sente sulla cartina prima di partire, oltre alla meteo.</p>
    <div class="griglia">${dati.EVENTI.map((e, i) => { const v = `EVENTI.${i}`; return `<section class="scheda"><div class="testa">${icona(e.id)}<div>${campo('Nome', `${v}.nome`)}${campo('Testo', `${v}.testo`, 'area')}</div></div>
      ${editorEffetti(v, EFFETTI_EVENTO)}<div class="campo"><span>Valli possibili</span>${fra(`${v}.valli`, Object.entries(dati.VALLI).map(([k, x]) => [k, x.nome]))}</div><div class="campo"><span>Mesi (nessuno: sempre)</span>${fra(`${v}.mesi`, [[8, 'agosto'], [9, 'settembre'], [10, 'ottobre']])}</div>
      <p class="comandi">${azione('via', 'Elimina evento', v, 'togli')}</p></section>`; }).join('')}</div><p class="comandi">${azione('aggiungi', 'Nuovo evento', 'EVENTI', 'forte')}</p>
    <section class="scheda"><h2>Voci di paese</h2><p>Una buona valle è fra le prime tre del sabato, una cattiva nella metà peggiore. Ogni stagione una fonte a caso sale al 95% e un’altra scende al 10%.</p>${dati.FONTI.map((f, i) => { const v = `FONTI.${i}`; return `<fieldset class="risposta"><legend>${esc(f.nome)}</legend><div class="riga">${campo('Nome', `${v}.nome`)}${campo('Parla di', `${v}.dice`, 'uno', { voci: [['bene', 'valli buone'], ['male', 'valli da evitare']] })}</div>${campo('Dice la verità', `${v}.verita`, 'quota')}${frasi(`${v}.frasi`)}<p class="comandi">${azione('via', 'Elimina fonte', v, 'togli')}</p></fieldset>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuova fonte', 'FONTI', 'forte')}</p></section>
    <section class="scheda"><h2>Rivali al grotto</h2>${dati.RIVALI.map((_, i) => { const v = `RIVALI.${i}`; return `<div class="riga">${campo('Nome', `${v}.nome`)}${campo('Come gioca', `${v}.strategia`, 'uno', { voci: Object.entries(STRATEGIE).map(([k, s]) => [k, s.nome]) })}${campo('Sempre primo', `${v}.primo`, 'si')}${campo('Battuta', `${v}.battuta`, 'testo', { classe: 'largo' })}${azione('via', 'Togli', v, 'togli')}</div>`; }).join('')}<p class="comandi">${azione('aggiungi', 'Nuovo rivale', 'RIVALI', 'forte')}</p></section>`],

  probabilita: ['Probabilità', () => `<h1>Probabilità e regole</h1><p class="intro">I numeri che governano il gioco, senza gadget.</p>${Object.entries(PARAM).map(([gruppo, voci]) => `<section class="scheda"><h2>${gruppo}</h2>
    ${Object.entries(voci).map(([k, [nome, aiuto]]) => campo(nome, `PARAMETRI.${k}`, QUOTE.includes(k) ? 'quota' : 'num', { passo: 0.5, aiuto, classe: 'disteso' })).join('')}</section>`).join('')}
    <section class="scheda"><h2>Multe</h2>${Object.entries(dati.INFRAZIONI).map(([k, i]) => `<div class="riga">${campo('Infrazione', `INFRAZIONI.${k}.testo`, 'testo', { classe: 'largo' })}${campo('Franchi', `INFRAZIONI.${k}.multa`, 'num')}${campo('Sequestro totale', `INFRAZIONI.${k}.tutto`, 'si')}</div>`).join('')}</section>`],

  valli: ['Valli', () => `<h1>Valli</h1><p class="intro">Folla: quanta gente ci va, da 0 a 100%. Bosco: quanto è generoso, 1 è la norma.</p><section class="scheda">${Object.entries(dati.VALLI).map(([k, x]) => `<div class="riga valle">${campo('Nome', `VALLI.${k}.nome`)}${campo('Motto', `VALLI.${k}.motto`, 'testo', { classe: 'largo' })}${campo('Quota', `VALLI.${k}.quota`, 'num', { passo: 50 })}${campo('Ore di viaggio', `VALLI.${k}.viaggio`, 'num', { passo: 0.25 })}${campo('Folla', `VALLI.${k}.folla`, 'num', { passo: 0.05 })}${campo('Bosco', `VALLI.${k}.habitat`, 'num', { passo: 0.05 })}</div>`).join('')}</section>
    <section class="scheda"><h2>Regole mostrate</h2>${Object.keys(dati.PAESI).map(k => `<div class="riga">${campo('Paese', `PAESI.${k}.nome`)}${campo('Limite, kg', `PAESI.${k}.limite`, 'num', { passo: 0.5 })}${campo('Regola', `PAESI.${k}.regola`, 'testo', { classe: 'largo' })}</div>`).join('')}</section>`],

  testi: ['Altri testi', () => `<h1>Altri testi</h1><p class="intro">Un parametro fra graffe, come {costoGrotto}, diventa il suo valore nel gioco.</p>
    ${Object.entries({ CH: 'Controllore in Svizzera', IT: 'Forestali in Italia' }).map(([k, t]) => `<section class="scheda"><h2>${t}</h2>${campo('Titolo', `CONTROLLO.${k}.titolo`)}${campo('Domanda', `CONTROLLO.${k}.testo`, 'area')}${campo('Terza risposta', `CONTROLLO.${k}.terza`)}${campo('Se riesce', `CONTROLLO.${k}.terzaBene`, 'area')}${campo('Se va male', `CONTROLLO.${k}.terzaMale`, 'area')}</section>`).join('')}
    <section class="scheda"><h2>Risposte ai controlli</h2>${foglie('MOSSE')}</section>
    <section class="scheda"><h2>La domenica</h2>${foglie('DOMENICA')}</section>
    <section class="scheda"><h2>Detti sulla luna</h2>${dati.LUNE.map((_, i) => campo(`Detto ${i + 1}`, `LUNE.${i}`)).join('')}</section>
    <section class="scheda"><h2>Titoli finali</h2>${dati.TITOLI.map((t, i) => `<div class="riga">${campo('Da punti', `TITOLI.${i}.0`, 'num', { passo: 100 })}${campo('Titolo', `TITOLI.${i}.1`)}${campo('Motto', `TITOLI.${i}.2`, 'testo', { classe: 'largo' })}</div>`).join('')}</section>`],
};
const frasi = via => leggi(via).map((_, i) => `<div class="effetto">${campo(`Frase ${i + 1}`, `${via}.${i}`)}${azione('via', 'Togli', `${via}.${i}`, 'togli')}</div>`).join('') + `<p class="comandi">${azione('aggiungi', 'Aggiungi frase', via)}</p>`;
// Effetti di gadget ed eventi: quelli presenti si modificano, gli altri si aggiungono dal menu
function editorEffetti(via, catalogo) {
  const presenti = leggi(via).effetti, forma = e => e.tipo === 'si' || e.neutro === false ? 'si' : e.tipo === 'prob' ? 'quota' : 'num';
  return `${Object.keys(presenti).map(k => { const w = `${via}.effetti.${k}`; return `<div class="effetto">${forma(catalogo[k]) === 'si' ? `<div class="campo"><span>${catalogo[k].nome}</span><b>Attivo</b></div>` : campo(catalogo[k].nome, w, forma(catalogo[k]), { passo: k === 'ritardo' ? 0.5 : catalogo[k].neutro === 0 ? 1 : 0.05 })}${azione('togliEffetto', 'Togli', w, 'togli')}</div>`; }).join('')}
    <label class="campo"><span>Aggiungi un effetto</span><select data-effetto="${via}"><option value="">Scegli…</option>${Object.entries(catalogo).filter(([k]) => !(k in presenti)).map(([k, e]) => `<option value="${k}">${e.nome}</option>`).join('')}</select></label>`;
}
// Tutti i testi dentro un ramo dei dati, un campo ciascuno
const NOMI = { dichiara: 'Dichiara', nascondi: 'Nascondi', chiacchiera: 'Attacca bottone', con: 'con', testo: 'risposta', nota: 'nota', bene: 'se riesce', male: 'se va male', esiti: '', buoni: 'buoni', tossici: 'velenosi', sempre: '', titolo: 'titolo', vendi: 'Vendi', controllo: 'Controllo', risotto: 'Risotto', grotto: 'Grotto', sopralluogo: 'Sopralluogo' };
function foglie(via, passi = []) {
  return Object.entries(leggi(via)).filter(([k]) => k !== 'scena').map(([k, v]) => {
    const qui = [...passi, NOMI[k] ?? dati.GADGET[k]?.nome ?? k].filter(Boolean);
    return typeof v === 'string' ? campo(esc(qui.join(', ')), `${via}.${k}`, v.length > 70 ? 'area' : 'testo') : foglie(`${via}.${k}`, qui);
  }).join('');
}

// ---- Simulatore ----
const respiro = () => new Promise(ok => setTimeout(ok));
const tutti = () => Object.fromEntries(Object.keys(STRATEGIE).map(k => [k, simula(k, 500)]));
let base, base300; // risultati della versione salvata
function disegnaBarre() {
  setTimeout(() => {
    if (!$('#barre')) return;
    const ora = tutti(), max = Math.max(...Object.values(ora).map(r => r.punti), ...Object.values(base).map(r => r.punti));
    freq = ora.tipico.visti;
    $('#barre').innerHTML = `<table class="tabella"><thead><tr><th>Giocatore</th><th class="lunga">Punti${modificato() ? ', la tacca è la versione salvata' : ''}</th><th>Differenza</th><th>Kg</th><th>Verbali</th><th>Tappe</th><th>Incidenti</th><th>Ospedale</th><th>Franchi finali</th></tr></thead><tbody>${Object.entries(ora).map(([k, r]) => {
      const d = Math.round(r.punti - base[k].punti);
      return `<tr title="${STRATEGIE[k].nome}: ${num(r.punti)} punti, prima ${num(base[k].punti)}"><th>${STRATEGIE[k].nome}</th><td class="lunga"><span class="stecca"><i style="width:${Math.max(0, r.punti / max * 100)}%"></i>${modificato() ? `<u style="left:${Math.max(0, base[k].punti / max * 100)}%"></u>` : ''}</span><b>${r.punti < 0 ? segno(Math.round(r.punti)) : num(r.punti)}</b></td><td>${d ? segno(d) : '='}</td><td>${num(r.kg, 1)}</td><td>${num(r.verbali, 1)}</td><td>${num(r.tappe, 1)}</td><td>${num(r.guai, 1)}</td><td>${num(r.ospedale, 1)}</td><td>${segno(Math.round(r.franchi))}</td></tr>`;
    }).join('')}</tbody></table>`;
  });
}
async function calcolaGadget() {
  const nomi = Object.keys(STRATEGIE), senza = nomi.map(k => simula(k, 300).punti), righe = [];
  for (const [id, o] of Object.entries(dati.GADGET)) {
    righe.push(`<tr><th>${esc(o.nome)}</th>${nomi.map((k, i) => { const v = Math.round(simula(k, 300, [id]).punti - senza[i]), f = Math.min(1, Math.abs(v) / 200); return `<td style="background:color-mix(in srgb, ${v > 0 ? '#3a7f9c' : '#c9772b'} ${Math.round(f * 55)}%, #f1ece0)">${segno(v)}</td>`; }).join('')}</tr>`);
    if (!$('#valori')) return;
    $('#valori').innerHTML = `<table class="tabella calore"><thead><tr><th>Gadget</th>${nomi.map(k => `<th>${STRATEGIE[k].nome}</th>`).join('')}</tr></thead><tbody>${righe.join('')}</tbody></table>`;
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
    const r = simula('tipico', 300), d = Math.round(r.punti - base300);
    freq = r.visti;
    $('#polso').innerHTML = `<b>${num(r.punti)}</b> punti medi<br>del giocatore tipico${d ? `<br><strong>${segno(d)}</strong> con le modifiche` : ''}`;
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
  gadget: calcolaGadget,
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
    }[via]?.() ?? (via.startsWith('FONTI') ? '«Vai in {valle}».' : 'Una frase nuova.'));
    mostra();
  },
  nuovoLuogo: () => { dati.LUOGHI[codice('sentiero', Object.keys(dati.LUOGHI))] = { nome: 'Nuovo sentiero', indizio: 'Che cosa si nota da qui?', scena: 'raccolto', resa: 1, rischio: 0 }; mostra(); },
  nuovoGadget: () => { dati.GADGET[codice('gadget', Object.keys(dati.GADGET))] = { nome: 'Nuovo gadget', prezzo: 30, testo: 'A che cosa serve?', effetti: {} }; mostra(); scrollTo(0, document.body.scrollHeight); },
  togliEffetto: via => { scrivi(via); mostra(); },
  via: via => { const passi = via.split('.'), k = passi.pop(), o = leggi(passi.join('.')); if (Array.isArray(o)) o.splice(+k, 1); else delete o[k]; mostra(); },
};

pagina.addEventListener('input', e => {
  const c = e.target, { via, tipo } = c.dataset;
  if (c.dataset.effetto) {
    const evento = c.dataset.effetto.startsWith('EVENTI'), e = (evento ? EFFETTI_EVENTO : EFFETTI)[c.value];
    leggi(c.dataset.effetto).effetti[c.value] = evento ? { 1: 1.2, 0: 1, false: true }[e.neutro] : { si: true, per: 1.1, piu: 0.1, prob: 0.5 }[e.tipo];
    mostra();
    return aggiorna();
  }
  if (!via) return;
  if (tipo === 'lista') { const v = [...pagina.querySelectorAll(`[data-via="${via}"]:checked`)].map(x => /^\d+$/.test(x.value) ? +x.value : x.value); scrivi(via, v.length ? v : via.endsWith('.valli') ? [] : undefined); }
  else if (tipo === 'si') scrivi(via, c.checked || (/\.(dritta|primo)$/.test(via) ? undefined : false));
  else if (tipo === 'uno') {
    scrivi(via, c.value || undefined);
    // un guaio con un gadget che salva ha bisogno anche del suo racconto
    if (via.endsWith('.salva')) { const x = leggi(via.slice(0, -6)); if (!c.value) delete x.salvo; else x.salvo ??= `Per fortuna avevi con te: ${dati.GADGET[c.value].nome}.`; mostra(); }
  }
  else if (tipo === 'testo') scrivi(via, c.value);
  else {
    // un campo obbligatorio svuotato resta non valido e blocca il salvataggio
    const v = c.value === '' ? ('facoltativo' in c.dataset ? undefined : null) : tipo === 'quota' ? +(c.value / 100).toFixed(4) : +c.value;
    scrivi(via, v);
    if (tipo === 'quota') pagina.querySelectorAll(`[data-via="${via}"]`).forEach(x => { if (x !== c) x.value = c.value; });
  }
  if (via.endsWith('.scena') && via.startsWith('IMPREVISTI')) pagina.querySelector('.anteprima').innerHTML = scena(c.value);
  if (via.endsWith('.titolo') && via.startsWith('IMPREVISTI')) pagina.querySelector('.elenco [aria-current=true]').firstChild.textContent = c.value;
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
  if (!['apri', 'gadget'].includes(b.dataset.fai)) aggiorna();
});
$('#annulla').addEventListener('click', () => {
  for (const [k, v] of Object.entries(JSON.parse(salvato))) {
    if (Array.isArray(v)) dati[k].splice(0, Infinity, ...v);
    else { Object.keys(dati[k]).forEach(x => delete dati[k][x]); Object.assign(dati[k], v); }
  }
  mostra(); aggiorna();
});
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

function prendiBase() { base = tutti(); base300 = simula('tipico', 300).punti; freq = base.tipico.visti; }
prendiBase();
mostra();
fetch('/api/dati').then(r => r.ok && r.json()).then(r => { puoSalvare = !!r?.salva; }).catch(() => {}).finally(() => aggiorna());
