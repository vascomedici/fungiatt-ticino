// Rigenera src/mappa.js dai confini ufficiali: node strumenti/genera-mappa.mjs
import { writeFileSync } from 'node:fs';

const API = 'https://api3.geo.admin.ch/rest/services/api/MapServer';
const OVEST = 2666000, NORD = 1170000, SCALA = 1000 / 150000; // viewBox larga 1000 = 150 km

const chiedi = async (percorso, parametri) => {
  const r = await fetch(`${API}/${percorso}?${new URLSearchParams({ returnGeometry: 'true', geometryFormat: 'geojson', sr: '2056', ...parametri })}`);
  if (!r.ok) throw new Error(`${percorso}: HTTP ${r.status}`);
  const { results } = await r.json();
  if (!results.length) throw new Error(`Nessun risultato: ${JSON.stringify(parametri)}`);
  return results;
};
const confine = async (livello, campo, nome) => {
  const trovati = await chiedi('find', { layer: `ch.swisstopo.swissboundaries3d-${livello}-flaeche.fill`, searchField: campo, searchText: nome, contains: 'false' });
  return trovati.find(f => f.properties.is_current_jahr) ?? trovati[0];
};
const lago = async (e, n) => (await chiedi('identify', {
  geometryType: 'esriGeometryPoint', geometry: `${e},${n}`, layers: 'all:ch.swisstopo.swisstlm3d-gewaessernetz',
  tolerance: '0', mapExtent: '2690000,1080000,2730000,1120000', imageDisplay: '1000,1000,96',
}))[0];

// Douglas-Peucker: linee spezzate da manifesto invece di migliaia di punti
const semplifica = (p, tol) => {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  let max = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = L ? Math.abs(dy * (p[i][0] - a[0]) - dx * (p[i][1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    if (d > max) [max, k] = [d, i];
  }
  return max > tol ? [...semplifica(p.slice(0, k + 1), tol).slice(0, -1), ...semplifica(p.slice(k), tol)] : [a, b];
};
const area = p => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2);
const tracciato = ({ geometry: g }, tol) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).flat()
  .map(anello => anello.map(([e, n]) => [(e - OVEST) * SCALA, (NORD - n) * SCALA]))
  .filter(p => area(p) > 12)
  .map(p => 'M' + semplifica(p, tol).slice(0, -1).map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('');

const [ticino, moesano, bregaglia, poschiavo, brusio, verbano, ceresio, ...vicini] = await Promise.all([
  confine('kanton', 'name', 'Ticino'), confine('bezirk', 'name', 'Moesa'),
  ...['Bregaglia', 'Poschiavo', 'Brusio'].map(n => confine('gemeinde', 'gemname', n)),
  lago(2701000, 1109000), lago(2718000, 1094500),
  ...['Graubünden', 'Uri', 'Valais'].map(n => confine('kanton', 'name', n)),
]);
const T = 1.6;
writeFileSync(new URL('../src/mappa.js', import.meta.url), `// Generato da strumenti/genera-mappa.mjs. Dati: © swisstopo (swissBOUNDARIES3D, swissTLM3D)
export const proietta = (e, n) => [(e - ${OVEST}) * ${SCALA}, (${NORD} - n) * ${SCALA}];
export const TERRITORI = ${JSON.stringify({ ticino: tracciato(ticino, T), moesano: tracciato(moesano, T), bregaglia: tracciato(bregaglia, T), poschiavo: tracciato(poschiavo, T) + tracciato(brusio, T) }, null, 2)};
// Resto della Svizzera: tutto ciò che resta scoperto è Italia
export const RESTO_CH = ${JSON.stringify(vicini.map(c => tracciato(c, T)).join(''))};
export const LAGHI = ${JSON.stringify([tracciato(verbano, 1), tracciato(ceresio, 1)], null, 2)};
`);
