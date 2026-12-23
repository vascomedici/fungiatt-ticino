import test from 'node:test';
import assert from 'node:assert/strict';
import { GIOCATORI, CLASSIFICA, DOMANDE, IMPREVISTI, RIVALI } from '../src/dati.js';
import { creaCaso, punti } from '../src/gioco.js';
import { inFila } from '../src/simula.js';
import { rigioca, rileggi } from '../src/rigioca.js';
import { pulito, difetto, componi } from '../src/parolacce.js';
import { gestisci } from '../server/classifica.js';
import { d1Locale } from '../strumenti/d1-locale.mjs';

const TIPI = Object.keys(GIOCATORI), OGGI = '2027-09-18', ORA = Date.parse(OGGI + 'T10:00:00Z'), GIORNO = 86_400_000, SITO = 'https://gioco.test';
// Una stagione giocata a caso, con le scelte segnate. In bottega ci si torna di rado, se no non si parte mai.
function aCaso(seme, tipo, n) {
  const caso = creaCaso('dito' + n), mosse = [];
  const p = rigioca(seme, tipo, permesse => {
    const fuori = permesse.filter(x => !String(x).startsWith('+')), fra = fuori.length && caso() < 0.8 ? fuori : permesse, m = fra[Math.floor(caso() * fra.length)];
    mosse.push(m);
    return m;
  });
  return { giorno: seme, tipo, mosse, punti: punti(p) };
}
const chiave = n => String(n).padStart(32, '0'), nome = n => [n % CLASSIFICA.funghi.length, 0, 0];
function banco(ora = ORA) {
  const env = { DB: d1Locale(), ORIGINI: SITO };
  const chiedi = async (azione, corpo, { origine = SITO, tipo = 'application/json', metodo = 'POST', quando = ora } = {}) => {
    const r = await gestisci(new Request('https://server.test/' + azione, { method: metodo, headers: { Origin: origine, 'Content-Type': tipo }, body: metodo === 'POST' ? typeof corpo === 'string' ? corpo : JSON.stringify(corpo) : undefined }), env, quando);
    return { stato: r.status, ...(r.status === 204 ? {} : await r.json()) };
  };
  const chi = (n, altro) => ({ chiave: chiave(n), nome: nome(n), pubblico: true, ...altro });
  return { env, chiedi, chi, manda: (n, partita, altro) => chiedi('risultato', chi(n, { ...partita, ...altro })) };
}

test('rigiocare le scelte dà gli stessi punti, e una scelta cambiata non passa inosservata', () => {
  for (let n = 0; n < 300; n++) {
    const { giorno, tipo, mosse, punti: miei } = aCaso(`2027-09-${String(n % 28 + 1).padStart(2, '0')}`, TIPI[n % 3], n);
    assert.equal(punti(rileggi(giorno, tipo, mosse)), miei);
    for (const storte of [mosse.slice(0, -1), [...mosse, 'basta'], ['inventata', ...mosse.slice(1)], [], mosse.with(1, 'atlantide')]) assert.throws(() => rileggi(giorno, tipo, storte), RangeError);
  }
  assert.throws(() => rileggi(OGGI, 'constructor', []), RangeError);
});

