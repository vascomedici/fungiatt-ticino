// La classifica condivisa, vista dal browser: chi sei, che cosa si manda e quando. Il server sta in server/classifica.js.
// Finché uno non decide di partecipare, da qui non parte niente che lo riguardi.
import { CLASSIFICA } from './dati.js';
import { componi, nomeValido } from './parolacce.js';

// L'indirizzo del server. Se è vuoto la classifica non c'è e il gioco non ne parla.
const INDIRIZZO = 'https://fungiatt-classifica.fungiatt.workers.dev';
export const SERVER = ['localhost', '127.0.0.1'].includes(location.hostname) ? '/classifica' : INDIRIZZO;

const CHIAVE = 'fungiatt-classifica', scelto = l => Math.floor(Math.random() * l.length);
export const nomeACaso = () => [CLASSIFICA.funghi, CLASSIFICA.caratteri, CLASSIFICA.paesi].map(scelto);
const nuova = () => ({ chiave: [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), nome: nomeACaso(), pubblico: false, tavolate: [], ultima: null });

function leggi() {
  let salvato = null;
  try { salvato = JSON.parse(localStorage.getItem(CHIAVE)); } catch { /* memoria non disponibile o rovinata */ }
  const c = { ...nuova(), ...salvato };
  // se gli elenchi sono cambiati, il nome si rifà
  return nomeValido(CLASSIFICA, c.nome) ? c : { ...c, nome: nomeACaso() };
}
export const carta = leggi(); // la carta d'identità del fungiatt
// Restituisce false se il browser non ricorda: senza chiave salvata, domani saresti un altro
export function salva(cambi) {
  Object.assign(carta, cambi);
  try { localStorage.setItem(CHIAVE, JSON.stringify(carta)); return true; } catch { return false; }
}
export const mioNome = () => componi(CLASSIFICA, carta.nome);
// Un nome a caso che non ha ancora nessuno. Per saperlo si chiede al server, senza dire chi si è. Se non risponde va bene quello di prima.
export async function nomeLibero() {
  try { return (await chiedi('nome', {}, { anonimo: true })).nome; } catch { return nomeACaso(); }
}
// Il primo nome proposto si controlla una volta sola, poi resta quello
export async function proponiNome() {
  if (!carta.proposto && !partecipa()) salva({ nome: await nomeLibero(), proposto: true });
}
export const partecipa = () => carta.pubblico || carta.tavolate.length > 0;

// anonimo: per guardare senza dire chi si è
export async function chiedi(azione, dati = {}, { anonimo = false } = {}) {
  let r, corpo;
  try {
    r = await fetch(`${SERVER}/${azione}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(anonimo ? dati : { chiave: carta.chiave, nome: carta.nome, pubblico: carta.pubblico, ...dati }), signal: AbortSignal.timeout(8000) });
    corpo = await r.json();
  } catch { throw Object.assign(new Error('La classifica non risponde. Il gioco va avanti lo stesso.'), { stato: 0 }); }
  if (!r.ok) throw Object.assign(new Error(corpo.errore ?? 'La classifica ha un problema.'), { stato: r.status });
  return corpo;
}

// L'ultima sfida finita resta qui finché il server non l'ha contata: così vale anche se uno si iscrive dopo, o se manca la rete
export const ricorda = partita => salva({ ultima: partita });
let inViaggio = null;
export const invia = () => inViaggio ??= manda().finally(() => { inViaggio = null; });
async function manda() {
  const { ultima } = carta;
  if (!SERVER || !ultima || !partecipa()) return;
  const { giorno, tipo, mosse, punti } = ultima;
  try { await chiedi('risultato', { giorno, tipo, mosse, punti }); } catch (e) {
    // senza rete, server in affanno o versioni diverse: si riprova. Gli altri rifiuti sono definitivi.
    if (![0, 409, 429].includes(e.stato) && e.stato < 500 && carta.ultima === ultima) salva({ ultima: null });
    throw e;
  }
  if (carta.ultima === ultima) salva({ ultima: null });
}
