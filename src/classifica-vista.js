// Le schermate della classifica: tutti, le tavolate, gli inviti, la firma e i dati.
// Lo stesso riquadro sta a fine sfida e nella pagina che si apre dalla copertina.
import { CLASSIFICA, GIOCATORI } from './dati.js';
import { SERVER, carta, salva, mioNome, nomeACaso, nomeLibero, proponiNome, partecipa, chiedi, invia } from './classifica.js';
import { rivali, inFila } from './simula.js';
import { leggiRecord } from './record.js';
import { componi, senzaNumero } from './parolacce.js';
import { aiuto } from './aiuti.js';
import { declina } from './chi.js';

const esc = x => String(x ?? '').replace(/[&<>"'{}|]/g, c => `&#${c.charCodeAt(0)};`);
const cifra = x => (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('it-CH');
const link = codice => `${location.origin}${location.pathname}#tavolata=${codice}`;
const mestiere = tipo => declina(GIOCATORI[tipo]?.nome ?? '', { tipo, sesso: 'm' }).replace(/^(Il|La|Lo) /, '');
const PRIMI = 10; // gli altri si aprono con un tocco
const ABBASTANZA = 5; // da quanta gente vera in su si può fare a meno del paese: prima la classifica sarebbe quasi vuota

// Il tavolo guardato per ultimo, se ci sei ancora seduto
export const ilMioTavolo = () => (carta.tavolate.find(t => t.codice === carta.tavolo) ?? carta.tavolate[0])?.codice;

// giorno: quello della sfida. scheda: 'tutti', 'nuova' oppure il codice di una tavolata. corta: solo i primi e chi ti sta attorno.
// Nella pagina intera ci sono anche titola, che scrive il titolo, gioca, che porta alla sfida, aMeta, se è già cominciata, e indietro.
export function riquadro(qui, { giorno, scheda = 'tutti', corta = false, titola = () => {}, gioca, aMeta, indietro }) {
  const paese = inFila(rivali(giorno).map(r => ({ nome: r.nome, battuta: r.battuta, primo: r.primo, paese: true, punti: r.storia.at(-1) })), []);
  let giro = 0, tutta = false, invitato = ''; // invitato: com'è partito l'ultimo invito, per dire che cosa viene dopo
  const corpo = html => { qui.querySelector('.vera-corpo').innerHTML = html; };
  const errore = e => { const n = qui.querySelector('.vera-errore') ?? qui.querySelector('.vera-corpo'); n.textContent = e.message; };
  const vai = dove => { scheda = dove; tutta = false; invitato = ''; if (!['tutti', 'nuova'].includes(dove)) salva({ tavolo: dove }); return disegna(); };
  const al = (selettore, cosa) => qui.querySelectorAll(selettore).forEach(n => n.addEventListener(n.tagName === 'FORM' ? 'submit' : 'click', async e => {
    e.preventDefault();
    const b = n.tagName === 'FORM' ? n.querySelector('button:not([type])') : n;
    b.disabled = true;
    try { await cosa(n); } catch (x) { errore(x); } finally { b.disabled = false; }
  }));
  // Per eliminare o alzarsi servono due tocchi
  const sicuro = (n, testo) => { if (n.dataset.sicuro) return true; n.dataset.sicuro = 1; n.textContent = testo; return false; };

  // I tuoi punti di oggi: quelli contati dal server, oppure quelli che stanno ancora solo qui
  const daMandare = () => carta.ultima?.giorno === giorno ? carta.ultima.punti : null;
  const tuoi = c => c?.tuo ?? daMandare() ?? leggiRecord().sfide[giorno] ?? null;

  // Le schede servono solo a chi è seduto da qualche parte
  function schede() {
    if (!carta.tavolate.length) return '';
    const voci = [['tutti', 'Tutti'], ...carta.tavolate.map(t => [t.codice, t.nome]), ['nuova', '+ Tavolata']];
    return `<div class="vera-schede" role="group" aria-label="Quale classifica">${voci.map(([id, nome]) => `<button type="button" data-scheda="${esc(id)}" aria-pressed="${id === scheda}">${esc(nome)}</button>`).join('')}</div>`;
  }
  // fila: tutti in ordine, ognuno col suo posto. Se è lunga si vedono i primi e chi ti sta attorno.
  function elenco(fila, piccola) {
    const mio = fila.findIndex(v => v.tu), vicini = fila.filter((v, i) => i < (piccola ? 3 : PRIMI) || (mio >= 0 && Math.abs(i - mio) < 2)), breve = !tutta && fila.length - vicini.length > 1;
    let prima = 0;
    return `<ol class="classifica">${(breve ? vicini : fila).map(v => {
      const passo = v.posto ? v.posto - prima : 0, sotto = v.punti === null ? v.gia ? 'Oggi hai già giocato' : v.tu ? 'Tocca a te' : 'Deve ancora andare' : v.finta && !carta.pubblico ? 'Sei tu. Per ora lo vedi solo tu' : v.tu ? 'Sei tu' : v.tipo ? mestiere(v.tipo) : breve && piccola ? '' : v.battuta;
      prima += passo;
      return `<li class="${v.tu ? 'tu' : ''}${v.posto ? '' : ' attesa'}"${v.posto ? ` style="counter-increment: posto ${passo}"` : ''}><b>${esc(v.nome)}${v.paese ? ' <em>del paese</em>' : ''}</b><span>${v.punti === null ? '' : cifra(v.punti)}</span>${sotto ? `<small>${sotto}</small>` : ''}</li>`;
    }).join('')}</ol>${breve ? '<button type="button" class="rimando" data-tutta>Mostra tutta la classifica</button>' : ''}`;
  }
  const conPosto = fila => fila.map((v, i) => ({ ...v, posto: v.punti === null ? null : i + 1 }));
  // Sette su dieci si capisce meglio di una percentuale. Con quattro gatti non vuol dire niente.
  const confronto = c => c.dietro !== undefined && c.giocato >= 5 ? `<p><b>Oggi hai fatto meglio di ${Math.round(c.dietro / (c.giocato - 1) * 10)} fungiatt su 10.</b></p>` : '';

  const pezzi = () => [...qui.querySelectorAll('[data-pezzo]')];
  const scelte = () => `<fieldset class="nome-composto"><legend class="solo-voce">Il tuo nome in classifica</legend>${['funghi', 'caratteri', 'paesi'].map((k, i) => `<select data-pezzo="${i}" aria-label="${['Fungo', 'Carattere', 'Paese'][i]}">${CLASSIFICA[k].map((x, n) => `<option value="${n}"${n === carta.nome[i] ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`).join('')}<button type="button" class="piatto" data-caso>A caso</button></fieldset>`;
  const dati = () => `<details class="vera-dati"><summary>I tuoi dati</summary><p>${CLASSIFICA.privacy}</p>${partecipa() ? '<button type="button" class="piatto" data-cancella>Cancellami da tutto</button>' : ''}</details>`;
  const soprannome = (testo = carta.soprannome) => `<label class="scritta-tua"><span>Come ti chiami?</span><input name="soprannome" maxlength="20" autocomplete="off" value="${esc(testo)}" placeholder="${esc(mioNome())}"><small>Lo vede chi è al tavolo e chi riceve l’invito. Se lo lasci vuoto resta il nome del gioco.</small></label>`;
  const attesa = '<p>Un attimo, chiedo in giro…</p>', sbaglio = '<p class="vera-errore male" role="alert"></p>';

  async function disegna() {
    const mio = ++giro;
    qui.innerHTML = `${schede()}<div class="vera-corpo"></div>`;
    al('[data-scheda]', n => vai(n.dataset.scheda));
    if (scheda === 'nuova') return nuova();
    // il paese gioca anche senza rete: intanto si vede quello
    if (scheda === 'tutti') tutti(null, attesa); else { titola(carta.tavolate.find(t => t.codice === scheda)?.nome); corpo(attesa); }
    let avviso = '', c;
    try { await invia(); } catch (e) { if (e.stato) avviso = `<p class="male">${esc(e.message)}</p>`; }
    try {
      c = await chiedi('classifica', { giorno, ...(scheda !== 'tutti' && { tavolata: scheda }) }, { anonimo: !partecipa() });
      if (scheda === 'tutti' && daMandare() !== null) await proponiNome();
    } catch (e) {
      if (mio !== giro) return;
      // il tavolo non c'è più, o ti hanno fatto alzare
      if ([403, 404].includes(e.stato) && scheda !== 'tutti') { salva({ tavolate: carta.tavolate.filter(t => t.codice !== scheda) }); await vai('tutti'); return qui.querySelector('.vera-corpo').insertAdjacentHTML('afterbegin', `<p class="male">${esc(e.message)}</p>`); }
      const testo = `<p class="male">${esc(e.message)}</p>`;
      return scheda === 'tutti' ? tutti(null, testo) : corpo(testo);
    }
    if (mio !== giro) return;
    if (partecipa()) salva({ tavolate: c.tavolate });
    const barra = qui.querySelector('.vera-schede');
    if (barra) {
      barra.outerHTML = schede();
      al('[data-scheda]', n => vai(n.dataset.scheda));
      const nuovaBarra = qui.querySelector('.vera-schede'), attiva = nuovaBarra?.querySelector('[aria-pressed=true]');
      if (attiva) nuovaBarra.scrollLeft = attiva.offsetLeft - nuovaBarra.offsetLeft - (nuovaBarra.clientWidth - attiva.offsetWidth) / 2;
    }
    if (scheda === 'tutti') tutti(c, avviso); else tavolo({ ...c, codice: scheda }, avviso);
  }

  // c: la risposta del server, oppure null se non c'è ancora o non arriva
  function tutti(c, avviso) {
    titola('Classifica di oggi', aiuto('classifica'));
    const punti = tuoi(c), voci = c?.voci ?? [], finta = punti !== null && !voci.some(v => v.tu) && !c?.sotto, altri = c ? c.giocato - (c.tuo !== null) : 0, daFirmare = c && finta && (c.tuo !== null || daMandare() !== null);
    const filtro = voci.length + finta >= ABBASTANZA, delPaese = filtro && carta.soloVeri ? [] : paese;
    // sotto l'ultimo in vista c'è gente che non si vede: lì il posto del paese non si può sapere
    const fondo = c?.altri ? voci.at(-1).punti : -Infinity, visibili = delPaese.filter(r => r.primo || r.punti >= fondo), io = finta && { nome: mioNome(), punti, tu: true, finta };
    const fila = conPosto(inFila(visibili, [...voci, ...(finta && punti >= fondo ? [io] : [])]));
    if (c?.sotto) fila.push({ ...c.sotto, posto: c.sotto.posto + delPaese.filter(r => r.primo || r.punti > c.sotto.punti).length });
    if (finta && punti < fondo) fila.push({ ...io, posto: null });
    const chi = !c ? '' : altri > 0 ? `Oggi ${altri === 1 ? 'ha giocato una persona' : `hanno giocato in ${altri}`}, oltre ${punti === null ? 'al paese' : 'a te e al paese'}.` : punti === null ? 'Per ora ha giocato solo il paese. Ecco chi c’è da battere.' : 'Per ora, oltre a te, ha giocato solo il paese.';
    const amici = carta.tavolate.length ? '' : `<div class="vera-amici">${gioca && punti === null ? '' : `<p>${CLASSIFICA.invito}</p>`}<button type="button" class="piatto" data-amici>${gioca ? 'Gioca con gli amici' : 'Sfida gli amici'}</button></div>`;
    corpo(`${avviso}${chi && `<p>${chi}</p>`}${c ? confronto(c) : ''}${filtro ? `<label class="solo-veri"><input type="checkbox"${carta.soloVeri ? ' checked' : ''}> Solo gente vera</label>` : ''}${elenco(fila, corta)}
      ${daFirmare ? `<div class="vera-invito"><p>In classifica ti chiami<b class="firma">${esc(mioNome())}</b></p><div class="cambia" hidden>${scelte()}</div>
        <p class="comandi"><button type="button" class="bottone" data-entra>Firma la classifica</button> <button type="button" class="piatto" data-cambia>Cambia nome</button></p><small>Così ti vedono tutti, e dalla prossima sfida ci entri da sé. Al server arrivano solo questo nome e le scelte della sfida.</small>${sbaglio}</div>` : ''}
      ${gioca && punti === null ? `<p><button type="button" class="bottone" data-gioca>${aMeta ? 'Riprendi la sfida di oggi' : 'Gioca la sfida di oggi'}</button></p>` : ''}${amici}
      ${carta.pubblico ? `<details class="vera-dati"><summary>Cambia nome</summary>${scelte()}<p class="comandi"><button type="button" class="bottone" data-entra>Salva il nome</button> <button type="button" class="piatto" data-esci>Toglimi da questa classifica</button></p>${sbaglio}</details>` : ''}${dati()}`);
    qui.querySelector('.solo-veri input')?.addEventListener('change', e => { salva({ soloVeri: e.target.checked }); tutti(c, avviso); qui.querySelector('.solo-veri input').focus(); });
    al('[data-tutta]', () => { tutta = true; tutti(c, avviso); });
    al('[data-gioca]', () => gioca());
    al('[data-amici]', () => vai('nuova'));
    // la scelta del nome resta sul telefono finché non si firma
    const scrivi = () => { const nome = componi(CLASSIFICA, pezzi().map(x => +x.value)); for (const n of qui.querySelectorAll('.firma, .classifica .tu b')) if (daFirmare) n.textContent = nome; };
    pezzi().forEach(n => n.addEventListener('change', scrivi));
    al('[data-cambia]', n => { qui.querySelector('.cambia').hidden = false; n.remove(); pezzi()[0].focus(); });
    al('[data-caso]', async () => { const nome = await nomeLibero(); pezzi().forEach((n, i) => { n.value = nome[i]; }); scrivi(); });
    al('[data-entra]', async () => { ricordati({ nome: pezzi().map(x => +x.value), pubblico: true }); await chiedi('profilo'); await disegna(); qui.querySelector('.tu')?.scrollIntoView({ block: 'center' }); });
    al('[data-esci]', async () => { salva({ pubblico: false }); await chiedi('profilo'); await disegna(); });
    cancella();
  }
  // Se il browser non tiene la chiave, domani al server risulteresti un altro: meglio dirlo subito
  const ricordati = cambi => { if (!salva(cambi)) { Object.assign(carta, { pubblico: false }); throw new Error('Questo browser non ricorda niente, forse è in navigazione privata: così la classifica non può riconoscerti.'); } };
  const cancella = () => al('[data-cancella]', async n => {
    if (!sicuro(n, 'Sicuro? Tocca ancora')) return;
    await chiedi('cancellami');
    salva({ pubblico: false, tavolate: [], tavolo: null, soprannome: '', ultima: null, nome: nomeACaso(), proposto: false });
    await vai('tutti');
  });

  function tavolo(c, avviso) {
    titola(c.nome);
    const mio = senzaNumero(c.voci.find(v => v.tu)?.nome ?? ''), solo = c.voci.length === 1, giocato = c.voci.some(v => v.punti !== null), gia = tuoi(c) !== null, daGiocare = gioca && !gia;
    // giocata su questo telefono, ma il server non ne sa niente e non resta più nulla da mandare
    const persa = gia && c.tuo === null && daMandare() === null, voci = c.voci.map(v => v.tu && v.punti === null ? { ...v, gia } : v);
    const invita = grosso => `<button type="button" class="${grosso ? 'bottone' : 'piatto'}" data-invita>${invitato ? 'Manda di nuovo l’invito' : solo ? 'Invita gli amici' : 'Invita qualcuno'}</button> <button type="button" class="piatto da-computer" data-link>Copia solo il link</button>`, vaiAFunghi = grosso => daGiocare ? `<button type="button" class="${grosso ? 'bottone' : 'piatto'}" data-gioca>${aMeta ? 'Riprendi la sfida di oggi' : 'Gioca la sfida di oggi'}</button>` : '';
    // Partito l'invito, il pulsante rosso diventa il passo dopo: giocare, oppure tornare alla copertina
    const dopo = persa ? 'La sfida di oggi l’hai già giocata, ma quei punti non sono arrivati al server: a questo tavolo conti da domani.' : daGiocare ? 'Adesso tocca a te: i tuoi punti arrivano qui da soli.' : 'Tu oggi hai già giocato. Domani c’è una sfida nuova per tutti.';
    const detto = invitato ? `<p class="partito"><b>${invitato}</b> Chi apre il link si siede a questo tavolo. ${dopo}</p>`
      : solo ? `<p>Il tavolo è pronto, mancano gli amici. Manda il link: si siedono da lì.${daGiocare ? ' Intanto puoi già giocare.' : ''}</p>` : giocato ? '' : '<p>Oggi non è ancora andato nessuno del tavolo. Chi comincia?</p>';
    const comandi = solo && !invitato ? `${invita(true)} ${vaiAFunghi()}` : `${vaiAFunghi(true) || (invitato && indietro ? '<button type="button" class="bottone" data-indietro>Torna alla copertina</button>' : '')} ${invita()}`;
    corpo(`${avviso}${detto}${persa && !invitato ? `<p>${dopo}</p>` : ''}
      ${solo || invitato ? `<p class="comandi">${comandi}</p>` : ''}${elenco(conPosto(inFila(giocato ? paese.filter(r => r.primo).map(r => ({ ...r, punti: Math.max(r.punti, (c.migliore ?? -Infinity) + 1) })) : [], voci)))}
      ${solo || invitato ? '' : `<p class="comandi">${comandi}</p>`}${sbaglio}
      <details class="vera-dati"><summary>Opzioni del tavolo</summary><form>${soprannome(mio.length > 20 ? '' : mio)}<button class="piatto">Cambia nome</button></form>
        ${c.capo && !solo ? `<p>Il tavolo l’hai aperto tu, o te l’hanno lasciato: se serve, puoi far alzare qualcuno. Chi si alza così non può risedersi.</p><p class="comandi">${c.voci.filter(v => !v.tu).map(v => `<button type="button" class="piatto" data-via="${esc(v.nome)}">Fai alzare ${esc(v.nome)}</button>`).join('')}</p>` : ''}
        <p><button type="button" class="piatto" data-alzati>Alzati dal tavolo</button></p></details>${dati()}`);
    al('[data-tutta]', () => { tutta = true; tavolo(c, avviso); });
    al('[data-gioca]', () => gioca());
    al('form', async f => { await chiedi('siediti', { codice: c.codice, soprannome: f.soprannome.value }); salva({ soprannome: f.soprannome.value.trim() }); await disegna(); });
    al('[data-indietro]', () => indietro());
    const partito = come => { invitato = come; tavolo(c, avviso); const n = qui.querySelector('.partito'); n.tabIndex = -1; n.focus(); };
    al('[data-link]', async () => {
      try { await navigator.clipboard.writeText(link(c.codice)); } catch { throw new Error(`Non riesco a copiare. Il link è: ${link(c.codice)}`); }
      partito('Link copiato: incollalo dove vuoi.');
    });
    al('[data-invita]', async () => {
      const testo = `Ti aspettiamo al tavolo «${c.nome}»: ogni giorno la stessa stagione di funghi per tutti.`;
      try {
        if (navigator.share) { await navigator.share({ text: testo, url: link(c.codice) }); partito('Invito mandato.'); }
        else { await navigator.clipboard.writeText(`${testo}\n${link(c.codice)}`); partito('Invito copiato: incollalo in una chat.'); }
      } catch (e) { if (e.name === 'AbortError') return; throw new Error(`Non riesco a condividere. Il link è: ${link(c.codice)}`); }
    });
    al('[data-alzati]', async n => {
      if (!sicuro(n, 'Sicuro? Tocca ancora')) return;
      await chiedi('alzati', { codice: c.codice });
      salva({ tavolate: carta.tavolate.filter(t => t.codice !== c.codice) });
      await vai('tutti');
    });
    al('[data-via]', async n => {
      if (!sicuro(n, `${n.dataset.via}, sicuro? Tocca ancora`)) return;
      await chiedi('allontana', { codice: c.codice, soprannome: n.dataset.via });
      await disegna();
    });
    cancella();
  }

  async function nuova() {
    titola('Apri una tavolata');
    const mio = ++giro;
    corpo(attesa);
    await proponiNome();
    if (mio !== giro) return;
    corpo(`<form><p>Ogni giorno la stessa stagione per tutto il tavolo, e un solo tentativo. Vince chi fa più punti.</p>${soprannome()}
      <label class="scritta-tua"><span>Nome della tavolata</span><input name="tavolata" maxlength="36" autocomplete="off"><small>Già pronto, ma puoi cambiarlo.</small></label>
      ${sbaglio}<p class="comandi"><button class="bottone">Apri la tavolata</button> <button type="button" class="piatto" data-no>Lascia stare</button></p></form>${dati()}`);
    const f = qui.querySelector('form'), pronto = () => { const chi = f.soprannome.value.trim(); f.tavolata.placeholder = chi ? `La tavolata di ${chi}` : 'I Cusin del Grott'; };
    f.soprannome.addEventListener('input', pronto);
    pronto();
    al('form', async () => { const t = await chiedi('apri', { tavolata: f.tavolata.value.trim() || f.tavolata.placeholder, soprannome: f.soprannome.value }); seduto(t, f.soprannome.value); await vai(t.codice); });
    al('[data-no]', () => vai('tutti'));
    cancella();
  }
  const seduto = ({ codice, nome }, chi) => ricordati({ tavolate: [...carta.tavolate.filter(t => t.codice !== codice), { codice, nome }], tavolo: codice, soprannome: chi.trim() });

  // Aprendo il link di un invito
  async function invito(codice) {
    qui.innerHTML = `<div class="vera-corpo">${attesa}</div>`;
    if (carta.tavolate.some(t => t.codice === codice)) return vai(codice);
    try {
      const { nome, capo, seduti } = await chiedi('invito', { codice }, { anonimo: true }), daGiocare = tuoi() === null;
      await proponiNome();
      titola(capo ? `${capo} ti aspetta al tavolo` : 'Ti aspettano al tavolo');
      corpo(`<form><p><b>${esc(nome)}</b>${seduti > 1 ? `, ${seduti} persone già sedute` : ''}. Quattro sabati a funghi, ogni giorno la stessa stagione per tutti e un solo tentativo. Vince chi fa più punti.</p>${soprannome()}
        ${sbaglio}<p class="comandi"><button class="bottone">${daGiocare ? 'Siediti e gioca' : 'Siediti al tavolo'}</button> <button type="button" class="piatto" data-no>No, grazie</button></p></form>${dati()}`);
      al('form', async f => { const t = await chiedi('siediti', { codice, soprannome: f.soprannome.value }); seduto(t, f.soprannome.value); if (daGiocare) gioca(); else await vai(codice); });
      al('[data-no]', () => indietro());
    } catch (e) { titola('Tavolata'); corpo(`<p>${esc(e.message)}</p>`); }
  }
  return { disegna, invito };
}

// La pagina intera, dalla copertina o da un invito
export function schermata({ mostra, radice, testata, invito, ...resto }) {
  mostra(`${testata}<section class="vera-pagina"><h2 tabindex="-1"></h2><div class="vera"></div></section>`, { ora: 'giorno' });
  const titolo = radice.querySelector('.vera-pagina h2'), r = riquadro(radice.querySelector('.vera'), { ...resto, titola: (testo, dopo = '') => { titolo.innerHTML = `${esc(testo)} ${dopo}`; } });
  if (invito) r.invito(invito); else r.disegna();
}
// Il codice della tavolata sta dopo il cancelletto, che il browser non manda a nessun server
export const invitoAperto = () => SERVER ? new URLSearchParams(location.hash.slice(1)).get('tavolata') : null;
