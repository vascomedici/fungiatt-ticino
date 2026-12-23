// Il server della classifica: un Worker di Cloudflare con un database D1. In locale gira dentro strumenti/server.mjs.
// Il browser manda le scelte, non i punti: qui la stagione si rigioca e i punti si contano di nuovo.
import { GIOCATORI, CLASSIFICA } from '../src/dati.js';
import { punti as contaPunti } from '../src/gioco.js';
import { rileggi } from '../src/rigioca.js';
import { lunediDi, semeDi } from '../src/settimana.js';
import { difetto, ordina, chiaveNome, conNumero, senzaNumero, componi, nomeValido } from '../src/parolacce.js';

const PESO = 20_000, MOSSE = 1500, PARTITE = 1000, IN_VISTA = 50, POSTI = 40, TAVOLATE = 10, GIORNI_RISULTATI = 60, GIORNI_GIOCATORI = 365;
const ALFABETO = 'abcdefghjkmnpqrstuvwxyz23456789'; // senza lettere che si confondono

class Rifiuto extends Error { constructor(stato, testo) { super(testo); this.stato = stato; } }
const serve = (ok, stato, testo) => { if (!ok) throw new Rifiuto(stato, testo); };
const giornoDi = ms => new Date(ms).toISOString().slice(0, 10), GIORNO = 86_400_000;
// Vale la settimana in corso, e il lunedì anche quella appena finita: per chi ha finito tardi o era senza rete. Due ore in più perché qui l'ora è quella di Greenwich.
const settimaneAperte = ora => [ora + 2 * 3_600_000, ora, ora - GIORNO].map(x => lunediDi(giornoDi(x)));
// Una pagina rimasta aperta da prima di un aggiornamento manda altri dati. Col 409 il browser tiene la partita e riprova.
const VECCHIA = 'Il gioco è appena stato aggiornato. Ricarica la pagina.';

const esadecimale = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function identita({ chiave }) {
  serve(typeof chiave === 'string' && /^[0-9a-f]{32}$/.test(chiave), 400, 'Manca la chiave del giocatore.');
  return esadecimale(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chiave)));
}
const codiceNuovo = () => [...crypto.getRandomValues(new Uint8Array(10))].map(x => ALFABETO[x % ALFABETO.length]).join('');

async function nonPreso(db, nome) {
  const { results } = await db.prepare('SELECT nome FROM giocatori WHERE nome BETWEEN ? AND ?').bind(nome, nome + '_:').all(), presi = new Set(results.map(r => r.nome)); // «:» viene subito dopo le cifre
  let n = 0;
  while (presi.has(conNumero(nome, n))) n++;
  return conNumero(nome, n);
}
// Chi partecipa lascia il nome composto, che è quello pubblico
async function presenta(db, corpo, ora) {
  const id = await identita(corpo);
  serve(nomeValido(CLASSIFICA, corpo.nome), 400, 'Il nome va scelto dagli elenchi.');
  const scelto = componi(CLASSIFICA, corpo.nome), prima = await db.prepare('SELECT nome FROM giocatori WHERE id = ?').bind(id).first();
  const nome = prima && senzaNumero(prima.nome) === scelto ? prima.nome : await nonPreso(db, scelto);
  await db.prepare('INSERT INTO giocatori (id, nome, pubblico, visto) VALUES (?, ?, 1, ?) ON CONFLICT (id) DO UPDATE SET nome = excluded.nome, pubblico = 1, visto = excluded.visto')
    .bind(id, nome, giornoDi(ora)).run();
  return { id, nome, scelto };
}
const tavolateDi = async (db, id) => (await db.prepare('SELECT t.codice, t.nome FROM posti p JOIN tavolate t ON t.codice = p.tavolata WHERE p.giocatore = ? AND p.fuori = 0 ORDER BY t.nome').bind(id).all()).results;
const tavolata = async (db, codice) => {
  const t = typeof codice === 'string' && codice.length <= 20 ? await db.prepare('SELECT codice, nome, capo FROM tavolate WHERE codice = ?').bind(codice).first() : null;
  serve(t, 404, 'Questa tavolata non c’è più, o il link è incompleto.');
  return t;
};
const posto = (db, codice, id) => db.prepare('SELECT soprannome, fuori FROM posti WHERE tavolata = ? AND giocatore = ?').bind(codice, id).first();

