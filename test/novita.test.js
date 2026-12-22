// L'aggiornamento automatico, con un browser finto
import test from 'node:test';
import assert from 'node:assert/strict';

const ORA = Date.parse('2026-12-22T22:18:37Z'), PRIMA = ORA - 3600e3;
let n = 0;
// pubblicata: la data sul sito. file: la data che ha ogni file riscaricato. segnata: la versione che il telefono ricorda. rete: i file arrivano adesso dalla rete
async function apri({ pubblicata = ORA, file = pubblicata, segnata = PRIMA, rete = false, copertina = true, partito = true, memoria = true, linea = true } = {}) {
  const fatto = { ricariche: 0, scaricati: [], segnata, scritta: { textContent: '' } };
  const risposta = data => ({ ok: true, status: 200, headers: new Headers(data ? { 'last-modified': new Date(data).toUTCString() } : {}), arrayBuffer: async () => {} });
  const finti = {
    document: { readyState: 'complete', baseURI: 'https://sito.test/gioco/', lastModified: new Date(rete ? pubblicata : PRIMA).toString(), visibilityState: 'visible', addEventListener() {}, querySelector: s => s === '.versione' ? copertina && partito ? fatto.scritta : null : s === '.copertina' ? (copertina && partito) || null : partito || null },
    location: { href: 'https://sito.test/gioco/#x', reload: () => { fatto.ricariche++; } },
    localStorage: { getItem: () => memoria ? fatto.segnata : null, setItem: (_, v) => { if (!memoria) throw Error('bloccata'); fatto.segnata = v; } },
    performance: { getEntriesByType: () => ['src/main.js', 'src/dati.js'].map(f => ({ name: 'https://sito.test/gioco/' + f, transferSize: rete ? 900 : 0 })).concat({ name: 'https://altrove.test/x.js', transferSize: 0 }) },
    addEventListener() {},
    fetch: async (u, o) => { if (!linea) throw TypeError('senza rete'); if (o.method === 'HEAD') return risposta(pubblicata); assert.equal(o.cache, 'reload'); fatto.scaricati.push(u); return risposta(file); },
  };
  const veri = Object.fromEntries(Object.keys(finti).map(k => [k, Object.getOwnPropertyDescriptor(globalThis, k)]));
  for (const k in finti) Object.defineProperty(globalThis, k, { value: finti[k], configurable: true, writable: true });
  try { await import(`../src/novita.js?${n++}`); await new Promise(r => setTimeout(r, 20)); } finally { for (const k in veri) if (veri[k]) Object.defineProperty(globalThis, k, veri[k]); else delete globalThis[k]; }
  return fatto;
}

test('novità: una versione nuova si riscarica tutta e la pagina si ricarica una volta', async () => {
  const f = await apri();
  assert.equal(f.ricariche, 1); assert.equal(f.segnata, ORA);
  assert.deepEqual(f.scaricati, ['https://sito.test/gioco/', 'https://sito.test/gioco/src/main.js', 'https://sito.test/gioco/src/dati.js']);
  assert.equal((await apri({ partito: false })).ricariche, 1, 'anche se file vecchi e nuovi mescolati non fanno partire il gioco');
});

test('novità: non si ricarica quando non serve o non si può', async () => {
  assert.equal((await apri({ segnata: ORA })).ricariche, 0, 'già aggiornato');
  const prima = await apri({ segnata: null, rete: true }); assert.equal(prima.ricariche, 0, 'prima visita'); assert.equal(prima.segnata, ORA); assert.match(prima.scritta.textContent, /^ Versione 2[23]\.12\.26, \d\d:\d\d\.$/);
  assert.equal((await apri({ rete: true })).ricariche, 0, 'il telefono ha già ripreso tutto da solo');
  assert.equal((await apri({ copertina: false })).ricariche, 0, 'a metà partita');
  assert.equal((await apri({ pubblicata: PRIMA, segnata: ORA })).ricariche, 0, 'mai all’indietro');
  const locale = await apri({ pubblicata: 0 }); assert.equal(locale.ricariche, 0, 'server locale, senza date'); assert.equal(locale.scritta.textContent, '', 'e nessuna versione da mostrare');
  assert.equal((await apri({ linea: false })).ricariche, 0, 'senza rete');
  assert.equal((await apri({ memoria: false })).ricariche, 0, 'memoria bloccata: si ricaricherebbe all’infinito');
  const vecchia = await apri({ file: PRIMA }); assert.equal(vecchia.ricariche, 0, 'lungo la strada c’è ancora la copia vecchia'); assert.equal(vecchia.segnata, PRIMA, 'e si riprova la prossima volta');
});
