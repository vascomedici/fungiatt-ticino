import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../src/radura.js';
import * as g from '../src/gioco.js';
import * as dati from '../src/dati.js';
import { controlla, SEZIONI } from '../src/controlla.js';
import { SCHEDE } from '../src/schede.js';
import { giocaRadura } from '../src/simula.js';
import { riempi } from '../src/formati.js';
import { declina } from '../src/chi.js';

const { RADURA, AIUTI } = dati;

const semi = Array.from({ length: 60 }, (_, i) => 'radura' + i);
const vuota = { abeti: [], cattivi: [], indizi: [] };
// Le stesse soluzioni, trovate senza passare da guai(): ogni regola è riscritta qui da capo
function aMano(s) {
  const no = i => s.abeti.includes(i) || s.cattivi.includes(i), caselle = [...Array(16).keys()], dist = (a, b) => Math.abs(a % 4 - b % 4) + Math.abs((a >> 2) - (b >> 2)), trovate = [];
  const vie = chi => caselle.filter(i => !no(i)).flatMap(i => q.strade(s, chi, i));
  for (const r of vie('renzo')) for (const c of vie('carmela')) {
    if (new Set([r.da, r.a, ...r.via, c.da, c.a, ...c.via]).size < 7) continue; // 3 passi sono 4 caselle, 2 passi sono 3
    for (const p of vie('pierina')) {
      if (new Set([r.da, r.a, ...r.via, c.da, c.a, ...c.via, p.da, p.a]).size < 9) continue;
      for (const tuo of caselle) {
        const porcini = [r.a, c.a, p.a, tuo], gente = [r.da, c.da, p.da];
        if (no(tuo) || new Set([...porcini, ...gente, ...r.via, ...c.via]).size < 10) continue;
        if (porcini.some((x, n) => s.cattivi.some(y => dist(x, y) === 1) || porcini.some((y, z) => z > n && dist(x, y) === 1) || (n && dist(x, r.da) === 1))) continue;
        if (s.indizi.every(x => (x.tipo === 'persona' ? gente : porcini).includes(x.casella))) trovate.push([r.da, r.a, c.da, c.a, p.da, p.a, tuo].join());
      }
    }
  }
  return trovate;
}

test('ogni scheda è 4 per 4 e ha una sola soluzione, quella scritta', () => {
  assert.equal(q.CASELLE, 16); assert.ok(SCHEDE.length >= 100); assert.equal(new Set(SCHEDE).size, SCHEDE.length);
  for (const riga of SCHEDE) {
    const s = q.leggiScheda(riga), f = s.soluzione, scritta = [f.renzo.da, f.renzo.a, f.carmela.da, f.carmela.a, f.pierina.da, f.pierina.a, f.tuo].join();
    assert.deepEqual(aMano(s), [scritta], riga);
    assert.equal(q.risolvi(s).length, 1, riga);
    assert.ok(q.CHI.some(c => f[c].via.some(i => s.abeti.includes(i))), 'qualcuno gira attorno a un abete');
  }
});

test('girare una scheda non cambia niente: otto versioni diverse, ognuna con la sua soluzione', () => {
  for (const riga of SCHEDE.slice(0, 40)) {
    const versioni = Array.from({ length: 8 }, (_, v) => q.leggiScheda(riga, v));
    for (const s of versioni) assert.deepEqual(q.guai(s, s.soluzione), [], riga);
    assert.ok(new Set(versioni.map(s => JSON.stringify([s.cattivi, s.abeti, s.indizi]))).size === 8, riga);
  }
});

test('le strade: passi esatti, sempre dritti, si gira solo attorno a un abete', () => {
  assert.deepEqual(q.strade(vuota, 'renzo', 0).map(s => s.a).sort((a, b) => a - b), [3, 12]);
  assert.deepEqual(q.strade(vuota, 'pierina', 5).map(s => s.a).sort((a, b) => a - b), [1, 4, 6, 9]);
  // con un abete in 2, il Renzo che parte da 0 non arriva più in 3: gira e finisce in 6
  assert.deepEqual(q.strade({ ...vuota, abeti: [2] }, 'renzo', 0), [{ da: 0, a: 6, via: [1, 2] }, { da: 0, a: 12, via: [4, 8] }]);
  // non ci si ferma su un abete e non si passa sopra un fungo cattivo
  assert.ok(!q.strade({ ...vuota, abeti: [1] }, 'pierina', 0).some(s => s.a === 1));
  assert.ok(!q.strade({ ...vuota, cattivi: [1] }, 'carmela', 0).some(s => s.a === 2));
});

