// Il server della classifica: un Worker di Cloudflare con un database D1. In locale gira dentro strumenti/server.mjs.
// Il browser manda le scelte, non i punti: qui la stagione si rigioca e i punti si contano di nuovo.
import { GIOCATORI, RIVALI, CLASSIFICA } from '../src/dati.js';
import { punti as contaPunti } from '../src/gioco.js';
import { gioca, STRATEGIE } from '../src/simula.js';
import { rileggi } from '../src/rigioca.js';
import { difetto, ordina, chiaveNome, componi, nomeValido } from '../src/parolacce.js';

const PESO = 20_000, MOSSE = 1500, IN_VISTA = 50, POSTI = 40, TAVOLATE = 10, GIORNI_RISULTATI = 60, GIORNI_GIOCATORI = 365;
const ALFABETO = 'abcdefghjkmnpqrstuvwxyz23456789'; // senza lettere che si confondono

class Rifiuto extends Error { constructor(stato, testo) { super(testo); this.stato = stato; } }
const serve = (ok, stato, testo) => { if (!ok) throw new Rifiuto(stato, testo); };
const giornoDi = ms => new Date(ms).toISOString().slice(0, 10), GIORNO = 86_400_000;
// Vale la sfida di oggi, o quella di ieri per chi ha finito tardi o era senza rete. Due ore in più perché qui l'ora è quella di Greenwich.
const giorniAperti = ora => [giornoDi(ora + 2 * 3_600_000), giornoDi(ora), giornoDi(ora - GIORNO)];

const esadecimale = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function identita({ chiave }) {
  serve(typeof chiave === 'string' && /^[0-9a-f]{32}$/.test(chiave), 400, 'Manca la chiave del giocatore.');
  return esadecimale(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chiave)));
}
const codiceNuovo = () => [...crypto.getRandomValues(new Uint8Array(10))].map(x => ALFABETO[x % ALFABETO.length]).join('');

// Chi partecipa lascia il nome composto e dice se vuole comparire in pubblico
async function presenta(db, corpo, ora) {
  const id = await identita(corpo);
  serve(nomeValido(CLASSIFICA, corpo.nome), 400, 'Il nome va scelto dagli elenchi.');
  const nome = componi(CLASSIFICA, corpo.nome);
  await db.prepare('INSERT INTO giocatori (id, nome, pubblico, visto) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET nome = excluded.nome, pubblico = excluded.pubblico, visto = excluded.visto')
    .bind(id, nome, corpo.pubblico === true ? 1 : 0, giornoDi(ora)).run();
  return { id, nome };
}
const tavolateDi = async (db, id) => (await db.prepare('SELECT t.codice, t.nome FROM posti p JOIN tavolate t ON t.codice = p.tavolata WHERE p.giocatore = ? AND p.fuori = 0 ORDER BY t.nome').bind(id).all()).results;
const tavolata = async (db, codice) => {
  const t = typeof codice === 'string' && codice.length <= 20 ? await db.prepare('SELECT codice, nome, capo FROM tavolate WHERE codice = ?').bind(codice).first() : null;
  serve(t, 404, 'Questa tavolata non c’è più, o il link è incompleto.');
  return t;
};
const posto = (db, codice, id) => db.prepare('SELECT soprannome, fuori FROM posti WHERE tavolata = ? AND giocatore = ?').bind(codice, id).first();

