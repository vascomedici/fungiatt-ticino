// Tutte le illustrazioni: SVG a campiture piatte. I colori var(--…) cambiano con l'ora (vedi stile.css).
import { VALLI } from './dati.js';
import { proietta, TERRITORI, RESTO_CH, LAGHI } from './mappa.js';

const metti = (x, y, s, dentro, specchia) => `<g transform="translate(${x} ${y}) scale(${specchia ? -s : s} ${s})">${dentro}</g>`;

// ---- Figure. Origine ai piedi, alte circa 110 unità ----
const COPRICAPI = {
  feltro: c => `<path d="M-16-80Q2-88 24-80Q22-77 4-78Q-10-76-16-80ZM-9-82Q-6-97 6-95Q15-94 17-82Z" fill="${c}"/><path d="M-6-91Q-12-103-8-109Q-1-101-2-93Z" fill="#f2b632"/>`,
  berretto: c => `<path d="M-9-80Q-10-96 4-97Q17-96 17-83L29-80L16-78Z" fill="${c}"/><circle cx="8" cy="-88" r="2.6" fill="#f2b632"/>`,
  lampada: c => `<path d="M-9-79Q-11-97 4-98Q18-96 17-79Z" fill="${c}"/><rect x="11" y="-90" width="9" height="8" rx="2" fill="#ffe59a"/>`,
  foulard: c => `<path d="M-10-64Q-15-92 4-91Q18-90 16-76Q6-86-1-78Q-2-68 2-62Z" fill="${c}"/><path d="M-9-66L-20-58L-8-60Z" fill="${c}"/>`,
  paglia: c => `<ellipse cx="4" cy="-82" rx="24" ry="4.5" fill="${c}"/><path d="M-8-83Q-7-97 4-97Q15-97 16-83Z" fill="${c}"/><path d="M-8-86H16V-83H-8Z" fill="#c23b2e"/>`,
  capelli: c => `<path d="M-9-74Q-12-92 5-91Q17-90 15-79Q6-84 0-80Q-4-76-5-70Z" fill="${c}"/>`,
};
function persona({ giacca = '#c23b2e', ombra = '#8f2622', calze = '#33415f', testa = 'feltro', colore = '#2f6b4f', barba = '#fff6e6', gonna, gerla, bastone, mano = '' } = {}) {
  return `${bastone ? '<path d="M36-65L40-3" stroke="#c98f52" stroke-width="3.5" stroke-linecap="round"/>' : ''}
  ${gerla ? '<path d="M-42-60H-12V-22Q-26-16-38-22Z" fill="#c98f52"/><path d="M-41-50H-12M-40-40H-12M-39-30H-12" stroke="#7b4a22" stroke-width="2"/><path d="M-34-60Q-27-73-19-60Z" fill="#8a4f2a"/>' : ''}
  ${gonna ? `<path d="M-15-28H17L22-6H-20Z" fill="${gonna}"/>` : `<path d="M-14-26H14L15-5H3L0-18L-4-5H-16Z" fill="${calze}"/>`}
  <path d="M-18-6H-2V0H-20ZM2-6H16L21 0H2Z" fill="#5a3322"/>
  <path d="M-18-61Q0-71 16-59L18-21H-17Z" fill="${giacca}"/><path d="M0-66Q14-65 16-59L18-21H2Z" fill="${ombra}"/>
  <path d="M6-55L36-45L34-38L4-43Z" fill="${giacca}"/><circle cx="36" cy="-42" r="4.5" fill="#eebc93"/>
  <circle cx="4" cy="-75" r="11" fill="#eebc93"/><circle cx="9" cy="-76" r="1.4" fill="#3a2118"/>
  ${barba ? `<path d="M-6-73Q4-47 15-73Q6-67-6-73Z" fill="${barba}"/>` : '<path d="M6-69Q9-67 12-69" stroke="#8a4f2a" stroke-width="1.5" fill="none"/>'}
  ${COPRICAPI[testa](colore)}${mano}`;
}
const fungiatt = () => persona({ gerla: true, bastone: true });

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
const F = (x = 190, s = 1.45) => metti(x, 322, s, fungiatt());
const funghetti = (x, n = 3) => Array.from({ length: n }, (_, i) => metti(x + i * 34 - (i % 2) * 6, 326 + (i % 2) * 6, .2 + (i % 3) * .06, porcino())).join('');
const guardia = (c, s, b) => persona({ giacca: c, ombra: s, calze: '#2c2c40', testa: 'berretto', colore: b, barba: '', mano: bilancia });
const SCENE = {
  home: [valle, metti(200, 324, 1.25, raggio + fungiatt()) + metti(452, 332, .98, porcino())],
  frontaliere: [bosco, F(150, 1.3) + metti(430, 324, 1.5, raggio + persona({ giacca: '#2f5fa8', ombra: '#1f4379', testa: 'lampada', colore: '#f2b632', barba: '#3a2118', gerla: true }))],
  zurighese: [valle, F(150, 1.3) + metti(470, 322, 1.6, persona({ giacca: '#4aa3c7', ombra: '#2f7d9e', calze: '#b8a07a', testa: 'capelli', colore: '#e0b45c', barba: '', mano: '<path d="M24-60L52-66V-32L24-26Z" fill="#fff6e6"/><path d="M30-56L44-40M46-60L34-36" stroke="#c23b2e" stroke-width="2"/><path d="M-34-66H-14V-30H-34Z" fill="#c23b2e"/>' }), true)],
  cinghiale: [bosco, F(140, 1.3) + funghetti(500, 4) + metti(410, 324, 1.7, cinghiale)],
  cacciatore: [bosco, F(160, 1.2) + metti(480, 322, 1.6, persona({ giacca: '#5d6b3a', ombra: '#424d28', calze: '#4a3a2a', testa: 'feltro', colore: '#4a3a2a', barba: '#7b4a22', mano: '<path d="M-26-30L22-104" stroke="#3a2118" stroke-width="5" stroke-linecap="round"/>' }), true)],
  fosso: [bosco, F(150, 1.3) + `<path d="M300 318Q440 380 620 312V400H300Z" fill="var(--m3)"/><g transform="rotate(-16 460 320)">${metti(460, 326, 1.35, auto())}</g>`],
  vicino: [valle, metti(520, 312, .95, auto('#fff6e6', '#c9c2b4'), true) + F(160, 1.35) + metti(400, 324, 1.35, persona({ giacca: '#7b5aa6', ombra: '#5a3f7d', calze: '#2c2c40', testa: 'capelli', colore: '#5b4038', barba: '' }))],
  temporale: [bosco, '<path d="M-60 0H760V74Q640 112 540 84Q430 124 330 88Q210 126 120 86Q30 110-60 78Z" fill="#33415f"/><path d="M452 84L410 178H440L408 268L492 156H458L486 84Z" fill="#f2b632"/><g class="pioggia" stroke="#cfe3e6" stroke-width="2.5" stroke-linecap="round">' + Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 71) % 690} ${100 + (i * 47) % 180}l-8 24"/>`).join('') + '</g>' + F(230, 1.45)],
  capre: [valle, F(130, 1.3) + metti(330, 326, 1.2, capra) + metti(440, 318, 1, capra) + metti(560, 330, 1.45, capra, true)],
  sbarra: [bosco, F(150, 1.4) + '<rect x="300" y="206" width="14" height="118" fill="#f3e6cf"/><g transform="rotate(-3 307 232)"><rect x="296" y="222" width="350" height="16" fill="#fff6e6"/><path d="M330 222h34l-10 16h-34zM400 222h34l-10 16h-34zM470 222h34l-10 16h-34zM540 222h34l-10 16h-34zM610 222h34l-10 16h-34z" fill="#c23b2e"/></g><circle cx="470" cy="172" r="32" fill="#fff6e6" stroke="#c23b2e" stroke-width="9"/>'],
  pierina: [valle, F(150, 1.3) + metti(470, 324, 1.35, persona({ giacca: '#3f7a8c', ombra: '#2b5866', gonna: '#33415f', testa: 'foulard', colore: '#c23b2e', barba: '', mano: `<path d="M22-40H52L48-6H26Z" fill="#f08a24"/>${metti(30, -36, .1, porcino())}${metti(42, -36, .13, porcino())}` }))],
  influencer: [bosco, F(140, 1.3) + metti(490, 322, 1.5, persona({ giacca: '#f3e6cf', ombra: '#d3b58c', calze: '#d9c7a3', testa: 'paglia', colore: '#e8c878', barba: '', mano: '<path d="M36-44L62-66" stroke="#26201f" stroke-width="3"/><rect x="56" y="-80" width="11" height="20" rx="2" fill="#26201f"/>' }), true)],
  ribaltone: [valle, metti(200, 316, 1.05, auto('#c23b2e', '#8f2622')) + F(330, 1.2) + metti(530, 322, 1.5, persona({ giacca: '#6d7a5a', ombra: '#4f5a40', calze: '#5a4a3a', testa: 'berretto', colore: '#5a4a3a', barba: '#d9d4c8', bastone: true }), true)],
  dogana: [valle, '<path d="M420 324V196H610V324Z" fill="#f3e6cf"/><path d="M402 198L515 160L628 198Z" fill="#a8452f"/><rect x="446" y="226" width="56" height="44" fill="var(--m3)"/><rect x="540" y="236" width="42" height="88" fill="#7b4a22"/>' + metti(210, 324, 1.3, auto('#c23b2e', '#8f2622')) + metti(390, 324, 1.35, persona({ giacca: '#5a6f8c', ombra: '#40516b', calze: '#40516b', testa: 'berretto', colore: '#40516b', barba: '' }), true)],
  controlloCH: [bosco, F(150, 1.3) + metti(470, 322, 1.75, guardia('#4f6b45', '#374d30', '#374d30'), true)],
  controlloIT: [valle, F(130, 1.25) + metti(420, 322, 1.6, guardia('#33415f', '#232e47', '#232e47'), true) + metti(560, 322, 1.6, persona({ giacca: '#33415f', ombra: '#232e47', calze: '#232e47', testa: 'berretto', colore: '#232e47', barba: '#3a2118' }), true)],
  raccolto: [bosco, F(150, 1.3) + metti(400, 330, 1, porcino()) + metti(540, 334, .66, porcino()) + metti(300, 334, .4, porcino())],
  dubbi: [bosco, F(150, 1.3) + metti(370, 332, .62, porcino()) + metti(510, 332, .98, dubbio())],
  niente: [bosco, F(250, 1.5) + metti(470, 330, .16, porcino())],
  controllo: [valle, metti(300, 322, 1.6, persona({ giacca: '#fff6e6', ombra: '#d9d4c8', testa: 'capelli', colore: '#8c8478', barba: '' })) + metti(430, 326, 1.4, tavolo(metti(-56, -52, .3, porcino()) + metti(-8, -52, .34, dubbio()) + metti(46, -52, .26, porcino()))) + F(130, 1.25)],
  risotto: [valle, metti(340, 330, 2, tavolo('<path d="M-46-60H46Q34-50 0-50Q-34-50-46-60Z" fill="#fff6e6"/><path d="M-36-60Q0-84 36-60Z" fill="#f2c94c"/>' + metti(-10, -62, .1, porcino()) + metti(10, -62, .11, dubbio()))) + '<g class="nebbia" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"><path d="M320 150q-14-18 0-36t0-36M360 150q-14-18 0-36t0-36"/></g>'],
  grotto: [valle, '<path d="M40 150H640V164H40Z" fill="#7b4a22"/><path d="M60 160V324H72V160ZM608 160V324H620V160Z" fill="#7b4a22"/><g fill="var(--m2)">' + Array.from({ length: 13 }, (_, i) => `<circle cx="${50 + i * 48}" cy="${146 + (i % 3) * 7}" r="26"/>`).join('') + '</g><g fill="#6b3a6e">' + [150, 290, 470, 560].map(x => `<circle cx="${x}" cy="184" r="6"/><circle cx="${x + 9}" cy="184" r="6"/><circle cx="${x + 4}" cy="193" r="6"/><circle cx="${x + 4}" cy="202" r="5"/>`).join('') + '</g>' + metti(200, 322, 1.4, persona()) + metti(500, 322, 1.4, persona({ giacca: '#3f7a8c', ombra: '#2b5866', testa: 'capelli', colore: '#d9d4c8', barba: '#d9d4c8' }), true) + metti(350, 326, 1.35, tavolo(metti(-34, -52, 1, boccalino) + metti(10, -52, 1, boccalino) + metti(48, -52, 1, boccalino)))],
  sopralluogo: [valle, metti(290, 322, 1.7, persona({ bastone: false, mano: '<path d="M12-82H34V-72H12Z" fill="#26201f"/><path d="M32-85H39V-69H32Z" fill="#26201f"/>' }))],
  ospedale: [valle, '<rect x="-20" y="0" width="720" height="380" fill="#cfe3e6"/><rect x="430" y="50" width="150" height="110" fill="var(--sky)"/><path d="M430 160L480 100L520 140L550 112L580 160Z" fill="var(--m2)"/><path d="M505 50V160M430 105H580" stroke="#fff6e6" stroke-width="6"/><path d="M110 320V180H122V250H560V320H548V290H122V320Z" fill="#8c9ba6"/><path d="M122 236H556V270H122Z" fill="#fff6e6"/><path d="M230 236Q380 180 552 230V262H230Z" fill="#c23b2e"/><path d="M126 206H214Q222 240 206 240H126Z" fill="#fff"/><circle cx="196" cy="208" r="26" fill="#b9d08a"/><path d="M172 206Q196 262 220 206Q200 216 172 206Z" fill="#fff6e6"/><path d="M186 196l8 8m0-8l-8 8M202 196l8 8m0-8l-8 8" stroke="#3a2118" stroke-width="2.5"/>' + metti(330, 200, .3, dubbio())],
  finale: [valle, metti(330, 330, 1.05, porcino()) + metti(170, 324, 1.4, fungiatt()) + metti(470, 332, .6, porcino()) + metti(560, 330, .8, capra, true)],
};

