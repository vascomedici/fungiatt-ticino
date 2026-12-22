# Fungiatt Ticino

Quattro sabati, una gerla e nessuna vergogna. Un gioco goliardico nel browser: scegli dove e quando andare a funghi nella Svizzera italiana, leggi gli indizi e sopravvivi agli imprevisti.

**Gioca:** https://vascomedici.github.io/fungiatt-ticino/

## Come funziona

1. **Commissione.** All'inizio qualcuno in paese ti chiede qualcosa: chili per il grotto, una specie precisa per la zia, tre valli per l'ente turistico. Ne scegli una fra tre.
2. **Cartina.** Oltre alla meteo ci sono eventi di valle (derby, polentata, rally, pranzo dalla zia) e voci di paese. Ogni stagione qualcuno ha la vena giusta e qualcuno la luna storta: il gioco tiene il conto di chi ci azzecca.
3. **Bosco a tappe.** A ogni tappa scegli fra due sentieri o torni alla macchina. La prima è sicura, poi il rischio sale. Un guaio ti costa una parte della gerla e chiude la giornata.
4. **Funghi da riconoscere.** Ogni fungo ha uno o due segni: baffi, cravatta, calze a righe. Alcuni segni sono cattivi, cambiano a ogni stagione e il primo freddo ne aggiunge uno. Il taccuino ricorda quello che hai scoperto. Specie e segni sono inventati e non servono a riconoscere i funghi veri.
5. **Personaggi con memoria.** Il Renzo, la Carmela, la Pierina e il Fausto hanno una storia in tre puntate. Come li tratti decide come continua e se ti danno una mano.
6. **Posto segreto.** Una volta a stagione, il secondo o il terzo sabato, il gioco diventa una radura vista dall’alto: muovi il tuo personaggio una casella alla volta, mentre la guardia fa il giro e il Renzo ti ruba i funghi. Come stai con la Pierina cambia quello che trovi.
7. **Domenica.** Controllo, risotto, grotto, vendita, sopralluogo, divano o visita: ogni scelta cambia anche il sabato dopo. Peso, orari e patentino contano ai controlli sulla strada.
8. **Classifica del grotto.** I personaggi giocano la tua stessa stagione. Il Rezz è sempre primo.

I «?» spiegano le regole che non si vedono: che cosa cambia con l’ora di partenza, quanta pioggia ci vuole, quanto si rischia ai controlli.

Record e giorni di fila restano nel browser di chi gioca. Il record riparte da zero se cambia il numero di sabati, perché i punti non si potrebbero confrontare. Il gioco non raccoglie né invia dati.

## In locale

Serve solo Node, versione 18 o successiva. Non c'è nulla da installare o compilare.

```bash
npm start   # gioco: http://localhost:8137, admin: http://localhost:8137/admin.html
npm test
```

L'**admin** modifica domande, risposte, probabilità, gadget, funghi e segni, personaggi, commissioni, domeniche, bosco, eventi, voci, rivali, valli, posto segreto, spiegazioni e testi, con un simulatore che mostra l'effetto sul punteggio. Salva in `src/dati.js` e tiene le versioni precedenti in `.storico/`. Il salvataggio funziona solo in locale: online l'admin serve per provare.

| Cosa | File |
|---|---|
| Tutti i contenuti e le probabilità | `src/dati.js`, scritto dall'admin |
| Formule, gadget, funghi, storie, commissioni, bosco, controlli | `src/gioco.js` |
| Validità dei dati | `src/controlla.js` |
| Giocatori automatici, rivali e classifica | `src/simula.js` |
| Posto segreto: radure e regole | `src/radura.js` |
| Posto segreto: disegno e comandi | `src/radura-vista.js`, `radura.css` |
| Pagina per provarlo da solo | `radura.html`, `src/radura-pagina.js` |
| Spiegazioni dei «?» | `src/aiuti.js` |
| Record e giorni di fila | `src/record.js` |
| Illustrazioni, icone e cartina | `src/disegni.js` |
| Schermate del gioco e dell'admin | `src/main.js`, `src/admin.js` |
| Server locale | `strumenti/server.mjs` |
| Confini, rigenerabili | `strumenti/genera-mappa.mjs` |

## Licenza e avvertenze

Tutti i diritti riservati agli autori. Si gioca sotto la propria responsabilità, senza garanzie: vedi [LICENSE](LICENSE).

È un gioco: multe e probabilità sono inventate e le regole sulla raccolta sono semplificate. I funghi veri falli controllare da un esperto.

Confini e laghi: © swisstopo. Caratteri: Josefin Sans e Libre Franklin, licenza SIL OFL 1.1 (vedi `font/`).
