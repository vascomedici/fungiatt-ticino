// Tutte le illustrazioni: SVG a campiture piatte. I colori var(--…) cambiano con l'ora (vedi stile.css).
import { VALLI, SPECIE, SEGNI, RADURA } from './dati.js';
import { proietta, TERRITORI, RESTO_CH, LAGHI } from './mappa.js';
import { io } from './chi.js';

const metti = (x, y, s, dentro, specchia) => `<g transform="translate(${x} ${y}) scale(${specchia ? -s : s} ${s})">${dentro}</g>`;

// ---- Figure. Origine ai piedi, alte circa 110 unità ----
const COPRICAPI = {
  feltro: c => `<path d="M-16-80Q2-88 24-80Q22-77 4-78Q-10-76-16-80ZM-9-82Q-6-97 6-95Q15-94 17-82Z" fill="${c}"/><path d="M-6-91Q-12-103-8-109Q-1-101-2-93Z" fill="#f2b632"/>`,
  berretto: c => `<path d="M-9-80Q-10-96 4-97Q17-96 17-83L29-80L16-78Z" fill="${c}"/><circle cx="8" cy="-88" r="2.6" fill="#f2b632"/>`,
  lampada: c => `<path d="M-9-79Q-11-97 4-98Q18-96 17-79Z" fill="${c}"/><rect x="11" y="-90" width="9" height="8" rx="2" fill="#ffe59a"/>`,
  foulard: c => `<path d="M-10-64Q-15-92 4-91Q18-90 16-76Q6-86-1-78Q-2-68 2-62Z" fill="${c}"/><path d="M-9-66L-20-58L-8-60Z" fill="${c}"/>`,
  paglia: c => `<ellipse cx="4" cy="-82" rx="24" ry="4.5" fill="${c}"/><path d="M-8-83Q-7-97 4-97Q15-97 16-83Z" fill="${c}"/><path d="M-8-86H16V-83H-8Z" fill="#c23b2e"/>`,
  coppola: c => `<path d="M-11-80Q-14-95 2-96Q18-97 19-85L30-80Q24-77 14-79L-9-78Z" fill="${c}"/><path d="M8-87L30-80Q24-77 14-79Z" fill="#3a2f27"/>`,
  capelli: c => `<path d="M-9-74Q-12-92 5-91Q17-90 15-79Q6-84 0-80Q-4-76-5-70Z" fill="${c}"/>`,
};
function persona({ giacca = '#c23b2e', ombra = '#8f2622', calze = '#33415f', testa = 'feltro', colore = '#2f6b4f', barba = '#fff6e6', gonna, gerla, bastone, mano = '', chioma, baffi, occhiali, ciabatte } = {}) {
  return `${bastone ? '<path d="M36-65L40-3" stroke="#c98f52" stroke-width="3.5" stroke-linecap="round"/>' : ''}
  ${gerla ? '<path d="M-42-60H-12V-22Q-26-16-38-22Z" fill="#c98f52"/><path d="M-41-50H-12M-40-40H-12M-39-30H-12" stroke="#7b4a22" stroke-width="2"/><path d="M-34-60Q-27-73-19-60Z" fill="#8a4f2a"/>' : ''}
  ${gonna ? `<path d="M-15-28H17L22-6H-20Z" fill="${gonna}"/>` : ciabatte ? `<path d="M-14-20H-4V-14H-14ZM3-20H13V-14H3Z" fill="#eebc93"/><path d="M-14-28H14L15-17H2L0-20L-2-17H-16Z" fill="${calze}"/>` : `<path d="M-14-26H14L15-5H3L0-18L-4-5H-16Z" fill="${calze}"/>`}
  ${ciabatte ? `<path d="M-15-15H-4V-3H-15ZM3-15H14L16-3H3Z" fill="#fff"/><path d="M-15-12H-4M3-12H14" stroke="#c23b2e" stroke-width="1.6"/><path d="M-19-3H-2V1H-19ZM1-3H20V1H1Z" fill="${ciabatte}"/><path d="M-13-6H-5L-4-2H-14ZM6-6H14L16-2H5Z" fill="${ciabatte}"/>` : '<path d="M-18-6H-2V0H-20ZM2-6H16L21 0H2Z" fill="#5a3322"/>'}
  ${chioma ? `<path d="M-2-88Q-18-88-16-68Q-15-54-19-46Q-8-44-1-54L6-82Z" fill="${chioma}"/>` : ''}
  <path d="M-18-61Q0-71 16-59L18-21H-17Z" fill="${giacca}"/><path d="M0-66Q14-65 16-59L18-21H2Z" fill="${ombra}"/>
  <path d="M6-55L36-45L34-38L4-43Z" fill="${giacca}"/><circle cx="36" cy="-42" r="4.5" fill="#eebc93"/>
  <circle cx="4" cy="-75" r="11" fill="#eebc93"/><circle cx="9" cy="-76" r="1.4" fill="#3a2118"/>
  ${barba ? `<path d="M-6-73Q4-47 15-73Q6-67-6-73Z" fill="${barba}"/>` : '<path d="M6-69Q9-67 12-69" stroke="#8a4f2a" stroke-width="1.5" fill="none"/>'}
  ${baffi ? `<path d="M3-70Q10-75 17-69Q11-66 3-70Z" fill="${baffi}"/>` : ''}${COPRICAPI[testa](colore)}${occhiali ? '<path d="M-7-78H6V-76H-7Z" fill="#26201f"/><path d="M4-80H16Q16-72 10-73Q5-73 4-80Z" fill="#26201f"/>' : ''}${mano}`;
}
const fungiatt = () => persona({ gerla: true, bastone: true }); // il simbolo del gioco, in copertina

