// Il filtro dei testi liberi: il soprannome al tavolo e il nome della tavolata. In classifica pubblica i nomi si compongono da elenchi, quindi qui non passano.
// Ferma le volgarità evidenti, non la fantasia: per il resto chi ha aperto il tavolo può far alzare qualcuno.
import { RIVALI } from './dati.js';

// Ovunque, anche con spazi in mezzo o lettere ripetute
const RADICI = `cazz stronz merd puttan putan strunz cuion cujon vaffan fancul fankul incul coglion minchi bocchin pompin mignott bagasc baldracc sborr ricchion froci culatton pedofil stupr terron
  mongoloid handicapp hitler nazist siegheil diocan dioporc dioboia porcodi porcodd madonnaput porcamadon
  fick scheiss arschloch fotze schlampe wichs hurensohn kanak putain salope encul connard conasse fuck bitch asshole whore pussy`.split(/\s+/);
// Solo da sole: dentro altre parole sono innocenti (nazionale, sfiga, calcolo)
const PAROLE = new Set(`figa fighe fica fiche culo culi cul troia troie zoccola negro negra negri negher terun teru zingaro zingara zingari checca nazi duce heil
  neger hure arsch merde pute nique salaud shit nigger nigga cunt dick cock porn porno sex sesso pene vagina`.split(/\s+/));
const INNOCENTI = /cazzuol|cazzott|shii?take/g;

const CIFRE = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b' };
const nudo = t => t.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '');
const sfuso = t => nudo(t).replace(/[0134578]/g, c => CIFRE[c] ?? ' ').replace(/[^a-z]+/g, ' ').trim();
// «cazz» trova anche «caaazzz», ma non «Cazorla»
const TROVA = new RegExp(RADICI.map(r => [...r].map(c => c + '+').join('')).join('|'));
export const pulito = testo => {
  const t = sfuso(testo).replace(INNOCENTI, '');
  return !TROVA.test(t.replaceAll(' ', '')) && !t.split(' ').some(x => PAROLE.has(x) || PAROLE.has(x.replace(/(.)\1+/g, '$1')));
};

// Uguali anche se cambiano maiuscole, accenti, spazi o trattini
export const chiaveNome = t => nudo(t).replace(/[^a-z0-9]/g, '');
// Senza articolo è riservato solo chi gioca più volte, cioè il Rezz: Renzo, Pierina e Cugino sono nomi che al tavolo può avere chiunque
const RISERVATI = new Set([...RIVALI.map(r => r.nome), ...RIVALI.filter(r => r.giocate > 1).map(r => r.nome.replace(/^(Il|La|Lo) /, '')), 'Admin', 'Fungiatt', 'Fungiatt Ticino', 'Tu'].map(chiaveNome));

// Restituisce che cosa non va, oppure null. Solo lettere, cifre, spazi, apostrofi e trattini: niente indirizzi, email o codice.
export function difetto(testo, { lungo = 20, riservati = true } = {}) {
  if (typeof testo !== 'string' || !/^[\p{Script=Latin}\d '’-]+$/u.test(testo) || !/\p{L}/u.test(testo)) return 'Usa solo lettere, cifre, spazi, apostrofi e trattini.';
  if ([...testo].length < 2 || [...testo].length > lungo) return `Da 2 a ${lungo} caratteri.`;
  if (testo.replace(/\D/g, '').length > 4) return 'Troppe cifre: i numeri di telefono tienili per te.';
  if (riservati && RISERVATI.has(chiaveNome(testo))) return 'Questo nome è già di qualcuno del paese.';
  return pulito(testo) ? null : 'Questo al tavolo non si può dire. Provane un altro.';
}
// Un nome già preso prende un numero: Marta, Marta_1, Marta_2. Nei nomi scelti il trattino basso non è ammesso, quindi non si confondono.
export const conNumero = (nome, n) => n ? `${nome}_${n}` : nome;
export const senzaNumero = nome => nome.replace(/_\d+$/, '');
export const ordina = testo => String(testo ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();

// I nomi della classifica pubblica: [fungo, carattere, paese], come posizioni negli elenchi di CLASSIFICA
export const componi = ({ funghi, caratteri, paesi }, [a, b, c]) => `${funghi[a]} ${caratteri[b]} ${paesi[c]}`;
export const nomeValido = ({ funghi, caratteri, paesi }, n) => Array.isArray(n) && n.length === 3 && [funghi, caratteri, paesi].every((l, i) => Number.isInteger(n[i]) && n[i] >= 0 && n[i] < l.length);