// Senza un soprannome vale il nome composto dal gioco. Se al tavolo c'è già, si aggiunge un numero.
async function siedi(db, codice, io, soprannomeScelto) {
  const { id } = io, testo = ordina(soprannomeScelto), no = testo && difetto(testo);
  serve(!no, 422, no);
  for (let n = 0; ; n++) {
    const soprannome = conNumero(testo || io.scelto, n), unico = chiaveNome(soprannome);
    if (await db.prepare('SELECT 1 AS si FROM posti WHERE tavolata = ? AND unico = ? AND giocatore <> ?').bind(codice, unico, id).first()) continue;
    await db.prepare('INSERT INTO posti (tavolata, giocatore, soprannome, unico) VALUES (?, ?, ?, ?) ON CONFLICT (tavolata, giocatore) DO UPDATE SET soprannome = excluded.soprannome, unico = excluded.unico').bind(codice, id, soprannome, unico).run();
    return;
  }
}
// Chi si alza lascia il tavolo a un altro. Se era l'ultimo, il tavolo sparisce.
async function alza(db, codice, id) {
  await db.batch([
    db.prepare('DELETE FROM posti WHERE tavolata = ? AND giocatore = ? AND fuori = 0').bind(codice, id),
    db.prepare('UPDATE tavolate SET capo = COALESCE((SELECT MIN(giocatore) FROM posti WHERE tavolata = tavolate.codice AND fuori = 0), capo) WHERE codice = ? AND capo = ?').bind(codice, id),
    ...senzaNessuno(db),
  ]);
}
const senzaNessuno = db => [
  db.prepare('DELETE FROM tavolate WHERE NOT EXISTS (SELECT 1 FROM posti WHERE tavolata = tavolate.codice AND fuori = 0)'),
  db.prepare('DELETE FROM posti WHERE NOT EXISTS (SELECT 1 FROM tavolate WHERE codice = posti.tavolata)'),
];
// Una volta al giorno, col primo risultato: lo ricorda la tabella giorni
const pulizie = (db, ora) => db.batch([
  db.prepare('DELETE FROM risultati WHERE giorno < ?').bind(giornoDi(ora - GIORNI_RISULTATI * GIORNO)),
  db.prepare('DELETE FROM giorni WHERE giorno < ?').bind(giornoDi(ora - GIORNI_RISULTATI * GIORNO)),
  db.prepare('DELETE FROM posti WHERE giocatore IN (SELECT id FROM giocatori WHERE visto < ?)').bind(giornoDi(ora - GIORNI_GIOCATORI * GIORNO)),
  db.prepare('DELETE FROM giocatori WHERE visto < ?').bind(giornoDi(ora - GIORNI_GIOCATORI * GIORNO)),
  // il capo che non c'è più passa il tavolo a chi è rimasto
  db.prepare('UPDATE tavolate SET capo = COALESCE((SELECT MIN(giocatore) FROM posti WHERE tavolata = tavolate.codice AND fuori = 0), capo) WHERE NOT EXISTS (SELECT 1 FROM posti WHERE tavolata = tavolate.codice AND giocatore = tavolate.capo AND fuori = 0)'),
  ...senzaNessuno(db),
]);

