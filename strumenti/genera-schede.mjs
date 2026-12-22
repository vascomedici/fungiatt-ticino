// Riscrive src/schede.js: le schede del posto segreto, tutte 4 per 4 e con una sola soluzione. Si lancia con node strumenti/genera-schede.mjs
// Prova ogni disposizione di abeti e funghi cattivi, trova tutte le soluzioni e cerca una coppia di indizi che ne lasci una sola.
import { writeFileSync } from 'node:fs';
import { CASELLE, CHI, PEZZI, gira, risolvi } from '../src/radura.js';

const TIPI = [{ abeti: 1, cattivi: 2, quante: 60 }, { abeti: 2, cattivi: 1, quante: 60 }];
const cifra = l => l.map(i => i.toString(16)).join('');
const combina = (l, n) => n ? l.flatMap((x, i) => combina(l.slice(i + 1), n - 1).map(r => [x, ...r])) : [[]];
const caselle = Array.from({ length: CASELLE }, (_, i) => i), ordina = l => [...l].sort((a, b) => a - b);

function schedeDi(abeti, cattivi) {
  const tutte = risolvi({ abeti, cattivi, indizi: [] }), conta = new Map();
  // un indizio: p o f e la casella. Per ogni coppia si tiene il conto delle soluzioni che la rispettano.
  for (const m of tutte) {
    const segni = [...CHI.map(c => 'p' + cifra([m[c].da])), ...PEZZI.map(c => 'f' + cifra([m[c].a ?? m[c]]))].sort();
    segni.forEach((a, i) => segni.slice(i + 1).forEach(b => { const v = conta.get(a + b); if (v) v.n++; else conta.set(a + b, { n: 1, m }); }));
  }
  return [...conta].filter(([, v]) => v.n === 1).map(([indizi, { m }]) => {
    const giri = CHI.filter(c => m[c].via.some(i => abeti.includes(i))).length;
    // più soluzioni restano con un indizio solo, più c'è da ragionare
    const resta = indizi.match(/../g).map(x => tutte.filter(t => x[0] === 'p' ? CHI.some(c => t[c].da === parseInt(x[1], 16)) : PEZZI.some(c => (t[c].a ?? t[c]) === parseInt(x[1], 16))).length);
    return { riga: [cifra(abeti), cifra(cattivi), indizi, cifra([...CHI.flatMap(c => [m[c].da, m[c].a]), m.tuo])].join(' '), giri, tosta: Math.min(...resta), indizi };
  });
}

let s = 7;
const caso = () => (s = s * 48271 % 2147483647) / 2147483647, righe = [];
for (const t of TIPI) {
  const posti = combina(caselle, t.abeti).flatMap(a => combina(caselle.filter(i => !a.includes(i)), t.cattivi).map(c => [a, c]))
    // una sola fra le otto versioni girate o allo specchio
    .filter(([a, c]) => { const nome = v => cifra(ordina(a.map(i => gira(i, v)))) + '.' + cifra(ordina(c.map(i => gira(i, v)))); return [1, 2, 3, 4, 5, 6, 7].every(v => nome(0) <= nome(v)); });
  const buone = posti.map(([a, c]) => schedeDi(a, c)
    // almeno uno gira attorno a un abete, un indizio è una persona e servono tutti e due
    .filter(x => x.giri && x.indizi.includes('p') && x.tosta > 1)).filter(l => l.length);
  console.log(`${t.abeti} abeti e ${t.cattivi} cattivi: ${posti.length} posti, ${buone.flat().length} schede con un giro`);
  // al massimo una scheda per posto, di difficoltà media: né ovvia né da emicrania
  const scelte = buone.map(l => { const m = l.sort((x, y) => x.tosta - y.tosta), centro = m.slice(Math.floor(m.length * 0.3), Math.max(1, Math.ceil(m.length * 0.7))); return centro[Math.floor(caso() * centro.length)] ?? m[0]; }).map(x => [caso(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, t.quante);
  console.log(`  scelte ${scelte.length}, soluzioni che restano con un indizio solo: da ${Math.min(...scelte.map(x => x.tosta))} a ${Math.max(...scelte.map(x => x.tosta))}, giri ${[1, 2, 3].map(g => scelte.filter(x => x.giri === g).length)}`);
  righe.push(...scelte.map(x => x.riga));
}
writeFileSync(new URL('../src/schede.js', import.meta.url), `// Scritto da strumenti/genera-schede.mjs. Ogni riga: abeti, funghi cattivi, due indizi (p persona, f porcino) e soluzione, una cifra esadecimale per casella.\nexport const SCHEDE = [\n${righe.map(r => `  '${r}',`).join('\n')}\n];\n`);