// Senza un soprannome vale il nome composto dal gioco. Se al tavolo c'è già, si aggiunge un numero.
async function siedi(db, codice, { id, nome }, scelto) {
  const testo = ordina(scelto), no = testo && difetto(testo);
  serve(!no, 422, no);
  for (let n = 1; n <= POSTI + 1; n++) {
    const soprannome = testo || (n > 1 ? `${nome} ${n}` : nome), unico = chiaveNome(soprannome);
    const altro = await db.prepare('SELECT 1 AS si FROM posti WHERE tavolata = ? AND unico = ? AND giocatore <> ?').bind(codice, unico, id).first();
    if (altro) { serve(!testo, 409, 'A questo tavolo c’è già qualcuno che si chiama così.'); continue; }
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
// Una volta al giorno, col primo risultato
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
  // La sfida del giorno appena finita
  async risultato(db, corpo, ora) {
    const { giorno, tipo, mosse, punti } = corpo;
    serve(giorniAperti(ora).includes(giorno), 410, 'La classifica di quel giorno è chiusa.');
    serve(Array.isArray(mosse) && mosse.length <= MOSSE, 400, 'Mancano le scelte della partita.');
    let conto;
    try { conto = contaPunti(rileggi(giorno, tipo, mosse)); } catch (e) { if (!(e instanceof RangeError)) throw e; }
    // o ha barato, o gioca con una versione diversa da quella del server
    serve(conto !== undefined && conto === punti, 409, 'I conti non tornano: forse il gioco è appena stato aggiornato. Ricarica la pagina.');
    const primo = RIVALI.find(r => r.primo), chi = primo ?? RIVALI[0], storia = gioca(giorno, STRATEGIE[chi.strategia], [], '/' + chi.id).storia, impronta = storia.join();
    const nuovo = await db.prepare('INSERT OR IGNORE INTO giorni (giorno, impronta, primo) VALUES (?, ?, ?)').bind(giorno, impronta, primo ? storia.at(-1) : null).run();
    if (nuovo.meta.changes) await pulizie(db, ora);
    else serve((await db.prepare('SELECT impronta FROM giorni WHERE giorno = ?').bind(giorno).first())?.impronta === impronta, 410, 'Oggi le regole del gioco sono cambiate a metà giornata: per la classifica se ne riparla domani.');
    const { id } = await presenta(db, corpo, ora);
    // vale il primo tentativo
    await db.prepare('INSERT OR IGNORE INTO risultati (giorno, giocatore, tipo, punti, ora) VALUES (?, ?, ?, ?, ?)').bind(giorno, id, tipo, conto, ora).run();
    return { punti: (await db.prepare('SELECT punti FROM risultati WHERE giorno = ? AND giocatore = ?').bind(giorno, id).first()).punti };
  },

  // Tutti, oppure un tavolo. Guardare quella di tutti si può anche senza partecipare.
  async classifica(db, corpo) {
    const { giorno, tavolata: codice } = corpo, id = corpo.chiave ? await identita(corpo) : '';
    serve(typeof giorno === 'string' && /^\d{4}-\d\d-\d\d$/.test(giorno), 400, 'Manca il giorno.');
    const mio = await db.prepare('SELECT punti, ora FROM risultati WHERE giorno = ? AND giocatore = ?').bind(giorno, id).first();
    const conta = async (sql, ...v) => (await db.prepare(sql).bind(...v).first()).n;
    const esito = { tavolate: id ? await tavolateDi(db, id) : [], voci: [], tuo: mio?.punti ?? null };
    if (codice) {
      const t = await tavolata(db, codice), io = await posto(db, codice, id);
      serve(io && !io.fuori, 403, 'A questo tavolo non sei seduto.');
      const { results } = await db.prepare('SELECT p.soprannome AS nome, p.giocatore, r.tipo, r.punti FROM posti p LEFT JOIN risultati r ON r.giocatore = p.giocatore AND r.giorno = ? WHERE p.tavolata = ? AND p.fuori = 0 ORDER BY r.punti IS NULL, r.punti DESC, r.ora, p.soprannome').bind(giorno, codice).all();
      Object.assign(esito, { nome: t.nome, capo: t.capo === id, voci: results.map(({ giocatore, ...r }) => ({ ...r, tu: giocatore === id })) });
    } else {
      const { results } = await db.prepare('SELECT g.nome, r.giocatore, r.tipo, r.punti FROM risultati r JOIN giocatori g ON g.id = r.giocatore WHERE r.giorno = ? AND g.pubblico = 1 ORDER BY r.punti DESC, r.ora LIMIT ?').bind(giorno, IN_VISTA).all();
      esito.voci = results.map(({ giocatore, ...r }) => ({ ...r, tu: giocatore === id }));
      const io = mio && await db.prepare('SELECT nome, pubblico FROM giocatori WHERE id = ?').bind(id).first();
      // chi è più in basso si vede lo stesso, col suo posto vero
      if (io?.pubblico && !esito.voci.some(v => v.tu)) esito.sotto = { nome: io.nome, punti: mio.punti, tu: true, posto: 1 + await conta('SELECT COUNT(*) AS n FROM risultati r JOIN giocatori g ON g.id = r.giocatore WHERE r.giorno = ? AND g.pubblico = 1 AND (r.punti > ? OR (r.punti = ? AND r.ora < ?))', giorno, mio.punti, mio.punti, mio.ora) };
      esito.giocato = await conta('SELECT COUNT(*) AS n FROM risultati WHERE giorno = ?', giorno);
      if (mio) esito.dietro = await conta('SELECT COUNT(*) AS n FROM risultati WHERE giorno = ? AND punti < ?', giorno, mio.punti);
    }
    // Il primo del paese sta sempre davanti, almeno di un punto
    const g = await db.prepare('SELECT primo FROM giorni WHERE giorno = ?').bind(giorno).first(), meglio = esito.voci[0]?.punti ?? null;
    if (g && g.primo !== null && meglio !== null) esito.primo = { nome: RIVALI.find(r => r.primo)?.nome, punti: Math.max(g.primo, meglio + 1) };
    return esito;
  },

  async apri(db, corpo, ora) {
    const nome = ordina(corpo.tavolata), no = difetto(nome, { lungo: 30, riservati: false });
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
    const { nome } = await tavolata(db, codice);
    return { nome, seduti: (await db.prepare('SELECT COUNT(*) AS n FROM posti WHERE tavolata = ? AND fuori = 0').bind(codice).first()).n };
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
