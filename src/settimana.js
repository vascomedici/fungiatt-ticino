// Le partite della settimana: sono numerate, e la numero n ha la stessa stagione per tutti. In classifica resta la migliore di ognuno, e il lunedì si riparte.
// La settimana si chiama col suo lunedì, AAAA-MM-GG. Il seme di una partita è «lunedì/numero».
const GIORNO = 86_400_000;
export function lunediDi(giorno) {
  const t = Date.parse(giorno + 'T00:00:00Z');
  return new Date(t - (new Date(t).getUTCDay() + 6) % 7 * GIORNO).toISOString().slice(0, 10);
}
export const questaSettimana = () => lunediDi(new Date().toLocaleDateString('sv')); // con l'ora di chi gioca
export const semeDi = (lunedi, numero) => `${lunedi}/${numero}`;
export function leggiSeme(seme) {
  const [, lunedi, numero] = /^(\d{4}-\d\d-\d\d)\/(\d+)$/.exec(seme) ?? [];
  return { lunedi, numero: Number(numero) };
}
