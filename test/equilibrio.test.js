// L'equilibrio del gioco: migliaia di stagioni simulate. Sta in un file suo così gira in parallelo agli altri test.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as dati from '../src/dati.js';
import * as g from '../src/gioco.js';
import { simula, STRATEGIE } from '../src/simula.js';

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
