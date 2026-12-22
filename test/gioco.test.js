import test from 'node:test';
import assert from 'node:assert/strict';
import * as dati from '../src/dati.js';
import * as g from '../src/gioco.js';
import { gioca, simula, rivali, classificaGrotto, STRATEGIE } from '../src/simula.js';
import { aggiorna, registra, serie, vuoto } from '../src/record.js';
import { controlla } from '../src/controlla.js';
import { testoDati } from '../strumenti/scrivi-dati.mjs';
import { creaServer } from '../strumenti/server.mjs';

const { VALLI, PARAMETRI: P, INFRAZIONI, GUAI, FONTI, EVENTI, SEGNI, SPECIE, IMPREVISTI, PERSONAGGI, COMMISSIONI, DOMENICA, OCCASIONI } = dati;
// eventi: di base nessuno, così gli orari di arrivo sono quelli della tabella
const conUscita = (scelta, turno = 0, zaino = [], eventi = {}) => { const p = g.nuovaPartita('prova'); p.stagione.sabati.forEach(s => { s.eventi = eventi; }); p.turno = turno; p.gadget = [...zaino]; p.zaino = [...zaino]; g.parti(p, scelta); return p; };
const copia = () => structuredClone({ ...dati });

test('stesso seme, stessa stagione e stessa partita', () => {
  assert.deepEqual(g.creaStagione('2027-09-04'), g.creaStagione('2027-09-04'));
  assert.notDeepEqual(g.creaStagione('a'), g.creaStagione('b'));
  assert.equal(g.punti(gioca('x', STRATEGIE.aCaso)), g.punti(gioca('x', STRATEGIE.aCaso)));
});

test('quattro sabati di fila, da metà settembre al primo d’ottobre', () => {
  const { sabati } = g.creaStagione('a');
  assert.ok(sabati.every(s => s.data.getDay() === 6));
  assert.equal(sabati.length, 4);
  assert.deepEqual(sabati.map(s => s.data.getDate()), [11, 18, 25, 2]);
  assert.deepEqual(g.MESI, [9, 10]);
});

test('infrazioni per paese', () => {
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'leventina', ora: 'notte' })), ['notte']);
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'leventina', ora: 'alba' })), []); // arrivo alle 7 in punto
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'calanca', ora: 'notte' }, 0)), []); // 11 settembre
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'calanca', ora: 'notte' }, 3)), ['divieto']); // 2 ottobre
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'vigezzo', ora: 'notte' })), ['patentino']);
  assert.deepEqual(g.infrazioni(conUscita({ valle: 'vigezzo', ora: 'notte', patentino: true })), []);
  const p = conUscita({ valle: 'calanca', ora: 'alba' }); p.uscita.kg = 2.4;
  assert.deepEqual(g.infrazioni(p), ['peso']);
});

test('sequestro: tutto senza patentino, solo l’eccesso se è il peso; il recidivo paga di più', () => {
  const it = conUscita({ valle: 'vigezzo', ora: 'notte' }); it.uscita.kg = 2;
  g.affrontaControllo(it, 'dichiara');
  assert.equal(it.uscita.kg, 0); assert.equal(it.franchi, P.budget - INFRAZIONI.patentino.multa);
  const ti = conUscita({ valle: 'leventina', ora: 'alba' }); ti.uscita.kg = 4.2;
  const prima = g.affrontaControllo(ti, 'dichiara');
  assert.equal(ti.uscita.kg, 3); assert.equal(prima.franchi, -INFRAZIONI.peso.multa);
  ti.uscita.kg = 4.2;
  assert.equal(g.affrontaControllo(ti, 'dichiara').franchi, -INFRAZIONI.peso.multa * (1 + P.recidiva));
});

// Una domenica con la gerla decisa da noi: un segno cattivo, uno buono, nessuna occasione
const segniDi = p => { const cattivi = g.segniCattivi(p); return { cattivo: cattivi.find(s => !p.taccuino[s]), buono: Object.keys(SEGNI).find(s => !cattivi.includes(s)) }; };
const conGerla = (...tipi) => {
  const p = conUscita({ valle: 'blenio', ora: 'alba' }), s = segniDi(p);
  p.stagione.sabati.forEach(x => { x.occasione = null; });
  p.uscita.gerla = tipi.map(cattivo => ({ specie: 'luis', cattivo, segni: [cattivo ? s.cattivo : s.buono], kg: 0.5 }));
  p.uscita.kg = p.kg = tipi.length / 2;
  return { p, ...s };
};