// Chi può scegliere il giocatore: vestiti, capelli e macchina. Nomi e regole stanno in GIOCATORI, dentro dati.js.
const VESTITI = {
  ticinese: { giacca: '#c23b2e', ombra: '#8f2622', calze: '#3b5c8f', testa: 'capelli', colore: '#4a3022', barba: '' },
  frontaliere: { giacca: '#d99a26', ombra: '#ab7415', calze: '#4a4038', testa: 'coppola', colore: '#6b5a4c', barba: '' },
  svizzero: { giacca: '#2a9d8f', ombra: '#1d746a', calze: '#c8ad7f', testa: 'capelli', colore: '#e0b45c', barba: '', occhiali: true, ciabatte: '#2f4f9e' },
};
export const NOMI_GIOCATORI = Object.keys(VESTITI);
const LEI = { ticinese: { chioma: '#4a3022' }, frontaliere: { chioma: '#2f211a' }, svizzero: { chioma: '#e0b45c' } }, LUI = { frontaliere: { baffi: '#3a2118' } };
export const figuraDi = ({ tipo, sesso } = io, altro = {}) => persona({ ...VESTITI[tipo], ...(sesso === 'f' ? LEI : LUI)[tipo], gerla: true, bastone: true, ...altro });
const ruota = (x, r, cerchio) => `<circle cx="${x}" cy="${-r + 5}" r="${r}" fill="#26201f"/><circle cx="${x}" cy="${-r + 5}" r="${(r * .55).toFixed(1)}" fill="${cerchio}"/>`;
// L'Impreza: berlina da rally, con alettone, presa d'aria sul cofano e cerchi dorati a cinque razze. Il Renzo ha la stessa, ma bianca.
const razze = (x, r) => {
  const y = 5 - r, raggi = [0, 1, 2, 3, 4].map(i => { const a = (72 * i - 90) * Math.PI / 180; return `M${x} ${y}L${(x + Math.cos(a) * r * .6).toFixed(1)} ${(y + Math.sin(a) * r * .6).toFixed(1)}`; }).join('');
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#26201f"/><circle cx="${x}" cy="${y}" r="${(r * .62).toFixed(1)}" fill="#7d5a1c"/><path d="${raggi}" stroke="#e0b04a" stroke-width="3.4"/><circle cx="${x}" cy="${y}" r="${(r * .6).toFixed(1)}" fill="none" stroke="#e0b04a" stroke-width="2.2"/>`;
};
const impreza = (c = '#2b56a8', s = '#1c3a75', faro = '#fff6e6') => `<path d="M-90-45L-86-63H-79L-77-45ZM-101-70H-64L-66-62H-100Z" fill="${s}"/><path d="M-90-9Q-95-9-95-15V-38Q-95-45-88-46L-62-48L-40-66Q-37-69-31-69H6Q12-69 17-66L44-48L84-44Q93-43 94-35V-15Q94-9 89-9Z" fill="${c}"/><path d="M-95-21H94V-15Q94-9 89-9H-90Q-95-9-95-15ZM50-47L56-53H69V-45.5Z" fill="${s}"/><path d="M66-53H70V-45H66Z" fill="#26201f"/><path d="M-54-48L-36-62Q-34-64-30-64H-13V-48ZM-7-48V-64H5Q10-64 13-62L33-48Z" fill="#cfe3e6"/><path d="M-10-48V-22M36-46L32-22M-52-46L-46-32" stroke="${s}" stroke-width="2"/><path d="M-28-41H-18M11-41H21" stroke="${s}" stroke-width="3"/><path d="M27-49V-56H34Q38-52 36-48Z" fill="${s}"/><path d="M-77-10A20 20 0 0 1-37-10ZM37-10A20 20 0 0 1 77-10Z" fill="#26201f"/>${razze(-57, 17)}${razze(57, 17)}<path d="M77-42L88-40Q92-39 92-32H80Z" fill="${faro}"/><circle cx="87" cy="-17" r="3.4" fill="${faro}"/><path d="M-95-41H-85V-31H-95Z" fill="#c23b2e"/>`;
// Cerchi in lamiera bianchi, con le feritoie sul bordo
const lamiera = (x, r) => `<circle cx="${x}" cy="${5 - r}" r="${r}" fill="#26201f"/><circle cx="${x}" cy="${5 - r}" r="${(r * .7).toFixed(1)}" fill="#f6f1e4"/><circle cx="${x}" cy="${5 - r}" r="${(r * .52).toFixed(1)}" fill="none" stroke="#8d857a" stroke-width="1.8" stroke-dasharray="2.5 3.2"/><circle cx="${x}" cy="${5 - r}" r="2.2" fill="#8d857a"/>`;
const MACCHINE = {
  ticinese: impreza(),
  // la 4x4 di una volta: tetto dritto, coda tagliata, plastiche nere tutt'attorno, portapacchi e paraspruzzi
  frontaliere: `<path d="M-54-76H-16M-51-80H-19M-51-80L-54-72M-19-80L-13-72M-41-80V-73M-30-80V-73" stroke="#26201f" stroke-width="2.6" fill="none"/><path d="M-72-14V-50L-52-71Q-50-73-46-73H6Q10-73 12-70L30-48L68-39Q72-38 72-34V-14Z" fill="#a5364c"/><path d="M-72-50L-52-71Q-50-73-46-73L-60-49V-31H-72Z" fill="#7c2639"/><path d="M-57-50L-47-68Q-46-69-44-69H-20V-47H-55ZM-17-47V-69H5Q8-69 9-67L23-47Z" fill="#26201f"/><path d="M-53-51L-45-65.5H-23V-50H-53ZM-14-50V-65.5H4L15-50Z" fill="#cfe3e6"/><path d="M17-53H25Q27-50 26-45H18Z" fill="#26201f"/><path d="M-18.5-47V-31M29-47L27-31" stroke="#7c2639" stroke-width="1.8"/><path d="M-15-41H-9" stroke="#26201f" stroke-width="3"/><path d="M-76-32H-60V-30H58V-28H76V-13Q76-10 72-10H-72Q-76-10-76-14Z" fill="#393539"/><path d="M-33-24H32V-13H-33Z" fill="#a5364c"/><path d="M-7-15.5V-21.5L-11-17.5H-5.5M-2-19.5L2-15.5M2-19.5L-2-15.5M10-15.5V-21.5L6-17.5H11.5" stroke="#fff6e6" stroke-width="1.5" fill="none"/><path d="M-72-46H-67V-33H-72Z" fill="#c23b2e"/><path d="M-72-41H-67V-37H-72Z" fill="#f2a02c"/><path d="M66-37H72V-28H66Z" fill="#fff6e6"/><circle cx="37" cy="-35" r="2" fill="#f2a02c"/><path d="M-70-10H-66L-68 1H-72ZM28-10H32L29 1H25Z" fill="#26201f"/>${lamiera(-49.5, 14)}${lamiera(48.5, 14)}`,
  // il macchinone: fuoristrada squadrato, ruota di scorta dietro, portapacchi, presa d'aria alta e paraurti
  svizzero: `<path d="M-127-90Q-127-94-122-94H-111V-46H-122Q-127-46-127-50Z" fill="#26201f"/><path d="M-112-24V-128Q-112-134-106-134H34Q40-134 42-129L58-86H110Q117-86 117-79V-24Z" fill="#59636e"/><path d="M-114-40H120V-20H-114Z" fill="#363e46"/><path d="M-102-88V-124H-60V-88ZM-52-88V-124H-10V-88ZM-2-88V-124H32L45-88Z" fill="#cfe3e6"/><path d="M-112-80H116" stroke="#e8e6df" stroke-width="3"/><path d="M-100-144H34M-94-144V-134M-32-144V-134M28-144V-134" stroke="#26201f" stroke-width="4"/><path d="M62-84V-128H70" stroke="#26201f" stroke-width="6" fill="none"/><path d="M118-76H126V-26" stroke="#26201f" stroke-width="5" fill="none"/>${ruota(-68, 27, '#e8e6df')}${ruota(72, 27, '#e8e6df')}<path d="M105-74H117V-57H105Z" fill="#fff6e6"/><path d="M-112-74H-104V-54H-112Z" fill="#c23b2e"/>`,
};
export const macchinaDi = ({ tipo } = io) => MACCHINE[tipo];
// Le scene si preparano una volta sola: al posto del giocatore e della sua macchina c'è un segnaposto
const TU = '<!--tu-->', TUA = '<!--auto-->', TU_LEGGERO = '<!--tu-leggero-->', DIVANO = '<!--divano-->', CORSIA = '<!--corsia-->';
const conTe = (disegno, chi) => {
  const lei = chi.sesso === 'f', v = VESTITI[chi.tipo], capelli = lei ? LEI[chi.tipo].chioma : v.testa === 'capelli' ? v.colore : LUI[chi.tipo].baffi;
  return disegno.replaceAll(TU, figuraDi(chi)).replace(TU_LEGGERO, figuraDi(chi, { gerla: false, bastone: false })).replaceAll(TUA, macchinaDi(chi))
    // steso sul divano, coi piedi di fuori
    .replace(DIVANO, `<path d="M-52-40Q-54-54-39-52Q-30-51-29-42Q-38-49-46-44Q-48-38-${lei ? '44-26L-54-26' : '50-34'}Z" fill="${capelli}"/><path d="M-30-40Q0-52 40-36L58-34V-24H-30Z" fill="${v.giacca}"/><path d="M56-38H68V-24H56Z" fill="${v.ciabatte ? '#fff' : '#5a3322'}"/>`)
    // a letto in ospedale
    .replace(CORSIA, `<path d="M168 ${lei ? '236' : '208'}Q164 176 196 178Q228 176 224 ${lei ? '236L214 236' : '208'}Q222 192 196 194Q176 192 ${lei ? '178 236' : '168 208'}Z" fill="${capelli}"/><path d="M187 222Q196 216 205 222" stroke="#3a2118" stroke-width="2.5" fill="none"/>`);
};

export const porcino = (cappello = '#a4552b', scuro = '#74351c', luce = '#e39a5c', punti = '') =>
  `<path d="M-26-78Q-38-22-42-2Q0 12 44-2Q36-24 26-78Z" fill="#f4e4c4"/><path d="M2-76H26Q36-24 44-2Q24 6 4 6Q14-34 2-76Z" fill="#d3b58c"/>
  <path d="M-78-78C-78-126-42-150 0-150C42-150 78-124 78-78C78-66-78-66-78-78Z" fill="${cappello}"/><path d="M14-149C52-142 78-118 78-78C78-73 62-70 40-69Q56-112 14-149Z" fill="${scuro}"/><path d="M-58-104Q-46-132-12-138Q-36-122-44-100Z" fill="${luce}"/>${punti}`;
const dubbio = () => porcino('#7d6a9c', '#574777', '#b3a2cf', '<g fill="#f3e6cf"><circle cx="-30" cy="-92" r="7"/><circle cx="4" cy="-118" r="8"/><circle cx="36" cy="-94" r="6"/><circle cx="0" cy="-84" r="5"/></g><path d="M-15-52Q-10-60-5-52M12-52Q17-60 22-52M-8-32Q4-42 16-32" stroke="#4a2338" stroke-width="3" fill="none" stroke-linecap="round"/>');

const pino = (x, y, h, f = 'var(--gr)') => `<path d="M${x - h * .27} ${y}L${x} ${y - h}L${x + h * .27} ${y}Z" fill="${f}"/>`;
const bilancia = '<path d="M36-42V-36M36-20V-15" stroke="#33415f" stroke-width="2"/><circle cx="36" cy="-28" r="9" fill="#f3e6cf" stroke="#33415f" stroke-width="2.5"/><path d="M36-28L40-33" stroke="#c23b2e" stroke-width="2"/>' + metti(36, -1, .1, porcino());