const AZIONI = {
  // Una partita appena finita. Resta solo se è la migliore della settimana.
  async risultato(db, corpo, ora) {
    const { settimana, numero, tipo, mosse, punti } = corpo;
    serve(typeof settimana === 'string' && Number.isInteger(numero), 409, VECCHIA);
    serve(settimaneAperte(ora).includes(settimana), 410, 'La classifica di quella settimana è chiusa.');
    serve(numero >= 1 && numero <= PARTITE, 400, 'Questa partita non esiste.');
    serve(Array.isArray(mosse) && mosse.length <= MOSSE, 400, 'Mancano le scelte della partita.');
    let conto;
    try { conto = contaPunti(rileggi(semeDi(settimana, numero), tipo, mosse)); } catch (e) { if (!(e instanceof RangeError)) throw e; }
    // o ha barato, o gioca con una versione diversa da quella del server
    serve(conto !== undefined && conto === punti, 409, 'I conti non tornano: forse il gioco è appena stato aggiornato. Ricarica la pagina.');
    const primo = await db.prepare("INSERT OR IGNORE INTO giorni (giorno, impronta) VALUES (?, '')").bind(giornoDi(ora)).run();
    if (primo.meta.changes) await pulizie(db, ora);
    const { id } = await presenta(db, corpo, ora);
    await db.prepare('INSERT INTO risultati (giorno, giocatore, tipo, punti, ora) VALUES (?, ?, ?, ?, ?) ON CONFLICT (giorno, giocatore) DO UPDATE SET tipo = excluded.tipo, punti = excluded.punti, ora = excluded.ora WHERE excluded.punti > risultati.punti').bind(settimana, id, tipo, conto, ora).run();
    return { punti: (await db.prepare('SELECT punti FROM risultati WHERE giorno = ? AND giocatore = ?').bind(settimana, id).first()).punti };
  },

  // Un nome a caso che non ha ancora nessuno, da proporre a chi non si è ancora firmato
  async nome(db) {
    let nome;
    for (let n = 0; n < 20; n++) {
      nome = [CLASSIFICA.funghi, CLASSIFICA.caratteri, CLASSIFICA.paesi].map(l => Math.floor(Math.random() * l.length));
      if (!await db.prepare('SELECT 1 AS si FROM giocatori WHERE nome = ?').bind(componi(CLASSIFICA, nome)).first()) break;
    }
    return { nome };
  },

  // Tutti, oppure un tavolo. Guardare quella di tutti si può anche senza partecipare.
  async classifica(db, corpo) {
    const { settimana, tavolata: codice } = corpo, id = corpo.chiave ? await identita(corpo) : '';
    serve(typeof settimana === 'string' && /^\d{4}-\d\d-\d\d$/.test(settimana), 409, VECCHIA);
    const mio = await db.prepare('SELECT punti, ora FROM risultati WHERE giorno = ? AND giocatore = ?').bind(settimana, id).first();
    const conta = async (sql, ...v) => (await db.prepare(sql).bind(...v).first()).n;
    const esito = { tavolate: id ? await tavolateDi(db, id) : [], voci: [], tuo: mio?.punti ?? null };
    if (codice) {
      const t = await tavolata(db, codice), io = await posto(db, codice, id);
      serve(io && !io.fuori, 403, 'A questo tavolo non sei seduto.');
      const { results } = await db.prepare('SELECT p.soprannome AS nome, p.giocatore, r.tipo, r.punti FROM posti p LEFT JOIN risultati r ON r.giocatore = p.giocatore AND r.giorno = ? WHERE p.tavolata = ? AND p.fuori = 0 ORDER BY r.punti IS NULL, r.punti DESC, r.ora, p.soprannome').bind(settimana, codice).all();
      Object.assign(esito, { nome: t.nome, capo: t.capo === id, voci: results.map(({ giocatore, ...r }) => ({ ...r, tu: giocatore === id })) });
      esito.migliore = await conta('SELECT MAX(punti) AS n FROM risultati WHERE giorno = ?', settimana); // il Rezz ha gli stessi punti in ogni classifica
    } else {
      const { results } = await db.prepare('SELECT g.nome, r.giocatore, r.tipo, r.punti FROM risultati r JOIN giocatori g ON g.id = r.giocatore WHERE r.giorno = ? ORDER BY r.punti DESC, r.ora LIMIT ?').bind(settimana, IN_VISTA + 1).all();
      esito.altri = results.length > IN_VISTA; // sotto l'ultimo in vista c'è ancora gente
      esito.voci = results.slice(0, IN_VISTA).map(({ giocatore, ...r }) => ({ ...r, tu: giocatore === id }));
      // chi è più in basso si vede lo stesso, col suo posto vero
      if (mio && !esito.voci.some(v => v.tu)) esito.sotto = { nome: (await db.prepare('SELECT nome FROM giocatori WHERE id = ?').bind(id).first()).nome, punti: mio.punti, tu: true, posto: 1 + await conta('SELECT COUNT(*) AS n FROM risultati WHERE giorno = ? AND (punti > ? OR (punti = ? AND ora < ?))', settimana, mio.punti, mio.punti, mio.ora) };
      esito.giocato = await conta('SELECT COUNT(*) AS n FROM risultati WHERE giorno = ?', settimana);
      if (mio) esito.dietro = await conta('SELECT COUNT(*) AS n FROM risultati WHERE giorno = ? AND punti < ?', settimana, mio.punti);
    }
    return esito;
  },

  async apri(db, corpo, ora) {
    const nome = ordina(corpo.tavolata), no = difetto(nome, { lungo: 36, riservati: false });
    serve(!no, 422, no);
    const soprannome = ordina(corpo.soprannome), male = soprannome && difetto(soprannome);
    serve(!male, 422, male);
    const io = await presenta(db, corpo, ora), codice = codiceNuovo();
    serve((await tavolateDi(db, io.id)).length < TAVOLATE, 409, `Più di ${TAVOLATE} tavolate non le regge nessuno.`);
    await db.prepare('INSERT INTO tavolate (codice, nome, capo) VALUES (?, ?, ?)').bind(codice, nome, io.id).run();
    await siedi(db, codice, io, soprannome);
    return { codice, nome };
  },
  // Quello che si vede aprendo un invito, prima di sedersi
  async invito(db, { codice }) {
    const t = await tavolata(db, codice);
    return { nome: t.nome, capo: (await posto(db, codice, t.capo))?.soprannome ?? null, seduti: (await db.prepare('SELECT COUNT(*) AS n FROM posti WHERE tavolata = ? AND fuori = 0').bind(codice).first()).n };
  },
  async siediti(db, corpo, ora) {
    const t = await tavolata(db, corpo.codice), gia = await posto(db, t.codice, await identita(corpo));
    serve(!gia?.fuori, 403, 'Da questo tavolo ti hanno fatto alzare.');
    if (!gia) {
      serve((await AZIONI.invito(db, corpo)).seduti < POSTI, 409, 'Al tavolo non c’è più posto.');
      serve((await tavolateDi(db, await identita(corpo))).length < TAVOLATE, 409, `Più di ${TAVOLATE} tavolate non le regge nessuno.`);
    }
    await siedi(db, t.codice, await presenta(db, corpo, ora), corpo.soprannome);
    return { codice: t.codice, nome: t.nome };
  },
  async alzati(db, corpo) {
    await alza(db, (await tavolata(db, corpo.codice)).codice, await identita(corpo));
    return {};
  },
  // Solo chi tiene il tavolo può far alzare un altro. Il soprannome si cancella subito.
  async allontana(db, corpo) {
    const t = await tavolata(db, corpo.codice), id = await identita(corpo);
    serve(t.capo === id, 403, 'Può farlo solo chi tiene il tavolo.');
    const { meta } = await db.prepare("UPDATE posti SET fuori = 1, soprannome = '', unico = '#' || giocatore WHERE tavolata = ? AND unico = ? AND giocatore <> ? AND fuori = 0").bind(t.codice, chiaveNome(String(corpo.soprannome ?? '')), id).run();
    serve(meta.changes, 404, 'A questo tavolo non c’è.');
    return {};
  },
  async profilo(db, corpo, ora) { return { nome: (await presenta(db, corpo, ora)).nome }; },
  async cancellami(db, corpo) {
    const id = await identita(corpo);
    for (const { codice } of await tavolateDi(db, id)) await alza(db, codice, id);
    await db.batch(['DELETE FROM posti WHERE giocatore = ?', 'DELETE FROM risultati WHERE giocatore = ?', 'DELETE FROM giocatori WHERE id = ?'].map(sql => db.prepare(sql).bind(id)));
    return {};
  },
};

