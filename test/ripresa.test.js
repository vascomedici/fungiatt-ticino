import test from 'node:test';
import assert from 'node:assert/strict';
import { GIOCATORI, VALLI, GADGET } from '../src/dati.js';
import * as g from '../src/gioco.js';
import { aperta, entra, esci, metti, PEZZI } from '../src/radura.js';
import { congela, scongela, conserva, lasciata, butta } from '../src/ripresa.js';

// Una stagione giocata a caso. A ogni passo la partita passa per giro: così com'è, oppure salvata e riaperta.
function stagione(n, giro) {
  const dito = g.creaCaso('dito' + n), uno = l => l[Math.floor(dito() * l.length)], tipo = Object.keys(GIOCATORI)[n % 3];
  let p = g.nuovaPartita('ripresa' + n, '', tipo);
  const passo = () => { p = giro(p); };
  const capita = momento => {
    if (momento !== 'bosco' && g.quizOra(p, momento)) { g.apriQuiz(p); for (let i = 0; i < 3; i++) { passo(); g.rispondi(p, i, uno(p.serata.domande[i].risposte)); } }
    const i = g.imprevistoOra(p, momento);
    if (i) g.scegli(p, uno(i.scelte.filter(s => g.disponibile(p, s))));
    passo();
  };
  g.accetta(p, uno(p.stagione.commissioni));
  for (let vivo = true; vivo;) {
    passo();
    if (p.convalescenza) { vivo = g.saltaSabato(p); continue; }
    g.compra(p, uno(Object.keys(GADGET)));
    if (aperta(p)) { const r = entra(p); passo(); for (const c of PEZZI) metti(r, c, r.soluzione[c]); esci(p, r); } else {
      g.parti(p, { valle: uno(Object.keys(VALLI)), ora: uno(Object.keys(g.PARTENZE)) });
      capita('strada');
      while (!p.uscita.finito && p.uscita.tappe < 4) { g.avanza(p, uno(g.proposte(p))); passo(); g.raccogli(p, [0, 2]); capita('bosco'); }
      if (g.sembraTroppo(p.uscita)) g.lasciaEccesso(p);
      if (g.arrivaControllo(p)) { passo(); g.affrontaControllo(p, uno(['dichiara', 'nascondi', 'chiacchiera'])); }
      capita('ritorno');
    }
    g.portaACasa(p);
    passo();
    g.domenica(p, uno(g.attivitaPossibili(p).filter(x => x !== 'visita')));
    passo();
    vivo = g.prossimoSabato(p);
  }
  return p;
}
const senzaCaso = ({ caso, ...p }) => JSON.parse(JSON.stringify({ ...p, caso: caso.stato() }));

test('una partita salvata e riaperta a ogni passo finisce come se non si fosse mai usciti', () => {
  for (let n = 0; n < 200; n++) assert.deepEqual(senzaCaso(stagione(n, p => scongela(JSON.parse(JSON.stringify(congela(p)))))), senzaCaso(stagione(n, p => p)), 'stagione ' + n);
});

test('a metà restano una sfida e una partita libera, e la sfida solo per il suo giorno', () => {
  const tipo = Object.keys(GIOCATORI)[0], sfida = g.nuovaPartita('2027-09-18', '', tipo), libera = g.nuovaPartita('abc', '', tipo);
  conserva(sfida, { nome: 'sabato', dati: [] });
  conserva(libera, { nome: 'bosco', dati: [{ titolo: 'Fermo' }, undefined] });
  sfida.franchi = -5; // quello che succede dopo non tocca quello che è salvato
  assert.equal(lasciata('sfida', '2027-09-18').p.franchi, GIOCATORI[tipo].budget ?? scongela(congela(libera)).franchi);
  assert.equal(lasciata('sfida', '2027-09-19'), null);
  assert.deepEqual([lasciata('libera').nome, lasciata('libera').dati[0].titolo], ['bosco', 'Fermo']);
  butta('abc');
  assert.equal(lasciata('libera'), null);
  assert.ok(lasciata('sfida', '2027-09-18'));
});