export function scena(nome, etichetta = '') {
  const [sfondo, primo] = SCENE[nome];
  return `<svg class="scena" viewBox="0 0 680 360" preserveAspectRatio="xMidYMax slice" ${etichetta ? `role="img" aria-label="${etichetta}"` : 'aria-hidden="true"'}>${PUNTINI}${cielo}${sfondo}${terreno}<g data-p="24">${primo}</g></svg>`;
}

// ---- Cartina ----
const monte = (x, y, s = 1) => metti(x, y, s, '<path d="M-22 0L0-30L22 0Z" fill="var(--m1)"/><path d="M0-30L22 0H4Z" fill="var(--m2)"/><path d="M0-30L-7-20L0-22L7-20Z" fill="#fff"/>');
const nuvola = (x, y, mm) => metti(x, y, mm > 60 ? 1.15 : .85, `<g class="pioggia" stroke="var(--goccia)" stroke-width="3" stroke-linecap="round">${(mm > 60 ? [-16, -6, 4, 14] : [-8, 6]).map(d => `<path d="M${d} 8l-4 11"/>`).join('')}</g><path d="M-24 6Q-32-8-16-11Q-10-26 5-19Q22-23 23-8Q34 4 20 6Z" fill="var(--nuvola)"/>`);
const alberello = (x, y) => pino(x, y, 17, 'var(--m3)') + pino(x + 9, y + 3, 13, 'var(--m3)');

