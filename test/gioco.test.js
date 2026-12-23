import test from 'node:test';
import assert from 'node:assert/strict';
import * as dati from '../src/dati.js';
import * as g from '../src/gioco.js';
import { gioca, simula, rivali, classificaGrotto, STRATEGIE } from '../src/simula.js';
import { aggiorna, registra, ricordaDomande, serie, vuoto } from '../src/record.js';
import { controlla } from '../src/controlla.js';
import { declina, impersona, io } from '../src/chi.js';
import { testoDati } from '../strumenti/scrivi-dati.mjs';
import { creaServer } from '../strumenti/server.mjs';

const { VALLI, PARAMETRI: P, INFRAZIONI, GUAI, FONTI, EVENTI, SEGNI, SPECIE, IMPREVISTI, PERSONAGGI, COMMISSIONI, DOMENICA, OCCASIONI, QUIZ, DOMANDE, GADGET, GIOCATORI } = dati;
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
  const r = conGerla(true, false, false), prima = r.p.franchi, rr = g.domenica(r.p, 'risotto'); assert.equal(rr.malanno, 'ospedale', 'col risotto ne basta uno');
  assert.equal(rr.conto, P.franchigia); assert.equal(r.p.franchi, prima - P.franchigia, 'l’ospedale si paga'); assert.equal(rm.conto, 0, 'il mal di pancia no');
  const b = conGerla(false, false), rb = g.domenica(b.p, 'risotto');
  assert.equal(b.p.rep, P.repRisotto); assert.equal(b.p.kg, 1 - P.kgRisotto); assert.equal(rb.malanno, null); assert.equal(b.p.taccuino[b.buono], 'buono', 'digerito: era buono');
});

test('domenica: al massimo quattro proposte, con controllo, grotto e l’occasione del giorno', () => {
  const viste = new Set();
  for (let i = 0; i < 60; i++) for (let t = 0; t < g.SABATI; t++) {
    const { p } = conGerla(false); p.stagione = g.creaStagione('d' + i); p.turno = t; p.kg = 3;
    const si = g.attivitaPossibili(p), ultimo = t === g.SABATI - 1, o = g.occasione(p).attivita;
    assert.ok(si.length <= P.opzioniDomenica && si.length >= (ultimo ? 3 : P.opzioniDomenica), `${si}`);
    assert.ok(si.includes('controllo') && si.includes('grotto'));
    if (!ultimo && o !== 'visita') assert.ok(si.includes(o), `manca ${o}`);
    assert.deepEqual(g.attivitaPossibili(p), si, 'riaprendo la domenica le proposte sono le stesse');
    si.forEach(a => viste.add(a));
    if (!ultimo) { p.commissione = { tipo: 'franchi', esito: null }; assert.ok(g.attivitaPossibili(p).includes('vendi'), 'chi raccoglie soldi trova il ristorante aperto'); }
  }
  assert.ok(['risotto', 'vendi', 'sopralluogo', 'riposo'].every(a => viste.has(a)));
});

