import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../src/radura.js';
import * as g from '../src/gioco.js';
import * as dati from '../src/dati.js';
import { controlla, SEZIONI } from '../src/controlla.js';
import { simula, giocaRadura, STRATEGIE } from '../src/simula.js';
import { riempi } from '../src/formati.js';
import { declina } from '../src/chi.js';

const { RADURA, AIUTI } = dati;

const semi = Array.from({ length: 60 }, (_, i) => 'radura' + i);
const caselle = Array.from({ length: q.LARGO * q.ALTO }, (_, i) => ({ x: i % q.LARGO, y: Math.floor(i / q.LARGO) }));
const versi = [[0, -1], [1, 0], [0, 1], [-1, 0], [0, 0]];

test('radure: misure giuste, tutto raggiungibile, il numero giusto di funghi cattivi', () => {
  for (const m of q.RADURE) { assert.equal(m.length, q.ALTO); for (const riga of m) assert.equal(riga.length, q.LARGO, riga); }
  for (const s of semi) {
    const r = q.nuovaRadura(s);
    assert.equal(r.funghi.length, RADURA.funghi); assert.equal(r.funghi.filter(f => f.cattivo).length, RADURA.cattivi);
    for (const f of r.funghi) { assert.ok(q.percorso(r, r.tu, f), s); assert.ok(q.percorso(r, r.renzo, f), s); assert.ok(f.kg > 0); }
    const g = r.guardia.giro;
    g.forEach((c, i) => { const d = g[(i + 1) % g.length]; assert.ok(q.libero(r, c.x, c.y)); assert.equal(Math.abs(c.x - d.x) + Math.abs(c.y - d.y), 1, `${s}: la guardia non salta`); });
  }
});

test('stesso seme e stesse mosse, stesso risultato', () => {
  const gioca = () => { const r = q.nuovaRadura('uguale'); for (let i = 0; !r.fine; i++) q.muovi(r, ...versi[(i * 7) % 5]) ?? q.muovi(r, 0, 0); return JSON.stringify(r); };
  assert.equal(gioca(), gioca());
});

test('le caselle gialle non mentono: ti ferma se ci finisci, e solo allora', () => {
  let fermate = 0;
  semi.forEach((s, n) => {
    const r = q.nuovaRadura(s);
    for (let i = 0; !r.fine && i < 60; i++) {
      const mosse = versi.filter(([a, b]) => (!a && !b) || q.puoiAndare(r, r.tu.x + a, r.tu.y + b)), [a, b] = mosse[(i * 5 + n) % mosse.length];
      const gialla = q.pericolosa(r, r.tu.x + a, r.tu.y + b), prima = r.passi, fatti = q.muovi(r, a, b);
      if (r.fine === 'macchina') break;
      const fermato = fatti.some(f => f.tipo === 'controllo');
      assert.equal(fermato, gialla, `${s} turno ${i}`);
      if (fermato) { fermate++; assert.equal(r.passi, Math.max(0, prima - 1 - RADURA.fermo)); }
    }
  });
  assert.ok(fermate > 5);
});

test('segni solo da vicino, raccolta passandoci sopra, alberi che coprono', () => {
  const r = q.nuovaRadura('vicino'), f = r.funghi[0];
  r.guardia.giro = [{ x: 0, y: 0 }, { x: 0, y: 1 }]; r.renzo.attesa = 99; r.tregua = 99;
  const via = q.percorso(r, r.tu, f, (x, y) => !(x === f.x && y === f.y) && q.fungoIn(r, x, y));
  for (const c of via) {
    const prima = f.visto;
    q.muovi(r, c.x - r.tu.x, c.y - r.tu.y);
    if (!prima && f.visto) assert.ok(Math.max(Math.abs(f.x - r.tu.x), Math.abs(f.y - r.tu.y)) <= 1);
  }
  assert.equal(f.preso, 'tu'); assert.ok(f.visto); assert.ok(r.gerla.includes(f));
  const v = { mappa: Array(10).fill('.........').map((x, y) => y === 5 ? '....A....' : x), guardia: { i: 0, giro: [{ x: 4, y: 7 }, { x: 4, y: 6 }] } };
  assert.ok(!q.vista(v).some(c => c.x === 4 && c.y < 6));
});

test('col buio si perde metà gerla, alla macchina no', () => {
  const r = q.nuovaRadura('buio');
  r.gerla = [{ kg: 0.6, cattivo: false }, { kg: 0.4, cattivo: true }];
  r.fine = 'macchina'; assert.deepEqual([q.conto(r).kg, q.conto(r).cattivi], [0.6, 1]);
  r.fine = 'buio'; assert.deepEqual([q.conto(r).kg, q.conto(r).tutto, q.conto(r).cattivi], [0.6, 0.6, 0]);
  assert.equal(q.muovi(r, 0, 0), null);
});

