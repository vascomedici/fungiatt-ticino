import { VALLI, PAESI, CONTROLLO, MOSSE, INFRAZIONI, DOMENICA, GADGET, IMPREVISTI, FONTI, LUOGHI, PARAMETRI } from './dati.js';
import * as g from './gioco.js';
import { rivali, classificaGrotto } from './simula.js';
import { leggiRecord, registra, salvaRecord, serie } from './record.js';
import { scena, cartina, posizione, icona } from './disegni.js';

const radice = document.getElementById('gioco');
let p, scelta, avversari;

const num = x => x.toLocaleString('it-CH', { maximumFractionDigits: 1 });
const segno = x => (x > 0 ? '+' : '−') + num(Math.abs(x));
// {costoGrotto} nei testi diventa il valore del parametro
const riempi = testo => testo.replace(/\{(\w+)\}/g, (_, k) => num(PARAMETRI[k]));
const orario = h => `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`;
const durata = h => h < 1 ? `${h * 60} min` : `${Math.floor(h)} h${h % 1 ? ` ${h % 1 * 60}` : ''}`;
const data = (t, opzioni) => p.stagione.sabati[t].data.toLocaleDateString('it-CH', opzioni);

function mostra(html, { ora } = {}) {
  if (ora) document.body.dataset.ora = ora;
  radice.innerHTML = html;
  scrollTo(0, 0);
  radice.querySelector('h1, h2')?.focus();
}

const testata = () => `<header class="testata"><span class="marchio">Fungiatt Ticino</span>
  <ol class="sabati" aria-label="Sabato ${Math.min(p.turno + 1, g.SABATI)} di ${g.SABATI}">${Array.from({ length: g.SABATI }, (_, i) => `<li class="${i < p.turno ? 'fatto' : i === p.turno ? 'oggi' : ''}"></li>`).join('')}</ol>
  <dl class="conti"><div><dd>${num(p.kg)}</dd><dt>kg</dt></div><div><dd>${p.franchi < 0 ? '−' + -p.franchi : p.franchi}</dd><dt>franchi</dt></div><div><dd>${p.rep}</dd><dt>reputazione</dt></div></dl></header>`;

// azioni: [{ testo, nota, vai, principale, chiusa, rischio }]
function affiche({ immagine, titolo, testo = '', extra = '', azioni, ora, funghi, cupo, classe = '' }) {
  mostra(`${testata()}<article class="affiche ${classe}"><div class="quadro">${scena(immagine, { funghi, cupo })}</div><div class="fascia">
    <h2 tabindex="-1">${titolo}</h2>${testo && `<p>${testo}</p>`}${extra}
    <div class="azioni">${azioni.map(a => `<button type="button"${a.principale ? ' class="bottone"' : ''}${a.chiusa ? ' disabled' : ''}>${a.rischio === undefined ? '' : `<em class="rischio" style="--r:${a.rischio}">${a.rischio ? `Rischio ${a.rischio}%` : 'Sicuro'}</em>`}${a.testo}${a.nota ? `<small>${a.nota}</small>` : ''}</button>`).join('')}</div></div></article>`, { ora });
  radice.querySelectorAll('.azioni button').forEach((b, i) => b.addEventListener('click', azioni[i].vai));
}

function effetti({ rep, franchi, resa, dritta, kg }) {
  const voci = [
    rep && [rep > 0, `${segno(rep)} reputazione`],
    franchi && [franchi > 0, `${segno(franchi)} franchi`],
    kg && [kg > 0, `${segno(kg)} kg`],
    resa && resa !== 1 && [resa > 1, resa > 1 ? 'Bosco più generoso' : 'Bosco più avaro'],
    dritta && p.turno + 1 < g.SABATI && [true, `Dritta: ${p.dritte.map(id => VALLI[id].nome).join(' o ')}`],
  ].filter(Boolean);
  return voci.length ? `<ul class="effetti">${voci.map(([bene, t]) => `<li class="${bene ? 'bene' : 'male'}">${t}</li>`).join('')}</ul>` : '';
}