test('un fungo è cattivo se e solo se ha un segno cattivo della stagione, e i segni non si coprono', () => {
  let tot = 0, cattivi = 0;
  for (let i = 0; i < 300; i++) {
    const p = conUscita({ valle: 'blenio', ora: 'alba' }, i % g.SABATI); p.caso = g.creaCaso('f' + i);
    const via = g.proposte(p)[0], r = g.avanza(p, via);
    for (const f of r.funghi) {
      tot++; cattivi += f.cattivo;
      assert.equal(f.cattivo, f.segni.some(s => g.segniCattivi(p).includes(s)));
      assert.equal(new Set(f.segni.map(s => SEGNI[s].zona)).size, f.segni.length);
      assert.ok(SPECIE[f.specie].dove.includes(via), 'cresce davvero qui');
    }
    if (r.funghi.length) assert.ok(Math.abs(r.funghi.reduce((s, f) => s + f.kg, 0) - r.kg) < 1e-9);
  }
  assert.ok(Math.abs(cattivi / tot - P.tossici) < 0.05);
});

test('nella gerla finisce solo quello che raccogli, e quando si alleggerisce cadono gli ultimi', () => {
  const p = conUscita({ valle: 'blenio', ora: 'alba' }), fungo = kg => ({ specie: 'luis', segni: ['baffi'], cattivo: false, kg });
  p.uscita.prato = [fungo(0.5), fungo(0.3), fungo(0.4)];
  assert.equal(g.raccogli(p, [0, 2]).length, 2);
  assert.equal(p.uscita.kg, 0.9); assert.equal(p.uscita.prato.length, 0);
  g.scegli(p, { esiti: [{ testo: 'x', gerla: 0.5 }] });
  assert.equal(p.uscita.gerla.length, 1); assert.equal(p.uscita.gerla[0].kg, 0.5);
});

test('domenica: il controllo toglie i cattivi e insegna, a cena uno è mal di pancia, tanti sono ospedale', () => {
  const c = conGerla(true, false), rc = g.domenica(c.p, 'controllo');
  assert.equal(c.p.kg, 0.5); assert.equal(c.p.convalescenza, false); assert.equal(rc.malanno, null);
  assert.equal(c.p.taccuino[c.cattivo], 'cattivo'); assert.equal(rc.scoperti.length, P.lezione);
  const m = conGerla(true, false), rm = g.domenica(m.p, 'riposo');
  assert.equal(rm.malanno, 'pancia'); assert.equal(rm.colpevole, m.cattivo); assert.equal(m.p.convalescenza, false);
  assert.equal(m.p.rep, -P.repPancia); assert.equal(m.p.taccuino[m.buono], undefined, 'del buono non hai le prove');
  const o = conGerla(...Array(P.cattiviOspedale).fill(true)); assert.equal(g.domenica(o.p, 'grotto').malanno, 'ospedale'); assert.ok(o.p.convalescenza);
  const r = conGerla(true, false, false); assert.equal(g.domenica(r.p, 'risotto').malanno, 'ospedale', 'col risotto ne basta uno');
  const b = conGerla(false, false), rb = g.domenica(b.p, 'risotto');
  assert.equal(b.p.rep, P.repRisotto); assert.equal(b.p.kg, 1 - P.kgRisotto); assert.equal(rb.malanno, null); assert.equal(b.p.taccuino[b.buono], 'buono', 'digerito: era buono');
});

test('primo freddo: un segno in più diventa cattivo e i buoni sono da riscoprire', () => {
  const p = g.nuovaPartita('freddo');
  while (p.turno + 1 < P.cambioSegni) {
    assert.equal(g.segniCattivi(p).length, P.segniCattivi);
    while (g.insegna(p)); // impara tutto
    g.prossimoSabato(p);
  }
  assert.ok(p.cambio); assert.equal(g.segniCattivi(p).length, P.segniCattivi + 1);
  assert.deepEqual(Object.values(p.taccuino), Array(P.segniCattivi).fill('cattivo'));
  assert.equal(g.insegna(p), p.stagione.segni.nuovo, 'per primo si insegna quello cattivo');
});