test('la Pierina amica segna funghi buoni, quella arrabbiata allunga la strada senza chiudere niente', () => {
  let allungate = 0;
  for (const s of semi) {
    const lasciata = giocaRadura(q.nuovaRadura(s, { umore: 'amico' }), STRATEGIE.onesto.radura);
    assert.ok(lasciata.funghi.every(f => !f.nastro || f.preso !== 'renzo'), 'il Renzo non tocca i nastrini');
    const amica = q.nuovaRadura(s, { umore: 'amico' }), segnati = amica.funghi.filter(f => f.nastro), neutra = q.nuovaRadura(s), contro = q.nuovaRadura(s, { umore: 'nemico' });
    assert.equal(segnati.length, RADURA.segnati); assert.ok(segnati.every(f => !f.cattivo));
    assert.ok(neutra.funghi.every(f => !f.nastro) && !neutra.pierina);
    assert.deepEqual(contro.funghi.map(f => [f.x, f.y, f.specie]), neutra.funghi.map(f => [f.x, f.y, f.specie]), 'la radura è la stessa');
    if (!contro.pierina) continue;
    const { x, y } = contro.pierina, giro = r => r.funghi.reduce((t, f) => t + q.percorso(r, r.macchina, f).length, 0);
    assert.ok(!q.libero(contro, x, y) && !q.puoiAndare(contro, x, y) && !q.fungoIn(contro, x, y));
    assert.ok(contro.guardia.giro.every(c => q.libero(contro, c.x, c.y)));
    for (const f of contro.funghi) assert.ok(q.percorso(contro, contro.renzo, f));
    assert.ok(giro(contro) > giro(neutra)); allungate++;
  }
  assert.ok(allungate > semi.length / 2);
});

test('nella stagione: un sabato fra quelli previsti, prende il posto dell’uscita e finisce nel diario', () => {
  const turni = new Set();
  for (const s of semi) {
    const p = g.nuovaPartita(s), quando = p.radura;
    turni.add(quando);
    assert.ok(quando >= RADURA.dal - 1 && quando <= RADURA.al - 1);
    p.turno = quando; assert.ok(q.aperta(p));
    const rep = p.rep, r = giocaRadura(q.entra(p), STRATEGIE.tipico.radura), e = q.esci(p, r);
    assert.equal(p.rep - rep, e.meglio ? RADURA.repRenzo : 0);
    assert.ok(!q.aperta(p), 'una volta sola');
    const peso = p.uscita.gerla.reduce((t, f) => t + f.kg, 0);
    assert.ok(Math.abs(p.uscita.kg - peso) < 0.11, `${s}: ${p.uscita.kg} e ${peso}`);
    g.portaACasa(p); g.domenica(p, 'controllo');
    assert.ok(p.diario.at(-1).radura && p.diario.at(-1).valle === null);
    assert.equal(g.TRAGUARDI.valli.conta(p), 0);
  }
  assert.equal(turni.size, RADURA.al - RADURA.dal + 1);
});

test('chi è in ospedale trova il posto segreto il sabato dopo', () => {
  const p = g.nuovaPartita('malato');
  p.turno = p.radura; p.convalescenza = true;
  g.saltaSabato(p);
  assert.ok(q.aperta(p));
});

test('i segni e il taccuino della radura sono quelli della partita', () => {
  const p = g.nuovaPartita('taccuino');
  p.turno = p.radura;
  const noti = { ...p.taccuino }, r = q.entra(p), cattivi = g.segniCattivi(p);
  for (const f of r.funghi) assert.equal(f.cattivo, f.segni.some(s => cattivi.includes(s)));
  for (const s of Object.keys(noti)) assert.equal(r.taccuino[s], noti[s]);
});

test('spiegazioni e posto segreto: senza segnaposto rimasti, e il controllo trova gli errori', () => {
  for (const [k, a] of Object.entries(AIUTI)) assert.doesNotMatch(declina(riempi(a.testo)), /[{}]|undefined|NaN/, k);
  const prova = cambia => { const d = structuredClone(Object.fromEntries(SEZIONI.map(s => [s, dati[s]]))); cambia(d); return controlla(d).length; };
  assert.equal(prova(() => {}), 0);
  for (const cambia of [d => { d.RADURA.funghi = 99; }, d => { d.RADURA.passi = null; }, d => { d.RADURA.al = d.RADURA.dal - 1; }, d => { d.RADURA.segnati = 7; }, d => { d.RADURA.nemico.nota = ''; }, d => { delete d.AIUTI.ora; }, d => { d.AIUTI.ora.testo = 'Dopo le {boh}'; }]) assert.ok(prova(cambia), String(cambia));
  assert.equal(prova(d => { d.RADURA.dal = 0; }), 0, 'zero vuol dire mai');
});

// main, admin e le pagine girano solo nel browser: qui si controlla almeno che quello che importano esista
test('ogni nome importato è davvero esportato', async () => {
  const { readdirSync, readFileSync } = await import('node:fs'), leggi = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
  for (const f of readdirSync(new URL('../src/', import.meta.url))) {
    for (const [, nomi, da] of leggi(f).matchAll(/^import \{([^}]+)\} from '\.\/([\w-]+\.js)'/gm)) {
      const altro = leggi(da), esportati = new Set([...altro.matchAll(/^export (?:async )?(?:const|let|function) (\w+)/gm)].map(m => m[1]).concat([...altro.matchAll(/^export \{([^}]+)\}/gm)].flatMap(m => m[1].split(',').map(x => x.trim()))));
      for (const n of nomi.split(',').map(x => x.trim().split(' as ')[0])) assert.ok(esportati.has(n), `${f}: ${da} non esporta ${n}`);
    }
  }
});
