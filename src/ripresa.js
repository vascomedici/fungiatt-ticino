// La partita lasciata a metà. Si riparte dalla stessa schermata e con lo stesso caso, quindi uscire e rientrare non cambia niente.
// Sta solo su questo dispositivo. Se il browser non permette di salvare, dura finché la pagina resta aperta.
import { SABATI, nuovaPartita, creaCaso } from './gioco.js';
import { GIOCATORI } from './dati.js';

const CHIAVE = 'fungiatt-partite';
// La stagione si rifà dal seme, e del caso basta sapere dov'era arrivato
export const congela = ({ stagione, caso, ...p }) => ({ ...p, caso: caso.stato() });
export const scongela = p => ({ ...nuovaPartita(p.seme, '', p.giocatore), ...p, caso: creaCaso(p.seme, p.caso) });

let aMeta; // undefined finché non si è guardato nella memoria del browser
function salva(x) {
  aMeta = x;
  try { localStorage.setItem(CHIAVE, JSON.stringify({ partita: x })); } catch { /* navigazione privata: pazienza */ }
}

// schermata: { nome, dati }, la funzione da richiamare e con che cosa. Il testo si fissa subito, perché la partita dopo cambia.
export const conserva = (p, altro) => salva(JSON.parse(JSON.stringify({ sabati: SABATI, ...altro, p: congela(p) })));
export const butta = () => salva(null);
export function lasciata() {
  if (aMeta === undefined) try { aMeta = JSON.parse(localStorage.getItem(CHIAVE))?.partita ?? null; } catch { aMeta = null; }
  return aMeta && aMeta.sabati === SABATI && aMeta.p.giocatore in GIOCATORI ? aMeta : null;
}