test('la domenica cambia il sabato dopo, e solo quello', () => {
  const { p } = conGerla(false); p.kg = 3;
  g.domenica(p, 'riposo'); g.prossimoSabato(p);
  assert.equal(g.effetto(p, 'rischio'), DOMENICA.riposo.domani.rischio);
  g.parti(p, { valle: 'blenio', ora: 'alba' }); g.domenica(p, 'vendi');
  assert.equal(g.effetto(p, 'rischio'), 1);
  const s = conGerla(false); g.domenica(s.p, 'sopralluogo'); assert.equal(s.p.dritte.length, 2);
  // l'occasione vale solo per la sua attività
  const o = OCCASIONI.find(x => x.id === 'sagra'), con = a => { const { p } = conGerla(false); p.stagione.sabati[0].occasione = 'sagra'; return g.domenica(p, a).rep; };
  assert.equal(con('grotto'), P.repGrotto + o.premio.rep); assert.equal(con('riposo'), 0);
});

test('secondo imprevisto: qualche volta, in un altro momento e mai di una storia', () => {
  let doppi = 0;
  for (let i = 0; i < 300; i++) {
    const p = g.nuovaPartita('due' + i); g.parti(p, { valle: 'blenio', ora: 'alba' });
    const [primo, secondo] = p.uscita.imprevisti; assert.ok(primo);
    if (secondo) { doppi++; assert.notEqual(secondo.momento, primo.momento); assert.ok(!secondo.storia && !secondo.subito && secondo.id !== primo.id); }
  }
  assert.ok(Math.abs(doppi / 300 - P.secondo) < 0.1, `${doppi} su 300`);
});

test('personaggi: una puntata alla volta, la versione dipende da come li hai trattati', () => {
  const p = conUscita({ valle: 'blenio', ora: 'alba' }), ep = (chi, n, tono) => IMPREVISTI.find(i => i.storia === chi && i.puntata === n && (!tono || i.tono === tono));
  const escono = () => { const visti = new Set(); for (let i = 0; i < 300; i++) { p.caso = g.creaCaso('p' + i); const x = g.pescaImprevisto(p); if (x.storia === 'renzo') visti.add(x.id); } return [...visti]; };
  assert.deepEqual(escono(), [ep('renzo', 1).id]);
  p.uscita.imprevisti = [{ ...ep('renzo', 1), momento: 'strada' }];
  const i = g.imprevistoOra(p, 'strada'); g.scegli(p, i.scelte.find(s => s.esiti.every(e => e.legame > 0)));
  assert.equal(g.tono(p, 'renzo'), 'amico');
  assert.deepEqual(escono(), [], 'non due puntate lo stesso sabato');
  p.turno++;
  assert.deepEqual(escono(), [ep('renzo', 2, 'amico').id]);
  p.storie.renzo.legame = -1;
  assert.deepEqual(escono(), [ep('renzo', 2, 'nemico').id]);
  assert.equal(g.effetto(p, 'resa'), PERSONAGGI.renzo.nemico.effetti.resa);
  p.kg = 1; g.domenica(p, 'visita', 'renzo'); assert.equal(g.tono(p, 'renzo'), 'amico', 'una visita fa fare pace');
});

test('commissione: premio una volta sola, malus se scade', () => {
  const { p } = conGerla(false); p.commissione = { ...COMMISSIONI[0], tipo: 'kg', quanto: 0.5, entro: 5, premio: { rep: 6, franchi: 10 }, esito: null };
  assert.equal(g.domenica(p, 'riposo').commissione, 'compiuta'); assert.equal(p.rep, 6);
  g.prossimoSabato(p); g.parti(p, { valle: 'blenio', ora: 'alba' }); g.domenica(p, 'riposo'); assert.equal(p.rep, 6);
  const m = conGerla(false).p; m.commissione = { ...COMMISSIONI[0], tipo: 'kg', quanto: 99, entro: 1, esito: null };
  assert.equal(g.domenica(m, 'riposo').commissione, 'mancata'); assert.equal(m.rep, -P.repMancata);
  for (let i = 0; i < 50; i++) assert.equal(new Set(g.creaStagione('c' + i).commissioni).size, 3);
  // ogni commissione è possibile, ma nessuna è regalata
  const { incarichi } = simula('tipico', 600);
  for (const [id, [ok, n]] of Object.entries(incarichi)) assert.ok(n > 0 && ok > 0 && ok / n < 0.95, `${id}: ${ok} su ${n}`);
});