test('filtro: ferma le volgarità, non le parole del gioco', () => {
  for (const x of ['cazzo', 'C a z z o', 'CAAAZZZO', 'c4zz0', 'Str0nz0', 'm-e-r-d-a', 'vaffanculo', 'porco dio', 'figa', 'negro', 'Scheiße', 'fuck']) assert.ok(difetto(x), x);
  for (const x of ['Il Rezz', 'rezz', 'Il cugino', 'La Pierina', 'admin', '<b>x</b>', 'a', '0791234567', 'www.sito.ch', '{o|a}', 'x'.repeat(21), '😀😀', '', null, 7]) assert.ok(difetto(x), String(x));
  for (const x of ['Vasco', 'Cugino', 'Renzo', 'Pierina', 'Ul Cuntadin', 'Cazzuola d’oro', 'Shiitake', 'Sfigato', 'Nazionale', 'Niggli', 'Zoccoli', 'Scopone', 'Merlot', 'Gigi 74', 'Müller']) assert.equal(difetto(x), null, x);
  const parole = JSON.stringify([DOMANDE, IMPREVISTI, RIVALI]).split(/[^\p{L}’'-]+/u);
  assert.deepEqual(parole.filter(x => !pulito(x)), []);
  // qualunque nome composto va bene
  CLASSIFICA.funghi.forEach((_, a) => CLASSIFICA.caratteri.forEach((_, b) => CLASSIFICA.paesi.forEach((_, c) => assert.ok(pulito(componi(CLASSIFICA, [a, b, c]))))));
});

test('server: conta lui i punti e tiene il primo tentativo', async () => {
  const { chiedi, chi, manda, env } = banco(), partite = Array.from({ length: 6 }, (_, n) => aCaso(OGGI, TIPI[n % 3], n)), prima = partite[0];
  assert.equal((await manda(1, prima, { punti: 99_999 })).stato, 409, 'punti inventati');
  assert.equal((await manda(1, prima, { mosse: partite[1].mosse })).stato, 409, 'scelte di un altro');
  assert.equal((await manda(1, prima, { tipo: '__proto__' })).stato, 409);
  assert.equal((await manda(1, prima, { mosse: 'tutto' })).stato, 400);
  assert.equal((await manda(1, prima, { mosse: Array(1600).fill('x') })).stato, 400);
  assert.equal((await manda(1, prima, { nome: ['cazzo', 0, 0] })).stato, 400, 'nome non degli elenchi');
  assert.equal((await manda(1, prima, { chiave: 'corta' })).stato, 400);
  for (const giorno of ['2027-09-16', '2027-09-20', 'libera', null]) assert.equal((await manda(1, aCaso(String(giorno), TIPI[0], 1), { giorno })).stato, 410, giorno);
  assert.equal(env.DB && (await chiedi('classifica', { giorno: OGGI })).voci.length, 0, 'niente di tutto questo è entrato');

  for (const [n, x] of partite.entries()) assert.deepEqual(await manda(n, x), { stato: 200, punti: x.punti });
  assert.equal((await manda(0, partite[5])).punti, prima.punti, 'il secondo tentativo non conta');
  const c = await chiedi('classifica', { chiave: chiave(0), giorno: OGGI }), attesi = partite.map(x => x.punti).sort((a, b) => b - a);
  assert.deepEqual(c.voci.map(v => v.punti), attesi);
  assert.deepEqual(c.voci.filter(v => v.tu).map(v => v.punti), [prima.punti]);
  assert.deepEqual([c.giocato, c.dietro], [6, attesi.filter(x => x < prima.punti).length]);
  assert.ok(!JSON.stringify(c).match(/[0-9a-f]{32}/), 'né chiavi né impronte escono dal server');
  assert.deepEqual((await chiedi('classifica', { giorno: OGGI })).voci.filter(v => v.tu), [], 'senza chiave non si è nessuno');
  // chi non vuole comparire conta solo nel totale
  await chiedi('profilo', chi(0, { pubblico: false }));
  const senza = await chiedi('classifica', { chiave: chiave(0), giorno: OGGI });
  assert.deepEqual([senza.voci.length, senza.giocato, senza.sotto, senza.tuo], [5, 6, undefined, prima.punti]);
});

test('server: se le regole cambiano a metà giornata i punti non si mescolano', async () => {
  const { env, manda } = banco(), [a, b] = [1, 2].map(n => aCaso(OGGI, TIPI[0], n));
  assert.equal((await manda(1, a)).stato, 200);
  await env.DB.prepare('UPDATE giorni SET impronta = ?').bind('altre regole').run();
  assert.equal((await manda(2, b)).stato, 410);
});

test('server: oltre i primi cinquanta vedi comunque il tuo posto', async () => {
  const { chiedi, manda } = banco(), partite = Array.from({ length: 55 }, (_, n) => aCaso(OGGI, TIPI[n % 3], n));
  for (const [n, x] of partite.entries()) await manda(n, x);
  const ultimo = partite.map((x, n) => [x.punti, n]).sort((a, b) => a[0] - b[0])[0], c = await chiedi('classifica', { chiave: chiave(ultimo[1]), giorno: OGGI });
  assert.deepEqual([c.voci.length, c.altri], [50, true]);
  assert.equal(c.sotto.punti, ultimo[0]);
  assert.equal(c.sotto.posto, 1 + partite.filter(x => x.punti > ultimo[0]).length);
});

test('nomi pubblici: chi arriva dopo prende un numero, e quelli proposti sono liberi', async () => {
  const { env, chiedi, chi } = banco(), suo = componi(CLASSIFICA, nome(1)), profilo = async (n, quale = nome(1)) => (await chiedi('profilo', chi(n, { nome: quale }))).nome;
  assert.deepEqual([await profilo(1), await profilo(2), await profilo(3)], [suo, suo + '_1', suo + '_2']);
  assert.deepEqual([await profilo(2), await profilo(1)], [suo + '_1', suo], 'ognuno tiene il suo');
  await profilo(1, nome(5));
  assert.deepEqual([await profilo(4), await profilo(2)], [suo, suo + '_1'], 'un nome lasciato torna libero');
  // presi tutti tranne uno, prima o poi si propone quello. Presi tutti, se ne propone uno lo stesso.
  const tutti = CLASSIFICA.funghi.flatMap((_, a) => CLASSIFICA.caratteri.flatMap((_, b) => CLASSIFICA.paesi.map((_, c) => [a, b, c]))), liberi = [[0, 1, 2]];
  await env.DB.batch(tutti.filter(x => x.join() !== liberi[0].join()).map((x, n) => env.DB.prepare('INSERT INTO giocatori (id, nome, pubblico, visto) VALUES (?, ?, 0, ?)').bind('t' + n, componi(CLASSIFICA, x), OGGI)));
  const caso = Math.random, giri = [3, 1, 2, 0, 1, 2];
  try { Math.random = () => { const n = giri.length % 3, l = [CLASSIFICA.funghi, CLASSIFICA.caratteri, CLASSIFICA.paesi][(3 - n) % 3]; return (giri.shift() + 0.5) / l.length; }; assert.deepEqual((await chiedi('nome', {})).nome, liberi[0]); } finally { Math.random = caso; }
  await profilo(9, liberi[0]);
  const ultimo = (await chiedi('nome', {})).nome;
  assert.equal(await profilo(10, ultimo), componi(CLASSIFICA, ultimo) + '_1');
});

test('una fila sola: il Rezz davanti, il paese in mezzo alla gente vera, chi deve ancora andare in fondo', () => {
  const paese = [{ nome: 'Rezz', primo: true, punti: 100 }, { nome: 'Renzo', punti: 500 }, { nome: 'Parroco', punti: 200 }], di = veri => inFila(paese, veri).map(v => [v.nome, v.punti]);
  assert.deepEqual(di([]), [['Rezz', 501], ['Renzo', 500], ['Parroco', 200]]);
  assert.deepEqual(di([{ nome: 'A', punti: 900 }, { nome: 'B', punti: 500 }, { nome: 'C', punti: 500 }, { nome: 'D', punti: null }]), [['Rezz', 901], ['A', 900], ['B', 500], ['C', 500], ['Renzo', 500], ['Parroco', 200], ['D', null]]);
  assert.deepEqual(inFila(paese.slice(0, 1), [{ nome: 'D', punti: null }]).map(v => v.nome), ['Rezz', 'D']);
});

test('tavolate: si entra con il link, col proprio soprannome o con quello del gioco', async () => {
  const { chiedi, chi, manda } = banco(), x = aCaso(OGGI, TIPI[1], 3);
  assert.equal((await chiedi('apri', chi(1, { tavolata: 'Tavolo del cazzo' }))).stato, 422);
  assert.equal((await chiedi('apri', chi(1, { tavolata: 'I Cusin', soprannome: 'Stronzo' }))).stato, 422);
  const { codice } = await chiedi('apri', chi(1, { tavolata: ' I  Cusin ', soprannome: 'Vasco' }));
  assert.match(codice, /^[a-z2-9]{10}$/);
  assert.deepEqual(await chiedi('invito', { codice }), { stato: 200, nome: 'I Cusin', capo: 'Vasco', seduti: 1 });
  assert.equal((await chiedi('invito', { codice: 'nonesiste' })).stato, 404);
  const nomi = async () => (await chiedi('classifica', { chiave: chiave(1), giorno: OGGI, tavolata: codice })).voci.map(v => v.nome).sort();
  for (const _ of [1, 2]) { // chi ripete lo stesso nome tiene il suo numero
    assert.equal((await chiedi('siediti', chi(2, { codice, soprannome: 'VASCO' }))).stato, 200);
    assert.deepEqual(await nomi(), ['VASCO_1', 'Vasco'], 'nome già preso');
  }
  assert.equal((await chiedi('siediti', chi(2, { codice, soprannome: 'Vasco_2' }))).stato, 422, 'il numero lo mette solo il server');
  assert.equal((await chiedi('siediti', chi(2, { codice, soprannome: '<img>' }))).stato, 422);
  assert.equal((await chiedi('siediti', chi(2, { codice }))).stato, 200);
  assert.equal((await chiedi('siediti', chi(3, { codice, nome: nome(2) }))).stato, 200, 'due nomi uguali del gioco');
  assert.equal((await chiedi('classifica', { chiave: chiave(9), giorno: OGGI, tavolata: codice })).stato, 403, 'chi non è seduto non vede');
  await manda(2, x, { pubblico: false });
  const vista = await chiedi('classifica', { chiave: chiave(1), giorno: OGGI, tavolata: codice }), delGioco = componi(CLASSIFICA, nome(2));
  assert.equal(vista.migliore, null, 'nessuno si è firmato in quella di tutti');
  assert.deepEqual(vista.voci.map(v => [v.nome, v.punti, v.tu]), [[delGioco, x.punti, false], [delGioco + '_1', null, false], ['Vasco', null, true]]);
  assert.deepEqual([vista.capo, vista.nome, vista.tavolate], [true, 'I Cusin', [{ codice, nome: 'I Cusin' }]]);
  assert.equal((await chiedi('classifica', { giorno: OGGI })).voci.length, 0, 'chi sta solo al tavolo non finisce in pubblico');

  // solo chi tiene il tavolo fa alzare, e chi è stato fatto alzare non torna
  assert.equal((await chiedi('allontana', { chiave: chiave(2), codice, soprannome: 'Vasco' })).stato, 403);
  assert.equal((await chiedi('allontana', { chiave: chiave(1), codice, soprannome: 'Vasco' })).stato, 404, 'non se stesso');
  assert.equal((await chiedi('allontana', { chiave: chiave(1), codice, soprannome: delGioco })).stato, 200);
  assert.equal((await chiedi('siediti', chi(2, { codice, soprannome: 'Altro' }))).stato, 403);
  assert.equal((await chiedi('classifica', { chiave: chiave(2), giorno: OGGI, tavolata: codice })).stato, 403);
  // se il capo si alza il tavolo passa a un altro, e con l'ultimo sparisce
  await chiedi('alzati', { chiave: chiave(1), codice });
  assert.equal((await chiedi('classifica', { chiave: chiave(3), giorno: OGGI, tavolata: codice })).capo, true);
  await chiedi('alzati', { chiave: chiave(3), codice });
  assert.equal((await chiedi('invito', { codice })).stato, 404);
});

test('server: chi si cancella sparisce, e i vecchi risultati anche', async () => {
  const { env, chiedi, chi, manda } = banco(), righe = async t => (await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${t}`).first()).n;
  const { codice } = await chiedi('apri', chi(1, { tavolata: 'Prova' }));
  await chiedi('siediti', chi(2, { codice }));
  await manda(1, aCaso(OGGI, TIPI[0], 1));
  await manda(2, aCaso(OGGI, TIPI[0], 2));
  await chiedi('cancellami', { chiave: chiave(1) });
  assert.deepEqual([await righe('giocatori'), await righe('risultati'), await righe('posti'), await righe('tavolate')], [1, 1, 1, 1]);
  const dopo = n => ORA + n * GIORNO, giorno = n => new Date(dopo(n)).toISOString().slice(0, 10), manda3 = n => chiedi('risultato', chi(3, aCaso(giorno(n), TIPI[0], 5)), { quando: dopo(n) });
  assert.equal((await manda3(61)).stato, 200);
  assert.deepEqual([await righe('giocatori'), await righe('risultati'), await righe('tavolate')], [2, 1, 1]);
  await manda3(366);
  assert.deepEqual([await righe('giocatori'), await righe('risultati'), await righe('posti'), await righe('tavolate')], [1, 1, 0, 0]);
});

test('server: risponde solo al gioco, e solo a richieste sensate', async () => {
  const { chiedi, env } = banco();
  assert.equal((await chiedi('classifica', { giorno: OGGI }, { origine: 'https://altrove.test' })).stato, 403);
  assert.equal((await chiedi('classifica', { giorno: OGGI }, { tipo: 'text/plain' })).stato, 405);
  assert.equal((await chiedi('classifica', null, { metodo: 'GET' })).stato, 405);
  assert.equal((await chiedi('classifica', null, { metodo: 'OPTIONS' })).stato, 204);
  for (const no of ['constructor', 'toString', 'altro']) assert.equal((await chiedi(no, {})).stato, 404, no);
  for (const no of ['non json', '[]', 'null', '7']) assert.equal((await chiedi('classifica', no)).stato, 400, no);
  assert.equal((await chiedi('classifica', { giorno: OGGI, x: 'x'.repeat(30_000) })).stato, 413);
  env.LIMITE = { limit: async () => ({ success: false }) };
  assert.equal((await chiedi('classifica', { giorno: OGGI })).stato, 429);
});