const AVVERTENZA = 'È un gioco: multe e probabilità sono inventate e le regole semplificate. I funghi veri falli controllare da un esperto. Confini e laghi: © swisstopo. © Gli autori, tutti i diritti riservati. Si gioca sotto la propria responsabilità: <a href="https://github.com/vascomedici/fungiatt-ticino/blob/main/LICENSE">licenza</a>.';

function copertina() {
  const oggi = new Date().toLocaleDateString('sv'), r = leggiRecord(), giorni = serie(r.sfide, oggi); // AAAA-MM-GG
  mostra(`<section class="copertina"><div class="paesaggio">${scena('home')}<h1 tabindex="-1">Fungiatt<br>Ticino</h1>
    <p class="motto">Otto sabati, una gerla<br>e nessuna vergogna.</p>
    <div class="inizio"><button type="button" class="bottone">Sfida del giorno</button><button type="button" class="bottone chiaro">Partita libera</button></div>
    ${r.record === null ? '' : `<p class="primati">Record: ${r.record.toLocaleString('it-CH')} punti.${giorni > 1 ? ` Serie: ${giorni} giorni.` : ''}${oggi in r.sfide ? ` Sfida di oggi: ${r.sfide[oggi].toLocaleString('it-CH')}.` : ''}</p>`}</div>
    <p class="avvertenza">Nella sfida del giorno la stagione è uguale per tutti. ${AVVERTENZA}</p></section>`, { ora: 'alba' });
  const [sfida, libera] = radice.querySelectorAll('.inizio button');
  sfida.addEventListener('click', () => inizia(oggi));
  libera.addEventListener('click', () => inizia(Math.random().toString(36).slice(2)));
}

function inizia(seme) {
  p = g.nuovaPartita(seme);
  avversari = rivali(seme);
  scelta = { valle: 'leventina', ora: 'alba', patentino: false };
  bottega();
}

// ---- Bottega ----
const chip = ([bene, testo]) => `<li class="${bene ? 'bene' : 'male'}">${testo}</li>`;
const posti = () => `<ul class="posti">${Array.from({ length: PARAMETRI.postiZaino }, (_, i) => p.zaino[i]
  ? `<li>${icona(p.zaino[i])}<span>${GADGET[p.zaino[i]].nome}</span></li>` : '<li class="libero"><span>Posto libero</span></li>').join('')}</ul>`;

function bottega() {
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
        <ul class="effetti">${Object.entries(o.effetti).map(([k, v]) => chip(g.EFFETTI[k].dice(v))).join('')}${sblocca ? chip([true, sblocca === 1 ? 'Sblocca una risposta' : `Sblocca ${sblocca} risposte`]) : ''}</ul>
        <button type="button" data-gadget="${id}" aria-label="${testo}: ${o.nome}"${chiuso ? ' disabled' : ''}>${testo}</button></li>`;
    }).join('')}</ul></section>`, { ora: 'giorno' });
  radice.querySelector('.banco .bottone').addEventListener('click', sabato);
  radice.querySelectorAll('[data-gadget]').forEach(b => b.addEventListener('click', () => {
    const { gadget: id } = b.dataset, y = scrollY;
    if (p.gadget.includes(id)) g.cambiaZaino(p, id); else g.compra(p, id);
    bottega();
    scrollTo(0, y);
    radice.querySelector(`[data-gadget=${id}]`).focus({ preventScroll: true });
  }));
}

