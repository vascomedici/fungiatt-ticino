import test from 'node:test';
import assert from 'node:assert/strict';
import { VALLI, IMPREVISTI } from '../src/dati.js';
import * as g from '../src/gioco.js';

const conUscita = (scelta, turno = 0) => { const p = g.nuovaPartita('prova'); p.turno = turno; g.parti(p, scelta); return p; };

// Gioca una stagione intera; la strategia decide valle, orario e rischi
function gioca(seme, s) {
  const p = g.nuovaPartita(seme);
  for (let vivo = true; vivo;) {
    if (p.convalescenza) { vivo = g.saltaSabato(p); continue; }
    g.parti(p, s.dove(p));
    const i = g.pescaImprevisto(p);
    g.scegli(p, i.scelte[s.scelta?.(p) ?? 0]);
    g.raccogli(p);
    if (!s.ingordo) g.lasciaEccesso(p);
    if (g.arrivaControllo(p)) g.affrontaControllo(p, s.mossa ?? 'dichiara');
    g.portaACasa(p);
    const a = p.uscita.dubbi ? (s.dubbi ?? 'controllo') : 'grotto';
    g.domenica(p, a);
    vivo = g.prossimoSabato(p);
  }
  return p;
}
const ids = Object.keys(VALLI), svizzere = ids.filter(i => VALLI[i].paese !== 'IT');
const attento = filtro => ({ dove: p => {
  const giorno = p.stagione.sabati[p.turno].data.getDate();
  const valle = g.classifica(p.stagione, p.turno, p.battuto).find(i => filtro(VALLI[i], giorno));
  const patentino = VALLI[valle].paese === 'IT';
  return { valle, patentino, ora: VALLI[valle].paese === 'TI' ? 'alba' : 'notte' };
} });
const STRATEGIE = {
  aCaso: { dove: p => ({ valle: svizzere[Math.floor(p.caso() * svizzere.length)], ora: ['notte', 'alba', 'giorno'][Math.floor(p.caso() * 3)] }), scelta: p => Math.floor(p.caso() * 3) },
  onesto: attento((v, giorno) => !(v.paese === 'GR' && giorno <= 10)),
  bandito: { dove: p => ({ valle: g.classifica(p.stagione, p.turno, p.battuto)[0], ora: 'notte' }), ingordo: true, mossa: 'nascondi', dubbi: 'risotto' },
};
const media = s => { let t = 0; for (let i = 0; i < 400; i++) t += g.punti(gioca('s' + i, s)); return t / 400; };

test('stesso seme, stessa stagione e stessa partita', () => {
  assert.deepEqual(g.creaStagione('2027-09-04'), g.creaStagione('2027-09-04'));
  assert.notDeepEqual(g.creaStagione('a'), g.creaStagione('b'));
  assert.equal(g.punti(gioca('x', STRATEGIE.aCaso)), g.punti(gioca('x', STRATEGIE.aCaso)));
});

test('i turni cadono di sabato, da fine agosto a metà ottobre', () => {
  const { sabati } = g.creaStagione('a');
  assert.ok(sabati.every(s => s.data.getDay() === 6));
  assert.equal(sabati[0].data.getMonth(), 7);
  assert.equal(sabati.at(-1).data.getMonth(), 9);
});

test('infrazioni per paese', () => {
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'leventina', ora: 'notte' })), ['notte']);
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'leventina', ora: 'alba' })), []); // arrivo alle 7 in punto
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'calanca', ora: 'notte' }, 0)), []); // 28 agosto
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'calanca', ora: 'notte' }, 1)), ['divieto']); // 4 settembre
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'vigezzo', ora: 'notte' })), ['patentino']);
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'vigezzo', ora: 'notte', patentino: true })), []);
  const p = conUscita({ valle: 'calanca', ora: 'alba' }); p.uscita.kg = 2.4;
  assert.deepEqual(g.infrazioni(p), ['peso']);
});

test('sequestro: tutto senza patentino, solo l’eccesso se è il peso', () => {
  const it = conUscita({ valle: 'vigezzo', ora: 'notte' }); it.uscita.kg = 2;
  g.affrontaControllo(it, 'dichiara');
  assert.equal(it.uscita.kg, 0); assert.equal(it.franchi, -160);
  const ti = conUscita({ valle: 'leventina', ora: 'alba' }); ti.uscita.kg = 4.2;
  g.affrontaControllo(ti, 'dichiara');
  assert.equal(ti.uscita.kg, 3); assert.equal(ti.franchi, -100);
});

test('funghi dubbi: il controllo salva, il risotto tossico brucia un sabato, il compost non rende', () => {
  const con = (tossico, attivita) => { const p = conUscita({ valle: 'blenio', ora: 'alba' }); p.uscita.dubbi = { kg: 1, tossico }; g.domenica(p, attivita); return p; };
  assert.equal(con(false, 'controllo').kg, 1);
  assert.equal(con(true, 'controllo').kg, 0);
  assert.equal(con(true, 'controllo').convalescenza, false);
  assert.equal(con(true, 'risotto').convalescenza, true);
  assert.equal(con(false, 'risotto').kg, 1);
  assert.equal(con(false, 'grotto').kg, 0);
});

test('c’è sempre un imprevisto disponibile, in ogni valle e a ogni ora', () => {
  for (const valle of ids) for (const ora of Object.keys(g.PARTENZE)) {
    const p = g.nuovaPartita('i');
    for (let t = 0; t < g.SABATI; t++) { p.turno = t; g.parti(p, { valle, ora }); assert.ok(g.pescaImprevisto(p)); }
  }
  assert.equal(new Set(IMPREVISTI.map(i => i.id)).size, IMPREVISTI.length);
});

test('bilanciamento: leggere gli indizi paga, delinquere sempre no', () => {
  const m = Object.fromEntries(Object.entries(STRATEGIE).map(([n, s]) => [n, Math.round(media(s))]));
  console.log('punti medi', m);
  assert.ok(m.onesto > m.aCaso * 1.5, 'gli indizi devono contare');
  assert.ok(m.onesto > m.bandito, 'il bandito non deve vincere in media');
});
