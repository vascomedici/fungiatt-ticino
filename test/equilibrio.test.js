// L'equilibrio del gioco: migliaia di stagioni simulate. Sta in un file suo così gira in parallelo agli altri test.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as dati from '../src/dati.js';
import * as g from '../src/gioco.js';
import { gioca, rivali, classificaGrotto, simula, STRATEGIE } from '../src/simula.js';

const { PARAMETRI: P, DOMENICA, GADGET, GIOCATORI } = dati;

test('fermarsi al momento giusto conta: né alla prima tappa né all’ultima', () => {
  const fisso = n => simula({ ...STRATEGIE.tipico, continua: p => p.uscita.tappe < n }, 300).punti;
  const tutti = Array.from({ length: P.tappeMassime }, (_, i) => fisso(i + 1)), migliore = tutti.indexOf(Math.max(...tutti)) + 1;
  assert.ok(migliore > 1 && migliore < P.tappeMassime, `conviene fermarsi a ${migliore}`);
});

test('personaggi: nessuno stacca gli altri', () => {
  for (const s of ['tipico', 'onesto']) {
    const punti = Object.keys(GIOCATORI).map(chi => simula(s, 700, [], chi).punti);
    assert.ok(Math.max(...punti) - Math.min(...punti) < 0.1 * Math.max(...punti), `${s}: ${punti.map(Math.round)}`);
  }
});

test('bilanciamento: leggere gli indizi paga, delinquere no, nessun gadget è obbligatorio', () => {
  const punti = Object.fromEntries(Object.keys(STRATEGIE).map(s => [s, Math.round(simula(s, 300).punti)]));
  console.log('punti medi', punti);
  assert.ok(punti.onesto > punti.aCaso * 1.5, 'gli indizi devono contare');
  assert.ok(punti.onesto > punti.bandito, 'il bandito non deve vincere in media');
  const con = cambia => simula({ ...STRATEGIE.onesto, ...cambia }, 300).punti;
  assert.ok(con({ raccoglie: STRATEGIE.aCaso.raccoglie }) < punti.onesto * 0.85, 'guardare i funghi deve contare');
  // nessuna domenica va bene sempre
  for (const a of Object.keys(DOMENICA)) assert.ok(con({ domenica: p => g.attivitaPossibili(p).includes(a) ? a : 'grotto' }) < punti.onesto, `${a} ogni domenica rende troppo`);
  for (const id of Object.keys(GADGET)) assert.ok(simula('tipico', 300, [id]).punti < punti.tipico * 1.15, `${id} è troppo forte`);
});

test('classifica del grotto: i rivali sono distribuiti, e chi gioca così così non resta inchiodato in fondo', () => {
  const semi = Array.from({ length: 300 }, (_, i) => 'c' + i), stagioni = semi.map(rivali), tipi = Object.keys(GIOCATORI);
  const medie = stagioni[0].map(r => stagioni.reduce((s, x) => s + x.find(y => y.id === r.id).storia.at(-1), 0) / semi.length).sort((a, b) => b - a);
  for (let i = 1; i < medie.length; i++) assert.ok(medie[i - 1] - medie[i] < 450, `c'è un buco fra due rivali: ${medie.map(Math.round)}`);
  // quante volte si arriva almeno quarti
  const podio = s => semi.filter((seme, i) => classificaGrotto(stagioni[i], g.SABATI, g.punti(gioca(seme, STRATEGIE[s], [], '', tipi[i % tipi.length]))).findIndex(r => r.id === 'tu') < 4).length / semi.length;
  const quote = Object.fromEntries(['aCaso', 'distratto', 'frettoloso', 'onesto'].map(s => [s, podio(s)]));
  console.log('almeno quarti', quote);
  assert.ok(quote.frettoloso > 0.6, 'giocare discretamente deve bastare per salire');
  assert.ok(quote.aCaso < 0.25, 'andare a caso non deve bastare');
  assert.ok(quote.onesto > quote.distratto, 'leggere gli indizi deve far salire');
  // il Rezz: quasi sempre il migliore del paese, ma chi gioca bene a volte lo supera anche al primo colpo
  const rezz = stagioni.map(r => r.find(x => x.id === 'rezz').storia.at(-1)), quota = f => semi.filter((_, i) => f(i)).length / semi.length;
  const inCima = quota(i => stagioni[i].every(r => r.storia.at(-1) <= rezz[i])), battuto = s => quota(i => g.punti(gioca(semi[i], STRATEGIE[s], [], '', tipi[i % tipi.length])) >= rezz[i]);
  const contro = { tipico: battuto('tipico'), onesto: battuto('onesto') };
  console.log('Rezz primo del paese', inCima, 'e superato alla prima partita', contro);
  assert.ok(inCima > 0.8, 'il Rezz deve restare molto forte');
  assert.ok(contro.tipico > 0.03 && contro.onesto > 0.2 && contro.onesto < 0.45, 'il Rezz si deve poter battere, ma non spesso');
});
