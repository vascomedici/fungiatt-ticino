// Pagina di prova del posto segreto, fuori dalla stagione: radura.html?radura=seme&pierina=amico|neutro|nemico, oppure &scheda=numero
import { nuovaRadura, premio } from './radura.js';
import { SCHEDE } from './schede.js';
import { RADURA } from './dati.js';
import { apriRadura, titoloFine } from './radura-vista.js';
import { num } from './formati.js';

const chiesto = new URLSearchParams(location.search), umore = ['amico', 'nemico'].find(u => u === chiesto.get('pierina')) ?? 'neutro';
const aCaso = () => Math.random().toString(36).slice(2, 8), numero = chiesto.get('scheda');
const scheda = numero !== null && SCHEDE[+numero] ? +numero : undefined;

function entra(seme, spiega, quale) {
  history.replaceState(null, '', `?radura=${encodeURIComponent(seme)}&pierina=${umore}${quale === undefined ? '' : `&scheda=${quale}`}`);
  apriRadura(document.getElementById('gioco'), nuovaRadura(seme, { umore, scheda: quale }), {
    testo: RADURA[umore].nota, spiega,
    fine: r => {
      const { kg, rep } = premio(r);
      return {
        titolo: titoloFine(r), dentro: `<p class="peso">${num(kg)}<small> kg</small></p>${rep ? `<p>Reputazione: +${num(rep)}.</p>` : ''}`,
        azioni: [{ testo: 'Un’altra scheda', principale: true, vai: () => entra(aCaso()) }, { testo: 'Rifai questa', vai: () => entra(seme, false, quale) }],
      };
    },
  });
}
entra(chiesto.get('radura') || aCaso(), scheda === undefined, scheda);
