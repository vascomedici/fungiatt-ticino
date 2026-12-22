// Record e serie di giorni, solo su questo dispositivo. Se il browser non permette di salvare, il gioco va avanti lo stesso.
import { SABATI } from './gioco.js';
import { DOMANDE } from './dati.js';

const CHIAVE = 'fungiatt';
export const vuoto = () => ({ sabati: SABATI, record: null, primati: {}, chi: {}, sfide: {}, viste: [], regole: false }); // regole: ha già letto le istruzioni del posto segreto
// Con un altro numero di sabati i punti non si confrontano: il record riparte e la sfida di oggi si può rifare. I giorni di fila restano.
export function aggiorna(salvato, oggi) {
  if (!salvato || salvato.sabati === SABATI) return { ...vuoto(), ...salvato };
  const { [oggi]: _, ...sfide } = salvato.sfide ?? {};
  return { ...vuoto(), sfide, viste: salvato.viste ?? [], chi: salvato.chi ?? {}, regole: salvato.regole ?? false };
}

export function leggiRecord() {
  try { return aggiorna(JSON.parse(localStorage.getItem(CHIAVE)), new Date().toLocaleDateString('sv')); } catch { return vuoto(); }
}
export const eSfida = seme => /^\d{4}-\d\d-\d\d$/.test(seme); // il seme della sfida è la data, quello della partita libera no
// Le ultime domande del quiz già capitate, così nelle partite libere ne arrivano di nuove. Se ne ricorda metà: le altre bastano sempre.
export const ricordaDomande = (r, ids) => ({ ...r, viste: [...r.viste.filter(id => !ids.includes(id)), ...ids].slice(-Math.floor(DOMANDE.length / 2)) });
// Nella sfida del giorno conta il primo tentativo: rigiocarla sapendo già tutto sarebbe troppo comodo
// Ogni personaggio ha il suo record. In copertina va il migliore di tutti.
export function registra(r, seme, punti, tipo) {
  const sfida = eSfida(seme), ripetuta = sfida && seme in r.sfide;
  const nuovo = !ripetuta && !(punti <= r.primati[tipo]);
  const dopo = { ...r, record: ripetuta ? r.record : Math.max(r.record ?? punti, punti), primati: nuovo ? { ...r.primati, [tipo]: punti } : r.primati, sfide: sfida && !ripetuta ? { ...r.sfide, [seme]: punti } : r.sfide };
  return { dopo, nuovo, ripetuta };
}
// Giorni consecutivi di sfida fino a oggi, o fino a ieri se oggi non hai ancora giocato
export function serie(sfide, oggi) {
  if (!eSfida(oggi)) return 0;
  const giorno = new Date(oggi + 'T12:00:00Z'), chiave = () => giorno.toISOString().slice(0, 10), indietro = () => giorno.setUTCDate(giorno.getUTCDate() - 1);
  if (!(chiave() in sfide)) indietro();
  let n = 0;
  while (chiave() in sfide) { n++; indietro(); }
  return n;
}
export function salvaRecord(r) {
  try { localStorage.setItem(CHIAVE, JSON.stringify(r)); } catch { /* navigazione privata: pazienza */ }
}
