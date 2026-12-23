// Le schermate della classifica condivisa: tutti, le tavolate, gli inviti, il nome e i dati.
// Lo stesso riquadro sta nella schermata finale e in quella che si apre dalla copertina.
import { CLASSIFICA, GIOCATORI } from './dati.js';
import { SERVER, carta, salva, mioNome, nomeACaso, partecipa, chiedi, invia } from './classifica.js';
import { aiuto } from './aiuti.js';
import { declina } from './chi.js';

const esc = x => String(x ?? '').replace(/[&<>"'{}|]/g, c => `&#${c.charCodeAt(0)};`);
const cifra = x => (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('it-CH');
const link = codice => `${location.origin}${location.pathname}#tavolata=${codice}`;
const mestiere = tipo => declina(GIOCATORI[tipo]?.nome ?? '', { tipo, sesso: 'm' }).replace(/^(Il|La|Lo) /, '');
const PRIMI = 10; // gli altri si aprono con un tocco

// giorno: quello della sfida. scheda: 'tutti', 'nuova' oppure il codice di una tavolata.
export function riquadro(qui, giorno, scheda = 'tutti') {
  let giro = 0, tutta = false;
  const corpo = html => { qui.querySelector('.vera-corpo').innerHTML = html; };
  const errore = e => { const n = qui.querySelector('.vera-errore') ?? qui.querySelector('.vera-corpo'); n.textContent = e.message; };
  const vai = dove => { scheda = dove; tutta = false; disegna(); };
  const al = (selettore, cosa) => qui.querySelectorAll(selettore).forEach(n => n.addEventListener(n.tagName === 'FORM' ? 'submit' : 'click', async e => {
    e.preventDefault();
    const b = n.tagName === 'FORM' ? n.querySelector('.bottone') : n;
    b.disabled = true;
    try { await cosa(n); } catch (x) { errore(x); } finally { b.disabled = false; }
  }));
  // Per eliminare o alzarsi servono due tocchi
  const sicuro = (n, testo) => { if (n.dataset.sicuro) return true; n.dataset.sicuro = 1; n.textContent = testo; return false; };

  function schede() {
    const voci = [['tutti', 'Tutti'], ...carta.tavolate.map(t => [t.codice, t.nome]), ['nuova', '+ Tavolata']];
    return `<div class="vera-schede" role="group" aria-label="Quale classifica">${voci.map(([id, nome]) => `<button type="button" data-scheda="${esc(id)}" aria-pressed="${id === scheda}">${esc(nome)}</button>`).join('')}</div>`;
  }
  function elenco(c) {
    if (!c.voci.some(v => v.punti !== null)) return `<p>Oggi non è ancora andato nessuno.${carta.ultima || c.tuo !== null ? '' : ' Il primo posto è libero. Anzi, il secondo.'}</p>${c.voci.length ? `<ol class="classifica">${c.voci.map(riga(c)).join('')}</ol>` : ''}`;
    const viste = tutta || c.codice ? c.voci : c.voci.slice(0, PRIMI), mio = c.voci.findIndex(v => v.tu), sotto = c.sotto ?? (mio >= viste.length ? { ...c.voci[mio], posto: mio + 1 } : null);
    return `<ol class="classifica">${c.primo ? `<li><b>${esc(c.primo.nome)}</b><span>${cifra(c.primo.punti)}</span></li>` : ''}${viste.map(riga(c)).join('')}${sotto ? riga(c)(sotto, null, viste.length) : ''}</ol>
      ${viste.length < c.voci.length ? `<button type="button" class="piatto" data-tutta>Mostra i primi ${c.voci.length}</button>` : ''}`;
  }
  const riga = c => (v, _, prima) => `<li class="${v.tu ? 'tu' : ''}${v.punti === null ? ' attesa' : ''}"${v.posto ? ` style="counter-increment: posto ${v.posto - prima}"` : ''}><b>${esc(v.nome)}</b><span>${v.punti === null ? '' : cifra(v.punti)}</span><small>${v.punti === null ? 'Oggi niente funghi, per ora' : mestiere(v.tipo)}</small></li>`;
  // Sette su dieci si capisce meglio di una percentuale. Con quattro gatti non vuol dire niente.
  const confronto = c => c.dietro !== undefined && c.giocato >= 5 ? `<p><b>Oggi hai fatto meglio di ${Math.round(c.dietro / (c.giocato - 1) * 10)} fungiatt su 10.</b></p>` : '';

  const scelte = () => `<fieldset class="nome-composto"><legend>In classifica ti chiami</legend>${['funghi', 'caratteri', 'paesi'].map((k, i) => `<select data-pezzo="${i}" aria-label="${['Fungo', 'Carattere', 'Paese'][i]}">${CLASSIFICA[k].map((x, n) => `<option value="${n}"${n === carta.nome[i] ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`).join('')}<button type="button" class="piatto" data-caso>A caso</button></fieldset>`;
  const dati = () => `<details class="vera-dati"><summary>I tuoi dati</summary><p>${CLASSIFICA.privacy}</p>${partecipa() ? '<button type="button" class="piatto" data-cancella>Cancellami da tutto</button>' : ''}</details>`;
  const soprannome = () => `<label class="scritta-tua"><span>Come ti chiamano gli amici?</span><input name="soprannome" maxlength="20" autocomplete="off" placeholder="${esc(mioNome())}"><small>Se lo lasci vuoto resta il nome del gioco. Lo vede solo chi è al tavolo.</small></label>`;

  async function disegna() {
    const mio = ++giro;
    qui.innerHTML = `${schede()}<div class="vera-corpo"><p>Un attimo, chiedo in giro…</p></div>`;
    al('[data-scheda]', n => vai(n.dataset.scheda));
    if (scheda === 'nuova') return nuova();
    let avviso = '';
    try { await invia(); } catch (e) { avviso = `<p class="male">${esc(e.message)}</p>`; }
    let c;
    try { c = await chiedi('classifica', { giorno, ...(scheda !== 'tutti' && { tavolata: scheda }) }, { anonimo: !partecipa() }); } catch (e) {
      if (mio !== giro) return;
      // il tavolo non c'è più, o ti hanno fatto alzare
      if ([403, 404].includes(e.stato) && scheda !== 'tutti') { salva({ tavolate: carta.tavolate.filter(t => t.codice !== scheda) }); scheda = 'tutti'; await disegna(); return qui.querySelector('.vera-corpo').insertAdjacentHTML('afterbegin', `<p class="male">${esc(e.message)}</p>`); }
      return corpo(`<p>${esc(e.message)}</p>`);
    }
    if (mio !== giro) return;
    if (partecipa()) salva({ tavolate: c.tavolate });
    qui.querySelector('.vera-schede').outerHTML = schede();
    al('[data-scheda]', n => vai(n.dataset.scheda));
    const barra = qui.querySelector('.vera-schede'), attiva = barra.querySelector('[aria-pressed=true]');
    barra.scrollLeft = attiva.offsetLeft - barra.offsetLeft - (barra.clientWidth - attiva.offsetWidth) / 2;
    const riscrivi = () => { if (scheda === 'tutti') tutti({ ...c }, avviso); else tavolo({ ...c, codice: scheda }, avviso); al('[data-tutta]', () => { tutta = true; riscrivi(); }); };
    riscrivi();
  }

  function tutti(c, avviso) {
    corpo(`${avviso}${confronto(c)}${carta.pubblico ? '' : `<div class="vera-invito">${scelte()}<button type="button" class="bottone" data-entra>Mettimi in classifica</button><small>Al server arrivano solo questo nome e le scelte della sfida. Il resto è sotto, in «I tuoi dati».</small><p class="vera-errore male" role="alert"></p></div>`}${elenco(c)}
      ${carta.pubblico ? `<details class="vera-dati"><summary>Cambia nome</summary>${scelte()}<p class="comandi"><button type="button" class="bottone" data-entra>Salva il nome</button> <button type="button" class="piatto" data-esci>Toglimi da questa classifica</button></p><p class="vera-errore male" role="alert"></p></details>` : ''}${dati()}`);
    // la scelta del nome resta sul telefono finché non si conferma
    const pezzi = [...qui.querySelectorAll('[data-pezzo]')];
    al('[data-caso]', () => nomeACaso().forEach((n, i) => { pezzi[i].value = n; }));
    al('[data-entra]', async () => { ricordati({ nome: pezzi.map(x => +x.value), pubblico: true }); await chiedi('profilo'); await disegna(); });
    al('[data-esci]', async () => { salva({ pubblico: false }); await chiedi('profilo'); await disegna(); });
    cancella();
  }
  // Se il browser non tiene la chiave, domani al server risulteresti un altro: meglio dirlo subito
  const ricordati = cambi => { if (!salva(cambi)) { Object.assign(carta, { pubblico: false }); throw new Error('Questo browser non ricorda niente, forse è in navigazione privata: così la classifica non può riconoscerti.'); } };
  const cancella = () => al('[data-cancella]', async n => {
    if (!sicuro(n, 'Sicuro? Tocca ancora')) return;
    await chiedi('cancellami');
    salva({ pubblico: false, tavolate: [], ultima: null, nome: nomeACaso() });
    vai('tutti');
  });

  function tavolo(c, avviso) {
    corpo(`${avviso}${elenco(c)}<p class="comandi"><button type="button" class="bottone" data-invita>Invita qualcuno</button> <button type="button" class="piatto" data-alzati>Alzati dal tavolo</button></p><p class="vera-errore male" role="alert"></p>
      <details class="vera-dati"><summary>Cambia soprannome</summary><form>${soprannome()}<button class="bottone">Salva</button></form></details>
      ${c.capo && c.voci.length > 1 ? `<details class="vera-dati"><summary>Fai alzare qualcuno</summary><p>Il tavolo l’hai aperto tu, o te l’hanno lasciato. Chi si alza così non può risedersi.</p><p class="comandi">${c.voci.filter(v => !v.tu).map(v => `<button type="button" class="piatto" data-via="${esc(v.nome)}">${esc(v.nome)}</button>`).join('')}</p></details>` : ''}${dati()}`);
    al('form', async f => { await chiedi('siediti', { codice: c.codice, soprannome: f.soprannome.value }); await disegna(); });
    al('[data-invita]', async n => {
      const testo = `Ti aspettiamo al tavolo «${c.nome}»: ogni giorno la stessa stagione di funghi per tutti.`;
      try {
        if (navigator.share) await navigator.share({ text: testo, url: link(c.codice) });
        else { await navigator.clipboard.writeText(`${testo}\n${link(c.codice)}`); n.textContent = 'Copiato: mandalo a chi vuoi'; }
      } catch (e) { if (e.name !== 'AbortError') throw new Error(`Non riesco a condividere. Il link è: ${link(c.codice)}`); }
    });
    al('[data-alzati]', async n => {
      if (!sicuro(n, 'Sicuro? Tocca ancora')) return;
      await chiedi('alzati', { codice: c.codice });
      salva({ tavolate: carta.tavolate.filter(t => t.codice !== c.codice) });
      vai('tutti');
    });
    al('[data-via]', async n => {
      if (!sicuro(n, `${n.dataset.via}, sicuro? Tocca ancora`)) return;
      await chiedi('allontana', { codice: c.codice, soprannome: n.dataset.via });
      await disegna();
    });
    cancella();
  }

  function nuova() {
    corpo(`<form><p>Apri un tavolo, manda il link agli amici e ogni giorno vi sfidate sulla stessa stagione.</p>
      <label class="scritta-tua"><span>Nome della tavolata</span><input name="tavolata" required minlength="2" maxlength="30" autocomplete="off" placeholder="I Cusin del Grott"></label>${soprannome()}
      <p class="vera-errore male" role="alert"></p><button class="bottone">Apri la tavolata</button></form>${dati()}`);
    al('form', async f => siedi(await chiedi('apri', { tavolata: f.tavolata.value, soprannome: f.soprannome.value })));
    cancella();
  }
  function siedi({ codice, nome }) {
    ricordati({ tavolate: [...carta.tavolate.filter(t => t.codice !== codice), { codice, nome }] });
    vai(codice);
  }

  // Aprendo il link di un invito
  async function invito(codice) {
    qui.innerHTML = '<div class="vera-corpo"><p>Un attimo, chiedo in giro…</p></div>';
    if (carta.tavolate.some(t => t.codice === codice)) return vai(codice);
    try {
      const { nome, seduti } = await chiedi('invito', { codice }, { anonimo: true });
      corpo(`<form><h3 class="domanda">Ti aspettano al tavolo «${esc(nome)}»</h3><p>${seduti === 1 ? 'C’è già una persona seduta.' : `Ci sono già ${seduti} persone sedute.`} Ogni giorno giocate tutti la stessa stagione, e conta il primo tentativo.</p>${soprannome()}
        <p class="vera-errore male" role="alert"></p><p class="comandi"><button class="bottone">Siediti al tavolo</button> <button type="button" class="piatto" data-no>No, grazie</button></p></form>${dati()}`);
      al('form', async f => siedi(await chiedi('siediti', { codice, soprannome: f.soprannome.value })));
      al('[data-no]', () => vai('tutti'));
    } catch (e) { corpo(`<p>${esc(e.message)}</p>`); }
  }
  return { disegna, invito };
}

// La schermata intera, dalla copertina o da un invito
export function schermata({ mostra, radice, indietro, sfida, oggi, invito }) {
  mostra(`<section class="vera-pagina"><header><h2 tabindex="-1">Classifica di oggi ${aiuto('classifica')}</h2><p>La stagione è la stessa per tutti e conta il primo tentativo.</p></header>
    <div class="vera"></div><p class="comandi piede"><button type="button" class="bottone" data-sfida>Sfida del giorno</button> <button type="button" class="piatto" data-indietro>Copertina</button></p></section>`, { ora: 'giorno' });
  radice.querySelector('[data-indietro]').addEventListener('click', indietro);
  radice.querySelector('[data-sfida]').addEventListener('click', sfida);
  const r = riquadro(radice.querySelector('.vera'), oggi);
  if (invito) r.invito(invito); else r.disegna();
}
// Il codice della tavolata sta dopo il cancelletto, che il browser non manda a nessun server
export const invitoAperto = () => SERVER ? new URLSearchParams(location.hash.slice(1)).get('tavolata') : null;