function sabato() {
  if (p.convalescenza) {
    return affiche({
      immagine: 'ospedale', titolo: 'Sabato in corsia',
      testo: 'Il risotto era buonissimo. I funghi, meno. Mentre gli altri sono nel bosco, tu prendi i medicamenti e guardi una flebo. Nella vita vera, al primo dubbio chiama Tox Info Suisse: 145.',
      azioni: [{ testo: 'Dimettiti', principale: true, vai: () => g.saltaSabato(p) ? sabato() : finale() }],
    });
  }
  const s = p.stagione.sabati[p.turno];
  mostra(`${testata()}<section class="tavola"><div class="riquadro">
    <div class="foglio">${cartina({ pioggia: s.pioggia, favonio: s.favonio })}${Object.entries(VALLI).map(([id, v]) =>
      `<button type="button" class="pin ${v.paese}${p.dritte.includes(id) ? ' dritta' : ''}" data-valle="${id}" style="${posizione(id)}"><span>${v.nome}</span>${s.eventi[id] ? `<i class="segnale">${icona(s.eventi[id])}</i>` : ''}</button>`).join('')}</div>
    <p class="legenda"><span><i style="background:var(--rosso)"></i>Ticino</span><span><i style="background:var(--giallo)"></i>Grigioni italiano</span><span><i style="background:var(--verde);border-radius:2px"></i>Oltre confine</span>${p.dritte.length ? '<span>★ dritta affidabile</span>' : ''}<span>Nuvola: ha piovuto in settimana</span><span>Cerchio giallo: succede qualcosa</span></p></div>
    <div class="sotto"><div class="voci"></div><div class="zaino"><h3>Nello zaino</h3>${posti()}<button type="button">Apri la bottega</button></div>
    ${p.turno ? `<div class="grotto"><h3>Classifica del grotto</h3>${grotto()}</div>` : ''}</div><form class="bollettino"></form></section>`, { ora: scelta.ora });
  radice.querySelector('.zaino button').addEventListener('click', bottega);
  radice.querySelectorAll('.pin').forEach(b => b.addEventListener('click', () => { scelta.valle = b.dataset.valle; bollettino(); }));
  const modulo = radice.querySelector('.bollettino');
  modulo.addEventListener('change', e => {
    if (e.target.name === 'ora') scelta.ora = document.body.dataset.ora = e.target.value;
    else scelta.patentino = e.target.checked;
    const { name, value } = e.target;
    bollettino();
    modulo.querySelector(`[name=${name}]${name === 'ora' ? `[value=${value}]` : ''}`).focus();
  });
  modulo.addEventListener('submit', e => { e.preventDefault(); partenza(); });
  bollettino();
}

// Una voce di paese, con quante volte la fonte ci ha preso finora
function voce({ fonte, valle, frase }) {
  const f = FONTI.find(x => x.id === fonte), passate = p.stagione.sabati.slice(0, p.turno).flatMap(s => s.voci).filter(v => v.fonte === fonte);
  const giuste = passate.filter(v => v.vera).length;
  return `<li><b>${f.nome}.</b> ${f.frasi[frase].replaceAll('{valle}', VALLI[valle].nome)}${passate.length ? ` <small class="${giuste * 2 >= passate.length ? 'bene' : 'male'}">Finora ${giuste} su ${passate.length}</small>` : ''}</li>`;
}