test('primo freddo: un segno in più diventa cattivo, i sospetti sono due e gli altri restano noti', () => {
  const p = g.nuovaPartita('freddo');
  while (p.turno + 1 < P.cambioSegni) {
    assert.equal(g.segniCattivi(p).length, P.segniCattivi);
    while (g.insegna(p)); // impara tutto
    g.prossimoSabato(p);
  }
  assert.ok(p.cambio); assert.equal(g.segniCattivi(p).length, P.segniCattivi + 1);
  const { nuovo, sospetti } = p.stagione.segni, altro = sospetti.find(s => s !== nuovo);
  assert.equal(sospetti.length, 2); assert.ok(sospetti.includes(nuovo)); assert.ok(!g.segniCattivi(p).includes(altro), 'l’altro resta buono');
  assert.deepEqual(g.sospetti(p), sospetti);
  assert.deepEqual(Object.keys(SEGNI).filter(s => !p.taccuino[s]), sospetti, 'si dimenticano solo i sospetti');
  assert.equal(g.insegna(p), nuovo, 'per primo si insegna quello cattivo');
  assert.deepEqual([p.taccuino[nuovo], p.taccuino[altro], g.sospetti(p).length], ['cattivo', 'buono', 0], 'scoperto uno, si sa anche l’altro');
  // la posizione non deve tradire quale dei due è cattivo
  const primi = Array.from({ length: 200 }, (_, i) => g.creaStagione('s' + i).segni).filter(s => s.sospetti[0] === s.nuovo).length;
  assert.ok(primi > 60 && primi < 140, `il cattivo è il primo ${primi} volte su 200`);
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

test('cartina: la nuvola segue la pioggia che conta, e dice lo stesso terreno del bosco', () => {
  const p = g.nuovaPartita('prova'), s = p.stagione.sabati[0], con = (scorsa, questa, favonio = false) => { s.favonio = favonio; s.pioggia.leventina = [scorsa, questa]; return g.nuvola(p, 'leventina'); };
  assert.equal(con(0, 90), null); // ha piovuto solo adesso: per i funghi è presto
  assert.equal(con(60, 0), 'piccola');
  assert.equal(con(80, 0), 'grande');
  assert.equal(con(80, 0, true), 'piccola'); // il favonio asciuga
  assert.equal(con(60, 0, true), null);
});

test('commissione: premio una volta sola, malus se scade', () => {
  const { p } = conGerla(false); p.commissione = { ...COMMISSIONI[0], tipo: 'kg', quanto: 0.5, entro: 5, premio: { rep: 6, franchi: 10 }, esito: null };
  assert.equal(g.domenica(p, 'riposo').commissione, 'compiuta'); assert.equal(p.rep, 6);
  g.prossimoSabato(p); g.parti(p, { valle: 'blenio', ora: 'alba' }); g.domenica(p, 'riposo'); assert.equal(p.rep, 6);
  const m = conGerla(false).p; m.commissione = { ...COMMISSIONI[0], tipo: 'kg', quanto: 99, entro: 1, esito: null };
  assert.equal(g.domenica(m, 'riposo').commissione, 'mancata'); assert.equal(m.rep, -P.repMancata);
  for (let i = 0; i < 50; i++) assert.equal(new Set(g.creaStagione('c' + i).commissioni).size, 3);
  // ogni commissione è possibile, ma nessuna è regalata
  for (const chi of Object.keys(GIOCATORI)) {
    const { incarichi } = simula('tipico', 1500, [], chi); // tante, perché mettere da parte franchi riesce di rado a chi non ci pensa
    for (const c of COMMISSIONI) {
      const [ok, n] = incarichi[c.id];
      if (c.chi && c.chi !== chi) assert.equal(n, 0, `${c.id} non è per ${chi}`); else assert.ok(n > 0 && ok > 0 && ok / n < 0.95, `${chi}, ${c.id}: ${ok} su ${n}`);
    }
  }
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
  assert.deepEqual(nuova, { sabati: g.SABATI, record: null, primati: {}, chi: {}, sfide: { '2026-12-30': 2100 }, viste: [], regole: false });
  const poi = registra(nuova, '2026-12-31', 900); assert.ok(poi.nuovo && !poi.ripetuta); assert.equal(serie(poi.dopo.sfide, '2026-12-31'), 2);
  assert.deepEqual(aggiorna(poi.dopo, '2026-12-31'), poi.dopo, 'e poi resta com’è'); assert.deepEqual(aggiorna(null, 'x'), vuoto());
  assert.deepEqual(aggiorna({ sabati: g.SABATI, record: 900, sfide: {} }, 'x'), { ...vuoto(), record: 900 }, 'chi ha giocato prima del quiz');
  assert.ok(aggiorna({ sabati: 8, regole: true }, 'x').regole, 'le istruzioni del posto segreto non si rileggono');
});

test('record: ognuno ha il suo, in copertina va il migliore', () => {
  let r = { ...vuoto(), chi: { tipo: 'svizzero', sesso: 'f' } }, nuovo;
  ({ dopo: r } = registra(r, 'a', 1500, 'ticinese'));
  ({ dopo: r, nuovo } = registra(r, 'b', 1100, 'svizzero')); assert.ok(nuovo, 'il primo dello svizzero');
  assert.deepEqual([r.record, r.primati], [1500, { ticinese: 1500, svizzero: 1100 }]);
  ({ dopo: r, nuovo } = registra(r, 'c', 1000, 'svizzero')); assert.ok(!nuovo); assert.equal(r.primati.svizzero, 1100);
  // la sfida è una sola al giorno: rifarla con un altro personaggio non conta
  ({ dopo: r } = registra(r, '2026-12-31', 900, 'ticinese')); const bis = registra(r, '2026-12-31', 9000, 'frontaliere');
  assert.ok(bis.ripetuta && !bis.nuovo); assert.deepEqual([bis.dopo.record, bis.dopo.primati.frontaliere], [1500, undefined]);
  assert.deepEqual(aggiorna({ ...r, sabati: 8 }, 'x').chi, { tipo: 'svizzero', sesso: 'f' }, 'la scelta resta anche se il record riparte');
});

test('testi: ogni variante trova il suo personaggio, e non resta nessuna graffa', () => {
  assert.equal(declina('{Il|La} vicin{o|a}', { tipo: 'ticinese', sesso: 'f' }), 'La vicina');
  assert.equal(declina('In {scarponi|scarponi|ciabatte}', { tipo: 'svizzero', sesso: 'm' }), 'In ciabatte');
  assert.equal(declina('{«Bravo»|«{Nato|Nata} qui»|«Grüezi»}, {quanto} kg', { tipo: 'frontaliere', sesso: 'f' }), '«Nata qui», {quanto} kg');
  const testi = v => typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(testi) : [];
  for (const tipo of Object.keys(GIOCATORI)) for (const sesso of ['m', 'f']) for (const t of testi(copia())) assert.doesNotMatch(declina(t, { tipo, sesso }).replace(/\{\w+\}/g, ''), /[{|}]|undefined/, t);
  const prima = { ...io };
  impersona({ tipo: 'svizzero', sesso: 'f' }); assert.deepEqual(io, { tipo: 'svizzero', sesso: 'f' });
  impersona({ tipo: 'marziano', sesso: 'x' }); impersona(undefined); assert.deepEqual(io, { tipo: 'svizzero', sesso: 'f' }, 'quello che non esiste si ignora');
  impersona(prima);
});

test('personaggi: a ognuno i suoi pregi e i suoi difetti', () => {
  const con = (chi, valle, ora = 'alba') => { const p = g.nuovaPartita('chi', '', chi); p.stagione.sabati.forEach(s => { s.eventi = {}; s.occasione = null; }); g.parti(p, { valle, ora }); return p; };
  assert.deepEqual(['ticinese', 'frontaliere', 'svizzero'].map(c => g.nuovaPartita('chi', '', c).franchi), [P.budget, P.budget, 200]);
  // il Ticinese arriva prima, ma non prima delle 7 in Ticino; chiacchiera meglio e le figuracce gli costano di più
  const base = g.nuovaPartita('chi'), svelto = g.nuovaPartita('chi', '', 'ticinese'); svelto.partenza = base.partenza; [base, svelto].forEach(p => p.stagione.sabati.forEach(s => { s.eventi = {}; }));
  for (const valle of Object.keys(VALLI)) for (const ora of Object.keys(g.PARTENZE)) {
    const a = g.arrivo(base, valle, ora), b = g.arrivo(svelto, valle, ora);
    assert.ok(a - b >= 0 && a - b <= 0.5, valle); if (VALLI[valle].paese === 'TI' && a >= 7) assert.ok(b >= 7, `${valle}: mai in divieto per colpa della fretta`);
  }
  assert.ok(g.riuscita(svelto, 'chiacchiera') > g.riuscita(base, 'chiacchiera'));
  const mancata = chi => { const p = con(chi, 'blenio'); g.portaACasa(p); p.rep = 0; p.commissione = { ...COMMISSIONI[0], tipo: 'kg', quanto: 99, entro: 1, esito: null }; g.domenica(p, 'riposo'); return [p.rep, p.commissione.persa]; };
  assert.deepEqual(mancata('frontaliere'), [-P.repMancata, -P.repMancata]); const [persa, detta] = mancata('ticinese'); assert.ok(persa < -P.repMancata); assert.equal(detta, persa);
  // il Frontaliere ha il patentino, un sentiero in più e più controlli in Svizzera
  const f = con('frontaliere', 'vigezzo', 'notte'); assert.deepEqual(g.infrazioni(f), []); assert.equal(f.franchi, P.budget, 'non lo paga due volte');
  assert.equal(new Set(g.proposte(f)).size, 3); assert.equal(g.proposte(con('ticinese', 'blenio')).length, 2);
  assert.ok(g.rischioControllo(con('frontaliere', 'blenio')) > g.rischioControllo(con('svizzero', 'blenio')));
  assert.equal(g.rischioControllo(f), g.rischioControllo(con('frontaliere', 'chiavenna', 'notte')), 'in Italia il rischio è quello di tutti');
  // lo Svizzero tedesco in Italia passa per turista, nel bosco rischia il doppio
  const z = con('svizzero', 'vigezzo'); assert.deepEqual(g.infrazioni(z), ['patentino']); assert.equal(g.riuscita(z, 'chiacchiera'), 1); assert.equal(g.affrontaControllo(z, 'chiacchiera').esito, 'salvo');
  assert.ok(g.riuscita(con('svizzero', 'blenio'), 'chiacchiera') < 1, 'in Svizzera no');
  const rischio = chi => { const p = con(chi, 'blenio'); g.avanza(p, g.proposte(p)[0]); return g.rischioTappa(p, 'castagno'); };
  assert.ok(Math.abs(rischio('svizzero') - 2 * rischio('ticinese')) < 1e-9);
});

test('commissioni: due del personaggio e una del paese, con gli stessi premi per tutti', () => {
  const quali = Object.keys(GIOCATORI), di = (seme, chi) => g.nuovaPartita(seme, '', chi).stagione.commissioni.map(id => COMMISSIONI.find(c => c.id === id));
  const premio = c => [c.tipo, c.entro ?? null, c.premio];
  for (let i = 0; i < 60; i++) {
    const offerte = quali.map(chi => di('o' + i, chi));
    offerte.forEach((o, n) => { assert.deepEqual(o.map(c => c.chi), [quali[n], quali[n], undefined]); assert.equal(new Set(o.map(c => c.id)).size, 3); });
    // nella sfida del giorno la fortuna è uguale per tutti
    offerte.slice(1).forEach(o => assert.deepEqual(o.map(premio), offerte[0].map(premio)));
  }
  const proprie = chi => COMMISSIONI.filter(c => c.chi === chi).map(premio).map(x => JSON.stringify(x)).sort();
  quali.slice(1).forEach(chi => assert.deepEqual(proprie(chi), proprie(quali[0])));
});

test('ogni personaggio, maschio o femmina, ha figura e macchina in tutte le scene', async () => {
  const { scena, figuraDi, macchinaDi, NOMI_SCENE } = await import('../src/disegni.js');
  const tutti = Object.keys(GIOCATORI).flatMap(tipo => ['m', 'f'].map(sesso => ({ tipo, sesso })));
  assert.equal(new Set(tutti.map(chi => figuraDi(chi))).size, 6); assert.equal(new Set(tutti.map(chi => macchinaDi(chi))).size, 3);
  for (const n of NOMI_SCENE) for (const chi of tutti) assert.doesNotMatch(scena(n, { chi }), /undefined|NaN|\bTU\b|TU_LEGGERO|DIVANO|CORSIA/, n);
});

test('controlla: personaggi e varianti sbagliate si bloccano', () => {
  const rompi = f => { const d = copia(); f(d); return controlla(d).length; };
  assert.equal(rompi(() => {}), 0);
  assert.ok(rompi(d => { delete d.GIOCATORI.svizzero; }));
  assert.ok(rompi(d => { d.GIOCATORI.ticinese.budget = 'tanti'; }));
  assert.ok(rompi(d => { d.GIOCATORI.ticinese.partenze = []; }));
  assert.ok(rompi(d => { d.GIOCATORI.svizzero.partenze[0].citta = ''; }));
  assert.ok(rompi(d => { delete d.GIOCATORI.svizzero.partenze[1].viaggio.blenio; }));
  assert.ok(rompi(d => { d.GIOCATORI.frontaliere.effetti.sentieri = 0.5; }));
  assert.ok(rompi(d => { d.COMMISSIONI = d.COMMISSIONI.filter(c => c.chi); }));
  assert.ok(rompi(d => { d.COMMISSIONI = d.COMMISSIONI.filter(c => c.chi !== 'svizzero'); }));
  assert.ok(rompi(d => { d.GUAI[0].testo = 'Sei cadut{o|a'; }));
  assert.ok(rompi(d => { d.GUAI[0].testo = '{uno|due|tre|quattro}'; }));
});

// Un quiz in una valle a scelta, nel sabato giusto
const alQuiz = (valle, seme = 'quiz', turno = 1) => {
  const p = g.nuovaPartita(seme);
  p.stagione.sabati.forEach(s => { s.eventi = {}; s.occasione = null; });
  Object.assign(p, { turno, quiz: turno, radura: null });
  g.parti(p, { valle, ora: 'alba' });
  return p;
};
test('quiz: uno a stagione, mai nel sabato del posto segreto, e dall’ospedale si rimanda', () => {
  const turni = new Set();
  for (let i = 0; i < 200; i++) {
    const p = g.nuovaPartita('z' + i);
    turni.add(p.quiz);
    assert.ok(p.quiz >= QUIZ.dal - 1 && p.quiz <= QUIZ.al - 1 && p.quiz !== p.radura);
    p.turno = Math.min(p.quiz, p.radura);
    g.saltaSabato(p);
    assert.ok(p.quiz >= p.turno && p.radura >= p.turno && p.quiz !== p.radura && Math.max(p.quiz, p.radura) < g.SABATI, `quiz ${p.quiz}, radura ${p.radura}`);
  }
  assert.equal(turni.size, 2);
});
test('quiz: in ogni valle tre personaggi, una domanda di lì, una tosta, e le risposte sono mescolate', () => {
  const posti = new Set(), toste = new Set();
  for (const valle of Object.keys(VALLI)) for (let i = 0; i < 15; i++) {
    const p = alQuiz(valle, 'v' + i), { momento, chi } = QUIZ.incontri[valle];
    assert.ok(g.quizOra(p, momento) && !g.quizOra(p, momento === 'strada' ? 'ritorno' : 'strada'));
    const q = g.apriQuiz(p);
    assert.deepEqual(q.domande.map(d => d.chi), chi);
    assert.ok(q.domande.some(d => d.valli?.includes(valle)), `${valle}: nessuna domanda della valle`);
    assert.equal(q.domande.filter(d => d.difficile).length, 1, `${valle}: una domanda tosta`);
    toste.add(q.domande.findIndex(d => d.difficile));
    for (const d of q.domande) { assert.deepEqual([...d.risposte].sort(), [d.giusta, ...d.sbagliate].sort()); posti.add(d.risposte.indexOf(d.giusta)); }
    assert.ok(!g.quizOra(p, momento), 'una volta sola');
    assert.deepEqual(g.apriQuiz(alQuiz(valle, 'v' + i)).domande, q.domande, 'stesso seme e stessa valle, stesse domande');
  }
  assert.equal(posti.size, 3); assert.equal(toste.size, 3, 'la domanda tosta non è sempre allo stesso posto');
});
test('quiz: le domande già viste non tornano finché ce ne sono altre', () => {
  let r = vuoto();
  for (let i = 0; i < 60; i++) {
    const { domande } = g.apriQuiz(alQuiz('muggio', 'n' + i), r.viste), ids = domande.map(d => d.id);
    for (const d of domande) {
      const pari = DOMANDE.filter(x => x.chi === d.chi && !!x.difficile === !!d.difficile).map(x => x.id), nuove = pari.filter(id => !r.viste.includes(id));
      // finite quelle nuove, torna quella che non si vede da più tempo
      assert.ok(nuove.length ? nuove.includes(d.id) : d.id === r.viste.find(id => pari.includes(id)));
    }
    r = ricordaDomande(r, ids);
  }
  assert.ok(r.viste.length <= DOMANDE.length / 2);
  assert.equal(g.apriQuiz(alQuiz('muggio'), DOMANDE.map(d => d.id)).domande.length, 3, 'viste tutte, si ricomincia');
});
test('quiz: le storie non perdono la puntata, gli altri imprevisti lasciano il posto', () => {
  const p = alQuiz('leventina'), storia = IMPREVISTI.find(i => i.storia && i.momento === 'strada'), altro = IMPREVISTI.find(i => !i.storia && i.momento === 'strada'), bosco = IMPREVISTI.find(i => i.momento === 'bosco');
  p.uscita.imprevisti = [storia, altro, bosco];
  g.apriQuiz(p);
  assert.deepEqual(p.uscita.imprevisti, [storia, bosco]);
});
test('quiz: all’andata la dritta vale oggi, sbagliare non costa niente, tre su tre vale di più', () => {
  const p = alQuiz('leventina'), { domande } = g.apriQuiz(p), prima = structuredClone({ rep: p.rep, franchi: p.franchi, oggi: p.oggi, taccuino: p.taccuino }); // Renzo, Pierina, Carmela
  assert.equal(g.rispondi(p, 0, domande[0].sbagliate[0]).giusta, false);
  assert.deepEqual({ rep: p.rep, franchi: p.franchi, oggi: p.oggi, taccuino: p.taccuino }, prima);
  const t = alQuiz('leventina'), d = g.apriQuiz(t).domande, rischio = g.rischioControllo(t);
  assert.equal(g.fiutato(t), null);
  g.rispondi(t, 0, d[0].giusta); assert.ok(g.proposte(t).includes(g.fiutato(t)));
  const e = g.rispondi(t, 1, d[1].giusta); assert.equal(e.scoperti.length, 1); assert.ok(t.taccuino[e.scoperti[0]]);
  const vale = n => d[n].difficile ? QUIZ.repDifficile : 0;
  assert.equal(t.rep, vale(0) + vale(1));
  assert.equal(g.rispondi(t, 2, d[2].giusta).rep, QUIZ.repTre + vale(2)); assert.ok(g.rischioControllo(t) < rischio); assert.equal(t.rep, QUIZ.repTre + QUIZ.repDifficile);
  const c = alQuiz('calanca'); g.apriQuiz(c); assert.equal(c.uscita.pesato, false);
  g.rispondi(c, 1, c.serata.domande[1].giusta); assert.equal(c.uscita.pesato, true, 'la bilancia del Fausto');
});
test('quiz: al ritorno la dritta aspetta la prima uscita vera, e se l’hai già vale reputazione', () => {
  const rispondiTutto = p => { const { domande } = g.apriQuiz(p); domande.forEach((d, n) => g.rispondi(p, n, d.giusta)); };
  const p = alQuiz('vigezzo'); rispondiTutto(p); // Fausto, Renzo, Pierina
  assert.deepEqual(p.oggi, {});
  g.portaACasa(p); g.domenica(p, 'risotto'); g.prossimoSabato(p);
  assert.equal(p.oggi.pesa, true); assert.deepEqual(p.dritte, [g.classifica(p.stagione, 2, p.battuto)[0]]);
  // il sabato dopo è quello del posto segreto: la dritta slitta
  const s = alQuiz('vigezzo'); s.radura = 2; rispondiTutto(s);
  g.portaACasa(s); g.domenica(s, 'grotto'); g.prossimoSabato(s);
  assert.equal(s.oggi.pesa, undefined); assert.deepEqual(s.dritte, []);
  s.radura = null; s.uscita = { ...p.uscita, gerla: [], kg: 0, luoghi: [], valle: null }; g.domenica(s, 'grotto'); g.prossimoSabato(s);
  assert.equal(s.oggi.pesa, true); assert.equal(s.dritte.length, 1);
  const b = alQuiz('calanca'); b.gadget = ['bilancino']; b.zaino = ['bilancino']; const { domande } = g.apriQuiz(b), e = g.rispondi(b, 1, domande[1].giusta);
  assert.ok(e.doppione); assert.equal(b.rep, QUIZ.rep + (domande[1].difficile ? QUIZ.repDifficile : 0));
});
test('taccuino: si compra, e i segni restano in vista solo se è nello zaino', () => {
  const p = g.nuovaPartita('appunti'), [id] = Object.entries(GADGET).find(([, o]) => o.effetti.appunti);
  assert.equal(g.effetto(p, 'appunti'), false);
  assert.ok(g.compra(p, id)); assert.equal(g.effetto(p, 'appunti'), true);
  g.cambiaZaino(p, id); assert.equal(g.effetto(p, 'appunti'), false);
});

test('partenze: ognuno parte da una sua città, sempre la stessa nella stessa stagione, e chi abita lontano arriva dopo', () => {
  const semi = Array.from({ length: 200 }, (_, i) => 'da' + i);
  for (const [chi, o] of Object.entries(GIOCATORI)) {
    const citta = semi.map(s => g.nuovaPartita(s, '', chi).partenza.citta);
    assert.deepEqual(citta, semi.map(s => g.nuovaPartita(s, '', chi).partenza.citta));
    assert.deepEqual([...new Set(citta)].sort(), o.partenze.map(c => c.citta).sort(), `${chi}: escono tutte`);
  }
  const tutte = Object.values(GIOCATORI).flatMap(o => o.partenze.map(c => c.citta)); assert.equal(new Set(tutte).size, tutte.length, 'nessuna città in comune');
  assert.ok(GIOCATORI.frontaliere.partenze.every(c => c.paese === 'IT') && GIOCATORI.frontaliere.partenze.some(c => c.citta === 'Usmate Carate'));
  const p = g.nuovaPartita('da'); p.stagione.sabati.forEach(s => { s.eventi = {}; });
  const da = (chi, citta) => { p.partenza = GIOCATORI[chi].partenze.find(c => c.citta === citta); return g.conseguenze(p, 'leventina', 'giorno'); };
  const vicino = da('ticinese', 'Bellinzona'), lontano = da('svizzero', 'San Gallo'); assert.ok(lontano.alle > vicino.alle && lontano.presi > vicino.presi);
});

test('dogana: la passa solo chi per tornare a casa cambia paese', () => {
  const dogana = IMPREVISTI.find(i => i.quando.confine), puo = (chi, valle) => { const paese = VALLI[valle].paese; return g.adatto(dogana, { paese, arrivo: 8, mese: 9, confine: g.oltreConfine(GIOCATORI[chi].partenze[0], paese) }); };
  assert.deepEqual(['ticinese', 'frontaliere', 'svizzero'].map(chi => [puo(chi, 'cavargna'), puo(chi, 'blenio')]), [[true, false], [false, true], [true, false]]);
  let visto = 0;
  for (let i = 0; i < 400; i++) { const p = g.nuovaPartita('dog' + i, '', 'frontaliere'); g.parti(p, { valle: i % 2 ? 'cavargna' : 'blenio', ora: 'alba' }); if (p.uscita.imprevisti.includes(dogana)) { visto++; assert.equal(i % 2, 0); } }
  assert.ok(visto > 0);
});

test('imprevisti di valle: capitano solo lì, e lì capitano davvero', () => {
  const locali = IMPREVISTI.filter(i => i.quando.valli); assert.ok(locali.length);
  for (const i of locali) for (const valle of Object.keys(VALLI)) {
    let visto = 0;
    for (let n = 0; n < 150; n++) { const p = conUscita({ valle, ora: 'alba' }, 1, [], {}); p.caso = g.creaCaso('locale' + n); p.uscita.imprevisti = [g.pescaImprevisto(p)]; visto += p.uscita.imprevisti.includes(i) || g.secondoImprevisto(p, p.uscita.imprevisti[0]) === i; }
    if (i.quando.valli.includes(valle)) assert.ok(visto > 15, `${i.id} in ${valle}: ${visto}`); else assert.equal(visto, 0, `${i.id} in ${valle}`);
  }
});

test('tassa sulla salute: la incontra solo il Frontaliere', () => {
  const tassa = IMPREVISTI.find(i => i.id === 'tassasalute'), chi = Object.keys(GIOCATORI).filter(c => Object.keys(VALLI).some(valle => GIOCATORI[c].partenze.some(da => g.adatto(tassa, { valle, paese: VALLI[valle].paese, arrivo: 8, mese: 9, confine: g.oltreConfine(da, VALLI[valle].paese) }))));
  assert.deepEqual(chi, ['frontaliere']);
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
  assert.ok(rotto(d => { d.IMPREVISTI[0].quando.valli = ['atlantide']; }), 'imprevisto in una valle che non c’è');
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
  assert.ok(rotto(d => { d.PARAMETRI.opzioniDomenica = 2; }), 'domenica senza scelta');
  assert.ok(rotto(d => { d.CAMBIO.testo = 'Era {segno}'; }), 'segnaposto fuori posto');
  assert.ok(rotto(d => { delete d.QUIZ.incontri.muggio; }), 'una valle senza quiz');
  assert.ok(rotto(d => { d.QUIZ.incontri.muggio.chi = ['renzo', 'renzo', 'fausto']; }), 'due volte lo stesso personaggio');
  assert.ok(rotto(d => { d.QUIZ.incontri.muggio.momento = 'bosco'; }));
  assert.ok(rotto(d => { d.QUIZ.dritte.renzo.strada = { testo: 'Niente' }; }), 'una dritta che non serve');
  assert.ok(rotto(d => { d.QUIZ.al = 9; }));
  assert.ok(rotto(d => { d.DOMANDE[0].sbagliate[0] = d.DOMANDE[0].giusta; }), 'due risposte uguali');
  assert.ok(rotto(d => { d.DOMANDE = d.DOMANDE.filter(x => x.chi !== 'fausto'); }), 'il Fausto senza domande');
  assert.ok(rotto(d => { d.DOMANDE.forEach(x => { if (x.chi === 'renzo') delete x.difficile; }); }), 'il Renzo senza domande toste');
  assert.ok(rotto(d => { d.DOMANDE[0].fonte = 'me l’ha detto il Renzo'; }), 'la fonte non è una pagina');
  assert.ok(rotto(d => { d.DOMANDE[0].curiosita = ' '; }), 'curiosità vuota');
  assert.ok(rotto(d => { d.DOMANDE[1].testo = d.DOMANDE[0].testo; }), 'la stessa domanda due volte');
  assert.ok(rotto(d => { d.MEMORIA.sera = ''; }));
  assert.ok(!rotto(d => { d.QUIZ.dal = 0; }), 'il quiz si può spegnere');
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

