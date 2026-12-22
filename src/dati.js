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
  "tossici": 0.35,
  "quotaTappa": 0.22,
  "affinita": 1.6,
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
  "budget": 100,
  "postiZaino": 3,
  "prezzoKg": 130,
  "costoGrotto": 25,
  "repGrotto": 3,
  "costoPatentino": 5,
  "orePatentino": 2,
  "puntiKg": 100,
  "puntiRep": 25,
  "dueSegni": 0.5,
  "segniCattivi": 4,
  "segniNoti": 2,
  "cambioSegni": 3,
  "lezione": 4,
  "cattiviOspedale": 3,
  "repPancia": 2,
  "repOspedale": 5,
  "seguito": 0.9,
  "secondo": 0.4,
  "fuoriPosto": 0.65,
  "kgRisotto": 0.5,
  "repRisotto": 6,
  "kgVisita": 0.3,
  "repMancata": 2
};

export const GADGET = {
  "libro": {
    "nome": "Libro sui funghi",
    "prezzo": 15,
    "testo": "Edizione 1974, macchie di risotto a pagina 83. Conosce metà dei funghi, ma su quelli non sbaglia.",
    "effetti": {
      "identifica": 0.5
    }
  },
  "app": {
    "nome": "Porcin-AI",
    "prezzo": 10,
    "testo": "Dà un parere su ogni fungo, direttamente dal natel. È sempre sicurissima. Non sempre ha ragione.",
    "effetti": {
      "riconosce": 0.85
    }
  },
  "bilancino": {
    "nome": "Bilancino",
    "prezzo": 20,
    "testo": "Senza, il peso lo stimi a occhio. E il tuo occhio è ottimista.",
    "effetti": {
      "pesa": true
    }
  },
  "lampada": {
    "nome": "Lampada frontale",
    "prezzo": 15,
    "testo": "Forte come i bilux. Prima dell’alba raccogli funghi, invece di pigne.",
    "effetti": {
      "luce": true
    }
  },
  "thermos": {
    "nome": "Thermos a doppio fondo",
    "prezzo": 25,
    "testo": "La gabola più vecchia del bosco: sopra caffè, sotto porcini. Mai invertire.",
    "effetti": {
      "nascondi": 0.15
    }
  },
  "nocino": {
    "nome": "Nocino dell’Alfio",
    "prezzo": 15,
    "testo": "Scioglie la lingua. La tua, e quella di chi dovrebbe farti il verbale.",
    "effetti": {
      "chiacchiera": 0.3
    }
  },
  "gilet": {
    "nome": "Gilet arancione",
    "prezzo": 15,
    "testo": "I cacciatori ti vedono. I controllori anche.",
    "effetti": {
      "controllo": 1.05
    }
  },
  "campanaccio": {
    "nome": "Campanaccio",
    "prezzo": 15,
    "testo": "Appartenuto alla Bruna, tre volte reginetta. Gli animali lo rispettano.",
    "effetti": {
      "rischio": 0.8
    }
  },
  "ombrello": {
    "nome": "Ombrello della nonna",
    "prezzo": 10,
    "testo": "Pesa due chili e ha visto più temporali di te.",
    "effetti": {}
  },
  "igrometro": {
    "nome": "Igrometro",
    "prezzo": 25,
    "testo": "Misura quanto è umido il bosco. Il cugino lo odia.",
    "effetti": {
      "umidita": true
    }
  },
  "bassotto": {
    "nome": "Ugo, bassotto da funghi",
    "prezzo": 30,
    "testo": "Fiuto da campione, voce da allarme. Ti dice da che parte andare, e lo dice a tutta la valle.",
    "effetti": {
      "resa": 1.1,
      "fiuto": true,
      "controllo": 1.1
    }
  },
  "ferro": {
    "nome": "Ferro di cavallo",
    "prezzo": 15,
    "testo": "Trovato in un prato. Il cavallo non era d’accordo.",
    "effetti": {
      "fortuna": 2
    }
  }
};

export const SPECIE = {
  "luis": {
    "nome": "Porcino del Lüis",
    "forma": "tondo",
    "colore": "#a4552b",
    "peso": 1.2,
    "dove": [
      "castagno",
      "nord",
      "felci"
    ]
  },
  "varese": {
    "nome": "Falso amico di Varese",
    "forma": "tondo",
    "colore": "#d08a3e",
    "peso": 1.3,
    "dove": [
      "sentiero",
      "sole",
      "pietraia"
    ]
  },
  "zia": {
    "nome": "Chanterelle della zia",
    "forma": "imbuto",
    "colore": "#f0a52e",
    "peso": 0.7,
    "dove": [
      "riale",
      "felci",
      "radura"
    ]
  },
  "monsignore": {
    "nome": "Ovolo del Monsignore",
    "forma": "campana",
    "colore": "#d9532c",
    "peso": 1,
    "dove": [
      "castagno",
      "sole",
      "radura"
    ]
  },
  "cadenazzo": {
    "nome": "Spugnola di Cadenazzo",
    "forma": "punta",
    "colore": "#8a6a4a",
    "peso": 0.8,
    "dove": [
      "riale",
      "sentiero",
      "radura"
    ]
  },
  "tamburo": {
    "nome": "Mazza da tamburo stonata",
    "forma": "piatto",
    "colore": "#cdb27f",
    "peso": 1.1,
    "dove": [
      "radura",
      "sentiero",
      "sole"
    ]
  },
  "svitato": {
    "nome": "Chiodino svitato",
    "forma": "campana",
    "colore": "#b9793a",
    "peso": 0.6,
    "dove": [
      "castagno",
      "felci",
      "nord"
    ]
  },
  "permalosa": {
    "nome": "Russola permalosa",
    "forma": "piatto",
    "colore": "#b8425a",
    "peso": 0.8,
    "dove": [
      "sentiero",
      "nord",
      "pietraia"
    ]
  },
  "caseificio": {
    "nome": "Lattaiolo del caseificio",
    "forma": "imbuto",
    "colore": "#e9d3a6",
    "peso": 0.9,
    "dove": [
      "riale",
      "nord",
      "castagno"
    ]
  },
  "rabadan": {
    "nome": "Trombetta del Rabadan",
    "forma": "imbuto",
    "colore": "#4b4560",
    "peso": 0.7,
    "dove": [
      "felci",
      "riale",
      "pietraia"
    ]
  },
  "airolo": {
    "nome": "Boleto blu di Airolo",
    "forma": "gobbo",
    "colore": "#557fae",
    "peso": 1.2,
    "dove": [
      "pietraia",
      "nord",
      "riale"
    ]
  },
  "gottardo": {
    "nome": "Gobbo del Gottardo",
    "forma": "gobbo",
    "colore": "#8f5d3b",
    "peso": 1.4,
    "dove": [
      "pietraia",
      "sole",
      "castagno"
    ]
  }
};