const ORE = { notte: 'Da contrabbandiere', alba: 'Da persona seria', giorno: 'Dopo il cappuccino' };
function bollettino() {
  const { valle, ora } = scelta, v = VALLI[valle], s = p.stagione.sabati[p.turno], paese = PAESI[v.paese];
  const estero = v.paese === 'IT', patentino = estero && scelta.patentino, [scorsa, questa] = s.pioggia[valle], evento = g.eventoIn(p, valle);
  radice.querySelectorAll('.pin').forEach(b => b.setAttribute('aria-pressed', b.dataset.valle === valle));
  radice.querySelector('.voci').innerHTML = `<h3>Voci di paese</h3><ul><li>${s.luna}</li>${s.voci.map(voce).join('')}
    <li>Posteggio in ${v.nome}, sabato scorso: ${s.auto[valle] > 0 ? s.auto[valle] : 'nessuna'} auto.</li>${p.turno - p.battuto[valle] <= 2 ? '<li>Qui ci sei stato da poco: il bosco deve ancora riprendersi.</li>' : ''}</ul>${p.turno ? '' : '<p class="nota">Ogni stagione qualcuno ha la vena giusta e qualcuno la luna storta. Tieni d’occhio chi ci azzecca.</p>'}`;
  radice.querySelector('.bollettino').innerHTML = `
    <p class="data">${data(p.turno, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <h2 tabindex="-1" aria-live="polite">${v.nome}</h2><p class="motto">${v.motto}</p>
    ${evento ? `<div class="evento">${icona(evento.id)}<div><h3>${evento.nome}</h3><p>${evento.testo}</p><ul class="effetti">${Object.entries(evento.effetti).map(([k, x]) => chip(g.EFFETTI_EVENTO[k].dice(x))).join('')}</ul></div></div>` : ''}
    <p class="regola"><b>${paese.nome}.</b> ${paese.regola}</p>
    <dl class="indizi">
      <div><dt>Pioggia, settimana scorsa</dt><dd class="barra" style="--mm:${Math.min(125, scorsa)}">${scorsa} mm</dd></div>
      <div><dt>Pioggia, questa settimana</dt><dd class="barra" style="--mm:${Math.min(125, questa)}">${questa} mm</dd></div>
      <div><dt>Nel bosco</dt><dd>${s.gradi[valle]} °C, favonio ${s.favonio ? 'forte: asciuga tutto' : 'assente'}</dd></div>
      ${g.effetto(p, 'umidita') ? `<div><dt>${nomeGadget('umidita')}</dt><dd>${Math.round(g.abbondanza(p.stagione, p.turno, valle).acqua * 100)}% dell’umidità ideale</dd></div>` : ''}
      <div><dt>Quota e piante</dt><dd>${v.quota} m, ${v.bosco}</dd></div>
    </dl>
    <fieldset class="ore"><legend>A che ora parti da Bellinzona?</legend>${Object.entries(ORE).map(([id, nome]) =>
      `<label><input type="radio" name="ora" value="${id}"${id === ora ? ' checked' : ''}><b>${orario(g.PARTENZE[id])}</b> ${nome}<small>arrivi alle ${orario(g.arrivo(p, valle, id, patentino))}${g.alBuio(p, g.arrivo(p, valle, id, patentino)) ? ', al buio' : ''}</small></label>`).join('')}
    ${estero ? `<label><input type="checkbox" name="patentino"${patentino ? ' checked' : ''}> Fai il patentino<small>${PARAMETRI.costoPatentino} franchi, ${PARAMETRI.orePatentino} ore: vuole lo SPID</small></label>` : ''}</fieldset>
    <button class="bottone">Parti per ${v.nome}</button>`;
}

function partenza() {
  g.parti(p, { ...scelta, patentino: VALLI[scelta.valle].paese === 'IT' && scelta.patentino });
  const i = g.imprevistoOra(p, 'strada'), { evento: e } = p.uscita;
  if (i) imprevisto(i, bosco);
  else bosco({ immagine: 'raccolto', titolo: e ? e.nome : 'Si entra nel bosco', testo: e ? `${e.testo} Poi, finalmente, il bosco.` : 'Posteggio, scarponi, silenzio. Da che parte cominci?' });
}

// dopo: riceve il racconto dell'esito e decide come si continua
function imprevisto(i, dopo) {
  affiche({
    immagine: i.scena, titolo: i.titolo, testo: i.testo,
    azioni: i.scelte.map(s => ({
      testo: s.testo, chiusa: !g.disponibile(p, s),
      nota: s.serve && (g.disponibile(p, s) ? `Grazie a: ${GADGET[s.serve].nome}` : `${p.gadget.includes(s.serve) ? 'L’hai lasciato a casa' : 'Ti serve'}: ${GADGET[s.serve].nome}`),
      vai: () => {
        const prima = p.uscita.kg, e = g.scegli(p, s);
        dopo({ immagine: i.scena, titolo: s.testo, testo: e.testo, extra: effetti(e) + persi(p.uscita, prima - p.uscita.kg) });
      },
    })),
  });
}

