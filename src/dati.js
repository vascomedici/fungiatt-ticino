// Tutti i contenuti e le probabilità del gioco. Si modificano dall'admin (npm start, poi /admin.html), che riscrive questo file.
// Regole reali, semplificate per il gioco. Importi delle multe e probabilità sono inventati.
// TI: 3 kg a testa, divieto 20-7, sequestro totale fuori orario (legge cantonale 30.5.2005, tio.ch)
// GR: 2 kg a testa, raccolta chiusa dal 1° al 10 del mese (gr-lex.gr.ch)
// IT: titolo a pagamento, giornaliero 5 euro in Piemonte (regione.piemonte.it); 3 kg (legge 352/1993)
// VALLI: pos = coordinate svizzere LV95, viaggio = ore da Bellinzona, folla 0-1, habitat = generosità del bosco

export const PARAMETRI = {
  "controlloInRegola": 0.12,
  "controlloInfrazione": 0.4,
  "controlloExtra": 0.1,
  "controlloTappa": 0.02,
  "nascondi": 0.45,
  "chiacchiera": 0.3,
  "multaNascondi": 2,
  "multaChiacchiera": 1.5,
  "recidiva": 0.5,
  "dubbi": 0.25,
  "tossici": 0.4,
  "micologia": 0.15,
  "quotaTappa": 0.22,
  "affinita": 1.5,
  "rischioTappa": 0.06,
  "tappeMassime": 6,
  "sorpresa": 0.12,
  "kgMassimi": 8.5,
  "gradiIdeali": 14,
  "erroreOcchio": 0.2,
  "luceDalle": 6.5,
  "resaBuio": 0.75,
  "settimanaPiovosa": 0.55,
  "favonio": 0.25,
  "eventiSabato": 4,
  "vociSabato": 3,
  "budget": 150,
  "postiZaino": 3,
  "prezzoKg": 80,
  "costoGrotto": 25,
  "repGrotto": 4,
  "costoPatentino": 5,
  "orePatentino": 2,
  "puntiKg": 100,
  "puntiRep": 25
};

export const GADGET = {
  "libro": {
    "nome": "Libro sui funghi",
    "prezzo": 30,
    "testo": "Edizione 1974, macchie di risotto a pagina 83. Metà dei dubbi te li toglie subito.",
    "effetti": {
      "identifica": 0.5
    }
  },
  "app": {
    "nome": "Porcin-AI",
    "prezzo": 20,
    "testo": "Riconosce i funghi dal natel. È sempre sicurissima. Non sempre ha ragione.",
    "effetti": {
      "riconosce": 0.75
    }
  },
  "bilancino": {
    "nome": "Bilancino",
    "prezzo": 35,
    "testo": "Senza, il peso lo stimi a occhio. E il tuo occhio è ottimista.",
    "effetti": {
      "pesa": true
    }
  },
  "lampada": {
    "nome": "Lampada frontale",
    "prezzo": 30,
    "testo": "Forte come i bilux. Prima dell’alba raccogli funghi, invece di pigne.",
    "effetti": {
      "luce": true
    }
  },
  "thermos": {
    "nome": "Thermos a doppio fondo",
    "prezzo": 50,
    "testo": "La gabola più vecchia del bosco: sopra caffè, sotto porcini. Mai invertire.",
    "effetti": {
      "nascondi": 0.15
    }
  },
  "nocino": {
    "nome": "Nocino dell’Alfio",
    "prezzo": 25,
    "testo": "Scioglie la lingua. La tua, e quella di chi dovrebbe farti il verbale.",
    "effetti": {
      "chiacchiera": 0.3
    }
  },
  "gilet": {
    "nome": "Gilet arancione",
    "prezzo": 30,
    "testo": "I cacciatori ti vedono. I controllori anche.",
    "effetti": {
      "controllo": 1.05
    }
  },
  "campanaccio": {
    "nome": "Campanaccio",
    "prezzo": 30,
    "testo": "Appartenuto alla Bruna, tre volte reginetta. Gli animali lo rispettano.",
    "effetti": {
      "rischio": 0.8
    }
  },
  "ombrello": {
    "nome": "Ombrello della nonna",
    "prezzo": 15,
    "testo": "Pesa due chili e ha visto più temporali di te.",
    "effetti": {}
  },
  "igrometro": {
    "nome": "Igrometro",
    "prezzo": 50,
    "testo": "Misura quanto è umido il bosco. Il cugino lo odia.",
    "effetti": {
      "umidita": true
    }
  },
  "bassotto": {
    "nome": "Ugo, bassotto da funghi",
    "prezzo": 50,
    "testo": "Fiuto da campione, voce da allarme. Ti dice da che parte andare, e lo dice a tutta la valle.",
    "effetti": {
      "resa": 1.1,
      "fiuto": true,
      "controllo": 1.1
    }
  },
  "ferro": {
    "nome": "Ferro di cavallo",
    "prezzo": 30,
    "testo": "Trovato in un prato. Il cavallo non era d’accordo.",
    "effetti": {
      "fortuna": 2
    }
  }
};

