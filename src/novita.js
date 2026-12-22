// Aggiorna il gioco da solo dopo una nuova pubblicazione.
// GitHub Pages fa tenere i file in memoria al telefono per 10 minuti, e una scheda lasciata aperta resta vecchia finché non la si ricarica.
// Il numero di versione è la data di pubblicazione: GitHub la rimette su tutti i file a ogni push, quindi non c'è niente da incrementare a mano.
// index.html lo carica prima di main.js e a parte: funziona anche quando i file vecchi e quelli nuovi, mescolati, non fanno partire il gioco.
const CHIAVE = 'fungiatt-versione', TOLLERANZA = 60_000; // i file di una stessa pubblicazione differiscono di qualche secondo
const dataDi = r => Date.parse(r.headers.get('last-modified'));
const leggi = () => { try { return Number(localStorage.getItem(CHIAVE)) || 0; } catch { return 0; } };
const segna = v => { try { localStorage.setItem(CHIAVE, v); } catch { /* memoria non disponibile */ } return leggi() === v; };
// Mai a metà partita: solo dalla copertina, o se il gioco non è nemmeno partito
const siPuo = () => Boolean(document.querySelector('.copertina') || !document.querySelector('#gioco > :not(noscript)'));

let mia = null, inCorso = false; // mia: la versione che sta girando in questa scheda

// In fondo alle note della copertina, per sapere che cosa gira su questo telefono
const scriviVersione = () => { const n = document.querySelector('.versione'); if (n && mia) n.textContent = ` Versione ${new Date(mia).toLocaleString('it-CH', { dateStyle: 'short', timeStyle: 'short' })}.`; };

async function controlla() {
  scriviVersione();
  if (document.readyState !== 'complete') await new Promise(ok => addEventListener('load', ok, { once: true }));
  const qui = new URL('.', document.baseURI).href;
  const caricati = performance.getEntriesByType('resource').filter(e => e.name.startsWith(qui) && !e.name.includes('?ora='));
  // l'indirizzo sempre diverso scavalca anche le copie tenute lungo la strada
  const testa = await fetch(`${qui}?ora=${Date.now()}`, { method: 'HEAD', cache: 'no-store' }), nuova = dataDi(testa);
  if (!testa.ok || !nuova) return;
  if (mia === null) {
    // tutto appena arrivato dalla rete: è già l'ultima versione. Se qualcosa viene dalla memoria del telefono, vale quella segnata l'ultima volta.
    const fresco = caricati.every(e => e.transferSize > 0) && Date.parse(document.lastModified) >= nuova - TOLLERANZA;
    mia = fresco ? nuova : leggi();
    if (fresco) segna(nuova);
    scriviVersione();
  }
  if (nuova <= mia || !siPuo()) return;
  const file = [...new Set([location.href.split('#')[0], ...caricati.map(e => e.name)])];
  const risposte = await Promise.all(file.map(async f => { const r = await fetch(f, { cache: 'reload' }); await r.arrayBuffer(); return r; }));
  // se lungo la strada c'è ancora una copia vecchia si riprova la prossima volta
  if (risposte.some(r => r.ok ? dataDi(r) < nuova - TOLLERANZA : r.status !== 404)) return;
  // si ricarica solo se la versione resta segnata, altrimenti si ricomincerebbe all'infinito
  if (siPuo() && segna(nuova)) location.reload();
}

export async function cercaNovita() {
  if (inCorso) return;
  inCorso = true;
  try { await controlla(); } catch { /* senza rete si gioca con quello che c'è */ } finally { inCorso = false; }
}

if (typeof document !== 'undefined') {
  cercaNovita();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cercaNovita(); });
  addEventListener('pageshow', e => { if (e.persisted) cercaNovita(); });
}