const cinghiale = `<path d="M-58-16L-54 0H-44L-40-14ZM30-16L34 0H44L46-16Z" fill="#33231f"/><path d="M-66-34Q-60-68-14-70Q26-72 44-52L78-30Q80-22 72-20L44-14Q-10-4-56-12Q-68-20-66-34Z" fill="#5b4038"/><path d="M-60-50Q-30-84 30-66L38-58Q-10-72-60-50Z" fill="#33231f"/><path d="M22-64L30-80L40-60Z" fill="#33231f"/><circle cx="50" cy="-40" r="2.6" fill="#f2b632"/><path d="M62-24Q68-34 72-36Q72-26 68-21Z" fill="#fff6e6"/><path d="M-66-36Q-80-44-74-54" stroke="#33231f" stroke-width="4" fill="none"/>`;
const capra = `<path d="M-26-22V0H-19V-20ZM14-22V0H21V-22ZM-14-20V0H-8V-20ZM4-20V0H10V-20Z" fill="#c9ad8f"/><path d="M-32-44Q0-54 22-44L24-22Q-4-14-32-22Z" fill="#fff6e6"/><path d="M14-44L26-66L46-58L48-50L32-46L26-32Z" fill="#fff6e6"/><path d="M28-66Q22-84 10-84Q22-78 24-64ZM34-66Q32-82 22-90Q32-86 40-64Z" fill="#7b4a22"/><path d="M38-50L40-36L32-48Z" fill="#c9ad8f"/><circle cx="36" cy="-58" r="2" fill="#3a2118"/><path d="M-32-42L-42-50L-32-34Z" fill="#fff6e6"/>`;
const auto = (c = '#f2b632', s = '#c98a1c') => `<path d="M-92-18Q-94-40-70-42L-46-68Q-40-74-30-74H20Q30-74 36-66L54-42Q88-40 90-18Z" fill="${c}"/><path d="M-92-22H90L88-12H-90Z" fill="${s}"/><path d="M-58-44L-40-64H-12V-44ZM-4-44V-64H20L38-44Z" fill="#cfe3e6"/><circle cx="-54" cy="-10" r="16" fill="#26201f"/><circle cx="-54" cy="-10" r="6" fill="#d3b58c"/><circle cx="52" cy="-10" r="16" fill="#26201f"/><circle cx="52" cy="-10" r="6" fill="#d3b58c"/><path d="M82-34H90V-24H84Z" fill="#fff6e6"/>`;
const tavolo = (sopra = '') => `<path d="M-90-52H90V-42H-90ZM-80-42H-70V0H-80ZM70-42H80V0H70Z" fill="#7b4a22"/>${sopra}`;
const boccalino = '<path d="M-9-24H9L11-4Q0 2-11-4Z" fill="#f3e6cf"/><path d="M11-20Q22-18 12-7" stroke="#f3e6cf" stroke-width="3.5" fill="none"/><path d="M-10-15H10V-11H-10Z" fill="#c23b2e"/>';
const raggio = '<path class="torcia" d="M16-86L250-130V-20Z" fill="#ffe59a"/>';

// ---- Sfondi 680×360, terreno a y≈318 ----
const cielo = `<rect y="-600" width="2400" x="-860" height="960" fill="var(--sky)"/><g class="sole"><circle cx="400" cy="150" r="130" fill="var(--ray)" opacity=".35"/><circle cx="400" cy="150" r="84" fill="var(--ray)" opacity=".6"/><circle cx="400" cy="150" r="40" fill="var(--sun)"/></g>`;
const terreno = '<g data-p="18"><path d="M-900 306Q-300 280-30 304Q120 276 260 302T520 304T710 290Q1100 270 1600 306V460H-900Z" fill="var(--gr)"/></g>';
const nebbia = '<g class="nebbia" fill="#fff" opacity=".28"><rect x="60" y="222" width="230" height="9" rx="4.5"/><rect x="120" y="235" width="260" height="7" rx="3.5"/><rect x="430" y="227" width="190" height="8" rx="4"/></g>';
const PUNTINI = '<defs><pattern id="retino" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".16"/></pattern></defs>';
const valle = `<g data-p="4"><path d="M-900 200L-700 120L-560 190L-400 90L-220 190L-20 218L70 154L130 190L220 112L300 184L370 146L450 200L540 124L620 180L760 110L900 190L1080 90L1260 200L1600 140V400H-900Z" fill="var(--m1)"/><path d="M220 112L300 184L370 146L450 200L540 124L620 180L700 145V240H640L585 196L540 124L552 186L500 236H430L385 188L370 146L372 196L330 236H290L240 174Z" fill="var(--m2)" opacity=".35"/><path d="M220 112L200 133L214 131L222 141L232 131L243 133ZM540 124L518 145L533 141L542 151L550 141L562 143Z" fill="#fff" opacity=".85"/></g>
<g data-p="8"><path id="colli" d="M-900 170L-300 190L-20 184L60 196L140 232L230 204L300 244H-900ZM1600 160L900 170L700 174L610 194L520 226L440 244H1600Z" fill="var(--m2)"/><path d="M-900 170L-300 190L-20 184L60 196L140 232L230 204L300 244H-900ZM1600 160L900 170L700 174L610 194L520 226L440 244H1600Z" fill="url(#retino)"/></g>
<rect x="-900" y="240" width="2500" height="50" fill="var(--lake)"/><path d="M340 250H460M365 258H440M310 266H400M420 268H480" stroke="var(--sun)" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>${nebbia}
<g data-p="12"><path d="M-900 250Q-300 230-20 252Q90 232 190 264T420 278T700 262Q1100 240 1600 262V400H-900Z" fill="var(--m3)"/>
<path d="M322 270V206L333 190L344 206V270Z" fill="#f3e6cf"/><path d="M333 190L344 206V270H333Z" fill="#c9ad8f"/><path d="M318 207L333 184L348 207Z" fill="#a8452f"/><path d="M328 214H332V226H328ZM335 214H339V226H335ZM328 234H332V244H328ZM335 234H339V244H335Z" fill="var(--finestre)"/><path d="M344 248L362 236L380 248V272H344Z" fill="#e4cfb0"/><path d="M340 250L362 232L384 250Z" fill="#a8452f"/>
${pino(24, 290, 66)}${pino(62, 284, 78)}${pino(96, 288, 54)}${pino(612, 286, 52)}${pino(648, 288, 74)}</g>`;
const bosco = `<g data-p="4"><path d="M-900 190L-300 150L0 190L160 130L330 190L500 120L700 180L1000 130L1600 190V400H-900Z" fill="var(--m1)"/></g>
<g data-p="8">${[20, 74, 122, 178, 236, 288, 350, 402, 458, 520, 566, 624, 668].map((x, i) => pino(x, 280, 120 + (i * 37) % 50, 'var(--m2)')).join('')}<rect x="-10" y="60" width="700" height="230" fill="url(#retino)"/></g>${nebbia}
<g data-p="12"><path d="M-900 270Q-100 240 160 268T700 262L1600 270V400H-900Z" fill="var(--m3)"/>${[46, 150, 560, 640].map((x, i) => pino(x, 296, 150 + (i * 53) % 60, 'var(--m3)')).join('')}</g>
<g data-p="22"><path d="M-14 330Q4 180-6-20H42Q36 180 60 330ZM668 330Q650 200 656-20H700V330Z" fill="var(--gr)"/><path d="M30 120Q70 100 96 60L100 68Q78 116 38 140Z" fill="var(--gr)"/></g>`;