export const IMPREVISTI = [
  {
    "id": "frontaliere",
    "titolo": "Il frontaliere delle 4:30",
    "testo": "Furgone targato Varese, lampada da minatore in fronte. È in piedi dalle due e ha già la gerla mezza piena. Lunedì, comunque, sarà al lavoro prima di te.",
    "scena": "frontaliere",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI"
      ],
      "prima": 9
    },
    "scelte": [
      {
        "testo": "Seguilo di nascosto",
        "esiti": [
          {
            "testo": "Ti porta dritto alla sua fungaia. Rispetto.",
            "resa": 1.5
          },
          {
            "testo": "Se n’è accorto. Ti fa girare due ore attorno allo stesso castagno.",
            "resa": 0.6
          }
        ]
      },
      {
        "testo": "Offrigli un caffè dal thermos",
        "esiti": [
          {
            "testo": "Parlate di dogana e di suocere. Prima di andare ti indica un versante.",
            "resa": 1.2,
            "rep": 2
          }
        ]
      },
      {
        "testo": "Digli che qui è casa tua",
        "esiti": [
          {
            "testo": "«Anche i porcini fanno i pendolari», risponde. E si porta via gli ultimi.",
            "resa": 0.7,
            "rep": -2
          }
        ]
      },
      {
        "testo": "Accendi la tua lampada, più forte",
        "serve": "lampada",
        "esiti": [
          {
            "p": 6,
            "testo": "Duello di fasci nel buio. Vince il tuo, e il versante pure.",
            "resa": 1.35,
            "rep": 1
          },
          {
            "p": 4,
            "testo": "Si gira e ti fa i bilux col furgone. Perdi per abbagliamento.",
            "resa": 0.8
          }
        ]
      }
    ]
  },
  {
    "id": "zurighese",
    "titolo": "Lo Zurighese smarrito",
    "testo": "Zaino nuovo, cartina al contrario. «Grüezi! Grotto?». È in piedi esattamente sopra la tua fungaia.",
    "scena": "zurighese",
    "momento": "bosco",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Accompagnalo al grotto",
        "esiti": [
          {
            "testo": "Mattina persa, ma offre lui: comanda tre gazose e paga in contanti, con la mancia.",
            "resa": 0.7,
            "rep": 4,
            "franchi": 20
          }
        ]
      },
      {
        "testo": "Mandalo dalla parte opposta",
        "esiti": [
          {
            "p": 6,
            "testo": "Ringrazia tre volte. Un po’ ti vergogni, poi vedi i porcini.",
            "resa": 1.15,
            "rep": -1
          },
          {
            "p": 4,
            "testo": "Ritorna. Con tutta la sezione del Club alpino.",
            "resa": 0.5
          }
        ]
      },
      {
        "testo": "Rispondi solo in dialetto",
        "esiti": [
          {
            "testo": "Trova tutto «mega authentisch» e ti filma per un quarto d’ora.",
            "resa": 0.9,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "cinghiale",
    "titolo": "Il cinghiale",
    "testo": "Grufola sulla tua fungaia con l’aria del proprietario. Tecnicamente, lo è.",
    "scena": "cinghiale",
    "momento": "bosco",
    "quando": {},
    "scelte": [
      {
        "testo": "Fai rumore col bastone",
        "esiti": [
          {
            "p": 6,
            "testo": "Se ne va, senza fretta e senza rispetto.",
            "resa": 1.15,
            "rep": 1
          },
          {
            "p": 4,
            "testo": "Non si è spaventato lui. Ti sei spaventato tu.",
            "resa": 0.6,
            "rep": -1
          }
        ]
      },
      {
        "testo": "Aspetta che finisca",
        "esiti": [
          {
            "testo": "Buongustaio. Ti lascia le russole.",
            "resa": 0.65
          }
        ]
      },
      {
        "testo": "Arrampicati su un albero",
        "esiti": [
          {
            "testo": "Da lassù vedi una radura piena di porcini. Tutto calcolato.",
            "resa": 1.35
          },
          {
            "testo": "Lui se ne va dopo dieci minuti. Tu scendi dopo un’ora.",
            "resa": 0.7,
            "rep": -1
          }
        ]
      },
      {
        "testo": "Suona il campanaccio",
        "serve": "campanaccio",
        "esiti": [
          {
            "p": 9,
            "testo": "Scappa lui, scappano le marmotte, scappa anche la concorrenza.",
            "resa": 1.4,
            "rep": 1
          },
          {
            "p": 1,
            "testo": "Arriva tutto il branco. Pensava fosse ora di cena.",
            "resa": 0.6
          }
        ]
      }
    ]
  },
  {
    "id": "cacciatore",
    "titolo": "Il cacciatore",
    "testo": "È stagione di caccia, sei vestito di marrone e ti muovi a quattro zampe nel sottobosco. Non è la tua idea migliore.",
    "scena": "cacciatore",
    "momento": "bosco",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ],
      "mesi": [
        9
      ]
    },
    "scelte": [
      {
        "testo": "Alza le mani e grida «Fungiatt!»",
        "esiti": [
          {
            "p": 6,
            "testo": "Abbassa il fucile e ti chiede se hai visto un cervo. Il cervo è dietro di te.",
            "rep": 1,
            "resa": 0.95
          },
          {
            "p": 4,
            "testo": "Ride così forte che lo sentono fino al grotto.",
            "rep": -1,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Canta a squarciagola",
        "esiti": [
          {
            "testo": "Lui attacca con la seconda voce. Nasce una corale.",
            "rep": 4,
            "resa": 0.95
          },
          {
            "testo": "Il cervo è scappato. Il cacciatore, purtroppo, no.",
            "rep": -2,
            "resa": 0.8
          }
        ]
      },
      {
        "testo": "Cambia versante",
        "esiti": [
          {
            "testo": "Vivo e vegeto, su un versante dove non cresce niente.",
            "resa": 0.7
          }
        ]
      },
      {
        "testo": "Mettiti il gilet arancione",
        "serve": "gilet",
        "esiti": [
          {
            "testo": "Ti si vede da Göschenen. Lui ti saluta, tu raccogli in pace.",
            "resa": 1.2,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "fosso",
    "titolo": "L’auto nel fosso",
    "testo": "Strada sterrata, foglie bagnate, retromarcia ottimista. La ruota posteriore gira nel vuoto, molto bene.",
    "scena": "fosso",
    "momento": "strada",
    "quando": {},
    "scelte": [
      {
        "testo": "Fai un telefono al soccorso stradale",
        "esiti": [
          {
            "testo": "Professionali, veloci, indimenticabili: come la fattura.",
            "franchi": -90
          }
        ]
      },
      {
        "testo": "Chiama il cugino col trattore",
        "esiti": [
          {
            "p": 6,
            "testo": "Una cassa di birra e non se ne parla più. Cioè, ne parlerà per anni.",
            "franchi": -20,
            "rep": 1,
            "resa": 0.9
          },
          {
            "p": 4,
            "testo": "Adesso nel fosso ci sono l’auto e il trattore.",
            "franchi": -120,
            "resa": 0.6,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Lasciala lì e vai a funghi",
        "esiti": [
          {
            "testo": "Priorità chiarissime. La tiri fuori la sera, senza paraurti.",
            "resa": 1.2,
            "franchi": -60
          }
        ]
      },
      {
        "testo": "Metti il gilet e dirigi il traffico",
        "serve": "gilet",
        "esiti": [
          {
            "testo": "Un camionista ti scambia per il capocantiere e ti tira fuori in due minuti.",
            "resa": 1.2,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "vicino",
    "titolo": "Il Renzo del piano di sotto",
    "testo": "Da tre tornanti hai dietro la stessa Subaru bianca. È il tuo vicino. Dice che sta facendo jogging. In trainer e stivali.",
    "scena": "vicino",
    "momento": "strada",
    "quando": {},
    "scelte": [
      {
        "testo": "Depistalo",
        "esiti": [
          {
            "p": 6,
            "testo": "Lo lasci davanti a un magnifico prato di niente.",
            "rep": 2
          },
          {
            "p": 4,
            "testo": "Era una finta anche la sua. Ti ha seguito il figlio.",
            "resa": 0.65
          }
        ]
      },
      {
        "testo": "Dividi il posto con lui",
        "esiti": [
          {
            "testo": "Metà funghi, ma da stasera non parcheggia più davanti al tuo garage.",
            "resa": 0.75,
            "rep": 4
          }
        ]
      },
      {
        "testo": "Chiedigli cosa ci fa qui",
        "esiti": [
          {
            "testo": "Nega tutto, con un porcino che gli spunta dalla tasca del trainer.",
            "resa": 0.9,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Sguinzaglia l’Ugo",
        "serve": "bassotto",
        "esiti": [
          {
            "testo": "L’Ugo gli ruba uno stivale. Il Renzo torna alla Subaru saltellando.",
            "resa": 1.15,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Attacca il campanaccio alla sua Subaru",
        "serve": "campanaccio",
        "esiti": [
          {
            "testo": "Adesso lo senti arrivare da due valli. E anche i cervi.",
            "resa": 1.2,
            "rep": 3
          }
        ]
      }
    ]
  },
  {
    "id": "bilux",
    "titolo": "Tre colpi di bilux",
    "testo": "Un’auto ti viene incontro e ti fa i bilux tre volte. In codice vuol dire controllo, oppure mucca sulla strada. Oppure hai le luci spente.",
    "scena": "bilux",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Rispondi coi bilux",
        "esiti": [
          {
            "p": 6,
            "testo": "Solidarietà tra fungiatt: si ferma e ti dice dove è già passato lui.",
            "resa": 1.15,
            "rep": 2
          },
          {
            "p": 4,
            "testo": "Era il controllore, in libera uscita. La targa se l’è segnata lo stesso.",
            "resa": 0.95,
            "rep": -2
          }
        ]
      },
      {
        "testo": "Cambia strada",
        "esiti": [
          {
            "testo": "La deviazione passa da tre rotonde e un caseificio. Arrivi tardi, ma col formaggio.",
            "resa": 0.8,
            "rep": 2,
            "franchi": -10
          }
        ]
      },
      {
        "testo": "Tira dritto",
        "esiti": [
          {
            "testo": "Strada libera, bosco vuoto. Salutava la macchina dietro.",
            "resa": 1.25
          },
          {
            "testo": "Era una mucca. Grande, calma e convinta di avere la precedenza.",
            "resa": 0.75
          }
        ]
      }
    ]
  },
  {
    "id": "rolladen",
    "titolo": "Il rolladen della Carmela",
    "testo": "Attraversi il paese in punta di gomme. Al primo piano un rolladen si alza di due dita: ti ha visto, e fra poco lo saprà tutta la valle.",
    "scena": "rolladen",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Salutala con la mano",
        "esiti": [
          {
            "testo": "Il rolladen risponde: su, giù, su. Da oggi sei uno a posto.",
            "resa": 0.95,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Chiedile chi è già passato",
        "esiti": [
          {
            "p": 7,
            "testo": "Orari, targhe e peso delle gerle. Più precisa del bollettino ufficiale.",
            "resa": 1.2,
            "rep": 1
          },
          {
            "p": 3,
            "testo": "«Lei. Sabato scorso. Nel posto del Renzo».",
            "resa": 0.9,
            "rep": -2
          }
        ]
      },
      {
        "testo": "Nascondi la gerla e fischietta",
        "esiti": [
          {
            "testo": "È convinta che vai a messa. Di sabato, con gli scarponi.",
            "resa": 1.2
          },
          {
            "testo": "Il rolladen si chiude di colpo. Nel bosco trovi già sei dei suoi nipoti.",
            "resa": 0.65
          }
        ]
      },
      {
        "testo": "Offrile un dito di nocino",
        "serve": "nocino",
        "esiti": [
          {
            "testo": "Il rolladen sale fino in cima, per la prima volta dal 1994. Per sabato prossimo sa lei dove devi andare.",
            "rep": 3,
            "dritta": true
          }
        ]
      }
    ]
  },
  {
    "id": "temporale",
    "titolo": "Il temporale",
    "testo": "Cielo nero, primo tuono, e tu sei sotto l’unico albero isolato della valle.",
    "scena": "temporale",
    "momento": "bosco",
    "quando": {},
    "scelte": [
      {
        "testo": "Scendi subito",
        "esiti": [
          {
            "testo": "Saggio. Noioso, ma saggio.",
            "resa": 0.7,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Riparati in cascina",
        "esiti": [
          {
            "p": 7,
            "testo": "Dentro c’è l’Alfio con una bottiglia di nocino. Quando smette di piovere, non te ne accorgi.",
            "rep": 4,
            "resa": 0.75
          },
          {
            "p": 3,
            "testo": "Dentro c’è una capra. La cascina è sua.",
            "resa": 0.75
          }
        ]
      },
      {
        "testo": "Ancora cinque minuti",
        "esiti": [
          {
            "testo": "La pioggia manda a casa tutti gli altri. Il bosco è tuo.",
            "resa": 1.4
          },
          {
            "testo": "Scarponi pieni, natel annegato, dignità dispersa.",
            "franchi": -80,
            "resa": 0.8
          }
        ]
      },
      {
        "testo": "Apri l’ombrello della nonna",
        "serve": "ombrello",
        "esiti": [
          {
            "p": 8,
            "testo": "Bosco deserto e tu asciutto. La nonna, come sempre, aveva ragione.",
            "resa": 1.4,
            "rep": 1
          },
          {
            "p": 2,
            "testo": "Una raffica e ti ritrovi due valli più in là.",
            "resa": 0.8
          }
        ]
      }
    ]
  },
  {
    "id": "capre",
    "titolo": "Le capre della Rosina",
    "testo": "Dodici capre, la tua gerla incustodita e il tempo di allacciarti uno scarpone.",
    "scena": "capre",
    "momento": "bosco",
    "quando": {},
    "scelte": [
      {
        "testo": "Tuffati sulla gerla",
        "esiti": [
          {
            "testo": "Salvi quasi tutto, manico escluso.",
            "gerla": 0.85
          }
        ]
      },
      {
        "testo": "Chiama la Rosina",
        "esiti": [
          {
            "testo": "Arriva, ti sgrida e ti vende due formaggini. In quest’ordine.",
            "franchi": -15,
            "rep": 3,
            "gerla": 0.9
          }
        ]
      },
      {
        "testo": "Tratta con la capra capo",
        "esiti": [
          {
            "p": 4,
            "testo": "In cambio del pane posso ti accompagna ai porcini. Affare fatto.",
            "resa": 1.4,
            "rep": 1
          },
          {
            "p": 6,
            "testo": "Mangia il pane posso, i funghi e la licenza di condurre.",
            "gerla": 0.6
          }
        ]
      },
      {
        "testo": "Suona il campanaccio",
        "serve": "campanaccio",
        "esiti": [
          {
            "testo": "Ti scambiano per il capo. Per un’ora hai dodici capre e zero problemi.",
            "resa": 1.2,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "sbarra",
    "titolo": "La strada patriziale",
    "testo": "Sbarra, cartello di divieto e cassetta per i soldi. Il patriziato ha pensato a tutto, tranne che alle buche.",
    "scena": "sbarra",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Paga il pedaggio",
        "esiti": [
          {
            "testo": "Dieci franchi ben spesi: sopra non c’è nessuno.",
            "franchi": -10,
            "resa": 1.1
          }
        ]
      },
      {
        "testo": "Vai a piedi",
        "esiti": [
          {
            "testo": "Seicento metri di dislivello. A metà ti supera la posta, che suona pure il clacson.",
            "resa": 0.8,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Prova la gabola: «Conosco il presidente»",
        "esiti": [
          {
            "testo": "Sei davvero suo cugino. In valle lo sono tutti.",
            "resa": 1.15,
            "rep": 1
          },
          {
            "testo": "«Piacere», dice l’uomo dietro la sbarra. «Il presidente. Lei è la prossima trattanda».",
            "franchi": -60,
            "rep": -2
          }
        ]
      },
      {
        "testo": "Metti il gilet: «Manutenzione»",
        "serve": "gilet",
        "esiti": [
          {
            "p": 8,
            "testo": "Ti alzano la sbarra e ti chiedono quando sistemate le buche.",
            "resa": 1.3,
            "rep": 1
          },
          {
            "p": 2,
            "testo": "Finalmente. Ti danno una pala.",
            "resa": 0.7,
            "rep": 1
          }
        ]
      }
    ]
  },
  {
    "id": "pierina",
    "titolo": "La Pierina, 87 anni",
    "testo": "Ciabatte, borsa della spesa e il doppio dei tuoi porcini. Sale senza fiatone e senza guardarti.",
    "scena": "pierina",
    "momento": "bosco",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Portale la borsa",
        "esiti": [
          {
            "testo": "Pesa come un vitello. In cambio ti sussurra dove andare sabato prossimo.",
            "resa": 0.8,
            "rep": 3,
            "dritta": true
          }
        ]
      },
      {
        "testo": "Chiedile dov’è il posto",
        "esiti": [
          {
            "testo": "«Nel bosco»."
          }
        ]
      },
      {
        "testo": "Prova a starle dietro",
        "esiti": [
          {
            "p": 7,
            "testo": "Dopo il secondo tornante senti solo la sua risata.",
            "resa": 0.7
          },
          {
            "p": 3,
            "testo": "Si ferma a salutare il parroco. Tu no.",
            "resa": 1.5
          }
        ]
      },
      {
        "testo": "Offrile il braccio e l’ombrello",
        "serve": "ombrello",
        "esiti": [
          {
            "testo": "Non piove e non ne ha bisogno, ma apprezza. La dritta arriva lo stesso.",
            "rep": 3,
            "dritta": true
          }
        ]
      }
    ]
  },
  {
    "id": "influencer",
    "titolo": "L’influencer del porcino",
    "testo": "Lino bianco, cestino preso in azione, etichetta ancora attaccata. Sta per geolocalizzare il tuo bosco a quarantamila persone.",
    "scena": "influencer",
    "momento": "bosco",
    "quando": {
      "dalle": 7
    },
    "scelte": [
      {
        "testo": "Fai la comparsa nel video",
        "esiti": [
          {
            "testo": "Sei «il nonno autentico». Al grotto non si parla d’altro.",
            "rep": 4,
            "resa": 0.8
          }
        ]
      },
      {
        "testo": "Suggerisci un altro posto",
        "esiti": [
          {
            "p": 7,
            "testo": "Domani in quarantamila cercheranno porcini in un posteggio di Sant’Antonino.",
            "rep": 3,
            "resa": 1.05
          },
          {
            "p": 3,
            "testo": "Era in diretta. Adesso lo sanno tutti.",
            "resa": 0.6
          }
        ]
      },
      {
        "testo": "Fai il verso dell’orso",
        "esiti": [
          {
            "testo": "Scappa e lascia il cestino. Finalmente servirà a qualcosa.",
            "resa": 1.25,
            "rep": 1
          },
          {
            "testo": "Il video dell’«orso» fa il giro del Cantone. Hai anche gli stivali spaiati.",
            "rep": -2,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Fagli provare Porcin-AI",
        "serve": "app",
        "esiti": [
          {
            "p": 7,
            "testo": "L’app riconosce il suo cestino come «boletus vimini». Se ne va offeso.",
            "resa": 1.2,
            "rep": 2
          },
          {
            "p": 3,
            "testo": "L’app riconosce te: «sambuco maturo». Il video è virale.",
            "rep": -1,
            "resa": 0.95
          }
        ]
      }
    ]
  },
  {
    "id": "ribaltone",
    "titolo": "Stavolta il frontaliere sei tu",
    "testo": "Targa ticinese, scarponi da trecento franchi. Il pensionato del posto ti squadra: «Anche di qua venite, adesso?»",
    "scena": "ribaltone",
    "momento": "strada",
    "quando": {
      "paesi": [
        "IT"
      ]
    },
    "subito": true,
    "scelte": [
      {
        "testo": "Scusati e offri il caffè",
        "esiti": [
          {
            "testo": "«Al bar, però». Paghi quattro caffè meno di uno a Lugano. Ti indica un faggeto.",
            "franchi": -5,
            "rep": 2,
            "resa": 1.15
          }
        ]
      },
      {
        "testo": "«Ma io qui ci faccio la spesa!»",
        "esiti": [
          {
            "testo": "Argomento inattaccabile. Ti lascia passare.",
            "resa": 1.1
          },
          {
            "testo": "«Allora vai al supermercato». Il paese intero annuisce.",
            "rep": -2,
            "resa": 0.7
          }
        ]
      },
      {
        "testo": "Rispondi in svizzero tedesco",
        "esiti": [
          {
            "testo": "Ti scambia per un turista e ti vende un salame.",
            "franchi": -25,
            "rep": 2,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "Tira fuori il nocino",
        "serve": "nocino",
        "esiti": [
          {
            "testo": "Al secondo bicchierino sei «uno dei nostri». Al terzo ti accompagna lui.",
            "resa": 1.35,
            "rep": 3
          }
        ]
      }
    ]
  },
  {
    "id": "dogana",
    "titolo": "Niente da dichiarare?",
    "testo": "Valico deserto, un solo doganiere, una sola auto: la tua. L’abitacolo profuma come un risotto.",
    "scena": "dogana",
    "momento": "ritorno",
    "quando": {
      "paesi": [
        "IT"
      ]
    },
    "scelte": [
      {
        "testo": "Dichiara i funghi",
        "esiti": [
          {
            "testo": "Li guarda, annuisce e ti dà la ricetta di sua mamma.",
            "rep": 2,
            "gerla": 0.95
          }
        ]
      },
      {
        "testo": "«Solo la spesa, era in azione»",
        "esiti": [
          {
            "p": 6,
            "testo": "«Buon appetito», dice. E alza un sopracciglio, non la voce.",
            "rep": 1
          },
          {
            "p": 4,
            "testo": "Apre il baule. Un porcino rotola fuori, al rallentatore.",
            "franchi": -60,
            "gerla": 0.6
          }
        ]
      },
      {
        "testo": "Lamentati del traffico",
        "esiti": [
          {
            "testo": "Quaranta minuti dopo sta ancora parlando lui. Ti lascia andare per sfinimento.",
            "rep": 2,
            "gerla": 0.9
          }
        ]
      }
    ]
  }
];

export const EVENTI = [
  {
    "id": "derby",
    "nome": "C’è il derby",
    "testo": "Ambrì contro Lugano. Fino a sera in giro non c’è nessuno, controllori compresi.",
    "valli": [
      "leventina",
      "malcantone"
    ],
    "mesi": [
      9,
      10
    ],
    "effetti": {
      "folla": 0.3,
      "controllo": 0.5
    }
  },
  {
    "id": "colonna",
    "nome": "Colonna al Gottardo",
    "testo": "Venti chilometri. Ci perdi un’ora, ma gli Zurighesi sono tutti lì, fermi.",
    "valli": [
      "leventina",
      "blenio"
    ],
    "effetti": {
      "folla": 0.4,
      "ritardo": 1
    }
  },
  {
    "id": "polenta",
    "nome": "Polentata",
    "testo": "Polenta per tutti al campo sportivo. Impossibile passare senza fermarsi a salutare.",
    "valli": [
      "blenio",
      "vallemaggia",
      "muggio",
      "calanca",
      "poschiavo"
    ],
    "effetti": {
      "rep": 3,
      "folla": 1.4
    }
  },
  {
    "id": "castagnata",
    "nome": "Castagnata",
    "testo": "Vino nuovo, fisarmonica e poca voglia di camminare.",
    "valli": [
      "malcantone",
      "onsernone",
      "muggio",
      "bregaglia"
    ],
    "mesi": [
      10
    ],
    "effetti": {
      "rep": 5,
      "resa": 0.8
    }
  },
  {
    "id": "radio",
    "nome": "Controlli in zona",
    "testo": "Lo dicono alla radio, tra il traffico e la meteo: oggi bilance e divise.",
    "valli": [
      "leventina",
      "blenio",
      "vallemaggia",
      "onsernone",
      "malcantone",
      "muggio",
      "calanca",
      "vigezzo",
      "cavargna",
      "chiavenna"
    ],
    "effetti": {
      "controllo": 2.5,
      "folla": 0.7
    }
  },
  {
    "id": "rally",
    "nome": "Passa il rally",
    "testo": "Strada chiusa per un’ora. Poi, con quel baccano, nel bosco non resta nessuno.",
    "valli": [
      "onsernone",
      "vallemaggia",
      "malcantone",
      "muggio",
      "vigezzo"
    ],
    "effetti": {
      "ritardo": 1,
      "folla": 0.3
    }
  },
  {
    "id": "zia",
    "nome": "Pranzo dalla zia",
    "testo": "Ti aspetta a mezzogiorno. Dopo il caffè, come sempre, spunta la busta.",
    "valli": [
      "bregaglia",
      "poschiavo",
      "calanca",
      "onsernone"
    ],
    "effetti": {
      "franchi": 40
    }
  },
  {
    "id": "alpe",
    "nome": "Scarico dell’alpe",
    "testo": "Scendono le mucche. Davanti colonna, dietro concime fresco.",
    "valli": [
      "leventina",
      "blenio",
      "vallemaggia",
      "poschiavo",
      "cavargna"
    ],
    "mesi": [
      9
    ],
    "effetti": {
      "resa": 1.3,
      "ritardo": 0.5
    }
  },
  {
    "id": "video",
    "nome": "Posto segreto, virale",
    "testo": "Il «posto segreto» è in un video da ottantamila visualizzazioni. Trovi posteggio in un’altra valle.",
    "valli": [
      "vallemaggia",
      "onsernone",
      "calanca",
      "muggio",
      "bregaglia",
      "vigezzo"
    ],
    "effetti": {
      "folla": 2.2
    }
  },
  {
    "id": "nebbia",
    "nome": "Nebbia fitta",
    "testo": "Non si vede niente. Nemmeno i controllori, però.",
    "valli": [
      "malcantone",
      "muggio",
      "onsernone",
      "cavargna",
      "chiavenna",
      "bregaglia"
    ],
    "effetti": {
      "controllo": 0.3,
      "folla": 0.6,
      "rischio": 1.4
    }
  },
  {
    "id": "micologi",
    "nome": "Raduno di micologi",
    "testo": "Trenta esperti con la lente. Ogni fungo dubbio trova risposta sul posto, con dibattito.",
    "valli": [
      "blenio",
      "vallemaggia",
      "calanca",
      "poschiavo",
      "chiavenna"
    ],
    "effetti": {
      "esperti": true,
      "folla": 1.2
    }
  },
  {
    "id": "mercato",
    "nome": "Mercato oltre confine",
    "testo": "Il salame è in azione. Torni con meno franchi e più amici.",
    "valli": [
      "vigezzo",
      "cavargna",
      "chiavenna"
    ],
    "effetti": {
      "franchi": -20,
      "rep": 4
    }
  }
];

export const FONTI = [
  {
    "id": "cugino",
    "nome": "Il cugino",
    "dice": "bene",
    "verita": 0.35,
    "frasi": [
      "«In {valle} l’è pien!»",
      "«{valle}, fidati. L’ha detto uno al lavoro»."
    ]
  },
  {
    "id": "renzo",
    "nome": "Il Renzo",
    "dice": "male",
    "verita": 0.15,
    "frasi": [
      "«{valle}? Niente. Zero. Resta a casa».",
      "«In {valle} ho trovato solo una zecca». E chiude in fretta il baule."
    ]
  },
  {
    "id": "carmela",
    "nome": "La Carmela",
    "dice": "bene",
    "verita": 0.75,
    "frasi": [
      "«Da {valle} sono tornati in tre, tutti con la schiena storta».",
      "«Il bagagliaio veniva da {valle}. Era basso, basso»."
    ]
  },
  {
    "id": "parroco",
    "nome": "Il parroco",
    "dice": "bene",
    "verita": 0.85,
    "frasi": [
      "«Non dovrei dirlo, ma in confessione si parla molto di {valle}».",
      "«Domenica erano in pochi. Tutti in {valle}, a ringraziare altrove»."
    ]
  },
  {
    "id": "barbiere",
    "nome": "Il barbiere",
    "dice": "bene",
    "verita": 0.4,
    "frasi": [
      "«Conosco uno che conosce uno di {valle}. Dice che spuntano».",
      "«Con questa luna, {valle}. È scienza»."
    ]
  },
  {
    "id": "gruppo",
    "nome": "Il gruppo «Fungiatt anonimi»",
    "dice": "male",
    "verita": 0.6,
    "frasi": [
      "Foto di un cestino vuoto, da {valle}. Quarantadue faccine tristi.",
      "«Oggi {valle} una gabola, non andateci». Tre minuti dopo: messaggio eliminato."
    ]
  },
  {
    "id": "postino",
    "nome": "L’autista della posta",
    "dice": "bene",
    "verita": 0.65,
    "frasi": [
      "«Su per {valle} salgono con la gerla vuota e scendono in piedi: seduti non ci stanno».",
      "«In {valle} oggi il bus sapeva di risotto»."
    ]
  }
];

export const LUOGHI = {
  "sentiero": {
    "nome": "Il sentiero battuto",
    "indizio": "Comodo e sicuro. Lo pensano tutti.",
    "scena": "raccolto",
    "resa": 0.7,
    "rischio": -0.05
  },
  "riale": {
    "nome": "Lungo il riale",
    "indizio": "Resta umido anche quando non piove da settimane.",
    "scena": "riale",
    "resa": 1,
    "rischio": 0.03,
    "ama": "asciutto"
  },
  "radura": {
    "nome": "La radura",
    "indizio": "Dopo tanta pioggia, è la prima ad asciugarsi.",
    "scena": "radura",
    "resa": 1,
    "rischio": 0,
    "ama": "bagnato"
  },
  "nord": {
    "nome": "Il versante nord",
    "indizio": "Fresco anche quando al lido fanno il bagno.",
    "scena": "nord",
    "resa": 1,
    "rischio": 0.02,
    "ama": "caldo"
  },
  "sole": {
    "nome": "La costa al sole",
    "indizio": "Quando fa freddo, i porcini vengono qui a svernare.",
    "scena": "radura",
    "resa": 1,
    "rischio": 0,
    "ama": "freddo"
  },
  "castagno": {
    "nome": "Il vecchio castagno",
    "indizio": "Cavo, storto e di solito generoso.",
    "scena": "castagno",
    "resa": 1.1,
    "rischio": 0.02
  },
  "felci": {
    "nome": "In mezzo alle felci",
    "indizio": "Non vedi dove metti i piedi. Neanche gli altri, però.",
    "scena": "felci",
    "resa": 1.25,
    "rischio": 0.06
  },
  "pietraia": {
    "nome": "Oltre la pietraia",
    "indizio": "Non ci va nessuno. Un motivo c’è.",
    "scena": "pietraia",
    "resa": 1.5,
    "rischio": 0.13
  }
};

export const GUAI = [
  {
    "titolo": "Il cielo si apre",
    "scena": "temporale",
    "perdi": 0.6,
    "testo": "Un tuono, poi il secchio rovesciato. Scappi, e più di metà gerla resta sul sentiero.",
    "salva": "ombrello",
    "salvo": "Un tuono, poi il secchio rovesciato. Apri l’ombrello della nonna e piove attorno a te, per rispetto."
  },
  {
    "titolo": "Scivolone",
    "scena": "niente",
    "perdi": 0.75,
    "testo": "Foglie bagnate, volo di due metri. La gerla arriva in fondo prima di te."
  },
  {
    "titolo": "Ti sei perso",
    "scena": "niente",
    "perdi": 0.5,
    "testo": "È la terza volta che passi dallo stesso sasso. Molli un po’ di peso e segui il rumore dell’autostrada.",
    "salva": "lampada",
    "salvo": "È la terza volta che passi dallo stesso sasso. Accendi la frontale e ritrovi il sentiero."
  },
  {
    "titolo": "Mamma cinghiale",
    "scena": "cinghiale",
    "perdi": 0.85,
    "testo": "Lei, sei piccoli e zero pazienza. Molli la gerla e sali sul primo faggio.",
    "salva": "campanaccio",
    "salvo": "Lei, sei piccoli e zero pazienza. Un colpo di campanaccio e spariscono tutti, compresa una coppia di Basilea."
  },
  {
    "titolo": "La vipera",
    "scena": "niente",
    "perdi": 0.45,
    "testo": "Era lì da prima di te. Tu salti, la gerla no.",
    "salva": "bassotto",
    "salvo": "Era lì da prima di te. L’Ugo abbaia in tempo, poi pretende un cervelat."
  },
  {
    "titolo": "La gerla è più leggera",
    "scena": "niente",
    "perdi": 0.6,
    "testo": "Due minuti dietro a un larice, e più di metà dei porcini non c’è più. In paese si abbassa un rolladen.",
    "salva": "gilet",
    "salvo": "Due minuti dietro a un larice. Qualcuno ha guardato la gerla, ha visto il gilet e ha pensato: roba del Cantone."
  }
];

export const SORPRESE = [
  {
    "testo": "E un porcino da record. Gli dai un nome.",
    "kg": 0.8,
    "rep": 1
  },
  {
    "testo": "E un natel del 2003. Si accende, con tre tacche.",
    "franchi": 30
  },
  {
    "testo": "E cinque franchi sotto una foglia. Il bosco rimborsa.",
    "franchi": 5
  },
  {
    "testo": "E il bastone del Renzo. Adesso sai chi c’è stato.",
    "rep": 2
  },
  {
    "testo": "E una nidiata di finferli che nessuno aveva visto.",
    "kg": 0.4
  },
  {
    "testo": "E un cartello del 1911: «Vietato raccogliere funghi». Fingi di non sapere leggere.",
    "rep": 1
  },
  {
    "testo": "E un cestino dimenticato, già pieno. Ti guardi attorno: adesso è tuo.",
    "kg": 0.6,
    "rep": -1
  }
];

export const RITROVI = {
  "niente": [
    "Foglie, foglie e una russola già assaggiata.",
    "Un tappo di gazosa del 1988.",
    "Solo gambi tagliati: qualcuno è passato prima.",
    "Era un sasso. Bellissimo, ma un sasso."
  ],
  "pochi": [
    "Due porcini piccoli, ma con personalità.",
    "Qualche finferlo, nascosto come i soldi della nonna.",
    "Tre porcini sotto le foglie. Gli altri avevano un impegno.",
    "Pochi, ma nessuno ti ha visto prenderli."
  ],
  "bene": [
    "Una famiglia intera, in fila per altezza.",
    "Sotto la prima foglia, poi la seconda, poi la terza.",
    "Il coltello non fa in tempo a chiudersi.",
    "Sodi, profumati e senza inquilini."
  ],
  "tanti": [
    "Ti inginocchi. Un po’ per raccogliere, un po’ per rispetto.",
    "Una fungaia intera. Abbassi la voce, anche se sei solo.",
    "Non sai da che parte cominciare. Cominci da tutte.",
    "Così tanti che per un attimo pensi a uno scherzo del Renzo."
  ]
};

export const CONTROLLO = {
  "CH": {
    "titolo": "Il controllore",
    "testo": "Sbuca da dietro un larice con la bilancia già in mano. «Bella giornata. Vediamo la gerla?»",
    "terza": "Attacca bottone in dialetto",
    "terzaBene": "Scoprite di avere fatto il militare insieme. «Per stavolta non ho visto niente».",
    "terzaMale": "«Bel dialetto. Anche il verbale lo scrivo in dialetto?»"
  },
  "IT": {
    "titolo": "I forestali",
    "testo": "Due divise, un fuoristrada e una domanda sola: «Buongiorno. Il patentino?»",
    "terza": "Fingiti un turista di Zurigo",
    "terzaBene": "«Grüezi, Pilz, schön!». Si guardano, sospirano e ti indicano la strada per il lago.",
    "terzaMale": "Uno dei due ha lavorato vent’anni a Winterthur. Il verbale è in tedesco."
  }
};

export const MOSSE = {
  "dichiara": {
    "testo": "Dichiara tutto",
    "nota": "Multa piena, dignità intatta.",
    "male": "Apprezzano l’onestà. Scrivono lo stesso."
  },
  "nascondi": {
    "testo": "Nascondi i porcini sotto la giacca",
    "nota": "La gabola classica. Se va male, la multa si moltiplica per {multaNascondi}.",
    "bene": "«Ha messo su un po’ di pancia?» «Il risotto». Sudi freddo, ma passi.",
    "male": "«Ha messo su un po’ di pancia?» La pancia perde aghi di pino.",
    "con": {
      "thermos": {
        "testo": "Nascondi i porcini nel thermos",
        "bene": "«Che buon profumo, quel caffè». Sudi freddo, ma passi.",
        "male": "«Un sorso di caffè?», chiedono. Dal thermos esce un gambo."
      }
    }
  },
  "chiacchiera": {
    "nota": "Se va male, la multa si moltiplica per {multaChiacchiera}. Se va bene, si racconta per anni."
  }
};

export const INFRAZIONI = {
  "notte": {
    "testo": "raccolta prima delle 7",
    "multa": 150,
    "tutto": true
  },
  "divieto": {
    "testo": "raccolta nei giorni di divieto",
    "multa": 180,
    "tutto": true
  },
  "patentino": {
    "testo": "raccolta senza patentino",
    "multa": 160,
    "tutto": true
  },
  "peso": {
    "testo": "gerla sopra il limite",
    "multa": 100,
    "tutto": false
  }
};

export const DOMENICA = {
  "controllo": {
    "testo": "Portali al controllo dei funghi",
    "nota": "È gratis: costa solo la domenica. E impari a riconoscerne qualcuno.",
    "esiti": {
      "buoni": {
        "scena": "controllo",
        "titolo": "Tutti buoni",
        "testo": "Un’ora di coda, trenta secondi di verdetto: «Buoni. Per il taglio, nota tre e mezzo»."
      },
      "tossici": {
        "scena": "controllo",
        "titolo": "Questi no",
        "testo": "L’esperta guarda la gerla, poi te, poi di nuovo la gerla. «Questo no. Questo nemmeno. E questo lo teniamo per il corso». Ti ha appena salvato la settimana."
      }
    }
  },
  "risotto": {
    "testo": "Risotto subito",
    "nota": "Dimezzi i tempi e raddoppi le emozioni. Rischi di saltare il prossimo sabato.",
    "esiti": {
      "buoni": {
        "scena": "risotto",
        "titolo": "Ti è andata bene",
        "testo": "Risotto memorabile. Non è una strategia: è fortuna con il burro."
      },
      "tossici": {
        "scena": "ospedale",
        "titolo": "Era quello viola",
        "testo": "Il primo cucchiaio era delizioso. Del secondo non ricordi niente. Il prossimo sabato lo passi in ospedale."
      }
    }
  },
  "grotto": {
    "testo": "Vai al grotto a raccontarla",
    "nota": "{costoGrotto} franchi. La reputazione cresce, i porcini pure.",
    "esiti": {
      "sempre": {
        "scena": "grotto",
        "titolo": "Al grotto",
        "testo": "Al primo boccalino il porcino pesava tre etti. Al terzo, due chili. Nessuno ha obiettato."
      }
    }
  },
  "vendi": {
    "testo": "Vendi un chilo al ristorante",
    "nota": "{prezzoKg} franchi subito, un chilo in meno in classifica.",
    "esiti": {
      "sempre": {
        "scena": "mercato",
        "titolo": "Affare fatto",
        "testo": "Il cuoco paga in contanti e li chiama «nostrani». Stasera è tutto riservato, e il risotto costa il doppio."
      }
    }
  },
  "sopralluogo": {
    "testo": "Fai un sopralluogo",
    "nota": "Scopri le due valli migliori per sabato prossimo.",
    "esiti": {
      "sempre": {
        "scena": "sopralluogo",
        "titolo": "Sopralluogo",
        "testo": "Binocolo, taccuino, aria indifferente. Hai sentito odore di porcini in due posti."
      }
    }
  }
};

export const RIVALI = [
  {
    "id": "rezz",
    "nome": "Il Rezz",
    "strategia": "onesto",
    "primo": true,
    "battuta": "«Io non cerco i funghi. Sono loro che cercano me»."
  },
  {
    "id": "pierina",
    "nome": "La Pierina",
    "strategia": "onesto",
    "battuta": "«Ai miei tempi si andava scalzi. Vinco lo stesso»."
  },
  {
    "id": "renzo",
    "nome": "Il Renzo",
    "strategia": "tipico",
    "battuta": "«Fortuna. E un binocolo puntato su di te»."
  },
  {
    "id": "parroco",
    "nome": "Il parroco",
    "strategia": "tipico",
    "battuta": "«Gli ultimi saranno i primi. Ma non in questa classifica»."
  },
  {
    "id": "cugino",
    "nome": "Il cugino",
    "strategia": "bandito",
    "battuta": "«Le multe non contano, sono investimenti»."
  },
  {
    "id": "zurighese",
    "nome": "Lo Zurighese",
    "strategia": "aCaso",
    "battuta": "«Mega! Ma dove sono i funghi?»"
  }
];

export const VALLI = {
  "leventina": {
    "nome": "Leventina",
    "paese": "TI",
    "pos": [
      2702000,
      1150000
    ],
    "quota": 1500,
    "bosco": "abete rosso",
    "viaggio": 0.75,
    "folla": 0.7,
    "habitat": 1,
    "motto": "Sotto passa il mondo in galleria. Sopra, si spera, i porcini."
  },
  "blenio": {
    "nome": "Blenio",
    "paese": "TI",
    "pos": [
      2718500,
      1143500
    ],
    "quota": 1300,
    "bosco": "abete e faggio",
    "viaggio": 0.75,
    "folla": 0.6,
    "habitat": 1,
    "motto": "La valle del sole. Per i funghi, a dipendenza della meteo."
  },
  "vallemaggia": {
    "nome": "Vallemaggia",
    "paese": "TI",
    "pos": [
      2692000,
      1137000
    ],
    "quota": 1400,
    "bosco": "larice e abete",
    "viaggio": 1.25,
    "folla": 0.5,
    "habitat": 1.05,
    "motto": "Più tornanti che abitanti."
  },
  "onsernone": {
    "nome": "Onsernone",
    "paese": "TI",
    "pos": [
      2691000,
      1117000
    ],
    "quota": 900,
    "bosco": "castagno e faggio",
    "viaggio": 1.25,
    "folla": 0.4,
    "habitat": 1,
    "motto": "Se soffri l’auto, i funghi li guadagni due volte."
  },
  "malcantone": {
    "nome": "Malcantone",
    "paese": "TI",
    "pos": [
      2710000,
      1098000
    ],
    "quota": 700,
    "bosco": "castagno",
    "viaggio": 0.75,
    "folla": 0.9,
    "habitat": 1.05,
    "motto": "Il posteggio è pieno dal 1987."
  },
  "muggio": {
    "nome": "Valle di Muggio",
    "paese": "TI",
    "pos": [
      2723500,
      1084500
    ],
    "quota": 850,
    "bosco": "faggio",
    "viaggio": 1,
    "folla": 0.7,
    "habitat": 1,
    "motto": "Male che vada, torni a casa col formaggino."
  },
  "calanca": {
    "nome": "Val Calanca",
    "paese": "GR",
    "pos": [
      2730000,
      1134000
    ],
    "quota": 1350,
    "bosco": "abete rosso",
    "viaggio": 0.75,
    "folla": 0.35,
    "habitat": 1.1,
    "motto": "Nessuno ne parla. Un motivo ci sarà."
  },
  "bregaglia": {
    "nome": "Bregaglia",
    "paese": "GR",
    "pos": [
      2764000,
      1133000
    ],
    "quota": 1050,
    "bosco": "castagno e abete",
    "viaggio": 2.25,
    "folla": 0.3,
    "habitat": 1.1,
    "motto": "Castagni, granito e gente che ti ha già visto."
  },
  "poschiavo": {
    "nome": "Valposchiavo",
    "paese": "GR",
    "pos": [
      2801500,
      1133000
    ],
    "quota": 1600,
    "bosco": "larice e abete",
    "viaggio": 3.25,
    "folla": 0.25,
    "habitat": 1.15,
    "motto": "Svizzera italiana anche questa. Porta il pranzo."
  },
  "vigezzo": {
    "nome": "Val Vigezzo",
    "paese": "IT",
    "pos": [
      2677500,
      1109500
    ],
    "quota": 1100,
    "bosco": "faggio e abete",
    "viaggio": 1.5,
    "folla": 0.45,
    "habitat": 1.3,
    "motto": "La valle dei pittori. E dei controlli."
  },
  "cavargna": {
    "nome": "Val Cavargna",
    "paese": "IT",
    "pos": [
      2731000,
      1104500
    ],
    "quota": 1200,
    "bosco": "faggio e larice",
    "viaggio": 1.25,
    "folla": 0.4,
    "habitat": 1.25,
    "motto": "Di là dalla ramina, terra di contrabbandieri: sei in buona compagnia."
  },
  "chiavenna": {
    "nome": "Valchiavenna",
    "paese": "IT",
    "pos": [
      2750500,
      1128000
    ],
    "quota": 1350,
    "bosco": "abete e castagno",
    "viaggio": 2,
    "folla": 0.4,
    "habitat": 1.3,
    "motto": "Mal che vada, pizzoccheri."
  }
};

export const PAESI = {
  "TI": {
    "nome": "Ticino",
    "limite": 3,
    "regola": "Vietato raccogliere dalle 20 alle 7. Massimo 3 kg a testa."
  },
  "GR": {
    "nome": "Grigioni",
    "limite": 2,
    "regola": "Vietato raccogliere dal 1° al 10 del mese. Massimo 2 kg a testa."
  },
  "IT": {
    "nome": "Italia",
    "limite": 3,
    "regola": "Serve il patentino. Massimo 3 kg a testa."
  }
};

export const LUNE = [
  "Luna crescente: «Adesso o mai più», garantisce il barbiere.",
  "Luna piena: «Spuntano di notte», dice uno che di notte dorme.",
  "Luna calante: «Inutile andarci», dice chi sta caricando la gerla.",
  "Luna nuova: «Non si vede, ma si sente», spiega il Gianni."
];

export const TITOLI = [
  [
    2900,
    "Leggenda del grotto",
    "Quando entri si fa silenzio. Poi qualcuno ti offre da bere."
  ],
  [
    2400,
    "Re del porcino",
    "Hai un posto segreto e tre persone che ti pedinano."
  ],
  [
    1800,
    "Fungiatt di valle",
    "Rispettato, temuto e con le ginocchia che fanno rumore."
  ],
  [
    1100,
    "Raccoglitore di russole",
    "L’importante è stare all’aria aperta. Così dicono."
  ],
  [
    -99999,
    "Turista della domenica",
    "I porcini migliori li hai trovati surgelati. In azione."
  ]
];
