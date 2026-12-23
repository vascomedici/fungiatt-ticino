// La classifica condivisa, vista dal browser: chi sei, che cosa si manda e quando. Il server sta in server/classifica.js.
// Chi finisce una partita entra in classifica da sé, con un nome composto dal gioco. Prima di allora, o di sedersi a un tavolo, da qui non parte niente che lo riguardi.
import { CLASSIFICA } from './dati.js';
import { componi, nomeValido } from './parolacce.js';

// L'indirizzo del server. Se è vuoto la classifica non c'è e il gioco non ne parla.
const INDIRIZZO = 'https://fungiatt-classifica.fungiatt.workers.dev';
export const SERVER = ['localhost', '127.0.0.1'].includes(location.hostname) ? '/classifica' : INDIRIZZO;

const CHIAVE = 'fungiatt-classifica', scelto = l => Math.floor(Math.random() * l.length);
export const nomeACaso = () => [CLASSIFICA.funghi, CLASSIFICA.caratteri, CLASSIFICA.paesi].map(scelto);
const nuova = () => ({ chiave: [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), nome: nomeACaso(), pubblico: false, tavolate: [], coda: [] });

function leggi() {
  let salvato = null;
  try { salvato = JSON.parse(localStorage.getItem(CHIAVE)); } catch { /* memoria non disponibile o rovinata */ }
  const c = { ...nuova(), ...salvato };
  c.pubblico ||= c.tavolate.length > 0; // quando in classifica si entrava solo firmando, chi era a un tavolo poteva restarne fuori
  delete c.ultima; // la sfida del giorno, che non c'è più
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
  if (!carta.proposto) salva({ nome: await nomeLibero(), proposto: true });
}
// Il server sa chi sei: hai finito una partita o ti sei seduto a un tavolo
export const partecipa = () => carta.pubblico;

// anonimo: per guardare senza dire chi si è
export async function chiedi(azione, dati = {}, { anonimo = false } = {}) {
  let r, corpo;
  try {
    r = await fetch(`${SERVER}/${azione}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(anonimo ? dati : { chiave: carta.chiave, nome: carta.nome, ...dati }), signal: AbortSignal.timeout(8000) });
    corpo = await r.json();
  } catch { throw Object.assign(new Error('La classifica non risponde. Il gioco va avanti lo stesso.'), { stato: 0 }); }
  if (!r.ok) throw Object.assign(new Error(corpo.errore ?? 'La classifica ha un problema.'), { stato: r.status });
  return corpo;
}

// Le partite finite restano in coda finché il server non le ha contate: così valgono anche se manca la rete. Le migliori partono per prime.
// Se il browser non ricorda la chiave non si manda niente: a ogni partita risulteresti una persona nuova.
export function ricorda(partita) {
  const coda = [...carta.coda, partita].sort((a, b) => b.punti - a.punti).slice(0, 20);
  if (!salva({ coda, pubblico: true })) carta.pubblico = false;
}
let inViaggio = null;
export const invia = () => inViaggio ??= manda().finally(() => { inViaggio = null; });
async function manda() {
  if (!SERVER || !partecipa() || !carta.coda.length) return;
  await proponiNome();
  const provate = new Set(), togli = quali => salva({ coda: carta.coda.filter(x => !quali(x)) });
  let errore = null;
  for (let x; x = carta.coda.find(y => !provate.has(y));) {
    provate.add(x);
    try {
      const { punti } = await chiedi('risultato', x);
      // conta solo la migliore della settimana: le altre più basse non serve mandarle
      togli(y => y === x || y.settimana === x.settimana && y.punti <= punti);
    } catch (e) {
      // senza rete o col server in affanno si riprova più tardi
      if ([0, 429].includes(e.stato) || e.stato >= 500) throw e;
      // versioni diverse: resta in coda, ma non ferma le altre. Gli altri rifiuti sono definitivi.
      if (e.stato !== 409) togli(y => y === x);
      errore = e;
    }
  }
  if (errore) throw errore;
}