test('ogni regola non rispettata si vede, con le caselle giuste', () => {
  const via = (da, ...t) => ({ da, via: t.slice(0, -1), a: t.at(-1) }), tipi = (s, m) => q.guai({ ...vuota, ...s }, m).map(x => x.tipo);
  assert.deepEqual(q.guai(vuota, { pierina: via(0, 1), tuo: 2 }), [{ tipo: 'vicini', chi: 'pierina', altro: 'tuo', caselle: [1, 2] }]);
  assert.deepEqual(tipi({}, { pierina: via(0, 1), tuo: 6 }), [], 'in diagonale va bene');
  assert.deepEqual(tipi({ cattivi: [2] }, { pierina: via(0, 1) }), ['cattivo']);
  assert.deepEqual(tipi({}, { renzo: via(0, 1, 2, 3), tuo: 4 }), ['renzo']);
  assert.deepEqual(tipi({}, { renzo: via(0, 1, 2, 3), pierina: via(2, 6) }), ['passa']);
  assert.deepEqual(tipi({}, { renzo: via(4, 5, 6, 7), carmela: via(1, 5, 9) }), ['incrocio']);
  assert.deepEqual(tipi({ indizi: [{ tipo: 'persona', casella: 1 }] }, { pierina: via(0, 1) }), ['indizio'], 'dove parte qualcuno non c’è un porcino');
  assert.deepEqual(tipi({ indizi: [{ tipo: 'persona', casella: 9 }] }, { pierina: via(0, 1) }), [], 'prima che ci siano tutti non è ancora sbagliato');
});

test('stesso seme, stessa scheda; si risolve solo con la soluzione', () => {
  assert.deepEqual(q.nuovaRadura('uguale'), q.nuovaRadura('uguale'));
  assert.ok(new Set(semi.map(s => JSON.stringify(q.nuovaRadura(s).soluzione))).size > 40);
  for (const s of semi) {
    const r = q.nuovaRadura(s);
    for (const c of q.CHI) {
      const v = q.arrivi(r, c, r.soluzione[c].da).find(x => x.a === r.soluzione[c].a);
      assert.ok(v, `${s}: ${c} ci arriva`); assert.ok(q.metti(r, c, v)); assert.equal(r.fine, null);
    }
    q.metti(r, 'tuo', r.soluzione.tuo);
    assert.equal(r.fine, 'risolto'); assert.deepEqual(q.premio(r), { kg: RADURA.kg, rep: RADURA.rep });
    assert.ok(!q.togli(r, 'tuo') && !q.metti(r, 'tuo', 0), 'finita è finita');
  }
});

test('spostare, togliere e ricominciare', () => {
  const r = q.nuovaRadura('mosse'), v = q.arrivi(r, 'pierina', r.soluzione.pierina.da)[0];
  q.metti(r, 'pierina', v);
  assert.equal(q.pezzoIn(r, v.a), 'pierina'); assert.ok(!q.libera(r, v.a)); assert.ok(q.libera(r, v.a, 'pierina'));
  assert.ok(q.togli(r, 'pierina')); assert.ok(!q.togli(r, 'pierina')); assert.deepEqual(r.messi, {});
  q.aiuta(r); q.metti(r, 'tuo', r.soluzione.tuo); q.daCapo(r);
  assert.deepEqual(Object.keys(r.messi), [r.fissi[0]], 'chi è stato messo da un aiuto resta');
});

