// Server locale: serve il gioco e l'admin, e salva le modifiche dell'admin in src/dati.js. Ascolta solo su questo computer.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { controlla } from '../src/controlla.js';
import { scriviDati } from './scrivi-dati.mjs';

const RADICE = fileURLToPath(new URL('..', import.meta.url)), PORTA = Number(process.env.PORT) || 8137;
const TIPI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.txt': 'text/plain; charset=utf-8' };
const MASSIMO = 2_000_000;

export function creaServer({ salva = scriviDati, porta = PORTA } = {}) {
  const ospiti = () => { const n = server.address()?.port ?? porta; return [`localhost:${n}`, `127.0.0.1:${n}`]; };
  const server = createServer(async (req, res) => {
    const rispondi = (stato, corpo) => res.writeHead(stato, { 'Content-Type': TIPI['.js'].replace('text/javascript', 'application/json'), 'Cache-Control': 'no-store' }).end(JSON.stringify(corpo));
    try {
      // Un altro sito aperto nel browser non deve poter leggere o scrivere qui
      if (!ospiti().includes(req.headers.host)) return rispondi(403, { errori: ['Indirizzo non ammesso.'] });
      const { pathname } = new URL(req.url, 'http://localhost');
      if (pathname === '/api/dati') {
        if (req.method === 'GET') return rispondi(200, { salva: true });
        if (req.method !== 'POST') return rispondi(405, { errori: ['Metodo non ammesso.'] });
        if (!ospiti().some(o => req.headers.origin === `http://${o}`) || req.headers['content-type'] !== 'application/json') return rispondi(403, { errori: ['Richiesta non ammessa.'] });
        const pezzi = [];
        let peso = 0;
        for await (const pezzo of req) { if ((peso += pezzo.length) > MASSIMO) return rispondi(413, { errori: ['Dati troppo grandi.'] }); pezzi.push(pezzo); }
        let dati;
        try { dati = JSON.parse(Buffer.concat(pezzi)); } catch { return rispondi(400, { errori: ['Dati non leggibili.'] }); }
        const errori = controlla(dati);
        if (errori.length) return rispondi(422, { errori });
        salva(dati);
        return rispondi(200, { salvato: true });
      }
      const file = resolve(RADICE, '.' + decodeURIComponent(pathname === '/' ? '/index.html' : pathname));
      // Solo tipi noti, dentro la cartella e fuori dalle cartelle nascoste
      if (!file.startsWith(RADICE) || file.slice(RADICE.length).split(sep).some(x => x.startsWith('.')) || !TIPI[extname(file)]) return rispondi(404, { errori: ['Non trovato.'] });
      const corpo = await readFile(file);
      res.writeHead(200, { 'Content-Type': TIPI[extname(file)], 'Cache-Control': 'no-store' }).end(corpo);
    } catch (e) {
      if (e.code === 'ENOENT' || e instanceof URIError) return rispondi(404, { errori: ['Non trovato.'] });
      console.error(e);
      rispondi(500, { errori: ['Salvataggio non riuscito: ' + e.message] });
    }
  });
  return server;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  creaServer().listen(PORTA, '127.0.0.1', () => console.log(`Gioco: http://localhost:${PORTA}\nAdmin: http://localhost:${PORTA}/admin.html`));
}
