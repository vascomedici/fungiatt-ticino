// Pagina di prova del posto segreto, fuori dalla stagione: radura.html?radura=seme&pierina=amico|neutro|nemico
import { nuovaRadura, conto, salvati } from './radura.js';
import { RADURA } from './dati.js';
import { fungo } from './disegni.js';
import { apriRadura, titoloFine, lasciati, nome, segni } from './radura-vista.js';
import { num } from './formati.js';

const chiesto = new URLSearchParams(location.search), umore = ['amico', 'nemico'].find(u => u === chiesto.get('pierina')) ?? 'neutro';
const aCaso = () => Math.random().toString(36).slice(2, 8);

function entra(seme, spiega) {
  history.replaceState(null, '', `?radura=${encodeURIComponent(seme)}&pierina=${umore}`);
  apriRadura(document.getElementById('gioco'), nuovaRadura(seme, { umore }), {
    testo: RADURA[umore].nota, spiega, comandi: [{ testo: 'Ricomincia', vai: () => entra(seme) }],
    fine: r => {
      const c = conto(r), gerla = [...salvati(r)].sort((a, b) => a.cattivo - b.cattivo);
      return {
        titolo: titoloFine(r, c.tutto),
        dentro: `<p class="peso">${num(c.kg)}<small> kg buoni</small></p><p>${lasciati(r)}Il Renzo ne ha ${num(c.renzo)}.${c.cattivi ? ` ${c.cattivi === 1 ? 'Un fungo era cattivo.' : `${c.cattivi} funghi erano cattivi.`}` : ''}</p>
          ${gerla.length ? `<ul class="bottino">${gerla.map(f => `<li class="${f.cattivo ? 'cattivo' : 'buono'}">${fungo(f.specie, f.segni)}<b>${f.cattivo ? 'cattivo' : 'buono'}</b><span>${nome(f)}, con ${segni(f)}</span></li>`).join('')}</ul>` : ''}`,
        azioni: [{ testo: 'Un’altra radura', principale: true, vai: () => entra(aCaso()) }, { testo: 'Rifai questa', vai: () => entra(seme) }],
      };
    },
  });
}
entra(chiesto.get('radura') || aCaso(), true);
