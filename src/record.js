// Record e partite della settimana, solo su questo dispositivo. Se il browser non permette di salvare, durano finché la pagina resta aperta.
import { SABATI } from './gioco.js';
import { questaSettimana, leggiSeme } from './settimana.js';

const CHIAVE = 'fungiatt';
// settimana.partite: quante ne hai cominciate, quindi che numero ha la prossima. regole: ha già letto le istruzioni del posto segreto
export const vuoto = lunedi => ({ sabati: SABATI, record: null, primati: {}, chi: {}, settimana: { lunedi, partite: 0, migliore: null }, regole: false });
// Il lunedì si riparte dalla partita 1. Con un altro numero di sabati i punti non si confrontano: ripartono i record, non la numerazione.
export function aggiorna(salvato, lunedi) {
  const { sabati, record, primati, chi, settimana, regole } = { ...vuoto(lunedi), ...salvato }, stessi = !salvato || sabati === SABATI;
  const { partite, migliore } = settimana.lunedi === lunedi ? settimana : vuoto(lunedi).settimana;
  return { sabati: SABATI, record: stessi ? record : null, primati: stessi ? primati : {}, chi, settimana: { lunedi, partite, migliore: stessi ? migliore : null }, regole };
}

let ultimo = null; // per i browser che non ricordano: se no si rigiocherebbe sempre la partita 1
export function leggiRecord() {
  let salvato = null;
  try { salvato = JSON.parse(localStorage.getItem(CHIAVE)); } catch { /* memoria non disponibile o rovinata */ }
  return aggiorna(salvato ?? ultimo, questaSettimana());
}
export function salvaRecord(r) {
  ultimo = r;
  try { localStorage.setItem(CHIAVE, JSON.stringify(r)); } catch { /* navigazione privata: pazienza */ }
}
// Il numero si prende partendo: chi lascia perdere una partita passa alla prossima, e non la rifà sapendo già com'è
export const comincia = r => ({ ...r, settimana: { ...r.settimana, partite: r.settimana.partite + 1 } });
// Ogni personaggio ha il suo record. In copertina va il migliore di tutti.
export function registra(r, seme, punti, tipo) {
  const nuovo = !(punti <= r.primati[tipo]), { settimana } = r;
  // una partita cominciata la settimana scorsa vale per i record, non per questa settimana
  const migliore = leggiSeme(seme).lunedi === settimana.lunedi ? Math.max(settimana.migliore ?? punti, punti) : settimana.migliore;
  return { dopo: { ...r, record: Math.max(r.record ?? punti, punti), primati: nuovo ? { ...r.primati, [tipo]: punti } : r.primati, settimana: { ...settimana, migliore } }, nuovo };
}