export function cartina({ pioggia, favonio }) {
  const terre = Object.values(TERRITORI).join('');
  return `<svg class="mappa" viewBox="0 0 1000 660" aria-hidden="true">
  <rect width="1000" height="660" fill="var(--italia)"/><path d="${RESTO_CH}" fill="var(--resto)"/>
  <path d="${terre}" transform="translate(7 9)" fill="var(--ink)" opacity=".28"/><path d="${terre}" fill="var(--terra)" stroke="var(--carta)" stroke-width="3" stroke-linejoin="round"/>
  <path d="${LAGHI.join('')}" fill="var(--acqua)"/>
  ${[[150, 118, 1], [205, 92, .8], [318, 84, 1], [120, 268, .9], [225, 268, 1.05], [300, 262, .85], [470, 168, .9], [468, 300, .8], [612, 214, .7], [712, 226, .9], [905, 196, .8], [70, 330, .8], [540, 210, .9], [800, 300, 1.1], [850, 390, .9], [520, 360, .9], [690, 330, 1]].map(a => monte(...a)).join('')}
  ${[[196, 190], [296, 206], [130, 214], [250, 330], [340, 330], [376, 262], [456, 232], [330, 420], [352, 600], [676, 250], [930, 268], [110, 440], [470, 470], [600, 300], [380, 480], [560, 520], [640, 440], [40, 500]].map(a => alberello(...a)).join('')}
  <text x="700" y="560" class="scritta">Italia</text><text x="530" y="66" class="scritta">Svizzera interna e altri misteri</text>
  ${favonio ? '<g class="vento" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M330 60q-40 60-20 120t-20 110"/><path d="M200 50q-34 60-14 116t-18 104"/><path d="M470 120q-34 50-16 100t-14 90"/></g>' : ''}
  ${Object.entries(VALLI).filter(([id]) => pioggia[id][1] > 28).map(([id, v]) => { const [x, y] = proietta(...v.pos); return nuvola(x + 26, y - 34, pioggia[id][1]); }).join('')}</svg>`;
}
export const posizione = id => { const [x, y] = proietta(...VALLI[id].pos); return `left:${(x / 10).toFixed(1)}%;top:${(y / 6.6).toFixed(1)}%`; };
export const NOMI_SCENE = Object.keys(SCENE);