// ---- Una scena per affiche ----
const F = (x = 190, s = 1.45) => metti(x, 322, s, TU);
const funghetti = (x, n = 3) => Array.from({ length: n }, (_, i) => metti(x + i * 34 - (i % 2) * 6, 326 + (i % 2) * 6, .2 + (i % 3) * .06, porcino())).join('');
const guardia = (c, s, b) => persona({ giacca: c, ombra: s, calze: '#2c2c40', testa: 'berretto', colore: b, barba: '', mano: bilancia });
// Stesso posto, persona diversa: chi c’è lo decide il testo
const grotto = chi => [valle, '<path d="M40 150H640V164H40Z" fill="#7b4a22"/><path d="M60 160V324H72V160ZM608 160V324H620V160Z" fill="#7b4a22"/><g fill="var(--m2)">' + Array.from({ length: 13 }, (_, i) => `<circle cx="${50 + i * 48}" cy="${146 + (i % 3) * 7}" r="26"/>`).join('') + '</g><g fill="#6b3a6e">' + [150, 290, 470, 560].map(x => `<circle cx="${x}" cy="184" r="6"/><circle cx="${x + 9}" cy="184" r="6"/><circle cx="${x + 4}" cy="193" r="6"/><circle cx="${x + 4}" cy="202" r="5"/>`).join('') + '</g>' + metti(200, 322, 1.4, TU_LEGGERO) + metti(500, 322, 1.4, chi, true) + metti(350, 326, 1.35, tavolo(metti(-34, -52, 1, boccalino) + metti(10, -52, 1, boccalino) + metti(48, -52, 1, boccalino)))];
const mercato = chi => [valle, metti(420, 326, 1.9, tavolo(metti(-58, -52, .22, porcino()) + metti(-26, -52, .28, porcino()) + metti(8, -52, .2, porcino()) + '<path d="M36-52V-78H78V-52Z" fill="#fff6e6"/><path d="M44-70H70M44-62H62" stroke="#c23b2e" stroke-width="3"/>')) + metti(570, 322, 1.5, chi, true) + F(130, 1.3)];
const PIERINA = { giacca: '#3f7a8c', ombra: '#2b5866', gonna: '#33415f', testa: 'foulard', colore: '#c23b2e', barba: '' };
const SCENE = {
  copertina: [valle, metti(200, 324, 1.25, raggio + fungiatt()) + metti(452, 332, .98, porcino())],
  manifesto: [valle, metti(420, 328, 1.25, TUA) + metti(192, 332, 1.75, TU)],
  home: [valle, metti(200, 324, 1.25, raggio + TU) + metti(452, 332, .98, porcino())],
  frontaliere: [bosco, F(150, 1.3) + metti(430, 324, 1.5, raggio + persona({ giacca: '#2f5fa8', ombra: '#1f4379', testa: 'lampada', colore: '#f2b632', barba: '#3a2118', gerla: true }))],
  zurighese: [valle, F(150, 1.3) + metti(470, 322, 1.6, persona({ giacca: '#4aa3c7', ombra: '#2f7d9e', calze: '#b8a07a', testa: 'capelli', colore: '#e0b45c', barba: '', mano: '<path d="M24-60L52-66V-32L24-26Z" fill="#fff6e6"/><path d="M30-56L44-40M46-60L34-36" stroke="#c23b2e" stroke-width="2"/><path d="M-34-66H-14V-30H-34Z" fill="#c23b2e"/>' }), true)],
  cinghiale: [bosco, F(140, 1.3) + funghetti(500, 4) + metti(410, 324, 1.7, cinghiale)],
  cacciatore: [bosco, F(160, 1.2) + metti(480, 322, 1.6, persona({ giacca: '#5d6b3a', ombra: '#424d28', calze: '#4a3a2a', testa: 'feltro', colore: '#4a3a2a', barba: '#7b4a22', mano: '<path d="M-26-30L22-104" stroke="#3a2118" stroke-width="5" stroke-linecap="round"/>' }), true)],
  fosso: [bosco, F(150, 1.3) + `<path d="M300 318Q440 380 620 312V400H300Z" fill="var(--m3)"/><g transform="rotate(-16 460 320)">${metti(460, 326, 1.35, TUA)}</g>`],
  vicino: [valle, metti(520, 312, .95, impreza('#fff6e6', '#b9b1a2', '#f6cf6a'), true) + F(160, 1.35) + metti(400, 324, 1.35, persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '' }))],
  temporale: [bosco, '<path d="M-60 0H760V74Q640 112 540 84Q430 124 330 88Q210 126 120 86Q30 110-60 78Z" fill="#33415f"/><path d="M452 84L410 178H440L408 268L492 156H458L486 84Z" fill="#f2b632"/><g class="pioggia" stroke="#cfe3e6" stroke-width="2.5" stroke-linecap="round">' + Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 71) % 690} ${100 + (i * 47) % 180}l-8 24"/>`).join('') + '</g>' + F(230, 1.45)],
  capre: [valle, F(130, 1.3) + metti(330, 326, 1.2, capra) + metti(440, 318, 1, capra) + metti(560, 330, 1.45, capra, true)],
  sbarra: [bosco, F(150, 1.4) + '<rect x="300" y="206" width="14" height="118" fill="#f3e6cf"/><g transform="rotate(-3 307 232)"><rect x="296" y="222" width="350" height="16" fill="#fff6e6"/><path d="M330 222h34l-10 16h-34zM400 222h34l-10 16h-34zM470 222h34l-10 16h-34zM540 222h34l-10 16h-34zM610 222h34l-10 16h-34z" fill="#c23b2e"/></g><circle cx="470" cy="172" r="32" fill="#fff6e6" stroke="#c23b2e" stroke-width="9"/>'],
  pierina: [valle, F(150, 1.3) + metti(470, 324, 1.35, persona({ ...PIERINA, mano: `<path d="M22-40H52L48-6H26Z" fill="#f08a24"/>${metti(30, -36, .1, porcino())}${metti(42, -36, .13, porcino())}` }))],
  influencer: [bosco, F(140, 1.3) + metti(490, 322, 1.5, persona({ giacca: '#f3e6cf', ombra: '#d3b58c', calze: '#d9c7a3', testa: 'paglia', colore: '#e8c878', barba: '', mano: '<path d="M36-44L62-66" stroke="#26201f" stroke-width="3"/><rect x="56" y="-80" width="11" height="20" rx="2" fill="#26201f"/>' }), true)],
  ribaltone: [valle, metti(200, 316, 1.05, TUA) + F(330, 1.2) + metti(530, 322, 1.5, persona({ giacca: '#6d7a5a', ombra: '#4f5a40', calze: '#5a4a3a', testa: 'berretto', colore: '#5a4a3a', barba: '#d9d4c8', bastone: true }), true)],
  dogana: [valle, '<path d="M420 324V196H610V324Z" fill="#f3e6cf"/><path d="M402 198L515 160L628 198Z" fill="#a8452f"/><rect x="446" y="226" width="56" height="44" fill="var(--m3)"/><rect x="540" y="236" width="42" height="88" fill="#7b4a22"/>' + metti(210, 324, 1.3, TUA) + metti(390, 324, 1.35, persona({ giacca: '#5a6f8c', ombra: '#40516b', calze: '#40516b', testa: 'berretto', colore: '#40516b', barba: '' }), true)],
  bilux: [bosco, metti(150, 322, 1.2, TUA) + metti(520, 322, 1.35, '<path d="M88-36L330-92V-2L88-24Z" fill="#fff0b8" opacity=".75"/>' + auto('#4aa3c7', '#2f7d9e') + '<circle cx="86" cy="-31" r="8" fill="#fffbe6"/>', true) + '<g stroke="#f2b632" stroke-width="6" stroke-linecap="round"><path d="M392 232L372 212M414 220V192M436 232L456 212"/></g>'],
  rolladen: [valle, '<path d="M360 96H640V324H360Z" fill="#f0c9a0"/><path d="M500 96H640V324H500Z" fill="#e3b385"/><path d="M340 100L500 40L660 100Z" fill="#a8452f"/><rect x="560" y="236" width="50" height="88" fill="#7b4a22"/><rect x="396" y="124" width="112" height="96" fill="#26201f"/><circle cx="436" cy="203" r="8" fill="#fff6e6"/><circle cx="464" cy="203" r="8" fill="#fff6e6"/><circle cx="433" cy="204" r="3.5" fill="#26201f"/><circle cx="461" cy="204" r="3.5" fill="#26201f"/><path d="M392 120H512V190H392Z" fill="#4f8a7b"/><path d="M392 134H512M392 148H512M392 162H512M392 176H512" stroke="#2b5f55" stroke-width="3"/><path d="M388 220H516V230H388Z" fill="#fff6e6"/><g fill="#c23b2e"><circle cx="404" cy="216" r="7"/><circle cx="420" cy="214" r="7"/><circle cx="492" cy="215" r="7"/></g>' + F(170, 1.4)],
  mercato: mercato(persona({ giacca: '#fff6e6', ombra: '#d9d4c8', calze: '#33415f', testa: 'capelli', colore: '#3a2118', barba: '#3a2118' })),
  riale: [bosco, '<path d="M300 250Q380 280 330 304T430 360H620Q500 320 520 296T400 250Z" fill="#5fa6ad"/><path d="M352 262Q420 284 392 304M430 318Q470 334 520 346M420 290Q450 296 470 306" stroke="#cfe3e6" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#6d7a86"><ellipse cx="318" cy="318" rx="26" ry="13"/><ellipse cx="560" cy="326" rx="32" ry="15"/><ellipse cx="468" cy="282" rx="16" ry="8"/></g>' + F(150, 1.3)],
  radura: [valle, '<path d="M-60 318Q200 286 380 304T760 300V380H-60Z" fill="#7fa35a"/><g stroke="#4f7a3a" stroke-width="3" stroke-linecap="round">' + Array.from({ length: 22 }, (_, i) => `<path d="M${20 + i * 31} ${322 + (i * 7) % 18}l-4-14M${24 + i * 31} ${322 + (i * 7) % 18}l4-12"/>`).join('') + '</g><g fill="#fff6e6">' + [70, 260, 352, 470, 610].map((x, i) => `<circle cx="${x}" cy="${318 + (i % 3) * 9}" r="5"/>`).join('') + '</g>' + F(150, 1.3)],
  nord: [bosco, '<path d="M250 380L520 150L760 210V380Z" fill="var(--m3)"/><path d="M520 150L760 210V380H600Z" fill="var(--gr)" opacity=".5"/>' + [330, 410, 500, 590, 660].map((x, i) => pino(x, 330 - i * 12, 110 + (i * 31) % 50)).join('') + F(150, 1.3)],
  castagno: [bosco, '<path d="M400 330Q430 240 404 150L470 120L540 156Q512 240 552 330Z" fill="#6b4a32"/><path d="M476 122L540 156Q512 240 552 330H494Q500 220 476 122Z" fill="#4f3524"/><path d="M456 330Q450 262 478 250Q506 262 500 330Z" fill="#2c2018"/><g fill="#c98a2c"><circle cx="390" cy="112" r="56"/><circle cx="470" cy="72" r="70"/><circle cx="556" cy="112" r="58"/></g><g fill="#a56c1d"><circle cx="522" cy="132" r="42"/><circle cx="586" cy="136" r="34"/></g>' + F(160, 1.3)],
  felci: [bosco, F(230, 1.3) + '<g fill="none" stroke="#4f8a4a" stroke-width="9" stroke-linecap="round">' + [40, 130, 330, 420, 510, 610].map((x, i) => `<path d="M${x} 346Q${x - 30} ${290 - i % 2 * 14} ${x - 62} ${286}M${x} 346Q${x + 4} ${276 - i % 3 * 10} ${x - 8} ${252 - i % 3 * 10}M${x} 346Q${x + 32} ${292 - i % 2 * 12} ${x + 62} ${290}"/>`).join('') + '</g>'],
  pietraia: [valle, '<g fill="#8b929a"><path d="M280 334L330 262L400 256L436 334Z"/><path d="M420 336L470 220L560 214L610 336Z"/><path d="M590 336L628 272L690 266L730 336Z"/></g><g fill="#646c75"><path d="M400 256L436 334H372Z"/><path d="M560 214L610 336H520Z"/><path d="M690 266L730 336H662Z"/></g><g fill="#a9b0b7"><ellipse cx="300" cy="338" rx="34" ry="12"/><ellipse cx="450" cy="342" rx="42" ry="13"/></g>' + F(150, 1.3)],
  carmela: [bosco, F(150, 1.3) + metti(470, 324, 1.5, persona({ giacca: '#8a5a8f', ombra: '#66406b', gonna: '#33415f', testa: 'foulard', colore: '#f2b632', barba: '', mano: '<path d="M12-82H34V-72H12Z" fill="#26201f"/><path d="M32-85H39V-69H32Z" fill="#26201f"/>' }), true)],
  duello: [bosco, F(150, 1.35) + metti(330, 332, .8, porcino()) + metti(520, 324, 1.4, persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '' }), true)],
  mappa: [valle, F(150, 1.3) + metti(470, 324, 1.5, persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '', mano: '<path d="M20-66L64-72V-30L20-24Z" fill="#fff6e6"/><path d="M28-54L40-44M40-54L28-44M48-60L56-52M56-60L48-52" stroke="#c23b2e" stroke-width="3"/>' }), true)],
  riposo: [valle, metti(340, 330, 1.7, '<path d="M-70-46Q-70-62-54-62H54Q70-62 70-46V-10H-70Z" fill="#2f6b4f"/><path d="M-78-40H-58V-4H-78ZM58-40H78V-4H58Z" fill="#234f3a"/><path d="M-58-28H58V-8H-58Z" fill="#3d8263"/><path d="M-70-4H-62V2H-70ZM62-4H70V2H62Z" fill="#5a3322"/><circle cx="-40" cy="-40" r="11" fill="#eebc93"/>' + DIVANO) + '<g fill="var(--ink)" font-family="Josefin Sans, sans-serif" font-weight="700"><text x="290" y="200" font-size="34">z</text><text x="318" y="172" font-size="44">z</text></g>'],
  visita: [valle, '<path d="M400 140H620V324H400Z" fill="#f3e6cf"/><path d="M380 144L510 74L640 144Z" fill="#a8452f"/><rect x="480" y="226" width="58" height="98" fill="#7b4a22"/><rect x="424" y="178" width="42" height="40" fill="#cfe3e6"/><rect x="556" y="178" width="42" height="40" fill="#cfe3e6"/>' + F(220, 1.35) + metti(330, 330, .3, porcino())],
  controlloCH: [bosco, F(150, 1.3) + metti(470, 322, 1.75, guardia('#4f6b45', '#374d30', '#374d30'), true)],
  controlloIT: [valle, F(130, 1.25) + metti(420, 322, 1.6, guardia('#33415f', '#232e47', '#232e47'), true) + metti(560, 322, 1.6, persona({ giacca: '#33415f', ombra: '#232e47', calze: '#232e47', testa: 'berretto', colore: '#232e47', barba: '#3a2118' }), true)],
  raccolto: [bosco, F(150, 1.3) + metti(400, 330, 1, porcino()) + metti(540, 334, .66, porcino()) + metti(300, 334, .4, porcino())],
  dubbi: [bosco, F(150, 1.3) + metti(370, 332, .62, porcino()) + metti(510, 332, .98, dubbio())],
  niente: [bosco, F(250, 1.5) + metti(470, 330, .16, porcino())],
  controllo: [valle, metti(300, 322, 1.6, persona({ giacca: '#fff6e6', ombra: '#d9d4c8', testa: 'capelli', colore: '#8c8478', barba: '' })) + metti(430, 326, 1.4, tavolo(metti(-56, -52, .3, porcino()) + metti(-8, -52, .34, dubbio()) + metti(46, -52, .26, porcino()))) + F(130, 1.25)],
  risotto: [valle, metti(340, 330, 2, tavolo('<path d="M-46-60H46Q34-50 0-50Q-34-50-46-60Z" fill="#fff6e6"/><path d="M-36-60Q0-84 36-60Z" fill="#f2c94c"/>' + metti(-10, -62, .1, porcino()) + metti(10, -62, .11, dubbio()))) + '<g class="nebbia" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"><path d="M320 150q-14-18 0-36t0-36M360 150q-14-18 0-36t0-36"/></g>'],
  grotto: grotto(persona({ giacca: '#3f7a8c', ombra: '#2b5866', testa: 'capelli', colore: '#d9d4c8', barba: '#d9d4c8' })),
  sopralluogo: [valle, metti(290, 322, 1.7, TU_LEGGERO + '<path d="M12-82H34V-72H12Z" fill="#26201f"/><path d="M32-85H39V-69H32Z" fill="#26201f"/>')],
  grottoPierina: grotto(persona(PIERINA)),
  mercatoSignora: mercato(persona({ giacca: '#fff6e6', ombra: '#d9d4c8', gonna: '#5a4a3a', testa: 'capelli', colore: '#8c8478', chioma: '#8c8478', barba: '' })),
  ospedale: [valle, '<rect x="-20" y="0" width="720" height="380" fill="#cfe3e6"/><rect x="430" y="50" width="150" height="110" fill="var(--sky)"/><path d="M430 160L480 100L520 140L550 112L580 160Z" fill="var(--m2)"/><path d="M505 50V160M430 105H580" stroke="#fff6e6" stroke-width="6"/><path d="M110 320V180H122V250H560V320H548V290H122V320Z" fill="#8c9ba6"/><path d="M122 236H556V270H122Z" fill="#fff6e6"/><path d="M230 236Q380 180 552 230V262H230Z" fill="#c23b2e"/><path d="M126 206H214Q222 240 206 240H126Z" fill="#fff"/><circle cx="196" cy="208" r="26" fill="#b9d08a"/>' + CORSIA + '<path d="M186 196l8 8m0-8l-8 8M202 196l8 8m0-8l-8 8" stroke="#3a2118" stroke-width="2.5"/>' + metti(330, 200, .3, dubbio())],
  finale: [valle, metti(330, 330, 1.05, porcino()) + metti(170, 324, 1.4, TU) + metti(470, 332, .6, porcino()) + metti(560, 330, .8, capra, true)],
};
// Chi fa le domande del quiz, a grandezza di chi ti sta davanti
const GENTE = {
  renzo: persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '' }),
  carmela: persona({ giacca: '#8a5a8f', ombra: '#66406b', gonna: '#33415f', testa: 'foulard', colore: '#f2b632', barba: '', mano: '<path d="M26-52H48V-24H26Z" fill="#c23b2e"/><path d="M30-46H44M30-40H44M30-34H40" stroke="#fff6e6" stroke-width="2"/>' }),
  pierina: persona({ ...PIERINA, mano: `<path d="M22-40H52L48-6H26Z" fill="#f08a24"/>${metti(30, -36, .1, porcino())}${metti(42, -36, .13, porcino())}` }),
  fausto: guardia('#4f6b45', '#374d30', '#374d30'),
};
const domanda = '<path d="M-54-46Q-54-62-38-62H38Q54-62 54-46V-14Q54 2 38 2H34L62 26L10 2H-38Q-54 2-54-14Z" fill="#fff6e6"/><path d="M-13-38Q-12-50 1-50Q15-50 15-38Q15-30 7-26Q1-23 1-17" stroke="#c23b2e" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="1" cy="-7" r="4.6" fill="#c23b2e"/>';
for (const [chi, figura] of Object.entries(GENTE)) SCENE['chiede_' + chi] = [valle, F(200, 1.3) + metti(462, 324, 1.65, figura, true) + `<g class="chiede">${metti(338, 172, 1, domanda)}</g>`];
Object.assign(SCENE, {
  colonna: [valle, '<path d="M-900 330H1600V460H-900Z" fill="#4c5761"/><path d="M-60 352H740" stroke="#fff6e6" stroke-width="4" stroke-dasharray="34 26"/>' + metti(60, 334, 1, auto('#3a7f9c', '#2b5f75')) + metti(270, 334, 1, TUA) + metti(500, 334, 1.05, auto('#7b5aa6', '#5a3f7d')) + metti(712, 334, 1, auto('#f2b632', '#c98a1c')) + metti(394, 326, 1.15, GENTE.renzo, true)],
  postale: [bosco, '<path d="M-900 332H1600V460H-900Z" fill="#6d7a86"/>' + metti(150, 334, .95, TUA) + '<path d="M286 178Q286 160 304 160H640Q656 160 656 178V312H286Z" fill="#f2b632"/><path d="M286 276H656V312H286Z" fill="#c98a1c"/><path d="M286 184H318V252H286ZM332 184H396V240H332ZM408 184H472V240H408ZM484 184H548V240H484ZM560 184H624V240H560Z" fill="#cfe3e6"/><path d="M286 262H656" stroke="#c23b2e" stroke-width="7"/><g fill="#eebc93"><circle cx="364" cy="222" r="12"/><circle cx="440" cy="222" r="12"/><circle cx="516" cy="222" r="12"/></g><path d="M350 222Q346 204 364 205Q382 204 378 222Q364 210 350 222Z" fill="#f2b632"/><path d="M426 222Q422 204 440 205Q458 204 454 222Q440 210 426 222Z" fill="#c23b2e"/><path d="M502 220Q500 204 516 205Q532 204 530 220Q516 212 502 220Z" fill="#5b4038"/><g fill="#26201f"><circle cx="350" cy="314" r="24"/><circle cx="586" cy="314" r="24"/></g><g fill="#d3b58c"><circle cx="350" cy="314" r="9"/><circle cx="586" cy="314" r="9"/></g><circle cx="292" cy="290" r="8" fill="#fff6e6"/>'],
  assemblea: [valle, '<rect x="-900" y="-20" width="2500" height="420" fill="#e4cfb0"/><path d="M-900 300H1600V460H-900Z" fill="#a87238"/><path d="M250 60H430V150H250Z" fill="var(--sky)"/><path d="M250 150L300 100L340 130L380 90L430 150Z" fill="var(--m2)"/><path d="M340 60V150M250 105H430" stroke="#fff6e6" stroke-width="7"/><path d="M250 60H430V150H250Z" fill="none" stroke="#7b4a22" stroke-width="7"/>' + F(206, 1.35) + metti(322, 326, 1.25, GENTE.carmela, true) + metti(478, 326, 1.35, persona({ giacca: '#33415f', ombra: '#232e47', testa: 'capelli', colore: '#d9d4c8', barba: '#d9d4c8' }), true) + metti(446, 332, .95, tavolo('<path d="M-40-58H-6V-52H-40Z" fill="#fff6e6"/><path d="M20-66Q20-78 34-78Q48-78 48-66L52-54H16Z" fill="#d9a441"/>'))],
  radio: [valle, metti(222, 328, 1, TUA) + metti(424, 328, 1.25, '<rect x="-70" y="-92" width="140" height="92" rx="12" fill="#7b4a22"/><rect x="-60" y="-82" width="120" height="72" rx="6" fill="#f3e6cf"/><circle cx="-28" cy="-46" r="25" fill="#33231f"/><circle cx="-28" cy="-46" r="11" fill="#d9a441"/><rect x="8" y="-72" width="42" height="18" fill="#cfe3e6"/><path d="M34-72V-54" stroke="#c23b2e" stroke-width="3"/><circle cx="18" cy="-30" r="8" fill="#c23b2e"/><circle cx="40" cy="-30" r="8" fill="#c23b2e"/><path d="M50-92L74-136" stroke="#33231f" stroke-width="4" stroke-linecap="round"/>') + '<g stroke="#fff6e6" stroke-width="6" fill="none" stroke-linecap="round"><path d="M322 250q-13 20 0 40M304 238q-21 32 0 64"/></g>'],
});

