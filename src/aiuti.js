// I «?» accanto alle cose da spiegare. I testi stanno in AIUTI, dentro dati.js. Sul telefono non esiste il passaggio del mouse, quindi si aprono con un tocco.
import { AIUTI } from './dati.js';
import { riempi } from './formati.js';
import { declina } from './chi.js';

export const aiuto = id => `<button type="button" class="aiuto" data-aiuto="${id}" aria-label="${AIUTI[id].titolo}" aria-expanded="false">?</button>`;
// Quello che dipende dalla partita in corso si aggiunge sotto al testo: { ora: () => html }
export const dettagli = {};

let foglietto, da = null, altezza = 0;
export function chiudi(torna) {
  if (!da) return;
  foglietto.hidden = true;
  da.setAttribute('aria-expanded', 'false');
  if (torna) da.focus({ preventScroll: true });
  da = null;
}
function apri(b) {
  const { titolo, testo } = AIUTI[b.dataset.aiuto];
  if (!foglietto) { foglietto = document.createElement('aside'); foglietto.className = 'spiega'; foglietto.tabIndex = -1; document.body.append(foglietto); }
  foglietto.innerHTML = declina(`<h3>${titolo}</h3><p>${riempi(testo)}</p>${dettagli[b.dataset.aiuto]?.() ?? ''}`);
  foglietto.hidden = false;
  // sotto al «?», oppure sopra se non ci sta; sempre dentro lo schermo
  const q = b.getBoundingClientRect(), { offsetWidth: w, offsetHeight: h } = foglietto, tra = (x, max) => Math.max(8, Math.min(x, max - 8));
  foglietto.style.left = tra(q.left + q.width / 2 - w / 2, innerWidth - w) + 'px';
  foglietto.style.top = tra(q.bottom + 10 + h < innerHeight ? q.bottom + 10 : q.top - 10 - h, innerHeight - h) + 'px';
  b.setAttribute('aria-expanded', 'true');
  da = b; altezza = scrollY;
  foglietto.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('.aiuto'), prima = da;
  if (foglietto?.contains(e.target)) return;
  chiudi();
  if (b && b !== prima) apri(b);
  // il «?» sta anche dentro etichette e schede: non deve premere quello che c'è sotto
  if (b) { e.preventDefault(); e.stopPropagation(); }
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(true); });
addEventListener('scroll', () => { if (Math.abs(scrollY - altezza) > 40) chiudi(); }, { passive: true });