// ---- Il bosco a tappe ----
const dubbioso = ({ kg, tossico }, chi) => `<p><b>${chi}:</b> ${num(kg)} kg erano dubbi. ${tossico ? 'Velenosi: li hai lasciati nel bosco.' : 'Buoni: sono già nella gerla.'}</p>`;
const chiIdentifica = () => p.uscita.evento?.effetti.esperti ? 'I micologi' : nomeGadget('identifica');

// Il peso come lo vede il giocatore: esatto col bilancino, altrimenti a occhio
const persi = (u, kg) => kg > 0 ? `<ul class="effetti">${chip([false, u.pesato ? `${segno(-kg)} kg` : kg < 0.3 ? 'Persi pochi etti' : `Persi circa ${num(Math.round(kg * 2) / 2)} kg`])}</ul>` : '';
const quanto = u => u.pesato ? `${num(u.kg)} kg` : g.stima(u) ? `Circa ${num(g.stima(u))} kg` : 'Pochi etti';
function pannello() {
  const u = p.uscita, { limite } = PAESI[u.paese], kg = g.stima(u), { mm, gradi } = u.bosco;
  return `<div class="gerla${u.pesato ? '' : ' occhio'}${g.sembraTroppo(u) ? ' troppa' : ''}">
      <div class="misura" style="--pieno:${Math.min(100, kg / limite * 66.7).toFixed(1)}%"><i></i><u></u></div>
      <p>${!u.kg ? '<b>Gerla vuota.</b>' : `<b>${quanto(u)}</b> nella gerla.`} Il limite è ${limite} kg.</p></div>
    <p class="terreno">Ore ${orario(u.arrivo + u.tappe * 0.75)}. Terreno ${mm < 35 ? 'asciutto' : mm < 50 ? 'umido il giusto' : 'bagnato'}, ${gradi} °C: ${gradi < 12 ? 'fa freddo' : gradi > 16 ? 'fa caldo' : 'si sta bene'}.</p>`;
}

function bosco({ immagine, titolo, testo, extra = '', funghi }) {
  const u = p.uscita, ugo = u.finito ? null : g.fiutato(p);
  const vie = u.finito ? [] : g.proposte(p).map(id => {
    const l = LUOGHI[id], r = Math.round(g.rischioTappa(p, id) * 100);
    return { testo: l.nome, nota: `${l.indizio}${id === ugo ? ` <b>${nomeGadget('fiuto').split(',')[0]} tira di qua.</b>` : ''}`, rischio: r, vai: () => passo(id) };
  });
  affiche({
    classe: 'tappa', immagine, titolo, testo, funghi, cupo: Math.min(1, u.tappe / PARAMETRI.tappeMassime),
    extra: `${extra}${pannello()}<h3 class="domanda">${u.finito ? 'Si è fatto tardi: basta così.' : u.tappe ? 'Ancora una tappa?' : 'Da dove cominci?'}</h3>`,
    azioni: [...vie, u.tappe && { testo: 'Torna alla macchina', principale: true, vai: raccolto }].filter(Boolean),
  });
}

