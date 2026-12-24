# Fungiatt Ticino

Quattro sabati, una gerla e nessuna vergogna. Un gioco goliardico nel browser: scegli dove e quando andare a funghi nella Svizzera italiana, leggi gli indizi e sopravvivi agli imprevisti.

**Gioca:** https://vascomedici.github.io/fungiatt-ticino/

## Come funziona

1. **Chi va a funghi.** Ticinese con l'Impreza, Frontaliere con la Panda o Svizzero tedesco col macchinone, maschio o femmina. Ognuno ha i suoi pregi, i suoi difetti e il suo record. Maschio o femmina cambia solo disegni e testi.
2. **Commissione.** Qualcuno ti chiede qualcosa: chili per il grotto, chanterelles per la zia, tre valli per l'ente turistico. Ne scegli una fra tre: due sono del tuo personaggio, una è del paese. Le storie cambiano, premi e difficoltà sono uguali per tutti. Cambia anche la partenza: ogni personaggio ha le sue città, una a caso ogni stagione, e chi abita lontano arriva più tardi.
3. **Cartina.** Oltre alla meteo ci sono eventi di valle (derby, polentata, rally, pranzo dalla zia) e voci di paese. Ogni stagione qualcuno ha la vena giusta e qualcuno la luna storta: il gioco tiene il conto di chi ci azzecca.
4. **Bosco a tappe.** A ogni tappa scegli fra due sentieri o torni alla macchina. La prima è sicura, poi il rischio sale. Un guaio ti costa una parte della gerla e chiude la giornata. Per strada, nel bosco e al ritorno capitano anche gli imprevisti, alcuni solo in certe valli. Ci sono pure i temi di cui si discute al grotto (lupo, sussidi, ristorni, accordi bilaterali, aggregazioni): si ride di tutti, senza partiti e senza politici.
5. **Funghi da riconoscere.** Ogni fungo ha uno o due segni: baffi, cravatta, calze a righe. Alcuni segni sono cattivi, cambiano a ogni stagione e il primo freddo ne aggiunge uno, fra due sospetti. Quelli che hai scoperto li ripassi la domenica sera, poi nel bosco vai a memoria. Oppure compri il taccuino. Specie e segni sono inventati e non servono a riconoscere i funghi veri.
6. **Personaggi con memoria.** Il Renzo, la Carmela, la Pierina e il Fausto hanno una storia in tre puntate. Come li tratti decide come continua e se ti danno una mano.
7. **Posto segreto.** Una volta a stagione, il secondo o il terzo sabato, al posto dell’uscita c’è un rompicapo su una griglia 4×4. Il Renzo fa 3 passi, la Carmela 2 e la Pierina 1, sempre dritti e girando solo attorno agli abeti: scopri da dove partono, a quale porcino arrivano e dove sta il tuo. Ogni scheda ha una sola soluzione. Gli aiuti costano chili, e come stai con la Pierina cambia il prezzo. Le istruzioni si aprono da sole solo la prima volta, poi stanno sotto «Regole».
8. **Quiz.** Una volta a stagione, andando in valle o tornando a casa, tre personaggi ti fanno una domanda a testa sul Ticino e dintorni. La scusa cambia con la valle: la colonna al Gottardo, il postale in curva, la dogana. Una domanda su tre è tosta e vale anche reputazione. Ogni risposta giusta vale una dritta, sbagliare non costa niente. Dopo la risposta c'è il link alla fonte e, a volte, una curiosità.
9. **Domenica.** Controllo, risotto, grotto, vendita, sopralluogo, divano o visita: ogni volta ne trovi al massimo quattro, e la scelta cambia anche il sabato dopo. Peso, orari e patentino contano ai controlli sulla strada.
10. **Classifica del grotto.** I personaggi giocano la tua stessa stagione, chi meglio e chi peggio. Il Rezz la gioca dieci volte e tiene la migliore: è forte, ma si può battere.
11. **Classifica della settimana.** Ogni settimana le partite sono le stesse per tutti, nello stesso ordine. Se ne giocano quante si vuole, conta la migliore e il lunedì si riparte. I personaggi, segnati «del paese», e la gente vera stanno in una fila sola, così la classifica non è mai vuota. Con almeno 5 persone vere compare «Solo gente vera», che toglie i personaggi. Chi finisce una partita ci entra da sé, con un nome composto dal gioco che può cambiare. Con gli amici si gioca anche a una tavolata, aperta con un link, dove il nome lo si scrive. Niente email né password.

I «?» spiegano le regole che non si vedono: che cosa cambia con l’ora di partenza, quanta pioggia ci vuole, quanto si rischia ai controlli.

La casetta in alto e il tasto indietro del telefono riportano alla copertina in qualunque momento. La partita resta da parte e riprende dalla stessa schermata, anche dopo aver chiuso la pagina. Ne resta una alla volta: cominciandone un’altra, quella vecchia si perde e non si rigioca.

Record, numero di partite della settimana, istruzioni già lette e partita a metà restano nel browser di chi gioca. Il record riparte da zero se cambia il numero di sabati, perché i punti non si potrebbero confrontare. Il gioco invia dati solo alla classifica condivisa: quando si finisce una partita, o ci si siede a una tavolata.

## In locale

Serve solo Node, versione 22.13 o successiva. Non c'è nulla da installare o compilare.

```bash
npm start   # gioco: http://localhost:8137, admin: http://localhost:8137/admin.html
npm test
```

L'**admin** modifica domande, risposte, probabilità, chi va a funghi, gadget, funghi e segni, personaggi, commissioni, domeniche, bosco, eventi, voci, rivali, valli, posto segreto, quiz, classifica, spiegazioni e testi, con un simulatore che mostra l'effetto sul punteggio. Salva in `src/dati.js` e tiene le versioni precedenti in `.storico/`. Il salvataggio funziona solo in locale: online l'admin serve per provare.