// ---- Gadget: icone in un riquadro 100x100 ----
const G = {
  taccuino: '<path d="M24 8H78V92H24Z" fill="#33415f"/><path d="M30 12H74V88H30Z" fill="#fff6e6"/><path d="M36 26H68M36 38H68M36 50H68M36 62H56" stroke="#d3b58c" stroke-width="2.5"/><path d="M38 22L46 30M46 22L38 30" stroke="#b8342a" stroke-width="4" stroke-linecap="round"/><path d="M38 45L42 50L49 40" stroke="#2f6b4f" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#8b98a5"><rect x="18" y="16" width="12" height="5" rx="2.5"/><rect x="18" y="32" width="12" height="5" rx="2.5"/><rect x="18" y="48" width="12" height="5" rx="2.5"/><rect x="18" y="64" width="12" height="5" rx="2.5"/><rect x="18" y="80" width="12" height="5" rx="2.5"/></g><path d="M56 90L86 44L94 50L64 94L55 97Z" fill="#f2b632"/><path d="M86 44L90 38L98 44L94 50Z" fill="#b8342a"/>',
  libro: '<path d="M18 22Q34 14 50 24Q66 14 82 22V78Q66 70 50 80Q34 70 18 78Z" fill="#fff6e6"/><path d="M50 24Q66 14 82 22V78Q66 70 50 80Z" fill="#e3d2ae"/><path d="M14 26H18V78Q34 70 50 80Q66 70 82 78V26H86V84Q66 76 50 86Q34 76 14 84Z" fill="#b8342a"/><path d="M58 40H76M58 48H76M58 56H70" stroke="#7b4a22" stroke-width="2.5"/>' + metti(34, 62, .19, porcino()) + '<circle cx="70" cy="66" r="5" fill="#f2b632" opacity=".7"/>',
  app: '<rect x="30" y="10" width="42" height="80" rx="7" fill="#26201f"/><rect x="34" y="18" width="34" height="62" rx="2" fill="#cfe3e6"/>' + metti(51, 60, .18, porcino()) + '<path d="M38 28V22H44M58 22H64V28M38 60V66H44M58 66H64V60" stroke="#b8342a" stroke-width="3" fill="none"/><rect x="38" y="70" width="26" height="6" rx="3" fill="#2f6b4f"/>',
  bilancino: '<path d="M48 14H52V80H48Z" fill="#7b4a22"/><path d="M30 80H70V87H30Z" fill="#7b4a22"/><path d="M16 26L84 20V25L16 31Z" fill="#33415f"/><path d="M20 30L10 56H30ZM80 24L70 50H90Z" fill="none" stroke="#33415f" stroke-width="2"/><path d="M8 56H32Q30 66 20 66Q10 66 8 56ZM68 50H92Q90 60 80 60Q70 60 68 50Z" fill="#f2b632"/>' + metti(20, 56, .11, porcino()),
  lampada: '<path d="M50 44L96 22V84Z" fill="#ffe59a"/><path d="M12 44Q26 26 48 34V46Q28 42 16 56Z" fill="#33415f"/><rect x="38" y="34" width="22" height="26" rx="5" fill="#b8342a"/><circle cx="58" cy="47" r="9" fill="#fff6e6"/><circle cx="58" cy="47" r="5" fill="#f2b632"/>',
  thermos: '<rect x="34" y="28" width="32" height="60" rx="5" fill="#2f6b4f"/><path d="M50 28H61Q66 28 66 33V83Q66 88 61 88H50Z" fill="#234f3b"/><path d="M36 10H64V28H36Z" fill="#c23b2e"/><path d="M50 10H64V28H50Z" fill="#8f2622"/><rect x="39" y="58" width="22" height="25" rx="3" fill="#f3e6cf"/>' + metti(50, 81, .13, porcino()),
  nocino: '<path d="M42 10H58V32Q72 40 72 54V84Q72 90 66 90H34Q28 90 28 84V54Q28 40 42 32Z" fill="#4a3a2a"/><path d="M50 32H58Q72 40 72 54V84Q72 90 66 90H50Z" fill="#33231f"/><rect x="40" y="6" width="20" height="9" rx="2" fill="#c98f52"/><rect x="33" y="52" width="34" height="24" fill="#fff6e6"/><circle cx="50" cy="64" r="8" fill="#6d8a4a"/><path d="M50 56V72" stroke="#4a5f30" stroke-width="2"/>',
  gilet: '<path d="M26 14L40 10Q50 26 60 10L74 14L82 34L74 42V88H26V42L18 34Z" fill="#f08a24"/><path d="M50 21Q56 20 60 10L74 14L82 34L74 42V88H50Z" fill="#cf6f12"/><path d="M26 52H74V60H26ZM26 70H74V78H26Z" fill="#f7f2c4"/><path d="M50 21V88" stroke="#7b4a22" stroke-width="2"/>',
  campanaccio: '<path d="M14 16Q50 4 86 16L82 28Q50 18 18 28Z" fill="#7b4a22"/><path d="M42 20H58V34H42Z" fill="#5a3322"/><path d="M34 34H66Q68 58 80 78H20Q32 58 34 34Z" fill="#d9a441"/><path d="M50 34H66Q68 58 80 78H50Z" fill="#b07f28"/><circle cx="50" cy="83" r="7" fill="#5a3322"/><path d="M29 60H71" stroke="#b8342a" stroke-width="4"/>',
  ombrello: '<path d="M50 14V78Q50 90 60 90Q69 90 69 80" stroke="#7b4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 52Q12 14 50 14Q88 14 92 52Q82 44 72 52Q61 44 50 52Q39 44 28 52Q18 44 8 52Z" fill="#7b5aa6"/><path d="M50 14Q88 14 92 52Q82 44 72 52Q61 44 50 52Z" fill="#5a3f7d"/><g fill="#f2b632"><circle cx="30" cy="36" r="3"/><circle cx="46" cy="30" r="3"/><circle cx="66" cy="36" r="3"/></g>',
  igrometro: '<circle cx="50" cy="50" r="40" fill="#7b4a22"/><circle cx="50" cy="50" r="33" fill="#fff6e6"/><path d="M24 62A28 28 0 0 1 34 27" stroke="#d9a441" stroke-width="6" fill="none"/><path d="M66 27A28 28 0 0 1 76 62" stroke="#3a7f9c" stroke-width="6" fill="none"/><path d="M50 52L68 32" stroke="#b8342a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#33231f"/><path d="M50 62Q57 71 50 75Q43 71 50 62Z" fill="#3a7f9c"/>',
  bassotto: '<path d="M18 60Q18 48 34 48H68L72 36Q76 26 88 30L96 40Q95 46 86 46L80 62Q76 72 66 72H26Q18 72 18 60Z" fill="#8a4f2a"/><path d="M76 32Q66 34 68 52Q76 56 80 46Z" fill="#5a3322"/><path d="M24 68H32V82H22ZM36 70H43V82H34ZM62 70H70V82H60ZM73 66H80V82H72Z" fill="#74401f"/><path d="M20 54Q8 48 8 36" stroke="#8a4f2a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="85" cy="36" r="2" fill="#26201f"/><circle cx="96" cy="40" r="3" fill="#26201f"/><path d="M69 55L80 59" stroke="#b8342a" stroke-width="4"/>',
  ferro: '<path d="M24 14H40V48Q40 66 50 66Q60 66 60 48V14H76V50Q76 86 50 86Q24 86 24 50Z" fill="#6d7a86"/><path d="M60 14H76V50Q76 86 50 86V66Q60 66 60 48Z" fill="#4c5761"/><g fill="#fff6e6"><circle cx="32" cy="26" r="2.6"/><circle cx="32" cy="42" r="2.6"/><circle cx="38" cy="66" r="2.6"/><circle cx="62" cy="66" r="2.6"/><circle cx="68" cy="42" r="2.6"/><circle cx="68" cy="26" r="2.6"/></g>',
  derby: '<path d="M70 10L48 70Q46 78 36 78H14V68H34Q38 68 40 62L60 8Z" fill="#7b4a22"/><path d="M14 68H34L30 78H14Z" fill="#26201f"/><ellipse cx="70" cy="76" rx="20" ry="8" fill="#26201f"/><ellipse cx="70" cy="71" rx="20" ry="8" fill="#4c5761"/>',
  colonna: '<g fill="#b8342a"><path d="M8 44Q8 34 18 34L26 22H50L58 34Q68 34 68 44V54H8Z"/></g><path d="M28 26H37V34H22ZM41 26H48L54 34H41Z" fill="#cfe3e6"/><circle cx="22" cy="55" r="8" fill="#26201f"/><circle cx="54" cy="55" r="8" fill="#26201f"/><path d="M40 74Q40 64 50 64L56 56H78L86 64Q94 64 94 74V82H40Z" fill="#33415f"/><circle cx="54" cy="84" r="7" fill="#26201f"/><circle cx="82" cy="84" r="7" fill="#26201f"/>',
  polenta: '<path d="M50 6V24M22 40Q50 4 78 40" stroke="#33231f" stroke-width="5" fill="none"/><path d="M14 40H86Q86 84 50 84Q14 84 14 40Z" fill="#c9772b"/><path d="M50 40H86Q86 84 50 84Z" fill="#a35a1a"/><ellipse cx="50" cy="40" rx="36" ry="10" fill="#f6c544"/><path d="M56 40L78 12" stroke="#7b4a22" stroke-width="6" stroke-linecap="round"/>',
  castagnata: '<path d="M50 14Q88 32 84 62Q80 86 50 86Q20 86 16 62Q12 32 50 14Z" fill="#7a3d1d"/><path d="M50 14Q88 32 84 62Q80 86 50 86Z" fill="#5c2b13"/><path d="M18 66Q50 54 82 66Q78 86 50 86Q22 86 18 66Z" fill="#d9b382"/><path d="M34 34Q28 44 28 54" stroke="#b8683a" stroke-width="5" fill="none" stroke-linecap="round"/>',
  radio: '<path d="M30 34L74 8" stroke="#33231f" stroke-width="4"/><rect x="10" y="32" width="80" height="54" rx="8" fill="#b8342a"/><circle cx="34" cy="60" r="18" fill="#f3e6cf"/><circle cx="34" cy="60" r="9" fill="#33231f"/><rect x="60" y="42" width="22" height="12" fill="#f3e6cf"/><circle cx="65" cy="70" r="5" fill="#f2b632"/><circle cx="79" cy="70" r="5" fill="#f2b632"/>',
  rally: '<path d="M20 10V92" stroke="#7b4a22" stroke-width="6" stroke-linecap="round"/><path d="M24 14H88V62H24Z" fill="#fff6e6"/><path d="M24 14H40V30H24ZM56 14H72V30H56ZM40 30H56V46H40ZM72 30H88V46H72ZM24 46H40V62H24ZM56 46H72V62H56Z" fill="#26201f"/>',
  zia: '<path d="M8 26H92V80H8Z" fill="#fff6e6"/><path d="M8 26L50 58L92 26V34L50 66L8 34Z" fill="#d3b58c"/><circle cx="50" cy="60" r="13" fill="#b8342a"/><path d="M50 53V67M43 60H57" stroke="#fff6e6" stroke-width="5"/>',
  alpe: '<path d="M22 20Q4 14 8 4Q14 14 30 16M78 20Q96 14 92 4Q86 14 70 16" fill="#d3b58c"/><path d="M26 16H74L70 62Q66 84 50 84Q34 84 30 62Z" fill="#8a5a3a"/><path d="M42 16H58L56 60H44Z" fill="#fff6e6"/><path d="M30 60Q50 50 70 60Q68 84 50 84Q32 84 30 60Z" fill="#eebc93"/><circle cx="36" cy="38" r="4" fill="#26201f"/><circle cx="64" cy="38" r="4" fill="#26201f"/><circle cx="43" cy="70" r="3" fill="#7b4a22"/><circle cx="57" cy="70" r="3" fill="#7b4a22"/><path d="M26 24L8 34L26 38ZM74 24L92 34L74 38Z" fill="#6b4229"/>',
  video: '<rect x="8" y="20" width="84" height="60" rx="12" fill="#26201f"/><path d="M40 34L68 50L40 66Z" fill="#f3e6cf"/><circle cx="80" cy="30" r="6" fill="#b8342a"/>',
  nebbia: '<path d="M26 48Q12 48 12 36Q12 24 26 24Q32 8 50 12Q66 8 72 24Q88 24 88 36Q88 48 74 48Z" fill="#8b98a5"/><path d="M14 60H76M26 72H90M12 84H64" stroke="#8b98a5" stroke-width="7" stroke-linecap="round"/>',
  micologi: '<path d="M62 62L88 88" stroke="#7b4a22" stroke-width="11" stroke-linecap="round"/><circle cx="42" cy="42" r="32" fill="#33415f"/><circle cx="42" cy="42" r="25" fill="#e5f0f1"/>' + metti(42, 60, .26, porcino()),
  mercato: '<path d="M14 62Q10 40 34 28L66 14Q86 10 88 28Q90 42 74 50L42 68Q20 78 14 62Z" fill="#a3322a"/><path d="M42 68Q20 78 14 62Q12 52 18 44Q30 44 38 52Q44 60 42 68Z" fill="#d9756a"/><g fill="#fff0e6"><circle cx="24" cy="56" r="3"/><circle cx="33" cy="62" r="3"/><circle cx="26" cy="66" r="2.5"/></g><path d="M86 18L96 10M50 22L58 54M66 15L76 48" stroke="#f3e6cf" stroke-width="3"/>',
  altro: '<path d="M22 36H78V88H22Z" fill="#c98f52"/><path d="M50 36H78V88H50Z" fill="#a87238"/><path d="M16 24H84V38H16Z" fill="#7b4a22"/><path d="M44 48H56V60H44Z" fill="#f2b632"/>',
};
// La cartina della Pierina, per il segnalino del posto segreto
G.segreto = '<path d="M10 24L36 14L64 24L90 14V76L64 86L36 76L10 86Z" fill="#fff6e6"/><path d="M36 14L64 24V86L36 76Z" fill="#e3d2ae"/><path d="M20 70Q30 52 44 60T62 46" stroke="#7b4a22" stroke-width="4" stroke-dasharray="7 6" fill="none"/><path d="M64 30L82 48M82 30L64 48" stroke="#b8342a" stroke-width="8" stroke-linecap="round"/>';
export const icona = id => `<svg class="icona" viewBox="0 0 100 100" aria-hidden="true">${G[id] ?? G.altro}</svg>`;