test('ogni segno e ogni specie hanno un disegno, e nel taccuino il segno è ingrandito', async () => {
  const { fungo, primoPiano } = await import('../src/disegni.js');
  for (const k of Object.keys(SEGNI)) { assert.notEqual(fungo(null, [k]), fungo(null, []), `${k} si vede`); assert.ok(!primoPiano(k).includes('0 -6 100 124'), `${k} è inquadrato`); }
  for (const k of Object.keys(SPECIE)) assert.ok(fungo(k, []).includes(SPECIE[k].colore));
});

test('bottega: si compra solo coi soldi, lo zaino ha un limite, si può cambiare', () => {
  const p = g.nuovaPartita('b'); p.franchi = 1000;
  const [a, b, c, d] = Object.keys(dati.GADGET);
  [a, b, c, d].forEach(id => assert.ok(g.compra(p, id)));
  assert.equal(g.compra(p, a), false, 'non due volte');
  assert.deepEqual(p.zaino, [a, b, c].slice(0, P.postiZaino));
  g.cambiaZaino(p, d); assert.ok(!p.zaino.includes(d), 'zaino pieno');
  g.cambiaZaino(p, a); g.cambiaZaino(p, d);
  assert.ok(p.zaino.includes(d) && !p.zaino.includes(a));
  const povero = g.nuovaPartita('b'); povero.franchi = 0;
  assert.equal(g.compra(povero, a), false); assert.equal(povero.franchi, 0);
});

test('i gadget cambiano davvero le probabilità', () => {
  const scelta = { esiti: [{ resa: 1.5 }, { resa: 0.5 }] };
  assert.deepEqual(g.probabilita(scelta), [0.5, 0.5]);
  assert.deepEqual(g.probabilita(scelta, 3), [0.75, 0.25]);
  const senza = conUscita({ valle: 'leventina', ora: 'notte' }), con = conUscita({ valle: 'leventina', ora: 'notte' }, 0, ['thermos', 'lampada', 'bassotto']);
  assert.ok(g.riuscita(con, 'nascondi') > g.riuscita(senza, 'nascondi'));
  assert.ok(senza.uscita.buio && !con.uscita.buio);
  assert.ok(con.uscita.resa > senza.uscita.resa && g.rischioControllo(con) > g.rischioControllo(senza));
  const pareri = zaino => { let giusti = 0, dati = 0, tot = 0; for (let i = 0; i < 1500; i++) { const p = conUscita({ valle: 'blenio', ora: 'alba' }, 0, zaino); p.caso = g.creaCaso('v' + i); for (const f of g.avanza(p, g.proposte(p)[0]).funghi) { tot++; if (f.parere) { dati++; giusti += f.parere.cattivo === f.cattivo; } } } return [dati / tot, giusti / dati]; };
  const [quanti, giusti] = pareri(['app']), [letti, sicuri] = pareri(['libro']);
  assert.ok(quanti === 1 && Math.abs(giusti - dati.GADGET.app.effetti.riconosce) < 0.03, 'l’app sbaglia quanto dichiarato');
  assert.ok(sicuri === 1 && Math.abs(letti - dati.GADGET.libro.effetti.identifica) < 0.03, 'il libro parla poco ma non sbaglia');
});

test('senza bilancino il peso è una stima, con il bilancino è esatto', () => {
  const pesa = zaino => { const { uscita: u } = conUscita({ valle: 'blenio', ora: 'alba' }, 0, zaino); u.kg = 2.3; return Array.from({ length: 20 }, (_, i) => g.stima({ ...u, occhio: 0.8 + i * 0.02 })); };
  assert.ok(pesa(['bilancino']).every(x => x === 2.3));
  assert.ok(pesa([]).some(x => x !== 2.3));
});

