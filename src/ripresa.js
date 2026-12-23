// Le partite lasciate a metà: una sfida del giorno e una partita libera. Si riparte dalla stessa schermata e con lo stesso caso, quindi uscire e rientrare non cambia niente.
// Stanno solo su questo dispositivo. Se il browser non permette di salvare, durano finché la pagina resta aperta.
import { SABATI, nuovaPartita, creaCaso } from './gioco.js';
import { GIOCATORI } from './dati.js';
import { eSfida } from './record.js';

const CHIAVE = 'fungiatt-partite';
// La stagione si rifà dal seme, e del caso basta sapere dov'era arrivato
export const congela = ({ stagione, caso, ...p }) => ({ ...p, caso: caso.stato() });
export const scongela = p => ({ ...nuovaPartita(p.seme, '', p.giocatore), ...p, caso: creaCaso(p.seme, p.caso) });

let partite = null;
function leggi() {
  if (!partite) try { partite = JSON.parse(localStorage.getItem(CHIAVE)) ?? {}; } catch { partite = {}; }
  return partite;
}
function salva(cambi) {
  partite = { ...leggi(), ...cambi };
  try { localStorage.setItem(CHIAVE, JSON.stringify(partite)); } catch { /* navigazione privata: pazienza */ }
}
const posto = seme => eSfida(seme) ? 'sfida' : 'libera';

// schermata: { nome, dati }, la funzione da richiamare e con che cosa. Il testo si fissa subito, perché la partita dopo cambia.
export const conserva = (p, altro) => salva({ [posto(p.seme)]: JSON.parse(JSON.stringify({ sabati: SABATI, ...altro, p: congela(p) })) });
export const butta = seme => salva({ [posto(seme)]: null });
// oggi: la sfida di un altro giorno non si riprende più
export function lasciata(quale, oggi) {
  const x = leggi()[quale];
  return x && x.sabati === SABATI && x.p.giocatore in GIOCATORI && (quale === 'libera' || x.p.seme === oggi) ? x : null;
}