// cupo: da 0 a 1, quanto si copre il cielo. chi: il personaggio da disegnare, di solito quello che gioca.
export function scena(nome, { cupo = 0, chi = io } = {}) {
  const [sfondo, primo] = SCENE[nome];
  const nubi = cupo ? `<path d="M-900-600H1600V74Q640 ${70 + cupo * 60} 540 ${50 + cupo * 50}Q430 ${80 + cupo * 60} 330 ${54 + cupo * 50}Q210 ${84 + cupo * 60} 120 ${52 + cupo * 50}Q30 ${76 + cupo * 60}-60 60T-900 74Z" fill="#33415f" opacity="${(0.25 + cupo * 0.6).toFixed(2)}"/>` : '';
  return `<svg class="scena" viewBox="0 0 680 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${PUNTINI}${cielo}${nubi}${sfondo}${terreno}<g data-p="24">${conTe(primo, chi)}</g></svg>`;
}

// ---- Funghi da riconoscere, riquadro 100x120 ----
// Specie e segni sono inventati e assurdi apposta: nessuno deve poterli usare come guida nel bosco vero.
const FORME = {
  tondo: ['M8 60Q6 18 50 16Q94 18 92 60Q50 74 8 60Z', 16], campana: ['M16 66Q18 18 50 12Q82 18 84 66Q50 78 16 66Z', 12],
  piatto: ['M3 56Q8 32 50 28Q92 32 97 56Q50 70 3 56Z', 28], imbuto: ['M6 34Q50 22 94 34Q80 62 62 68H38Q20 62 6 34Z', 28],
  punta: ['M12 64Q36 50 50 8Q64 50 88 64Q50 78 12 64Z', 10], gobbo: ['M8 62Q0 26 38 24Q50 4 72 22Q98 30 92 62Q50 75 8 62Z', 15],
};
export const NOMI_FORME = Object.keys(FORME);
const GAMBO = 'M36 56Q39 84 33 108Q50 117 67 108Q61 84 64 56Z';
const cuore = (x, y) => `<path d="M${x} ${y + 9}C${x - 15} ${y - 2} ${x - 7} ${y - 11} ${x} ${y - 4}C${x + 7} ${y - 11} ${x + 15} ${y - 2} ${x} ${y + 9}Z"/>`;
// Ogni segno: dietro al cappello, sopra al cappello (ritagliato) oppure davanti a tutto. y è la cima del cappello.
const SEGNI_DISEGNO = {
  quadretti: { cappello: '<path d="M14 0V90M34 0V90M54 0V90M74 0V90M94 0V90M0 22H100M0 40H100M0 58H100M0 76H100" stroke="#fff6e6" stroke-width="8" opacity=".85"/>' },
  righe: { cappello: '<path d="M-20 80L30 0M0 90L56 0M24 90L80 0M50 90L106 0M76 90L132 0" stroke="#2b4f86" stroke-width="8"/><path d="M-10 85L43 0M12 90L68 0M37 90L93 0M63 90L119 0" stroke="#fff6e6" stroke-width="4"/>' },
  cuori: { cappello: y => `<g fill="#fff6e6">${cuore(50, Math.min(42, Math.max(34, y + 17)))}${cuore(28, Math.min(54, Math.max(51, y + 32)))}${cuore(72, Math.min(54, Math.max(51, y + 32)))}</g>` },
  ciuffo: { davanti: y => `<path d="M50 ${y + 3}Q40 ${y - 8} 30 ${y - 9}M50 ${y + 3}Q47 ${y - 12} 44 ${y - 16}M50 ${y + 3}Q54 ${y - 12} 60 ${y - 16}M50 ${y + 3}Q62 ${y - 6} 71 ${y - 8}" stroke="#26201f" stroke-width="4.5" fill="none" stroke-linecap="round"/>` },
  orecchie: { dietro: y => `<path d="M20 ${y + 26}L20 ${y - 13}L44 ${y + 10}ZM80 ${y + 26}L80 ${y - 13}L56 ${y + 10}Z" fill="#5b4038"/><path d="M25 ${y + 14}L25 ${y - 3}L36 ${y + 8}ZM75 ${y + 14}L75 ${y - 3}L64 ${y + 8}Z" fill="#eebc93"/>` },
  occhiali: { davanti: '<g fill="#e5f0f1" stroke="#26201f" stroke-width="3.5"><circle cx="39" cy="84" r="9"/><circle cx="61" cy="84" r="9"/><path d="M48 83Q50 81 52 83" fill="none"/></g><circle cx="40" cy="85" r="2.6" fill="#26201f"/><circle cx="60" cy="85" r="2.6" fill="#26201f"/>' },
  baffi: { davanti: '<path d="M50 85Q42 78 34 86Q28 91 22 84Q24 98 38 96Q47 95 50 89Q53 95 62 96Q76 98 78 84Q72 91 66 86Q58 78 50 85Z" fill="#3a2118"/>' },
  cravatta: { davanti: '<path d="M44 73H56L53 81H47Z" fill="#8f2622"/><path d="M47 81H53L59 101L50 110L41 101Z" fill="#c23b2e"/><path d="M45 92L56 88M43 100L58 95" stroke="#f3e6cf" stroke-width="2.5"/>' },
  calze: { gambo: '<path d="M20 91H80V97H20ZM20 103H80V109H20Z" fill="#c23b2e"/><path d="M20 97H80V103H20ZM20 109H80V120H20Z" fill="#fff6e6"/>' },
  bollino: { davanti: y => `<circle cx="76" cy="${y + 28}" r="15" fill="#f07d1a" stroke="#fff6e6" stroke-width="3"/><path d="M69 ${y + 35}L83 ${y + 21}" stroke="#fff6e6" stroke-width="3.5"/><circle cx="71" cy="${y + 23}" r="3.2" fill="#fff6e6"/><circle cx="81" cy="${y + 33}" r="3.2" fill="#fff6e6"/>` },
};
export const SEGNI_DISEGNATI = Object.keys(SEGNI_DISEGNO);
const NEUTRO = { forma: 'tondo', colore: '#c9b48f' };
// Senza specie disegna un fungo qualunque: serve al taccuino per mostrare un segno solo
export function fungo(specie, segni = []) {
  const { forma, colore } = SPECIE[specie] ?? NEUTRO, [cappello, y] = FORME[forma] ?? FORME.tondo;
  const strato = nome => segni.map(s => SEGNI_DISEGNO[s]?.[nome]).filter(Boolean).map(d => typeof d === 'function' ? d(y) : d).join('');
  return `<svg class="fungo" viewBox="0 -6 100 124" aria-hidden="true"><defs><clipPath id="cappello-${forma}"><path d="${cappello}"/></clipPath><clipPath id="gambo"><path d="${GAMBO}"/></clipPath></defs>
  <path d="${GAMBO}" fill="#f4e4c4"/><path d="M54 56H64Q61 84 67 108Q60 112 52 113Q58 84 54 56Z" fill="#d3b58c"/><g clip-path="url(#gambo)">${strato('gambo')}</g>${strato('dietro')}
  <path d="${cappello}" fill="${colore}"/><g clip-path="url(#cappello-${forma})"><path d="M60 0H110V90H50Q72 48 60 0Z" fill="#000" opacity=".2"/><ellipse cx="32" cy="${y + 16}" rx="13" ry="6" transform="rotate(-28 32 ${y + 16})" fill="#fff" opacity=".3"/>${strato('cappello')}</g>${strato('davanti')}</svg>`;
}