function passo(id) {
  const u = p.uscita, giusto = g.affine(p, id), r = g.avanza(p, id), l = LUOGHI[id];
  if (r.guaio && !r.salvo) {
    return affiche({
      immagine: r.guaio.scena, titolo: r.guaio.titolo, testo: r.guaio.testo, cupo: 1,
      extra: `${persi(u, r.perso)}<p>${u.kg ? `Ti resta: ${quanto(u).toLowerCase()}.` : 'Torni con la gerla vuota.'} Per oggi il bosco ha vinto.</p>`,
      azioni: [{ testo: 'Torna a casa come puoi', principale: true, vai: ritorno }],
    });
  }
  const s = r.sorpresa, racconto = {
    immagine: r.guaio?.scena ?? l.scena, titolo: r.guaio?.titolo ?? l.nome, funghi: Math.min(6, Math.round(r.kg / 0.25)),
    testo: [r.guaio?.salvo, r.testo, s?.testo].filter(Boolean).join(' '),
    extra: `<ul class="effetti">${[
      chip([r.kg >= 0.2, u.pesato ? `+${num(r.kg)} kg` : r.kg < 0.2 ? 'Quasi niente' : r.kg < 0.6 ? 'Un pugno di funghi' : r.kg < 1.2 ? 'Un bel mucchio' : 'Una montagna']),
      giusto && chip([true, `Posto giusto: ${g.CONDIZIONI[l.ama].nome}`]),
      s?.kg && chip([true, `+${num(s.kg)} kg`]), s?.rep && chip([s.rep > 0, `${segno(s.rep)} reputazione`]), s?.franchi && chip([s.franchi > 0, `${segno(s.franchi)} franchi`]),
    ].filter(Boolean).join('')}</ul>
      ${r.identificati ? dubbioso(r.identificati, chiIdentifica()) : ''}
      ${r.dubbi ? `<p>Prendi anche ${num(r.dubbi.kg)} kg di funghi che «dovrebbero essere buoni». Dovrebbero.</p>${parereApp(r.dubbi)}` : ''}`,
  };
  const i = u.finito ? null : g.imprevistoOra(p, 'bosco');
  if (!i) return bosco(racconto);
  affiche({ ...racconto, cupo: u.tappe / PARAMETRI.tappeMassime, azioni: [{ testo: 'Fermo. Che cos’è?', principale: true, vai: () => imprevisto(i, bosco) }] });
}

function ritorno() {
  const i = g.imprevistoOra(p, 'ritorno');
  if (i) imprevisto(i, r => affiche({ ...r, azioni: [{ testo: 'Torna a casa', principale: true, vai: aCasa }] })); else aCasa();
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
    b.riposo < 1 && 'Ci eri appena stato: il bosco va lasciato riposare.',
  ].filter(Boolean).map(t => `<li>${t}</li>`).join('');
}

const percento = x => `${Math.round(x * 100)} volte su 100`;
const nomeGadget = chiave => GADGET[g.conEffetto(p, chiave)]?.nome;
const parereApp = ({ verdetto: v }) => v ? `<p><b>${nomeGadget('riconosce')}:</b> «${v.tossico ? 'Velenosi' : 'Commestibili'}, sicurezza ${v.sicurezza}%».</p>` : '';

function raccolto() {
  const u = p.uscita, limite = PAESI[u.paese].limite, troppi = g.sembraTroppo(u), kg = g.stima(u), resta = u.resto * u.resa;
  const avanti = () => g.arrivaControllo(p) ? controllo() : ritorno();
  affiche({
    immagine: u.dubbi ? 'dubbi' : kg < 0.8 ? 'niente' : 'raccolto',
    titolo: kg < 0.8 ? 'Magra figura' : troppi ? 'La gerla scoppia' : 'Bel cestino',
    extra: `<p class="peso">${u.pesato || !u.kg ? num(u.kg) : kg ? `<small>circa </small>${num(kg)}` : `<small>meno di </small>${num(0.5)}`}<small> kg</small></p>
      ${u.pesato ? '' : '<p>Pesati a occhio. Il controllore, invece, ha la bilancia.</p>'}
      <ul class="perche">${perche(u)}<li>${resta > 0.5 ? `Nel bosco ne restavano ancora circa ${num(resta)} kg. Per dire.` : 'Nel bosco non restava quasi più niente: ti sei fermato al momento giusto.'}</li></ul>`,
    azioni: troppi ? [
      { testo: u.pesato ? `Tieni ${limite} kg e lascia il resto` : `Lascia giù qualcosa, fino a circa ${limite} kg`, nota: u.pesato ? 'Legale, elegante, doloroso.' : 'Sempre a occhio: di solito basta.', vai: () => { g.lasciaEccesso(p); avanti(); } },
      { testo: 'Porta via tutto', nota: u.pesato ? `Sei ${num(u.kg - limite)} kg sopra il limite. Chi vuoi che controlli?` : `Il limite è ${limite} kg. Magari sei in regola. Magari.`, vai: avanti },
    ] : [{ testo: 'Metti in moto', principale: true, vai: avanti }],
  });
}

