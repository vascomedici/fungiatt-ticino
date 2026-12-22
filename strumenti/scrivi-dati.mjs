import { writeFileSync, renameSync, copyFileSync, mkdirSync } from 'node:fs';
import { SEZIONI } from '../src/controlla.js';

export const FILE_DATI = new URL('../src/dati.js', import.meta.url);

const INTESTAZIONE = `// Tutti i contenuti e le probabilità del gioco. Si modificano dall'admin (npm start, poi /admin.html), che riscrive questo file.
// Regole reali, semplificate per il gioco. Importi delle multe e probabilità sono inventati.
// TI: 3 kg a testa, divieto 20-7, sequestro totale fuori orario (legge cantonale 30.5.2005, tio.ch)
// GR: 2 kg a testa, raccolta chiusa dal 1° al 10 del mese (gr-lex.gr.ch)
// IT: titolo a pagamento, giornaliero 5 euro in Piemonte (regione.piemonte.it); 3 kg (legge 352/1993)
// GIOCATORI: partenze = una a caso ogni stagione, viaggio = ore di strada fino a ogni valle (differenze fra le città da OpenStreetMap)
// VALLI: pos = coordinate svizzere LV95, folla 0-1, habitat = generosità del bosco
`;

export const testoDati = dati => INTESTAZIONE + SEZIONI.map(nome => `\nexport const ${nome} = ${JSON.stringify(dati[nome], null, 2)};\n`).join('');

// Tiene una copia della versione precedente in .storico/, poi scrive accanto e rinomina:
// un'interruzione a metà non lascia il gioco senza dati
export function scriviDati(dati) {
  const storico = new URL('../.storico/', import.meta.url);
  mkdirSync(storico, { recursive: true });
  copyFileSync(FILE_DATI, new URL(`dati-${new Date().toISOString().replace(/[:.]/g, '-')}.js`, storico));
  const provvisorio = new URL('dati.js.tmp', FILE_DATI);
  writeFileSync(provvisorio, testoDati(dati));
  renameSync(provvisorio, FILE_DATI);
}
