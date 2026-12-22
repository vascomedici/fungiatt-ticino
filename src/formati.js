// Numeri, ore e segnaposto nei testi
import { PARAMETRI } from './dati.js';
import { QUOTE } from './gioco.js';

export const num = x => x.toLocaleString('it-CH', { maximumFractionDigits: 1 });
export const orario = h => `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`;
// {costoGrotto} nei testi diventa il valore del parametro, le quote diventano percentuali e l'ora in cui fa chiaro un orario
export const riempi = testo => testo.replace(/\{(\w+)\}/g, (_, k) => k === 'luceDalle' ? orario(PARAMETRI[k]) : QUOTE.includes(k) ? `${num(PARAMETRI[k] * 100)}%` : num(PARAMETRI[k]));