// env: DB, il database. ORIGINI, i siti da cui si gioca, separati da virgole. LIMITE, se c'è, frena chi fa troppe richieste.
export async function gestisci(req, env, ora = Date.now()) {
  const origine = req.headers.get('Origin'), ammessa = env.ORIGINI.split(',').includes(origine);
  const testate = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin', ...(ammessa && { 'Access-Control-Allow-Origin': origine }) };
  const rispondi = (stato, corpo) => new Response(corpo === null ? null : JSON.stringify(corpo), { status: stato, headers: testate });
  try {
    serve(ammessa, 403, 'Da qui non si può.');
    if (req.method === 'OPTIONS') { Object.assign(testate, { 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' }); return rispondi(204, null); }
    serve(req.method === 'POST' && req.headers.get('Content-Type') === 'application/json', 405, 'Richiesta non ammessa.');
    if (env.LIMITE) serve((await env.LIMITE.limit({ key: req.headers.get('CF-Connecting-IP') ?? '' })).success, 429, 'Troppe richieste: bevi un caffè e riprova.');
    const nome = new URL(req.url).pathname.split('/').at(-1);
    serve(Object.hasOwn(AZIONI, nome), 404, 'Non trovato.');
    serve(Number(req.headers.get('Content-Length') ?? 0) <= PESO, 413, 'Troppa roba.');
    const testo = await req.text();
    serve(testo.length <= PESO, 413, 'Troppa roba.');
    let corpo;
    try { corpo = JSON.parse(testo); } catch { /* resta vuoto */ }
    serve(corpo && typeof corpo === 'object' && !Array.isArray(corpo), 400, 'Richiesta non leggibile.');
    return rispondi(200, await AZIONI[nome](env.DB, corpo, ora));
  } catch (e) {
    if (e instanceof Rifiuto) return rispondi(e.stato, { errore: e.message });
    console.error(e);
    return rispondi(500, { errore: 'La classifica ha un problema. Riprova più tardi.' });
  }
}
export default { fetch: (req, env) => gestisci(req, env) };