test('bosco: due sentieri mai visti, la prima tappa è sicura, poi il rischio cresce e c’è un massimo', () => {
  const p = conUscita({ valle: 'blenio', ora: 'alba' }), visti = [];
  p.caso = () => 0.999; // nessun guaio, nessuna sorpresa
  assert.ok(Object.keys(dati.LUOGHI).every(id => g.rischioTappa(p, id) === 0));
  let prima = 0;
  while (!p.uscita.finito) {
    const vie = g.proposte(p);
    assert.equal(new Set(vie).size, 2); assert.ok(vie.every(v => !visti.includes(v)));
    assert.deepEqual(g.proposte(p), vie, 'riguardare non cambia le proposte');
    if (p.uscita.tappe) { const r = g.rischioTappa(p, 'sentiero'); assert.ok(r > prima); prima = r; }
    const resto = p.uscita.resto;
    g.avanza(p, vie[0]); visti.push(vie[0]);
    assert.ok(p.uscita.resto < resto, 'il bosco si svuota');
  }
  assert.equal(p.uscita.tappe, P.tappeMassime);
});

test('un guaio costa una parte della gerla e chiude la giornata, il gadget giusto salva', () => {
  const i = GUAI.findIndex(x => x.salva);
  const prova = zaino => {
    const p = conUscita({ valle: 'blenio', ora: 'alba' }, 0, zaino), via = g.proposte(p)[0];
    p.uscita.tappe = 1; p.uscita.kg = 2;
    const tiri = [0, (i + 0.5) / GUAI.length]; p.caso = () => tiri.shift() ?? 0.999;
    return { r: g.avanza(p, via), u: p.uscita };
  };
  const male = prova([]), bene = prova([GUAI[i].salva]);
  assert.equal(male.r.guaio, GUAI[i]); assert.ok(male.u.finito && male.u.incidente);
  assert.equal(male.u.kg, Math.round((2 - male.r.perso) * 10) / 10); assert.ok(male.r.perso > 0);
  assert.ok(bene.r.salvo && !bene.u.finito && bene.u.kg >= 2);
});

test('fermarsi al momento giusto conta: né alla prima tappa né all’ultima', () => {
  const fisso = n => simula({ ...STRATEGIE.tipico, continua: p => p.uscita.tappe < n }, 300).punti;
  const tutti = Array.from({ length: P.tappeMassime }, (_, i) => fisso(i + 1)), migliore = tutti.indexOf(Math.max(...tutti)) + 1;
  assert.ok(migliore > 1 && migliore < P.tappeMassime, `conviene fermarsi a ${migliore}`);
});

test('eventi di valle: cambiano folla, controlli, orario, soldi e funghi', () => {
  const con = id => conUscita({ valle: 'leventina', ora: 'alba' }, 1, [], id ? { leventina: id } : {}), prima = EVENTI.length;
  EVENTI.push({ id: 'prova', nome: 'x', testo: 'x', valli: ['leventina'], effetti: { folla: 0.5, controllo: 2, ritardo: 1, franchi: 40, rep: 3, esperti: true } });
  try {
    const a = con(), b = con('prova');
    assert.equal(b.uscita.arrivo, a.uscita.arrivo + 1);
    assert.equal(b.franchi, a.franchi + 40); assert.equal(b.rep, a.rep + 3);
    assert.ok(g.rischioControllo(b) > g.rischioControllo(a));
    b.uscita.resto = 6; const r = g.avanza(b, g.proposte(b)[0]);
    assert.ok(r.funghi.length && r.funghi.every(f => f.parere.certo && f.parere.cattivo === f.cattivo), 'gli esperti li riconoscono tutti');
  } finally { EVENTI.length = prima; }
});

test('voci di paese: valle esistente, e la verità segue l’affidabilità della stagione', () => {
  const conta = {};
  for (let i = 0; i < 400; i++) {
    const s = g.creaStagione('v' + i);
    for (const sab of s.sabati) {
      assert.equal(new Set(sab.voci.map(v => v.fonte)).size, P.vociSabato, 'fonti diverse');
      for (const v of sab.voci) { assert.ok(v.valle in VALLI); (conta[v.fonte] ??= { vere: 0, attese: 0, n: 0 }).n++; conta[v.fonte].vere += v.vera; conta[v.fonte].attese += s.fonti[v.fonte]; }
      for (const [valle, e] of Object.entries(sab.eventi)) assert.ok(EVENTI.find(x => x.id === e).valli.includes(valle));
    }
  }
  for (const f of FONTI) assert.ok(Math.abs(conta[f.id].vere - conta[f.id].attese) / conta[f.id].n < 0.04, f.nome);
});