Nei testi le graffe cambiano le parole a seconda di chi gioca: `{lui|lei}` per maschio e femmina, `{ticinese|frontaliere|svizzero tedesco}` per i tre personaggi. Si possono mettere una dentro l'altra. Una parola sola, come `{quanto}`, è un numero del gioco.

| Cosa | File |
|---|---|
| Tutti i contenuti e le probabilità | `src/dati.js`, scritto dall'admin |
| Formule, gadget, funghi, storie, commissioni, bosco, controlli | `src/gioco.js` |
| Chi gioca e testi che cambiano con lui | `src/chi.js` |
| Validità dei dati | `src/controlla.js` |
| Giocatori automatici, rivali e classifica | `src/simula.js` |
| Aggiornamento automatico dopo una pubblicazione | `src/novita.js` |
| Posto segreto: regole del rompicapo | `src/radura.js` |
| Posto segreto: le schede, rigenerabili | `src/schede.js`, `strumenti/genera-schede.mjs` |
| Posto segreto: disegno, istruzioni e comandi | `src/radura-vista.js`, `radura.css` |
| Pagina per provarlo da solo | `radura.html`, `src/radura-pagina.js` |
| Spiegazioni dei «?» | `src/aiuti.js` |
| Record e migliore della settimana | `src/record.js` |
| Settimana, numero e seme delle partite | `src/settimana.js` |
| Partita lasciata a metà | `src/ripresa.js` |
| Illustrazioni, icone e cartina | `src/disegni.js` |
| Schermate del gioco e dell'admin | `src/main.js`, `src/admin.js` |
| Classifica condivisa: schermate e invio | `src/classifica-vista.js`, `src/classifica.js` |
| Classifica condivisa: ricalcolo dei punti dalle scelte | `src/rigioca.js` |
| Nomi composti e filtro dei soprannomi | `src/parolacce.js` |
| Classifica condivisa: server e database | `server/` |
| Server locale | `strumenti/server.mjs`, `strumenti/d1-locale.mjs` |
| Confini, rigenerabili | `strumenti/genera-mappa.mjs` |

## Classifica condivisa

Il browser manda le scelte della partita, non i punti: il server rigioca la stagione con le stesse regole e li conta. La stagione dipende solo dal lunedì e dal numero della partita, quindi la terza partita della settimana è la stessa per tutti, anche per chi sta a un tavolo. Di ognuno tiene la partita migliore della settimana. Chi gioca è riconosciuto da una chiave a caso che resta nel suo browser: il server ne conserva solo l'impronta.

- **Chi c'è:** chiunque finisca una partita, senza eccezioni. Prima di partire il gioco lo dice.
- **Settimana:** da lunedì a domenica, con l'ora di chi gioca. Il lunedì il server accetta ancora le partite della settimana appena finita. I personaggi hanno i punti della partita 1, il Rezz la migliore di dieci. Il numero si cambia nell'admin.
- **Nomi pubblici:** si compongono da tre elenchi (fungo, carattere, paese), quindi non c'è niente da moderare. Quello proposto è libero, e chi ne sceglie uno già preso riceve un numero: `_1`, `_2`.
- **Tavolate:** soprannome libero, visibile a chi è seduto. Quello di chi tiene il tavolo compare anche nell'invito. Passa dal filtro di `src/parolacce.js`, e chi ha aperto il tavolo può far alzare qualcuno. Senza soprannome vale il nome composto.
- **Conservazione:** punteggi 60 giorni, giocatori inattivi un anno. Chi vuole si cancella da solo.
- **Limiti:** chi cancella i dati del browser, o usa un altro dispositivo, può rigiocare una partita sapendo già com'è. Chi è stato fatto alzare può tornare con il link da un altro browser, come una persona nuova.

Se cambia l'ordine delle schermate in `src/main.js`, va cambiato anche `src/rigioca.js`. Una schermata nuova va aggiunta a `SCHERMI` e comincia con `tappa`, così la partita si può riprendere da lì. Se una modifica cambia le regole, i punti già contati nella settimana restano: conviene pubblicarla di lunedì. Gioco e server vanno pubblicati insieme, prima il server.

In locale la classifica funziona già, con un database nel file nascosto `.classifica.sqlite`. Online gira su Cloudflare, nel piano gratuito, con i dati nell'Unione europea. Per rifarla da zero su un altro account, da `server/`:

```bash
npx wrangler login --use-keyring --scopes account:read user:read workers:write workers_scripts:write d1:write   # solo i permessi che servono
npx wrangler d1 create fungiatt-classifica --jurisdiction eu   # dati nell'UE, si decide solo adesso. Copiare database_id in wrangler.toml
npx wrangler d1 execute fungiatt-classifica --remote --file schema.sql
npx wrangler deploy
```

L'indirizzo che risponde `wrangler deploy` va scritto in `INDIRIZZO`, dentro `src/classifica.js`. Finché è vuoto, online la classifica non compare. Se cambiano regole, dati, quiz o filtro dei nomi, oltre al push va pubblicato anche il server con `npx wrangler deploy`. Per grafica e schermate basta il push.

## Licenza e avvertenze

Tutti i diritti riservati agli autori. Si gioca sotto la propria responsabilità, senza garanzie: vedi [LICENSE](LICENSE).

È un gioco: multe e probabilità sono inventate e le regole sulla raccolta sono semplificate. I funghi veri falli controllare da un esperto.

Confini e laghi: © swisstopo. Caratteri: Josefin Sans e Libre Franklin, licenza SIL OFL 1.1 (vedi `font/`).
