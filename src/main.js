import { VALLI, PAESI, CONTROLLO, INFRAZIONI } from './dati.js';
import * as g from './gioco.js';
import { scena, cartina, posizione } from './disegni.js';

const radice = document.getElementById('gioco');
let p, scelta;

const num = x => x.toLocaleString('it-CH', { maximumFractionDigits: 1 });
const segno = x => (x > 0 ? '+' : '−') + Math.abs(x);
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

// azioni: [{ testo, nota, vai, principale }]
function affiche({ immagine, titolo, testo = '', extra = '', azioni, ora }) {
  mostra(`${testata()}<article class="affiche"><div class="quadro">${scena(immagine)}</div><div class="fascia">
    <h2 tabindex="-1">${titolo}</h2>${testo && `<p>${testo}</p>`}${extra}
    <div class="azioni">${azioni.map(a => `<button type="button"${a.principale ? ' class="bottone"' : ''}>${a.testo}${a.nota ? `<small>${a.nota}</small>` : ''}</button>`).join('')}</div></div></article>`, { ora });
  radice.querySelectorAll('.azioni button').forEach((b, i) => b.addEventListener('click', azioni[i].vai));
}

function effetti({ rep, franchi, resa, dritta, kg }) {
  const voci = [
    rep && [rep > 0, `${segno(rep)} reputazione`],
    franchi && [franchi > 0, `${segno(franchi)} franchi`],
    kg && [true, `+${num(kg)} kg`],
    resa && resa !== 1 && [resa > 1, resa > 1 ? 'Raccolto più ricco' : 'Raccolto più magro'],
    dritta && p.turno + 1 < g.SABATI && [true, `Dritta: ${p.dritte.map(id => VALLI[id].nome).join(' o ')}`],
  ].filter(Boolean);
  return voci.length ? `<ul class="effetti">${voci.map(([bene, t]) => `<li class="${bene ? 'bene' : 'male'}">${t}</li>`).join('')}</ul>` : '';
}

const AVVERTENZA = 'È un gioco: multe e probabilità sono inventate e le regole semplificate. I funghi veri falli controllare da un esperto. Confini e laghi: © swisstopo.';

function copertina() {
  mostra(`<section class="copertina"><div class="paesaggio">${scena('home')}<h1 tabindex="-1">Fungiatt<br>Ticino</h1>
    <p class="motto">Otto sabati, una gerla<br>e nessuna vergogna.</p>
    <div class="inizio"><button type="button" class="bottone">Sfida del giorno</button><button type="button" class="bottone chiaro">Partita libera</button></div></div>
    <p class="avvertenza">Nella sfida del giorno la stagione è uguale per tutti. ${AVVERTENZA}</p></section>`, { ora: 'alba' });
  const oggi = new Date().toLocaleDateString('sv'); // AAAA-MM-GG
  const [sfida, libera] = radice.querySelectorAll('.inizio button');
  sfida.addEventListener('click', () => inizia(oggi));
  libera.addEventListener('click', () => inizia(Math.random().toString(36).slice(2)));
}

function inizia(seme) {
  p = g.nuovaPartita(seme);
  scelta = { valle: 'leventina', ora: 'alba', patentino: false };
  sabato();
}

