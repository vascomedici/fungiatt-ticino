// Record e serie di giorni, solo su questo dispositivo. Se il browser non permette di salvare, il gioco va avanti lo stesso.
const CHIAVE = 'fungiatt';
export const vuoto = () => ({ record: null, sfide: {} });

export function leggiRecord() {
  try { return { ...vuoto(), ...JSON.parse(localStorage.getItem(CHIAVE)) }; } catch { return vuoto(); }
}
const eSfida = seme => /^\d{4}-\d\d-\d\d$/.test(seme); // il seme della sfida è la data, quello della partita libera no
// Nella sfida del giorno conta il primo tentativo: rigiocarla sapendo già tutto sarebbe troppo comodo
export function registra(r, seme, punti) {
  const sfida = eSfida(seme), ripetuta = sfida && seme in r.sfide;
  const nuovo = !ripetuta && (r.record === null || punti > r.record);
  const dopo = { record: nuovo ? punti : r.record, sfide: sfida && !ripetuta ? { ...r.sfide, [seme]: punti } : r.sfide };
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
