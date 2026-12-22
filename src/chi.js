// Chi sta giocando: il personaggio e il sesso scelti all'inizio. Lo leggono i disegni e i testi.
import { GIOCATORI } from './dati.js';

export const io = { tipo: Object.keys(GIOCATORI)[0], sesso: 'm' };
export const SESSI = { m: 'Maschio', f: 'Femmina' };
export function impersona({ tipo, sesso } = {}) {
  if (tipo in GIOCATORI) io.tipo = tipo;
  if (sesso in SESSI) io.sesso = sesso;
}
// Nei testi {o|a} cambia col sesso e {uno|due|tre} col personaggio, nell'ordine di GIOCATORI.
// Si comincia dai più interni, così uno può stare dentro l'altro.
const VARIANTE = /\{([^{}|]*(?:\|[^{}|]*){1,2})\}/g;
export function declina(testo, { tipo, sesso } = io) {
  for (let prima; prima !== testo;) {
    prima = testo;
    testo = testo.replace(VARIANTE, (_, v) => { const l = v.split('|'); return l.length === 2 ? l[sesso === 'f' ? 1 : 0] : l[Object.keys(GIOCATORI).indexOf(tipo)]; });
  }
  return testo;
}