function controllo() {
  const u = p.uscita, dove = u.paese === 'IT' ? 'IT' : 'CH', c = CONTROLLO[dove], colpe = g.infrazioni(p), immagine = 'controllo' + dove;
  if (!colpe.length) {
    const r = g.affrontaControllo(p);
    return affiche({ immagine, titolo: c.titolo, testo: `${c.testo} Pesa, conta, ripesa. È tutto in regola: quasi gli dispiace.`, extra: effetti(r), azioni: [{ testo: 'Saluta e vai', principale: true, vai: ritorno }] });
  }
  const mosse = {
    dichiara: MOSSE.dichiara,
    nascondi: { ...MOSSE.nascondi, ...MOSSE.nascondi.con[g.conEffetto(p, 'nascondi')] },
    chiacchiera: { testo: c.terza, nota: MOSSE.chiacchiera.nota, bene: c.terzaBene, male: c.terzaMale },
  };
  affiche({
    immagine, titolo: c.titolo, testo: c.testo,
    extra: `<p>Hai sulla coscienza: ${colpe.map(k => INFRAZIONI[k].testo + (k === 'peso' ? ` (${num(u.kg)} kg su ${PAESI[u.paese].limite})` : '')).join(', ')}.${p.verbali ? ' E sei recidivo: la multa sale.' : ''}</p>`,
    azioni: Object.entries(mosse).map(([nome, m]) => ({
      testo: m.testo, nota: `${nome === 'dichiara' ? '' : `Riesce ${percento(g.riuscita(p, nome))}. `}${riempi(m.nota)}`,
      vai: () => {
        const r = g.affrontaControllo(p, nome), salvo = r.esito === 'salvo';
        affiche({
          immagine, titolo: salvo ? 'Passata liscia' : 'Verbale',
          testo: salvo ? m.bene : `${m.male} ${u.kg ? 'L’eccesso resta a loro.' : 'Sequestrano tutta la gerla.'}`,
          extra: effetti(r), azioni: [{ testo: 'Torna a casa', principale: true, vai: ritorno }],
        });
      },
    })),
  });
}

function aCasa() {
  g.portaACasa(p);
  const { dubbi, kg, pesato } = p.uscita, ultimo = p.turno === g.SABATI - 1;
  const possibili = { controllo: dubbi, risotto: dubbi, grotto: true, vendi: p.kg >= 1 && !ultimo, sopralluogo: !ultimo };
  affiche({
    ora: 'giorno', immagine: dubbi ? 'dubbi' : 'grotto', titolo: 'Hai una sola domenica',
    testo: `${kg && !pesato ? `La bilancia di casa dice ${num(kg)} kg. ` : ''}${dubbi ? `Sul tavolo ci sono ${num(dubbi.kg)} kg di funghi dubbi. Se non te ne occupi oggi, finiscono nel compost.` : 'I funghi sono in ordine, tu un po’ meno. Come la passi?'}`,
    extra: dubbi ? parereApp(dubbi) : '',
    azioni: Object.entries(DOMENICA).filter(([id]) => possibili[id]).map(([id, d]) => ({ testo: d.testo, nota: riempi(d.nota), vai: () => dopoDomenica(g.domenica(p, id)) })),
  });
}