function sabato() {
  if (p.convalescenza) {
    return affiche({
      immagine: 'ospedale', titolo: 'Sabato in corsia',
      testo: 'Il risotto era buonissimo. I funghi, meno. Mentre gli altri sono nel bosco, tu guardi una flebo. Nella vita vera, al primo dubbio chiama Tox Info Suisse: 145.',
      azioni: [{ testo: 'Dimettiti', principale: true, vai: () => g.saltaSabato(p) ? sabato() : finale() }],
    });
  }
  const s = p.stagione.sabati[p.turno];
  mostra(`${testata()}<section class="tavola"><div class="riquadro">
    <div class="foglio">${cartina({ pioggia: s.pioggia, favonio: s.favonio })}${Object.entries(VALLI).map(([id, v]) =>
      `<button type="button" class="pin ${v.paese}${p.dritte.includes(id) ? ' dritta' : ''}" data-valle="${id}" style="${posizione(id)}"><span>${v.nome}</span></button>`).join('')}</div>
    <p class="legenda"><span><i style="background:var(--rosso)"></i>Ticino</span><span><i style="background:var(--giallo)"></i>Grigioni italiano</span><span><i style="background:var(--verde);border-radius:2px"></i>Oltre confine</span>${p.dritte.length ? '<span>★ dritta affidabile</span>' : ''}<span>Nuvola: ha piovuto in settimana</span></p></div>
    <div class="voci"></div><form class="bollettino"></form></section>`, { ora: scelta.ora });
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

const ORE = { notte: 'Da contrabbandiere', alba: 'Da persona seria', giorno: 'Dopo il cappuccino' };
function bollettino() {
  const { valle, ora } = scelta, v = VALLI[valle], s = p.stagione.sabati[p.turno], paese = PAESI[v.paese];
  const estero = v.paese === 'IT', patentino = estero && scelta.patentino, [scorsa, questa] = s.pioggia[valle];
  radice.querySelectorAll('.pin').forEach(b => b.setAttribute('aria-pressed', b.dataset.valle === valle));
  radice.querySelector('.voci').innerHTML = `<h3>Voci di paese</h3><ul><li>${s.luna}</li><li>Il cugino: «In ${VALLI[s.cugino].nome} l’è pien!»</li>
    <li>Posteggio in ${v.nome}, sabato scorso: ${s.auto[valle] > 0 ? s.auto[valle] : 'nessuna'} auto.</li></ul>`;
  radice.querySelector('.bollettino').innerHTML = `
    <p class="data">${data(p.turno, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <h2 tabindex="-1" aria-live="polite">${v.nome}</h2><p class="motto">${v.motto}</p>
    <p class="regola"><b>${paese.nome}.</b> ${paese.regola}</p>
    <dl class="indizi">
      <div><dt>Pioggia, settimana scorsa</dt><dd class="barra" style="--mm:${Math.min(125, scorsa)}">${scorsa} mm</dd></div>
      <div><dt>Pioggia, questa settimana</dt><dd class="barra" style="--mm:${Math.min(125, questa)}">${questa} mm</dd></div>
      <div><dt>Nel bosco</dt><dd>${s.gradi[valle]} °C, favonio ${s.favonio ? 'forte: asciuga tutto' : 'assente'}</dd></div>
      <div><dt>Quota e piante</dt><dd>${v.quota} m, ${v.bosco}</dd></div>
    </dl>
    <fieldset class="ore"><legend>A che ora parti da Bellinzona?</legend>${Object.entries(ORE).map(([id, nome]) =>
      `<label><input type="radio" name="ora" value="${id}"${id === ora ? ' checked' : ''}><b>${orario(g.PARTENZE[id])}</b> ${nome}<small>arrivi alle ${orario(g.arrivo(valle, id, patentino))}</small></label>`).join('')}
    ${estero ? `<label><input type="checkbox" name="patentino"${patentino ? ' checked' : ''}> Fai il patentino<small>5 franchi, 2 ore: vuole lo SPID</small></label>` : ''}</fieldset>
    <button class="bottone">Parti per ${v.nome}</button>`;
}

function partenza() {
  g.parti(p, { ...scelta, patentino: VALLI[scelta.valle].paese === 'IT' && scelta.patentino });
  const i = g.pescaImprevisto(p);
  affiche({
    immagine: i.id, titolo: i.titolo, testo: i.testo,
    azioni: i.scelte.map(s => ({
      testo: s.testo, vai: () => {
        const e = g.scegli(p, s);
        affiche({ immagine: i.id, titolo: s.testo, testo: e.testo, extra: effetti(e), azioni: [{ testo: 'Entra nel bosco', principale: true, vai: raccolto }] });
      },
    })),
  });
}

function perche({ bosco: b, concorrenza: c }) {
  return [
    b.mm < 20 ? 'Terreno secco come un biscotto della nonna.' : b.mm < 40 ? 'Un po’ di umidità, ma non abbastanza.' : b.mm > 95 ? 'Troppa acqua: metà era già marcia.' : 'Acqua al punto giusto.',
    b.gradi > 18 ? `${b.gradi} °C: troppo caldo, i porcini sono al lido.` : b.gradi < 10 ? `${b.gradi} °C: troppo freddo, spuntano solo i ghiaccioli.` : `${b.gradi} °C: temperatura da porcini.`,
    c < 0.12 ? 'Nel bosco non c’era anima viva.' : c < 0.3 ? 'Qualcuno era già passato.' : 'Posteggio pieno, bosco vuoto.',
    b.riposo < 1 && 'Ci eri appena stato: il bosco va lasciato riposare.',
  ].filter(Boolean).map(t => `<li>${t}</li>`).join('');
}

function raccolto() {
  const u = g.raccogli(p), limite = PAESI[u.paese].limite, troppi = u.kg > limite;
  const avanti = () => g.arrivaControllo(p) ? controllo() : aCasa();
  affiche({
    immagine: u.dubbi ? 'dubbi' : u.kg < 0.8 ? 'niente' : 'raccolto',
    titolo: u.kg < 0.8 ? 'Magra figura' : troppi ? 'La gerla scoppia' : 'Bel cestino',
    extra: `<p class="peso">${num(u.kg)}<small> kg</small></p>
      ${u.dubbi ? `<p>Più ${num(u.dubbi.kg)} kg di funghi che «dovrebbero essere buoni». Dovrebbero.</p>` : ''}<ul class="perche">${perche(u)}</ul>`,
    azioni: troppi ? [
      { testo: `Tieni ${limite} kg e lascia il resto`, nota: 'Legale, elegante, doloroso.', vai: () => { g.lasciaEccesso(p); avanti(); } },
      { testo: 'Porta via tutto', nota: `Sei ${num(u.kg - limite)} kg sopra il limite. Chi vuoi che controlli?`, vai: avanti },
    ] : [{ testo: 'Torna alla macchina', principale: true, vai: avanti }],
  });
}

function controllo() {
  const dove = p.uscita.paese === 'IT' ? 'IT' : 'CH', c = CONTROLLO[dove], colpe = g.infrazioni(p), immagine = 'controllo' + dove;
  if (!colpe.length) {
    const r = g.affrontaControllo(p);
    return affiche({ immagine, titolo: c.titolo, testo: `${c.testo} Pesa, conta, ripesa. È tutto in regola: quasi gli dispiace.`, extra: effetti(r), azioni: [{ testo: 'Saluta e vai', principale: true, vai: aCasa }] });
  }
  const mossa = (nome, bene, male) => () => {
    const r = g.affrontaControllo(p, nome), salvo = r.esito === 'salvo';
    affiche({
      immagine, titolo: salvo ? 'Passata liscia' : 'Verbale',
      testo: salvo ? bene : `${male} ${p.uscita.kg ? 'L’eccesso resta a loro.' : 'Sequestrano tutta la gerla.'}`,
      extra: effetti(r), azioni: [{ testo: 'Torna a casa', principale: true, vai: aCasa }],
    });
  };
  affiche({
    immagine, titolo: c.titolo, testo: c.testo, extra: `<p>Hai sulla coscienza: ${colpe.map(k => INFRAZIONI[k].testo).join(', ')}.</p>`,
    azioni: [
      { testo: 'Dichiara tutto', nota: 'Multa piena, dignità intatta.', vai: mossa('dichiara', '', 'Apprezzano l’onestà. Scrivono lo stesso.') },
      { testo: 'Nascondi i porcini nel thermos', nota: 'Se va male, la multa raddoppia.', vai: mossa('nascondi', '«Che buon profumo, quel caffè». Sudi freddo, ma passi.', '«Un sorso di caffè?», chiedono. Dal thermos esce un gambo.') },
      { testo: c.terza, nota: 'Funziona di rado, ma quando funziona si racconta per anni.', vai: mossa('chiacchiera', c.terzaBene, c.terzaMale) },
    ],
  });
}

function aCasa() {
  g.portaACasa(p);
  const { dubbi } = p.uscita, ultimo = p.turno === g.SABATI - 1;
  const fai = attivita => () => dopoDomenica(g.domenica(p, attivita));
  affiche({
    ora: 'giorno', immagine: dubbi ? 'dubbi' : 'grotto', titolo: 'Hai una sola domenica',
    testo: dubbi ? `Sul tavolo ci sono ${num(dubbi.kg)} kg di funghi dubbi. Se non te ne occupi oggi, finiscono nel compost.` : 'I funghi sono in ordine, tu un po’ meno. Come la passi?',
    azioni: [
      dubbi && { testo: 'Portali al controllo dei funghi', nota: 'È gratis: costa solo la domenica. E impari a riconoscerne qualcuno.', vai: fai('controllo') },
      dubbi && { testo: 'Risotto subito', nota: 'Dimezzi i tempi e raddoppi le emozioni. Rischi di saltare il prossimo sabato.', vai: fai('risotto') },
      { testo: 'Vai al grotto a raccontarla', nota: '25 franchi. La reputazione cresce, i porcini pure.', vai: fai('grotto') },
      !ultimo && { testo: 'Fai un sopralluogo', nota: 'Scopri le due valli migliori per sabato prossimo.', vai: fai('sopralluogo') },
    ].filter(Boolean),
  });
}

function dopoDomenica(r) {
  const [immagine, titolo, testo] = {
    controllo: r.tossico
      ? ['controllo', 'Questi no', 'L’esperta guarda la gerla, poi te, poi di nuovo la gerla. «Questo no. Questo nemmeno. E questo lo teniamo per il corso». Ti ha appena salvato la settimana.']
      : ['controllo', 'Tutti buoni', 'Un’ora di coda, trenta secondi di verdetto: «Buoni. Ma li ha tagliati malissimo».'],
    risotto: r.tossico
      ? ['ospedale', 'Era quello viola', 'Il primo cucchiaio era delizioso. Del secondo non ricordi niente. Il prossimo sabato lo passi in ospedale.']
      : ['risotto', 'Ti è andata bene', 'Risotto memorabile. Non è una strategia: è fortuna con il burro.'],
    grotto: ['grotto', 'Al grotto', 'Al primo boccalino il porcino pesava tre etti. Al terzo, due chili. Nessuno ha obiettato.'],
    sopralluogo: ['sopralluogo', 'Sopralluogo', 'Binocolo, taccuino, aria indifferente. Hai sentito odore di porcini in due posti.'],
  }[r.attivita];
  affiche({
    immagine, titolo, testo, extra: effetti({ ...r, dritta: r.attivita === 'sopralluogo' }),
    azioni: [{ testo: p.turno + 1 < g.SABATI ? 'Al prossimo sabato' : 'Tira le somme', principale: true, vai: () => g.prossimoSabato(p) ? sabato() : finale() }],
  });
}

const simbolo = d => d.salta ? '🤢' : d.sequestro ? '🚔' : d.kg >= 2 ? '🍄' : d.kg >= 0.8 ? '🟫' : '🍂';
function finale() {
  const [, nome, motto] = g.titolo(p), totale = g.punti(p);
  affiche({
    ora: 'alba', immagine: 'finale', titolo: nome, testo: motto,
    extra: `<p class="peso">${totale.toLocaleString('it-CH')}<small> punti</small></p>
      <table class="diario"><tbody>${p.diario.map((d, t) => `<tr><td>${data(t, { day: 'numeric', month: 'long' })}</td><td>${d.salta ? 'In ospedale' : VALLI[d.valle].nome + (d.sequestro ? ', con verbale' : '')}</td><td>${num(d.kg)} kg</td></tr>`).join('')}</tbody></table>
      <p class="nota">Punti: 100 al kg, 25 per punto di reputazione, meno i franchi spesi. ${AVVERTENZA}</p>`,
    azioni: [
      { testo: 'Condividi il risultato', principale: true, vai: condividi },
      { testo: 'Gioca un’altra stagione', vai: copertina },
    ],
  });
}

async function condividi(e) {
  const bottone = e.currentTarget, sfida = /^\d{4}-/.test(p.seme) ? ` · sfida del ${p.seme.split('-').reverse().join('.')}` : '';
  const testo = [`Fungiatt Ticino${sfida}`, p.diario.map(simbolo).join(''), `${g.titolo(p)[1]}: ${g.punti(p)} punti, ${num(p.kg)} kg`, /^(localhost|127\.)/.test(location.hostname) ? '' : location.href].filter(Boolean).join('\n');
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