test('classifica del grotto: i rivali sono gli stessi per lo stesso seme, a parità passi avanti tu', () => {
  const r = rivali('2027-09-04');
  assert.deepEqual(r.map(x => x.storia), rivali('2027-09-04').map(x => x.storia));
  assert.ok(r.every(x => x.storia.length === g.SABATI && x.storia.every(Number.isFinite)));
  assert.equal(new Set(r.map(x => x.storia.join())).size, r.length, 'ognuno ha la sua fortuna');
  const altro = r.find(x => !x.primo), c = classificaGrotto(r, 3, altro.storia[2]);
  assert.equal(c.length, r.length + 1);
  assert.ok(c.findIndex(x => x.id === 'tu') < c.findIndex(x => x.id === altro.id));
  for (const tuoi of [-500, 0, 99999]) for (let t = 1; t <= g.SABATI; t++) assert.equal(classificaGrotto(r, t, tuoi)[0].id, 'rezz', 'il Rezz è sempre primo');
  assert.equal(classificaGrotto(r, g.SABATI, 99999)[1].id, 'tu');
  assert.ok(c.every((x, i) => !i || c[i - 1].punti >= x.punti));
});

test('record: nella sfida del giorno vale il primo tentativo, la serie conta i giorni di fila', () => {
  let { dopo, nuovo } = registra(vuoto(), '2026-12-30', 1000); assert.ok(nuovo);
  ({ dopo } = registra(dopo, '2026-12-31', 900)); assert.equal(dopo.record, 1000);
  const bis = registra(dopo, '2026-12-31', 5000);
  assert.ok(bis.ripetuta && !bis.nuovo); assert.equal(bis.dopo.record, 1000); assert.equal(bis.dopo.sfide['2026-12-31'], 900);
  assert.equal(registra(dopo, 'abc', 1200).dopo.record, 1200);
  ({ dopo } = registra(dopo, '2027-01-01', -50));
  assert.equal(serie(dopo.sfide, '2027-01-01'), 3);
  assert.equal(serie(dopo.sfide, '2027-01-02'), 3, 'oggi si può ancora giocare');
  assert.equal(serie(dopo.sfide, '2027-01-03'), 0);
  assert.equal(serie(dopo.sfide, 'abc'), 0, 'la partita libera non ha serie');
  // chi ha giocato con le stagioni da otto sabati: record da capo, giorni di fila salvi, sfida di oggi da rifare
  const vecchio = { record: 2900, sfide: { '2026-12-30': 2100, '2026-12-31': 2400 } }, nuova = aggiorna(vecchio, '2026-12-31');
  assert.deepEqual(nuova, { sabati: g.SABATI, record: null, sfide: { '2026-12-30': 2100 } });
  const poi = registra(nuova, '2026-12-31', 900); assert.ok(poi.nuovo && !poi.ripetuta); assert.equal(serie(poi.dopo.sfide, '2026-12-31'), 2);
  assert.deepEqual(aggiorna(poi.dopo, '2026-12-31'), poi.dopo, 'e poi resta com’è'); assert.deepEqual(aggiorna(null, 'x'), vuoto());
});

test('c’è sempre un imprevisto disponibile, in ogni valle e a ogni ora', () => {
  for (const valle of Object.keys(VALLI)) for (const ora of Object.keys(g.PARTENZE)) {
    const p = g.nuovaPartita('i');
    for (let t = 0; t < g.SABATI; t++) { p.turno = t; g.parti(p, { valle, ora }); assert.ok(g.pescaImprevisto(p)); }
  }
});