function dopoDomenica(r) {
  const { esiti } = DOMENICA[r.attivita], { scena: immagine, titolo, testo } = esiti.sempre ?? esiti[r.tossico ? 'tossici' : 'buoni'];
  affiche({
    immagine, titolo, testo, extra: effetti({ ...r, dritta: r.attivita === 'sopralluogo' }),
    azioni: [{ testo: p.turno + 1 < g.SABATI ? 'Al prossimo sabato' : 'Tira le somme', principale: true, vai: () => g.prossimoSabato(p) ? sabato() : finale() }],
  });
}

const simbolo = d => d.salta ? '🤢' : d.sequestro ? '🚔' : d.incidente ? '🤕' : d.kg >= 2 ? '🍄' : d.kg >= 0.8 ? '🟫' : '🍂';
function finale() {
  const [, nome, motto] = g.titolo(p), totale = g.punti(p), { dopo, nuovo, ripetuta } = registra(leggiRecord(), p.seme, totale);
  salvaRecord(dopo);
  const giorni = serie(dopo.sfide, p.seme);
  affiche({
    ora: 'alba', immagine: 'finale', titolo: nome, testo: motto,
    extra: `<p class="peso">${totale.toLocaleString('it-CH')}<small> punti</small></p>
      <ul class="effetti">${[nuovo && chip([true, 'Nuovo record']), !nuovo && dopo.record !== null && `<li>Record: ${dopo.record.toLocaleString('it-CH')}</li>`, giorni > 1 && chip([true, `${giorni} giorni di fila`]), ripetuta && `<li>Sfida già giocata: vale il primo risultato, ${dopo.sfide[p.seme].toLocaleString('it-CH')}</li>`].filter(Boolean).join('')}</ul>
      <h3 class="domanda">Classifica del grotto</h3>${grotto(true)}
      <h3 class="domanda">La tua stagione</h3>
      <table class="diario"><tbody>${p.diario.map((d, t) => `<tr><td>${data(t, { day: 'numeric', month: 'long' })}</td><td>${d.salta ? 'In ospedale' : VALLI[d.valle].nome + (d.sequestro ? ', con verbale' : d.incidente ? ', con incidente' : '')}</td><td>${num(d.kg)} kg</td></tr>`).join('')}</tbody></table>
      <p class="nota">Punti: ${PARAMETRI.puntiKg} al kg, ${PARAMETRI.puntiRep} per punto di reputazione, più i franchi rimasti (o meno i debiti). ${AVVERTENZA}</p>`,
    azioni: [
      { testo: 'Condividi il risultato', principale: true, vai: condividi },
      { testo: 'Gioca un’altra stagione', vai: copertina },
    ],
  });
}

// Secondo dietro a chi è sempre primo è il massimo possibile: tanto vale dirlo
function posto() {
  const c = classificaGrotto(avversari, g.SABATI, g.punti(p)), n = c.findIndex(r => r.id === 'tu') + 1;
  return `${n}° al grotto${n === 2 && c[0].primo ? `, dietro solo a ${c[0].nome.replace(/^Il /, 'il ').replace(/^La /, 'la ')}` : ''}`;
}

async function condividi(e) {
  const bottone = e.currentTarget, sfida = /^\d{4}-/.test(p.seme) ? ` · sfida del ${p.seme.split('-').reverse().join('.')}` : '';
  const testo = [`Fungiatt Ticino${sfida}`, p.diario.map(simbolo).join(''), `${g.titolo(p)[1]}: ${g.punti(p)} punti, ${num(p.kg)} kg, ${posto()}`, /^(localhost|127\.)/.test(location.hostname) ? '' : location.href].filter(Boolean).join('\n');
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
    const s = radice.querySelector('.scena');
    if (!s) return;
    const k = e.clientX / innerWidth - 0.5;
    s.querySelectorAll('[data-p]').forEach(n => n.setAttribute('transform', `translate(${(-k * n.dataset.p).toFixed(1)} 0)`));
  });
}

copertina();