// Nel taccuino conta il segno, non il fungo: si inquadra solo la zona in cui sta
const INQUADRA = { cappello: '2 6 96 72', testa: '2 -8 96 72', gambo: '10 52 80 60', lato: '2 20 96 72' };
export const primoPiano = id => fungo(null, [id]).replace('0 -6 100 124', INQUADRA[SEGNI[id].zona] ?? '0 -6 100 124');

// ---- Cartina ----
const monte = (x, y, s = 1) => metti(x, y, s, '<path d="M-22 0L0-30L22 0Z" fill="var(--m1)"/><path d="M0-30L22 0H4Z" fill="var(--m2)"/><path d="M0-30L-7-20L0-22L7-20Z" fill="#fff"/>');
const nuvola = (x, y, grande) => metti(x, y, grande ? 1.15 : .85, `<g class="pioggia" stroke="var(--goccia)" stroke-width="3" stroke-linecap="round">${(grande ? [-16, -6, 4, 14] : [-8, 6]).map(d => `<path d="M${d} 8l-4 11"/>`).join('')}</g><path d="M-24 6Q-32-8-16-11Q-10-26 5-19Q22-23 23-8Q34 4 20 6Z" fill="var(--nuvola)"/>`);
const alberello = (x, y) => pino(x, y, 17, 'var(--m3)') + pino(x + 9, y + 3, 13, 'var(--m3)');