test('gli aiuti mettono al posto giusto e costano, la Pierina cambia il prezzo', () => {
  for (const s of semi) {
    const r = q.nuovaRadura(s);
    // il porcino di chi gioca sta dove dovrebbe partire il Renzo: l'aiuto lo sposta
    q.metti(r, 'tuo', r.soluzione.renzo.da);
    assert.equal(q.aiuta(r), 'renzo'); assert.equal(r.messi.tuo, undefined); assert.deepEqual(r.messi.renzo, r.soluzione.renzo);
    q.aiuta(r); q.aiuta(r);
    assert.equal(q.aiuta(r), null, 'il tuo porcino lo trovi da te'); assert.equal(r.aiuti, 3); assert.equal(r.fine, null);
    q.metti(r, 'tuo', r.soluzione.tuo);
    assert.equal(r.fine, 'risolto'); assert.deepEqual(q.premio(r), { kg: Math.round((RADURA.kg - 3 * RADURA.kgAiuto) * 10) / 10, rep: 0 });
  }
  const amica = q.nuovaRadura('p', { umore: 'amico' }), contro = q.nuovaRadura('p', { umore: 'nemico' });
  assert.deepEqual(amica.fissi, ['pierina']); assert.equal(amica.aiuti, 0); assert.deepEqual(amica.soluzione, contro.soluzione);
  assert.ok(q.costoAiuto(contro) > q.costoAiuto(amica));
  q.rinuncia(contro);
  assert.deepEqual(q.premio(contro), { kg: RADURA.kgRinuncia, rep: 0 }); assert.equal(q.guai(contro, contro.messi).length, 0);
});

test('nella stagione: un sabato fra quelli previsti, prende il posto dell’uscita e finisce nel diario', () => {
  const turni = new Set(), esiti = new Set();
  for (const s of semi) {
    const p = g.nuovaPartita(s), quando = p.radura;
    turni.add(quando);
    assert.ok(quando >= RADURA.dal - 1 && quando <= RADURA.al - 1);
    p.turno = quando; assert.ok(q.aperta(p));
    const rep = p.rep, r = giocaRadura(q.entra(p), 0.4, g.creaCaso(s)), e = q.esci(p, r), cattivi = g.segniCattivi(p);
    assert.equal(p.rep - rep, r.fine === 'risolto' && !r.aiuti ? RADURA.rep : 0);
    assert.ok(!q.aperta(p), 'una volta sola');
    assert.ok(Math.abs(p.uscita.gerla.reduce((t, f) => t + f.kg, 0) - e.kg) < 1e-9 && p.uscita.kg === e.kg);
    for (const f of p.uscita.gerla) { assert.ok(!f.cattivo && !f.segni.some(x => cattivi.includes(x))); assert.ok(f.specie in dati.SPECIE); }
    g.portaACasa(p); g.domenica(p, 'risotto');
    esiti.add(p.diario.at(-1).radura);
    assert.ok(p.diario.at(-1).valle === null && !p.convalescenza);
    assert.equal(g.TRAGUARDI.valli.conta(p), 0);
  }
  assert.equal(turni.size, RADURA.al - RADURA.dal + 1);
  assert.deepEqual([...esiti].sort(), ['aiutato', 'rinuncia', 'risolto']);
});

test('chi è in ospedale trova il posto segreto il sabato dopo', () => {
  const p = g.nuovaPartita('malato');
  p.turno = p.radura; p.convalescenza = true;
  g.saltaSabato(p);
  assert.ok(q.aperta(p));
});

test('spiegazioni e posto segreto: senza segnaposto rimasti, e il controllo trova gli errori', () => {
  for (const [k, a] of Object.entries(AIUTI)) assert.doesNotMatch(declina(riempi(a.testo)), /[{}]|undefined|NaN/, k);
  const prova = cambia => { const d = structuredClone(Object.fromEntries(SEZIONI.map(s => [s, dati[s]]))); cambia(d); return controlla(d).length; };
  assert.equal(prova(() => {}), 0);
  for (const cambia of [d => { d.RADURA.kg = 99; }, d => { d.RADURA.kgFungo = null; }, d => { d.RADURA.al = d.RADURA.dal - 1; }, d => { d.RADURA.kgRinuncia = 7; }, d => { d.RADURA.finaleRisolto = ''; }, d => { d.RADURA.nemico.nota = ''; }, d => { delete d.AIUTI.ora; }, d => { d.AIUTI.ora.testo = 'Dopo le {boh}'; }]) assert.ok(prova(cambia), String(cambia));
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
