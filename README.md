# Fungiatt Ticino

Otto sabati, una gerla e nessuna vergogna. Un gioco goliardico nel browser: scegli dove e quando andare a funghi nella Svizzera italiana, leggi gli indizi e sopravvivi agli imprevisti.

**Gioca:** https://vascomedici.github.io/fungiatt-ticino/

## In locale

Servono Python 3 per il server e Node per i test. Non c'è nulla da installare o compilare.

```bash
npm start   # http://localhost:8137
npm test
```

| Cosa | File |
|---|---|
| Valli, regole, imprevisti e testi | `src/dati.js` |
| Formule e probabilità | `src/gioco.js` |
| Illustrazioni e cartina | `src/disegni.js` |
| Schermate | `src/main.js` |
| Confini, rigenerabili | `strumenti/genera-mappa.mjs` |

## Avvertenze

È un gioco: multe e probabilità sono inventate e le regole sulla raccolta sono semplificate. I funghi veri falli controllare da un esperto.

Confini e laghi: © swisstopo. Caratteri: Josefin Sans e Libre Franklin, licenza SIL OFL 1.1 (vedi `font/`).