// nuvole: per ogni valle 'piccola', 'grande' o niente. Stanno sopra al segnaposto, un po' a sinistra: a destra c'è il cerchio giallo degli eventi.
export function cartina({ nuvole, favonio }) {
  const terre = Object.values(TERRITORI).join('');
  return `<svg class="mappa" viewBox="0 0 1000 660" aria-hidden="true">
  <rect width="1000" height="660" fill="var(--italia)"/><path d="${RESTO_CH}" fill="var(--resto)"/>
  <path d="${terre}" transform="translate(7 9)" fill="var(--ink)" opacity=".28"/><path d="${terre}" fill="var(--terra)" stroke="var(--carta)" stroke-width="3" stroke-linejoin="round"/>
  <path d="${LAGHI.join('')}" fill="var(--acqua)"/>
  ${[[150, 118, 1], [205, 92, .8], [318, 84, 1], [120, 268, .9], [225, 268, 1.05], [300, 262, .85], [470, 168, .9], [468, 300, .8], [612, 214, .7], [712, 226, .9], [905, 196, .8], [70, 330, .8], [540, 210, .9], [800, 300, 1.1], [850, 390, .9], [520, 360, .9], [690, 330, 1]].map(a => monte(...a)).join('')}
  ${[[196, 190], [296, 206], [130, 214], [250, 330], [340, 330], [376, 262], [456, 232], [330, 420], [352, 600], [676, 250], [930, 268], [110, 440], [470, 470], [600, 300], [380, 480], [560, 520], [640, 440], [40, 500]].map(a => alberello(...a)).join('')}
  <text x="700" y="560" class="scritta">Italia</text><text x="530" y="66" class="scritta">Svizzera interna e altri misteri</text>
  ${favonio ? '<g class="vento" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M330 60q-40 60-20 120t-20 110"/><path d="M200 50q-34 60-14 116t-18 104"/><path d="M470 120q-34 50-16 100t-14 90"/></g>' : ''}
  ${Object.entries(VALLI).filter(([id]) => nuvole[id]).map(([id, v]) => { const [x, y] = proietta(...v.pos); return nuvola(x - 12, y - 48, nuvole[id] === 'grande'); }).join('')}</svg>`;
}
export const posizione = id => { const [x, y] = proietta(...(VALLI[id] ?? RADURA).pos); return `left:${(x / 10).toFixed(1)}%;top:${(y / 6.6).toFixed(1)}%;--x:${(x / 1000).toFixed(3)}`; };
export const NOMI_SCENE = Object.keys(SCENE);
// Per il posto segreto
export { persona };