export const SEGNI = {
  "quadretti": {
    "nome": "i quadretti",
    "zona": "cappello"
  },
  "righe": {
    "nome": "le righe",
    "zona": "cappello"
  },
  "cuori": {
    "nome": "i cuoricini",
    "zona": "cappello"
  },
  "ciuffo": {
    "nome": "il ciuffo",
    "zona": "testa"
  },
  "orecchie": {
    "nome": "le orecchie",
    "zona": "testa"
  },
  "occhiali": {
    "nome": "gli occhiali",
    "zona": "gambo"
  },
  "baffi": {
    "nome": "i baffi",
    "zona": "gambo"
  },
  "cravatta": {
    "nome": "la cravatta",
    "zona": "gambo"
  },
  "calze": {
    "nome": "le calze a righe",
    "zona": "gambo"
  },
  "bollino": {
    "nome": "il bollino dell’azione",
    "zona": "lato"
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
    "testo": "Da tre tornanti hai dietro la stessa Subaru bianca. È il tuo vicino. Dice che sta facendo jogging. In training e stivali.",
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
            "rep": 2,
            "legame": -1
          },
          {
            "p": 4,
            "testo": "Era una finta anche la sua. Ti ha seguito il figlio.",
            "resa": 0.65,
            "legame": -1
          }
        ]
      },
      {
        "testo": "Dividi il posto con lui",
        "esiti": [
          {
            "testo": "Metà funghi, ma da stasera non parcheggia più davanti al tuo garage.",
            "resa": 0.75,
            "rep": 4,
            "legame": 1
          }
        ]
      },
      {
        "testo": "Chiedigli cosa ci fa qui",
        "esiti": [
          {
            "testo": "Nega tutto, con un porcino che gli spunta dalla tasca del training.",
            "resa": 0.9,
            "rep": 1,
            "legame": 1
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
            "rep": 3,
            "legame": -1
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
            "rep": 3,
            "legame": -1
          }
        ]
      }
    ],
    "storia": "renzo",
    "puntata": 1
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
            "rep": 3,
            "legame": 1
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
            "rep": 1,
            "legame": 1
          },
          {
            "p": 3,
            "testo": "«Lei. Sabato scorso. Nel posto del Renzo».",
            "resa": 0.9,
            "rep": -2,
            "legame": 1
          }
        ]
      },
      {
        "testo": "Nascondi la gerla e fischietta",
        "esiti": [
          {
            "testo": "È convinta che vai a messa. Di sabato, con gli scarponi.",
            "resa": 1.2,
            "legame": -1
          },
          {
            "testo": "Il rolladen si chiude di colpo. Nel bosco trovi già sei dei suoi nipoti.",
            "resa": 0.65,
            "legame": -1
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
            "dritta": true,
            "legame": 1
          }
        ]
      }
    ],
    "storia": "carmela",
    "puntata": 1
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
            "testo": "Pesa come un vitello. In cambio ti sussurra di quale fungo non fidarti mai.",
            "resa": 0.8,
            "rep": 3,
            "legame": 1,
            "segno": true
          }
        ]
      },
      {
        "testo": "Chiedile dov’è il posto",
        "esiti": [
          {
            "testo": "«Nel bosco».",
            "legame": -1
          }
        ]
      },
      {
        "testo": "Prova a starle dietro",
        "esiti": [
          {
            "p": 7,
            "testo": "Dopo il secondo tornante senti solo la sua risata.",
            "resa": 0.7,
            "legame": -1
          },
          {
            "p": 3,
            "testo": "Si ferma a salutare il parroco. Tu no.",
            "resa": 1.5,
            "legame": -1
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
            "dritta": true,
            "legame": 1
          }
        ]
      }
    ],
    "storia": "pierina",
    "puntata": 1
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
  },
  {
    "id": "duello",
    "titolo": "Un porcino, due coltelli",
    "scena": "duello",
    "momento": "bosco",
    "quando": {},
    "storia": "renzo",
    "puntata": 2,
    "tono": "amico",
    "testo": "Tu e il Renzo lo vedete nello stesso istante: mezzo chilo, perfetto, esattamente a metà strada. Nessuno dei due respira.",
    "scelte": [
      {
        "testo": "Lascialo a lui",
        "esiti": [
          {
            "testo": "Non sa cosa dire. Per il Renzo è la prima volta dal 1998.",
            "legame": 1,
            "rep": 3,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "Tagliatelo a metà",
        "esiti": [
          {
            "testo": "Viene storto. Discutete per un’ora su chi ha la metà più grande, e poi ridete.",
            "legame": 1,
            "resa": 1.05,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Buttati",
        "esiti": [
          {
            "p": 6,
            "testo": "È tuo. Il Renzo raccoglie il cappello, e un’offesa.",
            "legame": -2,
            "resa": 1.3
          },
          {
            "p": 4,
            "testo": "Vi buttate insieme. Il porcino non sopravvive, l’amicizia nemmeno.",
            "legame": -2,
            "resa": 0.85,
            "rep": -1
          }
        ]
      }
    ]
  },
  {
    "id": "mappa",
    "titolo": "La cartina del Renzo",
    "scena": "mappa",
    "momento": "bosco",
    "quando": {},
    "storia": "renzo",
    "puntata": 2,
    "tono": "nemico",
    "testo": "Il Renzo ha una cartina piena di crocette rosse. Le riconosci tutte: sono i tuoi posti. Con gli orari.",
    "scelte": [
      {
        "testo": "Offrigli una tregua e un boccalino",
        "esiti": [
          {
            "testo": "Accetta tutti e due. La cartina la brucia, la fotocopia no.",
            "legame": 2,
            "franchi": -20,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Aggiungi una crocetta falsa",
        "esiti": [
          {
            "p": 7,
            "testo": "Sabato prossimo cercherà porcini nel posteggio di un centro commerciale.",
            "legame": -1,
            "resa": 1.15,
            "rep": 1
          },
          {
            "p": 3,
            "testo": "Ti vede col pennarello in mano. Aggiunge anche la tua cantina.",
            "legame": -1,
            "resa": 0.8
          }
        ]
      },
      {
        "testo": "Fai una foto alla cartina",
        "esiti": [
          {
            "testo": "Tre posti erano suoi. Adesso sono di tutti e due, e lui lo sa.",
            "legame": -1,
            "dritta": true
          }
        ]
      },
      {
        "testo": "Falla mangiare all’Ugo",
        "serve": "bassotto",
        "esiti": [
          {
            "testo": "L’Ugo la divora fino a Biasca. Il Renzo è senza parole, e senza posti.",
            "legame": -1,
            "resa": 1.2,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "nonno",
    "titolo": "Il posto del nonno",
    "scena": "castagno",
    "momento": "bosco",
    "quando": {},
    "storia": "renzo",
    "puntata": 3,
    "tono": "amico",
    "testo": "Il Renzo si ferma, controlla dietro di sé e sussurra: «Qui ci portava il mio nonno. Dal 1931 non l’ha saputo nessuno».",
    "scelte": [
      {
        "testo": "Giura il silenzio",
        "esiti": [
          {
            "testo": "Sputate per terra tutti e due. Poi non parlate più, perché avete le mani piene.",
            "legame": 1,
            "resa": 1.6,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Segnalo sul natel, per sicurezza",
        "esiti": [
          {
            "testo": "Il natel dice «posizione condivisa». Con chi, lo scoprite sentendo arrivare le auto.",
            "legame": -4,
            "resa": 1.3,
            "rep": -4
          }
        ]
      },
      {
        "testo": "Brindate al nonno",
        "serve": "nocino",
        "esiti": [
          {
            "testo": "Un goccio a testa e uno alla radice. Il nonno, da qualche parte, approva.",
            "legame": 1,
            "resa": 1.6,
            "rep": 5
          }
        ]
      }
    ]
  },
  {
    "id": "condominio",
    "titolo": "L’assemblea di condominio",
    "scena": "vicino",
    "momento": "strada",
    "quando": {},
    "storia": "renzo",
    "puntata": 3,
    "tono": "nemico",
    "testo": "Il Renzo ti blocca in garage con una raccolta firme: i tuoi funghi secchi in lavanderia «profumano il bucato». Ha firmato anche il gatto.",
    "scelte": [
      {
        "testo": "Regalagli due vasetti di porcini",
        "esiti": [
          {
            "testo": "Li annusa, si commuove e strappa le firme. Il gatto ritira la sua.",
            "legame": 4,
            "rep": 4,
            "franchi": -20
          }
        ]
      },
      {
        "testo": "Prenota la lavanderia fino a Natale",
        "esiti": [
          {
            "testo": "Vinci tu, per regolamento. Le sue camicie sanno ancora di chanterelle.",
            "legame": -1,
            "rep": 2
          },
          {
            "testo": "Il regolamento l’ha scritto lui. Articolo 7: niente funghi, niente te.",
            "legame": -1,
            "rep": -3,
            "franchi": -30
          }
        ]
      },
      {
        "testo": "Parti sgommando",
        "esiti": [
          {
            "testo": "Arrivi nel bosco con venti minuti di vantaggio e un avviso di sfratto.",
            "legame": -1,
            "resa": 1.2,
            "rep": -2
          }
        ]
      }
    ]
  },
  {
    "id": "codice",
    "titolo": "Il codice del rolladen",
    "scena": "rolladen",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "carmela",
    "puntata": 2,
    "tono": "amico",
    "testo": "Due colpi di rolladen: via libera. Tre: c’è la guardia. Adesso ne fa quattro. Il quattro non ve l’eravate detto.",
    "scelte": [
      {
        "testo": "Suona e chiedi",
        "esiti": [
          {
            "testo": "Quattro vuol dire «entra, che ti spiego». Ti spiega anche i funghi, gratis.",
            "legame": 1,
            "segno": true,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Rispondi con quattro colpi di bilux",
        "esiti": [
          {
            "testo": "Si illumina tutta la via. La Carmela è fiera di te.",
            "legame": 1,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Tira dritto",
        "esiti": [
          {
            "testo": "Quattro voleva dire «strada chiusa». Lo scopri dopo undici tornanti.",
            "legame": -2,
            "resa": 0.75
          }
        ]
      }
    ]
  },
  {
    "id": "quaderno",
    "titolo": "La Carmela in trasferta",
    "scena": "carmela",
    "momento": "bosco",
    "quando": {},
    "storia": "carmela",
    "puntata": 2,
    "tono": "nemico",
    "testo": "Un binocolo spunta da un cespuglio, sotto al binocolo c’è un foulard. La Carmela ti segue fin qui, con il quaderno.",
    "scelte": [
      {
        "testo": "Falle i complimenti per il foulard",
        "esiti": [
          {
            "testo": "È quello della cresima del 1961. Chiude il quaderno e ti offre una caramella alla menta.",
            "legame": 3,
            "rep": 2,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "Chiedile cosa scrive",
        "esiti": [
          {
            "testo": "«Ore 9.12: fa domande». E lo sottolinea.",
            "legame": -1,
            "rep": -1
          },
          {
            "testo": "Ti fa leggere. Sei descritto benissimo, soprattutto le orecchie.",
            "legame": 1,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Mimetizzati da felce",
        "esiti": [
          {
            "testo": "«Ore 9.15: fa la felce». Domani lo sa tutta la valle.",
            "legame": -1,
            "rep": -3,
            "resa": 1.1
          }
        ]
      }
    ]
  },
  {
    "id": "rolladensu",
    "titolo": "Il rolladen è su",
    "scena": "rolladen",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "carmela",
    "puntata": 3,
    "tono": "amico",
    "testo": "Tutto su, fino in cima. Dentro c’è la luce accesa, la tovaglia buona e una tazza in più. In paese non succedeva da trent’anni.",
    "scelte": [
      {
        "testo": "Entra e resta a pranzo",
        "esiti": [
          {
            "testo": "Escono fuori le foto, le lasagne e il nome di chi ti ha rubato i porcini nel 2019.",
            "legame": 1,
            "rep": 7,
            "resa": 0.7,
            "segno": true
          }
        ]
      },
      {
        "testo": "Un caffè al volo",
        "esiti": [
          {
            "testo": "Lo prendi in piedi. Lei capisce: anche il bosco ha i suoi orari.",
            "legame": 1,
            "rep": 4,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "«Un’altra volta»",
        "esiti": [
          {
            "testo": "Il rolladen scende di colpo. Lo sentono fino ad Airolo.",
            "legame": -4,
            "rep": -5,
            "resa": 1.1
          }
        ]
      }
    ]
  },
  {
    "id": "bollettino",
    "titolo": "Pagina tre",
    "scena": "rolladen",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "carmela",
    "puntata": 3,
    "tono": "nemico",
    "testo": "Il bollettino parrocchiale ti dedica pagina tre: «Chi parte alle quattro ha qualcosa da nascondere». Segue disegno, somigliante.",
    "scelte": [
      {
        "testo": "Abbonati, e falle gli auguri",
        "esiti": [
          {
            "testo": "Settantanove anni oggi, e se n’era ricordato solo il dentista. Pagina quattro è una rettifica.",
            "legame": 5,
            "franchi": -30,
            "rep": 4
          }
        ]
      },
      {
        "testo": "Manda una lettera al direttore",
        "esiti": [
          {
            "testo": "La pubblicano. Da oggi hai una rubrica e tre ammiratrici.",
            "legame": -1,
            "rep": 4
          },
          {
            "testo": "La pubblicano con gli errori sottolineati in rosso.",
            "legame": -1,
            "rep": -3
          }
        ]
      },
      {
        "testo": "Compra tutte le copie",
        "esiti": [
          {
            "testo": "Ristampano. In paese non si era mai vista una tiratura così.",
            "legame": -1,
            "franchi": -60,
            "rep": 1
          }
        ]
      }
    ]
  },
  {
    "id": "lezione",
    "titolo": "A scuola dalla Pierina",
    "scena": "pierina",
    "momento": "bosco",
    "quando": {},
    "storia": "pierina",
    "puntata": 2,
    "tono": "amico",
    "testo": "Ti aspetta su un sasso, con la borsa sulle ginocchia. «Siediti. Tu i funghi li guardi, ma non li vedi».",
    "scelte": [
      {
        "testo": "Ascolta fino in fondo",
        "esiti": [
          {
            "testo": "Due ore, tre proverbi e una bacchettata sulle dita. Adesso ci vedi molto meglio.",
            "legame": 1,
            "segno": true,
            "rep": 1,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Prendi appunti sul natel",
        "esiti": [
          {
            "testo": "Il natel finisce nella borsa, in mezzo ai porcini. Te lo rende a Natale.",
            "legame": -1,
            "segno": true,
            "franchi": -20
          }
        ]
      },
      {
        "testo": "Fai una domanda intelligente",
        "esiti": [
          {
            "p": 5,
            "testo": "Ti guarda a lungo. «Ecco, questa era giusta». E ti porta lei nel posto buono.",
            "legame": 1,
            "resa": 1.35
          },
          {
            "p": 5,
            "testo": "«Questa la sanno anche i sassi». Il sasso annuisce.",
            "legame": 1,
            "resa": 0.95
          }
        ]
      }
    ]
  },
  {
    "id": "biglietti",
    "titolo": "I biglietti della Pierina",
    "scena": "niente",
    "momento": "bosco",
    "quando": {},
    "storia": "pierina",
    "puntata": 2,
    "tono": "nemico",
    "testo": "Sotto ogni castagno c’è un gambo tagliato e un biglietto: «Già passata. P.». Sul quarto c’è scritto anche il tuo nome.",
    "scelte": [
      {
        "testo": "Rispondi con un biglietto di scuse",
        "esiti": [
          {
            "testo": "Al ritorno ce n’è uno nuovo: «Va bene. Ma la borsa la porti tu». Sotto, tre porcini.",
            "legame": 3,
            "resa": 0.95,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Segui i biglietti",
        "esiti": [
          {
            "p": 6,
            "testo": "Portano a casa tua. Nella buca delle lettere c’è l’ultimo: «Bravo».",
            "legame": -1,
            "resa": 0.7
          },
          {
            "p": 4,
            "testo": "Al nono biglietto la superi. Non succedeva dal 1974.",
            "legame": -1,
            "resa": 1.4
          }
        ]
      },
      {
        "testo": "Sposta i biglietti",
        "esiti": [
          {
            "testo": "Per un’ora ti diverti. Poi ne trovi uno sulla tua schiena.",
            "legame": -2,
            "rep": -2,
            "resa": 1.05
          }
        ]
      }
    ]
  },
  {
    "id": "coltello",
    "titolo": "Il coltello della Pierina",
    "scena": "pierina",
    "momento": "bosco",
    "quando": {},
    "storia": "pierina",
    "puntata": 3,
    "tono": "amico",
    "testo": "Tira fuori un coltellino col manico di corno, consumato da settant’anni di porcini. «Io ne ho un altro. Questo ha bisogno di mani giovani».",
    "scelte": [
      {
        "testo": "Accettalo con due mani",
        "esiti": [
          {
            "testo": "Non dice altro, e nemmeno tu. Poi il coltello sembra trovare i funghi da solo.",
            "legame": 1,
            "rep": 5,
            "resa": 1.35
          }
        ]
      },
      {
        "testo": "«Non posso accettare»",
        "esiti": [
          {
            "testo": "«Non era una domanda». Te lo ritrovi in tasca la sera, con mezzo chilo di chanterelles.",
            "legame": 1,
            "rep": 6
          }
        ]
      },
      {
        "testo": "Chiedile quanto vale",
        "esiti": [
          {
            "testo": "Lo rimette nella borsa. Quella frase, in paese, la ricorderanno più del tuo nome.",
            "legame": -5,
            "rep": -6
          }
        ]
      }
    ]
  },
  {
    "id": "pigne",
    "titolo": "Tre pigne in fila",
    "scena": "felci",
    "momento": "bosco",
    "quando": {},
    "storia": "pierina",
    "puntata": 3,
    "tono": "nemico",
    "testo": "Tre pigne sul tuo sentiero, in fila perfetta. Il vento non fa le file. La Pierina sì, quando qualcuno le ha mancato di rispetto.",
    "scelte": [
      {
        "testo": "Torna indietro e chiedile scusa",
        "esiti": [
          {
            "testo": "Ti ascolta, raccoglie le pigne e le mette nella borsa. «Per il camino», dice. E per una volta sorride.",
            "legame": 5,
            "rep": 3,
            "segno": true,
            "resa": 0.85
          }
        ]
      },
      {
        "testo": "Scavalcale fischiettando",
        "esiti": [
          {
            "p": 4,
            "testo": "Non succede niente. Fischietti un po’ meno, però.",
            "legame": -1,
            "resa": 1.15
          },
          {
            "p": 6,
            "testo": "Alla quarta pigna scivoli fino al riale. Con stile, dicono.",
            "legame": -1,
            "resa": 0.75,
            "gerla": 0.8
          }
        ]
      },
      {
        "testo": "Aggiungi una quarta pigna",
        "esiti": [
          {
            "testo": "Dal bosco arriva una risata. Non è la tua.",
            "legame": -1,
            "resa": 0.95,
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "borghese",
    "titolo": "Il controllore in borghese",
    "scena": "controlloCH",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "fausto",
    "puntata": 1,
    "testo": "Al distributore c’è il Fausto, il controllore, nel suo giorno libero. Fa benzina e intanto pesa con gli occhi la tua gerla vuota.",
    "scelte": [
      {
        "testo": "Offrigli il caffè",
        "esiti": [
          {
            "testo": "Lo prende amaro, come i suoi verbali. Però ti dà la mano.",
            "legame": 1,
            "franchi": -5,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Chiedigli se domani lavora",
        "esiti": [
          {
            "p": 6,
            "testo": "«Dipende. Tu parti?». Ride solo lui.",
            "legame": -1,
            "rep": -1
          },
          {
            "p": 4,
            "testo": "Ti racconta i turni di tutto l’ufficio. Gli mancava qualcuno con cui parlare.",
            "legame": 1,
            "resa": 1.1
          }
        ]
      },
      {
        "testo": "Nasconditi dietro la pompa",
        "esiti": [
          {
            "testo": "La pompa è trasparente. «Buona giornata anche a te», dice.",
            "legame": -1,
            "resa": 1.05
          }
        ]
      }
    ]
  },
  {
    "id": "bilancia",
    "titolo": "La bilancia del Fausto",
    "scena": "controlloCH",
    "momento": "bosco",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "fausto",
    "puntata": 2,
    "tono": "amico",
    "testo": "La sua bilancia segna quattro chili. Sopra non c’è niente. Il Fausto è seduto su un sasso e la guarda come si guarda un cane malato.",
    "scelte": [
      {
        "testo": "Prestagli la tua",
        "serve": "bilancino",
        "esiti": [
          {
            "testo": "La prende con due mani. «Questa cosa la metto a verbale. Un verbale buono».",
            "legame": 2,
            "rep": 5
          }
        ]
      },
      {
        "testo": "Aggiustatela insieme",
        "esiti": [
          {
            "testo": "Mancava la pila. Non lo dirà mai a nessuno, e tu nemmeno.",
            "legame": 1,
            "rep": 2,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Approfittane e riempi la gerla",
        "esiti": [
          {
            "testo": "Raccogli il doppio, sotto i suoi occhi lucidi. Non pesa niente, ma se lo ricorda.",
            "legame": -3,
            "resa": 1.35,
            "rep": -2
          }
        ]
      }
    ]
  },
  {
    "id": "larice",
    "titolo": "Quel larice ha gli scarponi",
    "scena": "controlloCH",
    "momento": "bosco",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "fausto",
    "puntata": 2,
    "tono": "nemico",
    "testo": "Da mezz’ora lo stesso larice ti segue di pianta in pianta. Ha gli scarponi, una bilancia e il fiatone.",
    "scelte": [
      {
        "testo": "Offri da bere al larice",
        "esiti": [
          {
            "testo": "Il larice accetta l’acqua, la borraccia e le scuse. Da oggi vi date del tu.",
            "legame": 3,
            "rep": 2,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "Fagli fare il giro lungo",
        "esiti": [
          {
            "testo": "Sei chilometri e ottocento metri di dislivello. Ha perso due chili, tu una mattina.",
            "legame": -1,
            "resa": 0.75,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Appendigli la giacca",
        "esiti": [
          {
            "p": 5,
            "testo": "Resta immobile per orgoglio professionale. Tu raccogli in maniche corte.",
            "legame": -1,
            "resa": 1.25,
            "rep": 1
          },
          {
            "p": 5,
            "testo": "Il larice estrae il blocchetto. «Occupazione abusiva di pianta».",
            "legame": -1,
            "franchi": -40
          }
        ]
      }
    ]
  },
  {
    "id": "pensione",
    "titolo": "L’ultimo giorno del Fausto",
    "scena": "controlloCH",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "fausto",
    "puntata": 3,
    "tono": "amico",
    "testo": "Da lunedì è in pensione. In quarant’anni ha pesato i funghi di tutti e non ne ha mai raccolto uno. Ha una gerla nuova e nessuna idea.",
    "scelte": [
      {
        "testo": "Portalo con te",
        "esiti": [
          {
            "testo": "Al primo porcino si toglie il cappello. Al secondo lo pesa. Al terzo se ne dimentica.",
            "legame": 1,
            "rep": 7,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Regalagli il tuo nocino",
        "serve": "nocino",
        "esiti": [
          {
            "testo": "Brindate a quarant’anni di verbali. Il tuo primo lo strappa davanti a te.",
            "legame": 2,
            "rep": 6,
            "franchi": 40
          }
        ]
      },
      {
        "testo": "Digli che oggi non puoi",
        "esiti": [
          {
            "testo": "Annuisce e resta lì, con la gerla vuota. Ti rovina tutta la giornata.",
            "legame": -3,
            "rep": -4,
            "resa": 0.9
          }
        ]
      }
    ]
  },
  {
    "id": "albo",
    "titolo": "All’albo comunale",
    "scena": "controlloCH",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "storia": "fausto",
    "puntata": 3,
    "tono": "nemico",
    "testo": "All’albo comunale, fra le nozze e i cani smarriti, c’è una foto della tua gerla. Sotto: «Chi la riconosce avvisi il Fausto».",
    "scelte": [
      {
        "testo": "Portagliela tu, con un cesto per l’ufficio",
        "esiti": [
          {
            "testo": "Mangiano funghi per una settimana. La foto resta, ma adesso c’è una cornice.",
            "legame": 5,
            "rep": 4,
            "resa": 0.8
          }
        ]
      },
      {
        "testo": "Autografa la foto",
        "esiti": [
          {
            "testo": "In paese fanno la fila per vederla. Il Fausto ne ordina una più grande.",
            "legame": -1,
            "rep": 5
          },
          {
            "testo": "La firma serviva proprio a lui: era il pezzo che mancava al verbale.",
            "legame": -1,
            "franchi": -50,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Cambia gerla",
        "esiti": [
          {
            "testo": "Rosa, in azione, con le rotelle. Nel bosco si gira anche il cinghiale.",
            "legame": -1,
            "franchi": -25,
            "rep": -1
          }
        ]
      }
    ]
  }
];

export const PERSONAGGI = {
  "renzo": {
    "nome": "Il Renzo",
    "amico": {
      "effetti": {
        "rischio": 0.75
      },
      "nota": "Se ti perdi, sa sempre dove cercarti.",
      "finale": "Il Renzo ti ha lasciato il posteggio davanti al garage. Per iscritto."
    },
    "nemico": {
      "effetti": {
        "resa": 0.94
      },
      "nota": "Passa sempre dieci minuti prima di te.",
      "finale": "Il Renzo ha messo in vendita la tua cartina dei posti. Su due portali."
    },
    "visita": {
      "testo": "Ti apre in training. Tre caffè dopo ti indica una valle, abbassando la voce e il rolladen.",
      "dritta": true,
      "rep": 1
    }
  },
  "carmela": {
    "nome": "La Carmela",
    "amico": {
      "effetti": {
        "controllo": 0.7
      },
      "nota": "Se in giro c’è la guardia, il rolladen lampeggia.",
      "finale": "La Carmela tiene il rolladen su tutto l’anno. L’ha scritto anche il giornale."
    },
    "nemico": {
      "effetti": {
        "controllo": 1.25
      },
      "nota": "Ogni tua partenza finisce in una telefonata.",
      "finale": "La Carmela ha riempito tre quaderni su di te. Il quarto esce in primavera."
    },
    "visita": {
      "testo": "Biscotti, caffè e l’elenco completo di chi è partito, con chi e a che ora.",
      "rep": 4
    }
  },
  "pierina": {
    "nome": "La Pierina",
    "amico": {
      "effetti": {
        "fortuna": 1.4
      },
      "nota": "Ha messo una buona parola con il bosco.",
      "finale": "La Pierina adesso ti saluta per prima. In paese non succedeva dal 1974."
    },
    "nemico": {
      "effetti": {
        "rischio": 1.25
      },
      "nota": "Le radici, chissà perché, adesso ti cercano.",
      "finale": "La Pierina ti saluta ancora. Però solo con il mento."
    },
    "visita": {
      "testo": "Ti mette in mano un fungo e aspetta. Alla terza risposta sbagliata, sospira e ti spiega.",
      "segno": true,
      "rep": 2
    }
  },
  "fausto": {
    "nome": "Il Fausto, controllore",
    "amico": {
      "effetti": {
        "chiacchiera": 0.25
      },
      "nota": "Con te una parola la scambia volentieri.",
      "finale": "Il Fausto ti ha regalato la sua vecchia bilancia. Segna due etti in meno: adesso si spiegano molte cose."
    },
    "nemico": {
      "effetti": {
        "nascondi": -0.2
      },
      "nota": "Ormai conosce tutte le tue tasche.",
      "finale": "Il Fausto usa le tue foto nel corso per i nuovi controllori. Lezione uno, due e tre."
    },
    "visita": {
      "testo": "In pantofole è un’altra persona. Pesa lo zucchero del caffè, ma solo per abitudine.",
      "rep": 4
    }
  }
};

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
    "testo": "E una nidiata di chanterelles che nessuno aveva visto.",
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
    "Foglie, foglie e un fungo già assaggiato.",
    "Un tappo di gazosa del 1988.",
    "Solo gambi tagliati: qualcuno è passato prima.",
    "Era un sasso. Bellissimo, ma un sasso.",
    "Una scarpa. Sola, come te.",
    "Il muschio è bellissimo. Purtroppo non si frigge."
  ],
  "pochi": [
    "Piccoli, ma con personalità.",
    "Nascosti come i soldi della nonna.",
    "Stavano sotto le foglie. Gli altri avevano un impegno.",
    "Pochi, ma nessuno ti ha visto trovarli.",
    "Ti guardano. O almeno, sembra.",
    "Li avresti pestati, se non avessi perso il cappello."
  ],
  "bene": [
    "Una famiglia intera, in fila per altezza.",
    "Sotto la prima foglia, poi la seconda, poi la terza.",
    "Il coltello non fa in tempo a chiudersi.",
    "Sodi, profumati e in posa come per una foto.",
    "Erano lì dal mattino. Si vede che aspettavano te.",
    "Fai finta di allacciarti uno scarpone, per abitudine."
  ],
  "tanti": [
    "Ti inginocchi. Un po’ per raccogliere, un po’ per rispetto.",
    "Una fungaia intera. Abbassi la voce, anche se sei solo.",
    "Non sai da che parte cominciare. Cominci da tutte.",
    "Così tanti che per un attimo pensi a uno scherzo del Renzo.",
    "Ti togli il cappello. Ti serve anche quello.",
    "Se lo racconti al grotto non ti credono. Lo racconterai lo stesso."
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

export const COMMISSIONI = [
  {
    "id": "grotto",
    "nome": "Il menu del grotto",
    "testo": "Al grotto hanno scritto «funghi freschi» sul menu prima di averli. Ne servono {quanto} kg entro fine settembre.",
    "tipo": "kg",
    "quanto": 3,
    "entro": 3,
    "premio": {
      "rep": 5,
      "franchi": 60
    },
    "grazie": "Il cuoco ti abbraccia con il mestolo ancora in mano."
  },
  {
    "id": "zia",
    "nome": "Le chanterelles della zia",
    "testo": "La zia Dolores vuole {quanto} Chanterelles della zia. Solo quelle. Gli altri funghi, dice, sono invidiosi.",
    "tipo": "specie",
    "quale": "zia",
    "quanto": 3,
    "premio": {
      "rep": 6,
      "franchi": 50
    },
    "grazie": "La zia le conta due volte. Poi ti dà la mancia, come quando avevi otto anni."
  },
  {
    "id": "monsignore",
    "nome": "Il pranzo del Monsignore",
    "testo": "Arriva il Monsignore e il parroco ha promesso {quanto} Ovoli del Monsignore. Dice che è un caso.",
    "tipo": "specie",
    "quale": "monsignore",
    "quanto": 3,
    "premio": {
      "rep": 7
    },
    "grazie": "Il Monsignore benedice la gerla, il parroco si asciuga la fronte."
  },
  {
    "id": "sindaco",
    "nome": "Il porcino del sindaco",
    "testo": "Il sindaco taglia il nastro della rotonda e vuole {quanto} Porcini del Lüis sul palco. Il Lüis non è stato informato.",
    "tipo": "specie",
    "quale": "luis",
    "quanto": 2,
    "premio": {
      "rep": 5,
      "franchi": 70
    },
    "grazie": "Applausi, fanfara e un Lüis molto arrabbiato in terza fila."
  },
  {
    "id": "turismo",
    "nome": "Il dépliant",
    "testo": "L’ente turistico vuole un dépliant «autentico». Vai a funghi in {quanto} valli diverse e racconta com’è andata, senza le parolacce.",
    "tipo": "valli",
    "quanto": 3,
    "premio": {
      "rep": 4,
      "franchi": 60
    },
    "grazie": "In copertina c’è uno stambecco. Di te si vede un gomito."
  },
  {
    "id": "museo",
    "nome": "Il plastico del museo",
    "testo": "Il museo etnografico rifà il plastico del bosco e nessuno si ricorda com’è. Esplora {quanto} posti diversi.",
    "tipo": "luoghi",
    "quanto": 6,
    "premio": {
      "rep": 5,
      "franchi": 40
    },
    "grazie": "Nel plastico ci sei anche tu, alto due centimetri e già di spalle."
  },
  {
    "id": "corso",
    "nome": "Il corso serale",
    "testo": "Al corso serale manca il docente, e hanno fatto il tuo nome. Si comincia a metà settembre: per allora devi conoscere {quanto} segni cattivi.",
    "tipo": "segni",
    "quanto": 4,
    "entro": 2,
    "premio": {
      "rep": 6,
      "franchi": 30
    },
    "grazie": "Dodici iscritti e un applauso. Uno era il Renzo, coi baffi finti."
  },
  {
    "id": "foto",
    "nome": "La foto sul giornale",
    "testo": "Il giornale cerca una gerla da prima pagina: {quanto} kg in un solo sabato. Buoni, perché poi li mangia la redazione.",
    "tipo": "gerla",
    "quanto": 2.4,
    "premio": {
      "rep": 7
    },
    "grazie": "Prima pagina, sotto al traffico sull’A2. Meglio di così non si può."
  },
  {
    "id": "parroco",
    "nome": "La promessa al parroco",
    "testo": "Hai promesso al parroco {quanto} sabati senza verbali, incidenti e ospedali. Lui ha scommesso contro.",
    "tipo": "puliti",
    "quanto": 3,
    "premio": {
      "rep": 4,
      "franchi": 50
    },
    "grazie": "Il parroco paga la scommessa in monetine. Vengono dalla cassetta, ma non lo dice."
  },
  {
    "id": "garage",
    "nome": "Le gomme invernali",
    "testo": "Il garagista ti tiene le gomme invernali in ostaggio. Metti da parte {quanto} franchi e te le ridà.",
    "tipo": "franchi",
    "quanto": 180,
    "premio": {
      "rep": 7
    },
    "grazie": "Te le monta anche, gratis. In settembre, ma il pensiero conta."
  }
];

export const DOMENICA = {
  "controllo": {
    "testo": "Portali al controllo dei funghi",
    "nota": "È gratis: costa solo la domenica. Tolgono i cattivi e impari a riconoscerli.",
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
    "testo": "Risotto per mezzo paese",
    "nota": "Usi {kgRisotto} kg e tutti ne parlano. Basta un fungo cattivo e finisci in ospedale.",
    "esiti": {
      "buoni": {
        "scena": "risotto",
        "titolo": "Ti è andata bene",
        "testo": "Bis, tris e scarpetta. Fra gli invitati c’era anche il controllore: da oggi ti saluta per primo."
      },
      "tossici": {
        "scena": "ospedale",
        "titolo": "Servito a mezzo paese",
        "testo": "Il primo cucchiaio era delizioso. Del secondo non si ricorda nessuno."
      }
    },
    "domani": {
      "chiacchiera": 0.15
    }
  },
  "grotto": {
    "testo": "Vai al grotto a raccontarla",
    "nota": "{costoGrotto} franchi. La reputazione cresce, i porcini pure. E qualcuno ti dice dove sarà la guardia.",
    "esiti": {
      "sempre": {
        "scena": "grotto",
        "titolo": "Al grotto",
        "testo": "Al primo boccalino il porcino pesava tre etti. Al terzo, due chili. Nessuno ha obiettato."
      }
    },
    "domani": {
      "controllo": 0.5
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
    "nota": "Scopri le due valli migliori per sabato prossimo, e il posteggio giusto.",
    "esiti": {
      "sempre": {
        "scena": "sopralluogo",
        "titolo": "Sopralluogo",
        "testo": "Binocolo, taccuino, aria indifferente. Hai sentito odore di porcini in due posti."
      }
    },
    "domani": {
      "resa": 1.1
    }
  },
  "riposo": {
    "testo": "Divano, tutto il giorno",
    "nota": "Sabato prossimo arrivi nel bosco con le gambe fresche.",
    "domani": {
      "rischio": 0.4,
      "resa": 1.15
    },
    "esiti": {
      "sempre": {
        "scena": "riposo",
        "titolo": "Non ci sei per nessuno",
        "testo": "Dormi undici ore. Ti svegli solo per girare il cuscino e dare torto al meteo."
      }
    }
  },
  "visita": {
    "testo": "Vai a trovare qualcuno",
    "nota": "Porti {kgVisita} kg di funghi. Chi ti vuole bene, poi, ti aiuta.",
    "esiti": {
      "sempre": {
        "scena": "visita",
        "titolo": "Permesso?",
        "testo": "Suoni il campanello con il cestino bene in vista."
      }
    }
  }
};

export const OCCASIONI = [
  {
    "id": "sagra",
    "nome": "Sagra della castagna",
    "testo": "Fisarmonica, castagne e un palco senza scalini.",
    "attivita": "grotto",
    "premio": {
      "rep": 4
    }
  },
  {
    "id": "scopa",
    "nome": "Torneo di scopa",
    "testo": "Primo premio in contanti, secondo premio un salame.",
    "attivita": "grotto",
    "premio": {
      "franchi": 60
    }
  },
  {
    "id": "pullman",
    "nome": "Pullman al ristorante",
    "testo": "Cinquantadue coperti prenotati, tutti con risotto ai porcini.",
    "attivita": "vendi",
    "premio": {
      "franchi": 60
    }
  },
  {
    "id": "cresima",
    "nome": "Cresima in famiglia",
    "testo": "Ventisei parenti a tavola e una sola pentola.",
    "attivita": "risotto",
    "premio": {
      "rep": 4
    }
  },
  {
    "id": "esperti",
    "nome": "Porte aperte al controllo",
    "testo": "Oggi c’è tutta la commissione, con le diapositive.",
    "attivita": "controllo",
    "premio": {
      "segni": 2,
      "rep": 2
    }
  },
  {
    "id": "nebbia",
    "nome": "Nebbia sul piano, sole in quota",
    "testo": "Giornata perfetta per guardare lontano facendo finta di niente.",
    "attivita": "sopralluogo",
    "premio": {
      "rep": 4
    }
  },
  {
    "id": "silenzio",
    "nome": "Silenzio irreale",
    "testo": "Il Renzo ha finito la benzina del decespugliatore.",
    "attivita": "riposo",
    "premio": {
      "rep": 1
    },
    "effetti": {
      "resa": 1.15
    }
  },
  {
    "id": "onomastico",
    "nome": "Onomastici in blocco",
    "testo": "Il calendario oggi festeggia mezzo paese. Le porte sono aperte.",
    "attivita": "visita",
    "premio": {
      "rep": 4
    }
  }
];

export const INTOSSICAZIONI = {
  "pancia": {
    "scena": "dubbi",
    "titolo": "Mal di pancia",
    "testo": "Arriva nella notte. Quello di sabato sera non era «un po’ particolare»: era cattivo, aveva {segno}. Adesso lo sai tu, e lo sa anche il tuo bagno."
  },
  "ospedale": {
    "scena": "ospedale",
    "titolo": "Era quello con {segno}",
    "testo": "La dottoressa mostra il fungo ai tirocinanti, poi mostra te. Il prossimo sabato lo passi qui."
  }
};

export const CAMBIO = {
  "titolo": "Primo freddo",
  "testo": "Con il primo freddo il bosco cambia umore: un segno che era buono è diventato cattivo. Nessuno sa quale. Quelli cattivi restano cattivi, gli altri sono tutti da riscoprire."
};

export const RADURA = {
  "nome": "Il posto segreto",
  "motto": "Lo conoscono in due: la Pierina e, da oggi, tu.",
  "regola": "È una bandita, quindi qui non si raccoglie. La guardia fa il giro e il Renzo arriva dall’altra parte.",
  "pos": [
    2709000,
    1125500
  ],
  "dal": 2,
  "al": 3,
  "passi": 30,
  "funghi": 8,
  "cattivi": 3,
  "kgFungo": 0.9,
  "vista": 3,
  "fermo": 4,
  "tregua": 6,
  "pausaRenzo": 5,
  "segnati": 2,
  "pesoSegnati": 1.6,
  "repRenzo": 4,
  "amico": {
    "titolo": "Una croce sulla carta del pane",
    "testo": "La Pierina ti infila in tasca un pezzo di carta del pane. Dentro c’è una croce, fuori c’è scritto «solo oggi». Qualche fungo l’ha già segnato col nastrino, così non fai brutta figura.",
    "nota": "I funghi col nastrino sono buoni e più grossi. Il Renzo non osa toccarli.",
    "finale": "Adesso sai dov’è il posto segreto della Pierina. E lei sa che lo sai."
  },
  "neutro": {
    "titolo": "La cartina caduta",
    "testo": "Alla Pierina, 87 anni e gerla sempre piena, è caduta una cartina dalla borsa. C’è una croce e la data di oggi. L’hai raccolta per ridargliela. Domani.",
    "nota": "La Pierina non sa che sei qui. Per ora.",
    "finale": "La cartina della Pierina ce l’hai ancora tu. Ridargliela adesso sarebbe sospetto."
  },
  "nemico": {
    "titolo": "La cartina fotografata",
    "testo": "Mentre la Pierina era a messa, hai fotografato la sua cartina col natel. Lei però lo sa: è già là, in ciabatte, in mezzo al passaggio.",
    "nota": "La Pierina non si sposta. Di lì non si passa.",
    "finale": "La Pierina ha cambiato posto segreto. Quello vecchio, adesso, lo conosce anche il Renzo."
  },
  "battute": {
    "renzo": "Mio!",
    "guardia": "Alt!",
    "pierina": "Di qui no."
  }
};

export const AIUTI = {
  "punti": {
    "titolo": "Come si contano i punti",
    "testo": "Ogni chilo vale {puntiKg} punti, ogni punto di reputazione {puntiRep}, ogni franco uno. I funghi cattivi, quando si scoprono, si tolgono dal peso."
  },
  "ora": {
    "titolo": "Che cosa cambia con l’ora",
    "testo": "Chi arriva presto trova il bosco intero: più tardi arrivi, più funghi si sono già presi gli altri. Però prima delle {luceDalle} è buio e senza lampada raccogli solo il {resaBuio}, e in Ticino prima delle 7 raccogliere è vietato. Cambia anche chi incontri."
  },
  "pioggia": {
    "titolo": "Quanta pioggia ci vuole",
    "testo": "I funghi si prendono il loro tempo: la pioggia della settimana scorsa conta più del doppio di quella di questa. L’ideale sono 50-95 mm in entrambe. Con meno il bosco è avaro, con più qualcosa marcisce. Il favonio asciuga: è come se avesse piovuto un terzo in meno."
  },
  "gradi": {
    "titolo": "Caldo, freddo e favonio",
    "testo": "Il massimo è a {gradiIdeali} °C. Tre gradi in più o in meno tolgono un quarto del raccolto, cinque più della metà. Il favonio scalda di 3 gradi, già contati qui, e asciuga il terreno."
  },
  "posteggio": {
    "titolo": "Che cosa dicono le auto",
    "testo": "Tante auto vogliono dire due cose: o ci va sempre un sacco di gente, o sabato scorso i funghi c’erano. Se ci sei appena stato tu, il bosco rende il 45%. Il sabato dopo il 75%, poi torna come prima."
  },
  "controlli": {
    "titolo": "Quanto rischi un controllo",
    "testo": "In regola ti fermano il {controlloInRegola} delle volte, e va tutto bene. Con un’infrazione si sale al {controlloInfrazione}. Ogni tappa dopo la seconda alza ancora un po’ il rischio. Contano orario, peso, giorni di divieto e patentino."
  },
  "voci": {
    "titolo": "A chi credere",
    "testo": "Ogni stagione qualcuno ha la vena giusta e ci azzecca quasi sempre, e qualcuno ha la luna storta e sbaglia quasi sempre. Il conto accanto al nome dice com’è andata finora."
  },
  "zaino": {
    "titolo": "A che serve lo zaino",
    "testo": "Ci stanno {postiZaino} cose e valgono per tutto il sabato. Quello che lasci a casa non conta. Prima di partire puoi cambiarle in bottega."
  },
  "taccuino": {
    "titolo": "Segni buoni e cattivi",
    "testo": "Basta un segno cattivo per rovinare un fungo. Quest’anno i segni cattivi sono {segniCattivi}, e cambiano a ogni stagione. Dal sabato numero {cambioSegni}, col primo freddo, se ne aggiunge uno e quelli buoni sono da riscoprire."
  },
  "commissione": {
    "titolo": "Come funziona la commissione",
    "testo": "Ne hai una sola per tutta la stagione. Il conto si aggiorna ogni domenica sera. Se la manchi, perdi {repMancata} punti di reputazione."
  },
  "grotto": {
    "titolo": "Chi sono questi",
    "testo": "Giocano la tua stessa stagione, ma con la loro fortuna. I punti sono quelli dell’ultima domenica. Il Rezz è sempre primo e non è un errore."
  },
  "tappa": {
    "titolo": "Fermarsi o andare avanti",
    "testo": "La prima tappa è sicura, poi il rischio cresce. Se capita un guaio perdi una parte della gerla e la giornata finisce lì. Alcuni posti rendono di più col bagnato o con l’asciutto, col caldo o col freddo: leggi l’indizio e guarda il terreno."
  },
  "peso": {
    "titolo": "Quanto pesa la gerla",
    "testo": "Senza bilancino il peso è a occhio e puoi sbagliare fino al {erroreOcchio}. Il controllore invece ha la bilancia: sopra il limite c’è la multa, e l’eccesso se lo tiene."
  },
  "domenica": {
    "titolo": "Funghi cattivi e domenica",
    "testo": "I funghi cattivi vengono sempre fuori. Al controllo te li tolgono e basta. A cena uno è mal di pancia, e da {cattiviOspedale} in su è ospedale: salti il sabato dopo. Col risotto ne basta uno. Quello che fai oggi può cambiare anche sabato prossimo."
  },
  "radura": {
    "titolo": "Come funziona",
    "testo": "Qui ti muovi tu, una casella alla volta. A ogni tuo passo si muovono anche la guardia e il Renzo. Raccogli i funghi buoni, stai lontano dalle caselle gialle e torna alla macchina prima del buio."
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
    1450,
    "Leggenda del grotto",
    "Quando entri si fa silenzio. Poi qualcuno ti offre da bere."
  ],
  [
    1150,
    "Re del porcino",
    "Hai un posto segreto e tre persone che ti pedinano."
  ],
  [
    850,
    "Fungiatt di valle",
    "Rispettato, temuto e con le ginocchia che fanno rumore."
  ],
  [
    500,
    "Raccoglitore di russole",
    "L’importante è stare all’aria aperta. Così dicono."
  ],
  [
    -99999,
    "Turista della domenica",
    "I porcini migliori li hai trovati surgelati. In azione."
  ]
];