test('i dati pubblicati sono validi e il controllo trova gli errori', () => {
  assert.deepEqual(controlla(copia()), []);
  const rotto = cambia => { const d = copia(); cambia(d); return controlla(d).length > 0; };
  assert.ok(rotto(d => { d.PARAMETRI.tossici = 1.4; }));
  assert.ok(rotto(d => { d.IMPREVISTI[0].scelte[0].esiti[0].testo = ''; }));
  assert.ok(rotto(d => { d.IMPREVISTI[0].scelte[0].esiti[0].testo = '<img src=x>'; }));
  assert.ok(rotto(d => { d.IMPREVISTI[0].scelte[0].serve = 'jetpack'; }));
  assert.ok(rotto(d => { d.IMPREVISTI = d.IMPREVISTI.filter(i => i.quando.paesi?.includes('TI')); }), 'valli senza imprevisti');
  assert.ok(rotto(d => { d.GADGET.app.effetti.riconosce = null; }));
  assert.ok(rotto(d => { delete d.VALLI; }));
  assert.ok(rotto(d => { delete d.IMPREVISTI[0].momento; }));
  assert.ok(rotto(d => { d.EVENTI[0].valli = []; }));
  assert.ok(rotto(d => { d.EVENTI[0].effetti.folla = null; }));
  assert.ok(rotto(d => { d.FONTI[0].frasi[0] = 'Senza segnaposto'; }));
  assert.ok(rotto(d => { d.PARAMETRI.tappeMassime = 20; }), 'più tappe che sentieri');
  assert.ok(rotto(d => { d.GUAI[0].perdi = 1.5; }));
  assert.ok(rotto(d => { d.RIVALI[0].strategia = 'baro'; }));
  assert.ok(rotto(d => { d.RIVALI.forEach(r => { r.primo = true; }); }), 'due sempre primi');
  assert.ok(rotto(d => { d.SPECIE.luis.dove = []; }));
  assert.ok(rotto(d => { d.SPECIE.luis.colore = 'rosso'; }));
  assert.ok(rotto(d => { for (const s of Object.values(d.SPECIE)) s.dove = ['nord']; }), 'posti senza funghi');
  assert.ok(rotto(d => { d.PARAMETRI.segniCattivi = 10; }), 'nessun segno buono');
  assert.ok(rotto(d => { d.IMPREVISTI = d.IMPREVISTI.filter(i => i.id !== 'duello'); }), 'storia senza una puntata');
  assert.ok(rotto(d => { d.IMPREVISTI.find(i => !i.storia).scelte[0].esiti[0].legame = 1; }), 'legame senza personaggio');
  assert.ok(rotto(d => { d.COMMISSIONI[0].entro = 12; }));
  assert.ok(rotto(d => { d.COMMISSIONI.find(c => c.tipo === 'specie').quale = 'tartufo'; }));
  assert.ok(rotto(d => { d.DOMENICA.riposo.domani.rischio = null; }));
  assert.ok(rotto(d => { d.OCCASIONI[0].attivita = 'palestra'; }));
  assert.ok(rotto(d => { d.CAMBIO.testo = 'Era {segno}'; }), 'segnaposto fuori posto');
  assert.ok(controlla(null).length && controlla({}).length);
});

test('il file generato dall’admin restituisce gli stessi dati', async () => {
  const riletto = await import('data:text/javascript,' + encodeURIComponent(testoDati(copia())));
  assert.deepEqual({ ...riletto }, copia());
});

test('server locale: salva solo dalla propria pagina e solo dati validi', async t => {
  const salvati = [], server = creaServer({ salva: d => salvati.push(d) });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  const invia = (corpo, origin = base, tipo = 'application/json') => fetch(base + '/api/dati', { method: 'POST', headers: { 'Content-Type': tipo, Origin: origin }, body: JSON.stringify(corpo) }).then(r => r.status);
  assert.equal(await invia(copia(), 'https://esempio.test'), 403);
  assert.equal(await invia(copia(), base, 'text/plain'), 403);
  assert.equal(await invia({ PARAMETRI: {} }), 422);
  assert.equal(salvati.length, 0);
  assert.equal(await invia(copia()), 200);
  assert.deepEqual(salvati[0], copia());
  const stato = percorso => fetch(base + percorso).then(r => r.status);
  assert.equal(await stato('/'), 200);
  assert.equal(await stato('/src/dati.js'), 200);
  for (const no of ['/.git/config', '/.storico/', '/%2e%2e/%2e%2e/etc/hosts', '/package.json', '/manca.js', '/%']) assert.equal(await stato(no), 404, no);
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
  for (const id of Object.keys(dati.GADGET)) assert.ok(simula('tipico', 300, [id]).punti < punti.tipico * 1.15, `${id} è troppo forte`);
});
