// Tutti i contenuti e le probabilità del gioco. Si modificano dall'admin (npm start, poi /admin.html), che riscrive questo file.
// Regole reali, semplificate per il gioco. Importi delle multe e probabilità sono inventati.
// TI: 3 kg a testa, divieto 20-7, sequestro totale fuori orario (legge cantonale 30.5.2005, tio.ch)
// GR: 2 kg a testa, raccolta chiusa dal 1° al 10 del mese (gr-lex.gr.ch)
// IT: titolo a pagamento, giornaliero 5 euro in Piemonte (regione.piemonte.it); 3 kg (legge 352/1993)
// GIOCATORI: partenze = una a caso ogni stagione, viaggio = ore di strada fino a ogni valle (differenze fra le città da OpenStreetMap)
// VALLI: pos = coordinate svizzere LV95, folla 0-1, habitat = generosità del bosco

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
  "opzioniDomenica": 4,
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
  "segniCattivi": 5,
  "segniNoti": 2,
  "cambioSegni": 3,
  "lezione": 5,
  "cattiviOspedale": 3,
  "repPancia": 2,
  "repOspedale": 5,
  "franchigia": 30,
  "seguito": 0.9,
  "secondo": 0.6,
  "locale": 0.9,
  "fuoriPosto": 0.65,
  "kgRisotto": 0.5,
  "repRisotto": 6,
  "kgVisita": 0.3,
  "repMancata": 2
};

export const GIOCATORI = {
  "ticinese": {
    "nome": "{Il|La} Ticinese",
    "testo": "Conosce tutti da Airolo a Chiasso. Purtroppo è vero anche il contrario.",
    "parti": "Sali sull’Impreza",
    "partenze": [
      {
        "citta": "Bellinzona",
        "paese": "CH",
        "viaggio": {
          "leventina": 0.75,
          "blenio": 0.75,
          "vallemaggia": 1.25,
          "onsernone": 1.25,
          "malcantone": 0.75,
          "muggio": 1,
          "calanca": 0.75,
          "bregaglia": 2.25,
          "poschiavo": 3.25,
          "vigezzo": 1.5,
          "cavargna": 1.25,
          "chiavenna": 2
        }
      },
      {
        "citta": "Locarno",
        "paese": "CH",
        "viaggio": {
          "leventina": 1,
          "blenio": 1,
          "vallemaggia": 0.75,
          "onsernone": 0.75,
          "malcantone": 1,
          "muggio": 1.25,
          "calanca": 1,
          "bregaglia": 2.5,
          "poschiavo": 3.5,
          "vigezzo": 1,
          "cavargna": 1.5,
          "chiavenna": 2.25
        }
      },
      {
        "citta": "Lugano",
        "paese": "CH",
        "viaggio": {
          "leventina": 1,
          "blenio": 1,
          "vallemaggia": 1.5,
          "onsernone": 1.5,
          "malcantone": 0.5,
          "muggio": 0.75,
          "calanca": 1,
          "bregaglia": 2.25,
          "poschiavo": 3.25,
          "vigezzo": 1.75,
          "cavargna": 1,
          "chiavenna": 2
        }
      },
      {
        "citta": "Chiasso",
        "paese": "CH",
        "viaggio": {
          "leventina": 1.25,
          "blenio": 1.25,
          "vallemaggia": 1.75,
          "onsernone": 1.75,
          "malcantone": 0.75,
          "muggio": 0.5,
          "calanca": 1.25,
          "bregaglia": 2.5,
          "poschiavo": 3.25,
          "vigezzo": 2,
          "cavargna": 1.25,
          "chiavenna": 2.25
        }
      }
    ],
    "effetti": {
      "anticipo": 0.5,
      "chiacchiera": 0.2,
      "figuracce": 1.5
    }
  },
  "frontaliere": {
    "nome": "{Il Frontaliere|La Frontaliera}",
    "testo": "In settimana lavora in Ticino e ai colleghi racconta che i funghi buoni sono in Italia. Il sabato, però, viene a prenderli in Svizzera.",
    "parti": "Sali sulla Panda",
    "partenze": [
      {
        "citta": "Porlezza",
        "paese": "IT",
        "viaggio": {
          "leventina": 1.5,
          "blenio": 1.5,
          "vallemaggia": 1.75,
          "onsernone": 1.75,
          "malcantone": 1,
          "muggio": 1.25,
          "calanca": 1.5,
          "bregaglia": 1.75,
          "poschiavo": 2.75,
          "vigezzo": 2,
          "cavargna": 0.5,
          "chiavenna": 1.5
        }
      },
      {
        "citta": "Luino",
        "paese": "IT",
        "viaggio": {
          "leventina": 1.25,
          "blenio": 1.25,
          "vallemaggia": 1.5,
          "onsernone": 1.5,
          "malcantone": 0.75,
          "muggio": 1.25,
          "calanca": 1.5,
          "bregaglia": 2.75,
          "poschiavo": 3.5,
          "vigezzo": 1.75,
          "cavargna": 1.25,
          "chiavenna": 2.5
        }
      },
      {
        "citta": "Como",
        "paese": "IT",
        "viaggio": {
          "leventina": 1.5,
          "blenio": 1.5,
          "vallemaggia": 2,
          "onsernone": 2,
          "malcantone": 1,
          "muggio": 0.75,
          "calanca": 1.5,
          "bregaglia": 2.25,
          "poschiavo": 3,
          "vigezzo": 2.25,
          "cavargna": 1.5,
          "chiavenna": 2
        }
      },
      {
        "citta": "Usmate Carate",
        "paese": "IT",
        "viaggio": {
          "leventina": 2,
          "blenio": 2,
          "vallemaggia": 2.5,
          "onsernone": 2.5,
          "malcantone": 1.5,
          "muggio": 1.25,
          "calanca": 2,
          "bregaglia": 2.25,
          "poschiavo": 3,
          "vigezzo": 2.5,
          "cavargna": 2,
          "chiavenna": 2
        }
      }
    ],
    "effetti": {
      "patentino": true,
      "sentieri": 1,
      "controlliCH": 1.4
    }
  },
  "svizzero": {
    "nome": "{Lo Svizzero tedesco|La Svizzera tedesca}",
    "testo": "Ha un appartamento di vacanza sopra il Renzo e un cestino mai usato. Nel bosco ci va in ciabatte: era segnato come sentiero facile.",
    "parti": "Sali sul macchinone",
    "partenze": [
      {
        "citta": "Zurigo",
        "paese": "CH",
        "viaggio": {
          "leventina": 2,
          "blenio": 2.5,
          "vallemaggia": 3.5,
          "onsernone": 3.5,
          "malcantone": 3,
          "muggio": 3.25,
          "calanca": 2.75,
          "bregaglia": 3,
          "poschiavo": 3.5,
          "vigezzo": 3.75,
          "cavargna": 3.5,
          "chiavenna": 3
        }
      },
      {
        "citta": "Zugo",
        "paese": "CH",
        "viaggio": {
          "leventina": 2,
          "blenio": 2.25,
          "vallemaggia": 3.25,
          "onsernone": 3.25,
          "malcantone": 2.75,
          "muggio": 3,
          "calanca": 2.75,
          "bregaglia": 3.25,
          "poschiavo": 3.5,
          "vigezzo": 3.5,
          "cavargna": 3.25,
          "chiavenna": 3
        }
      },
      {
        "citta": "Lucerna",
        "paese": "CH",
        "viaggio": {
          "leventina": 1.5,
          "blenio": 2,
          "vallemaggia": 3,
          "onsernone": 3,
          "malcantone": 2.5,
          "muggio": 2.75,
          "calanca": 2.25,
          "bregaglia": 3.5,
          "poschiavo": 4,
          "vigezzo": 3.25,
          "cavargna": 3,
          "chiavenna": 3.5
        }
      },
      {
        "citta": "San Gallo",
        "paese": "CH",
        "viaggio": {
          "leventina": 3.25,
          "blenio": 2.75,
          "vallemaggia": 4,
          "onsernone": 4,
          "malcantone": 3.5,
          "muggio": 3.75,
          "calanca": 3,
          "bregaglia": 2.75,
          "poschiavo": 3.25,
          "vigezzo": 4.25,
          "cavargna": 4,
          "chiavenna": 2.75
        }
      }
    ],
    "budget": 200,
    "effetti": {
      "turista": true,
      "rischio": 2
    }
  }
};

export const GADGET = {
  "taccuino": {
    "nome": "Taccuino dei segni",
    "prezzo": 20,
    "testo": "Copertina cerata e matita legata con lo spago. Si ricorda lui quali segni fanno male, tu pensa alla gerla.",
    "effetti": {
      "appunti": true
    }
  },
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
    "testo": "Il trucco più vecchio del bosco: sopra caffè, sotto porcini. Mai invertire.",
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
    "testo": "Furgone targato Varese, lampada da minatore in fronte. È in piedi dalle due e ha già la gerla mezza piena. {Lunedì, comunque, sarà al lavoro prima di te.|È il tuo collega, quello che dice sempre «i funghi buoni sono in Italia». Lo dici anche tu.|Lunedì, comunque, sarà al lavoro prima di te.}",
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
        "testo": "Digli che qui {è casa tua|ci sei prima tu|hai l’appartamento}",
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
        "testo": "Rispondi solo in dialetto{|| svizzero tedesco}",
        "esiti": [
          {
            "testo": "{Trova tutto «mega authentisch» e ti filma per un quarto d’ora.|Trova tutto «mega authentisch» e ti filma per un quarto d’ora.|Abitate a due fermate di tram. Un quarto d’ora di fotografie del gatto.}",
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
            "testo": "Non si è spaventato lui. Ti sei spaventat{o|a} tu.",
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
    "testo": "È stagione di caccia, {sei vestit{o|a} di marrone e ti muovi|sei vestit{o|a} di marrone e ti muovi|hai le calze bianche e ti muovi} a quattro zampe nel sottobosco. Non è la tua idea migliore.",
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
            "testo": "Viv{o|a} e veget{o|a}, su un versante dove non cresce niente.",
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
    "titolo": "Il Renzo del {piano di sotto|reparto accanto|piano di sotto}",
    "testo": "{Da tre tornanti hai dietro un’auto come la tua, ma bianca.|Da tre tornanti hai dietro la stessa Subaru bianca.|Da tre tornanti hai dietro la stessa Subaru bianca.} È il tuo {vicino|collega|vicino}. Dice che sta facendo jogging. In training e stivali.",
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
            "testo": "Metà funghi, ma {da stasera non parcheggia più davanti al tuo garage|da lunedì non parcheggia più al tuo posto in ditta|da stasera non parcheggia più davanti al tuo garage}.",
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
    "titolo": "I rolladen della Carmela",
    "testo": "Attraversi il paese in punta di gomme. Al primo piano i rolladen si alzano di due dita: la Carmela ti ha visto, e fra poco lo saprà tutta la valle.",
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
            "testo": "I rolladen rispondono: su, giù, su. Da oggi sei un{o|a} a posto.",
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
            "testo": "È convinta che vai a messa. Di sabato, {con gli scarponi|con gli scarponi|in ciabatte}.",
            "resa": 1.2,
            "legame": -1
          },
          {
            "testo": "I rolladen si chiudono di colpo. Nel bosco trovi già sei dei suoi nipoti.",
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
            "testo": "I rolladen salgono fino in cima, per la prima volta dal 1994. Per sabato prossimo sa lei dove devi andare.",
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
            "testo": "{Scarponi pieni, natel annegato|Scarponi pieni, natel annegato|Una ciabatta alla deriva, calze grigie}, dignità dispersa.",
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
            "testo": "Bosco deserto e tu asciutt{o|a}. La nonna, come sempre, aveva ragione.",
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
    "testo": "Dodici capre, la tua gerla incustodita e il tempo di {allacciarti uno scarpone|allacciarti uno scarpone|ritrovare una ciabatta}.",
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
            "testo": "Ti scambiano per il capo. Per un’ora hai dodici capre e zero gabole.",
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
        "testo": "Butta lì: «Conosco il presidente»",
        "esiti": [
          {
            "testo": "{Siete davvero cugini. In valle lo sono tutti.|Gli hai aggiustato la caldaia la sera di Natale. Ti alza la sbarra e saluta la Panda.|Quello della Confederazione. L’hai detto con tanta sicurezza che ti alzano la sbarra.}",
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
    "testo": "Ciabatte{|| come le tue}, borsa della spesa e il doppio dei tuoi porcini. Sale senza fiatone e senza guardarti.",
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
            "testo": "Sei {«il nonno autentico»|«la nonna autentica»}. Al grotto non si parla d’altro.",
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
            "testo": "Il video dell’«orso» fa il giro del Cantone. Hai anche {gli stivali spaiati|gli stivali spaiati|le calze di spugna}.",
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
    "titolo": "{Stavolta {il frontaliere|la frontaliera} sei tu|Per una volta giochi in casa|Il lago è dall’altra parte}",
    "testo": "{Targa ticinese, scarponi da trecento franchi. Il pensionato del posto ti squadra: «Anche di qua venite, adesso?»|Targa giusta, coppola giusta. Il pensionato del posto ti squadra lo stesso: «Lavori di là e i funghi li prendi di qua?»|Macchinone, ciabatte, calze bianche. Il pensionato del posto ti squadra: «Il lago è di là. Il campeggio pure».}",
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
            "testo": "«Al bar, però». Paghi quattro caffè meno di uno a {Lugano|Lugano|Zurigo}. Ti indica un faggeto.",
            "franchi": -5,
            "rep": 2,
            "resa": 1.15
          }
        ]
      },
      {
        "testo": "«Ma io qui {ci faccio la spesa|ci sono nat{o|a}|ci vengo da vent’anni}!»",
        "esiti": [
          {
            "testo": "Argomento inattaccabile. Ti lascia passare.",
            "resa": 1.1
          },
          {
            "testo": "{«Allora vai al supermercato». Il paese intero annuisce.|«Allora lo sai, che oggi tocca a noi». Il paese intero annuisce.|«Allora lo sai, dov’è il lago». Il paese intero annuisce.}",
            "rep": -2,
            "resa": 0.7
          }
        ]
      },
      {
        "testo": "Rispondi in svizzero tedesco",
        "esiti": [
          {
            "testo": "{Ti scambia per un turista e ti vende un salame.|Si vede che lavori in Svizzera. Ti vende un salame lo stesso.|Finalmente un turista vero. Ti vende un salame, col fiocco.}",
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
            "testo": "Al secondo bicchierino sei «un{o|a} dei nostri». Al terzo ti accompagna lui.",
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
      "confine": true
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
    "id": "lupo",
    "titolo": "Il lupo",
    "testo": "Fra gli alberi qualcosa di grigio ti guarda. In paese l’hanno già visto in sei: sei lupi diversi, uno scodinzolava.",
    "scena": "lupo",
    "momento": "bosco",
    "quando": {},
    "scelte": [
      {
        "testo": "Fotografalo",
        "esiti": [
          {
            "testo": "Foto mossa, grigia, bellissima. Al grotto nascono subito due partiti: chi vede un lupo e chi vede un sasso.",
            "rep": 3
          },
          {
            "testo": "Era un sasso. Hai dodici foto del sasso, e in una ha anche gli occhi chiusi.",
            "resa": 0.75
          }
        ]
      },
      {
        "testo": "Chiedigli che cosa ne pensa",
        "esiti": [
          {
            "testo": "Non risponde. In tutta la valle è l’unico senza un’opinione sul lupo.",
            "rep": 2,
            "resa": 0.9
          }
        ]
      },
      {
        "testo": "Torna indietro piano",
        "esiti": [
          {
            "testo": "Un passo alla volta, senza voltarti. Finisci in un vallone dove non va mai nessuno, ed è pieno.",
            "resa": 1.3
          },
          {
            "testo": "Retromarcia perfetta per trecento metri. Poi il riale.",
            "gerla": 0.7
          }
        ]
      },
      {
        "testo": "Suona il campanaccio",
        "serve": "campanaccio",
        "esiti": [
          {
            "p": 7,
            "testo": "Adesso, per lui, sei ufficialmente una pecora. Ti segue con interesse. Gli altri fungiatt, invece, spariscono.",
            "resa": 1.35,
            "rep": 1
          },
          {
            "p": 3,
            "testo": "Arrivano le capre della Rosina, tutte e dodici. Lui fa due conti e se ne va.",
            "rep": 2
          }
        ]
      }
    ]
  },
  {
    "id": "cane",
    "titolo": "Il cane da protezione",
    "testo": "Bianco, enorme, seduto in mezzo al sentiero. La Rosina l’ha preso per difendere le capre dal lupo. Per ora le difende dai fungiatt.",
    "scena": "cane",
    "momento": "bosco",
    "quando": {},
    "scelte": [
      {
        "testo": "Passa al largo, come dice il cartello",
        "esiti": [
          {
            "p": 7,
            "testo": "Il cartello non lo legge nessuno, quindi al largo non passa nessuno. È pieno.",
            "resa": 1.3
          },
          {
            "p": 3,
            "testo": "Giro lunghissimo. Lui ti accompagna fino in fondo, per sicurezza. La sua.",
            "resa": 0.75
          }
        ]
      },
      {
        "testo": "Parlagli con calma",
        "esiti": [
          {
            "testo": "Ascolta tutto, ci pensa, si sposta. In valle è il primo che cambia idea.",
            "rep": 3
          },
          {
            "testo": "Ti ha contato. Adesso sei la tredicesima capra e dal gregge non si esce.",
            "resa": 0.6,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Offrigli il panino",
        "esiti": [
          {
            "testo": "Mangia il panino, poi controlla la gerla. Non è corruttibile: è solo un buongustaio.",
            "gerla": 0.8,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Manda a parlare l’Ugo",
        "serve": "bassotto",
        "esiti": [
          {
            "testo": "Sessanta chili contro nove. Dopo un minuto comanda l’Ugo.",
            "resa": 1.3,
            "rep": 1
          }
        ]
      }
    ]
  },
  {
    "id": "sussidi",
    "titolo": "Il muro a secco",
    "testo": "Un contadino della Valle di Muggio sta rifacendo il muro, da solo, sotto il sole. Ti saluta senza fermarsi: «In Sottoceneri sa süda, in Sopraceneri süssidi».",
    "scena": "muro",
    "momento": "strada",
    "quando": {
      "valli": [
        "muggio"
      ]
    },
    "scelte": [
      {
        "testo": "Passagli i sassi",
        "esiti": [
          {
            "testo": "Due metri di muro e la schiena da buttare. Ti dà un formaggino e il permesso di raccogliere dietro la nevèra.",
            "rep": 1,
            "resa": 1.1
          }
        ]
      },
      {
        "testo": "Aiutalo col formulario",
        "esiti": [
          {
            "testo": "Ventisei pagine per centoventi franchi. Alla voce «altre entrate» scrivete porcini, e lui divide.",
            "franchi": 40,
            "rep": 1
          },
          {
            "testo": "Manca l’allegato C. Dov’è l’allegato C lo spiega l’allegato D, che manca.",
            "resa": 0.7
          }
        ]
      },
      {
        "testo": "Chiedi se c’è un sussidio anche per i fungiatt",
        "esiti": [
          {
            "p": 4,
            "testo": "C’è. Trenta franchi, dopo un rapporto di novanta pagine sul tuo cestino.",
            "franchi": 30
          },
          {
            "p": 6,
            "testo": "Ride così forte che viene giù il muro. Lo rifate insieme.",
            "rep": 1,
            "resa": 0.65
          }
        ]
      }
    ]
  },
  {
    "id": "sopraceneri",
    "titolo": "La versione del Sopraceneri",
    "testo": "L’alpigiano ha saputo che cosa dicono in Valle di Muggio: «In Sottoceneri sa süda, in Sopraceneri süssidi». Posa il secchio. «Laggiù sudano perché fa caldo».",
    "scena": "alpe",
    "momento": "strada",
    "quando": {
      "valli": [
        "leventina",
        "blenio"
      ]
    },
    "scelte": [
      {
        "testo": "Dagli ragione",
        "esiti": [
          {
            "testo": "«E poi là le mucche hanno l’ascensore». Ti vende mezza forma e ti indica il versante buono.",
            "franchi": -20,
            "resa": 1.2,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Difendi il Sottoceneri",
        "esiti": [
          {
            "p": 6,
            "testo": "Ti mette in mano la forca: «Allora fammi vedere». Dopo un’ora sudi per tutto il Sottoceneri, e lui ti dà del tu.",
            "rep": 3,
            "resa": 0.75
          },
          {
            "p": 4,
            "testo": "Dibattito civile, durata due ore. Vi lasciate sul confine naturale: il Ceneri.",
            "resa": 0.7
          }
        ]
      },
      {
        "testo": "Chiedigli quanto prende",
        "esiti": [
          {
            "testo": "Ti mostra i conti. Alla seconda pagina il caffè glielo offri tu.",
            "franchi": -5,
            "rep": 2
          },
          {
            "testo": "Cala il silenzio. Si ferma anche il campanaccio.",
            "rep": -2,
            "resa": 0.9
          }
        ]
      }
    ]
  },
  {
    "id": "ristorni",
    "titolo": "Il blocco dei porcini",
    "testo": "{Il Renzo ha bloccato metà dei porcini del cugino di Luino, «a titolo cautelativo». Il cugino, per risposta, trattiene il gorgonzola. Al grotto guardano tutti te.|Il Renzo ti ferma la Panda e trattiene metà della gerla, «a titolo cautelativo». Tu hai ancora in macchina il gorgonzola che gli avevi promesso.|Il Renzo ha bloccato metà dei porcini del cugino di Luino, «a titolo cautelativo». Il cugino, per risposta, trattiene il gorgonzola. Dicono che uno svizzero tedesco è neutrale.}",
    "scena": "ristorni",
    "momento": "ritorno",
    "quando": {
      "paesi": [
        "TI"
      ]
    },
    "scelte": [
      {
        "testo": "Proponi un tavolo tecnico",
        "esiti": [
          {
            "testo": "Il tavolo è quello del grotto. Dopo tre ore e due litri si firma una lettera d’intenti, sulla tovaglietta.",
            "franchi": -30,
            "rep": 3
          }
        ]
      },
      {
        "testo": "Metti {la differenza|sul tavolo il gorgonzola|la differenza}",
        "esiti": [
          {
            "testo": "{Ci perdi qualche porcino. Il Renzo la chiama vittoria, e il cugino pure.|Ti ridà quasi tutto. Il Renzo la chiama vittoria, e tu pure.|Ci perdi qualche porcino. Il Renzo la chiama vittoria, e il cugino pure.}",
            "gerla": 0.85,
            "rep": 2
          }
        ]
      },
      {
        "testo": "Trattieni qualcosa anche tu",
        "esiti": [
          {
            "testo": "Gli trattieni il decespugliatore. Accordo in quattro minuti, e la via intera ti ringrazia.",
            "rep": 4
          },
          {
            "testo": "Adesso trattengono tutti qualcosa. Il grotto, per esempio, la tua gerla.",
            "gerla": 0.5
          }
        ]
      }
    ]
  },
  {
    "id": "bilaterali",
    "titolo": "Gli accordi bilaterali",
    "testo": "Due patriziati si contendono lo stesso bosco. Sul tavolo c’è l’accordo: milleottocento pagine, più l’allegato sui cestini. Manca solo qualcuno di neutrale, e passavi tu.",
    "scena": "assemblea",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Proponi di votare",
        "esiti": [
          {
            "testo": "Serve la doppia maggioranza, dei fungiatt e dei funghi. I funghi si astengono, e tu nel frattempo entri.",
            "resa": 1.1,
            "rep": 1
          }
        ]
      },
      {
        "testo": "Firma senza leggere",
        "esiti": [
          {
            "testo": "Libero accesso al bosco. In cambio i porcini li misuri in millimetri, ma nessuno controlla.",
            "resa": 1.5
          },
          {
            "testo": "A pagina 1204 c’era la pulizia dei sentieri. Il rastrello è già pronto.",
            "resa": 0.6
          }
        ]
      },
      {
        "testo": "Leggi tutto",
        "esiti": [
          {
            "p": 4,
            "testo": "A pagina tre c’è scritto che il bosco è di un terzo patriziato. Ti ringrazia il terzo.",
            "rep": 3,
            "resa": 0.9
          },
          {
            "p": 6,
            "testo": "Arrivi a pagina quaranta. Intanto si sono messi d’accordo, contro di te.",
            "resa": 0.75
          }
        ]
      }
    ]
  },
  {
    "id": "tassasalute",
    "titolo": "La tassa sulla salute",
    "testo": "Al valico c’è uno sportello nuovo. «Come sta?». «Bene». «Allora sono venti euro».",
    "scena": "dogana",
    "momento": "ritorno",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ],
      "confine": true
    },
    "scelte": [
      {
        "testo": "Paga",
        "esiti": [
          {
            "testo": "Ricevuta, timbro, e la colonna dietro ti applaude. Ti senti già meno bene.",
            "franchi": -20,
            "rep": 2
          }
        ]
      },
      {
        "testo": "Tossisci",
        "esiti": [
          {
            "testo": "«Guarisca presto», e alza la sbarra. Tossisci fino a casa, per coerenza.",
            "rep": 1
          },
          {
            "testo": "Ti fa visitare. Stai benissimo: quaranta.",
            "franchi": -40
          }
        ]
      },
      {
        "testo": "«Vecchi{o|a} frontalier{e|a} sarà lei»",
        "esiti": [
          {
            "testo": "Ti spiega che «vecchio» è una categoria fiscale. Dopo mezz’ora non è più sicuro nemmeno lui, e passi.",
            "rep": 2,
            "gerla": 0.9
          }
        ]
      },
      {
        "testo": "Tira fuori il nocino: «Alla salute»",
        "serve": "nocino",
        "esiti": [
          {
            "testo": "«Alla salute», risponde. Tassa pagata.",
            "rep": 3
          }
        ]
      }
    ]
  },
  {
    "id": "aggregazione",
    "titolo": "L’aggregazione",
    "testo": "Due comuni si uniscono e sono d’accordo su tutto, tranne che sul nome. Il cartello all’entrata, per ora, è bianco. Ti passano il pennello.",
    "scena": "cartello",
    "momento": "strada",
    "quando": {
      "paesi": [
        "TI",
        "GR"
      ]
    },
    "scelte": [
      {
        "testo": "Scrivi tutti e due i nomi",
        "esiti": [
          {
            "testo": "Il cartello adesso è lungo quattordici metri e fa ombra al campo sportivo. Però sono contenti.",
            "rep": 2,
            "resa": 0.95
          }
        ]
      },
      {
        "testo": "Scrivi «Comune di Porcino»",
        "esiti": [
          {
            "p": 4,
            "testo": "Passa all’unanimità. Hai la cittadinanza onoraria, con diritto di raccolta.",
            "rep": 3,
            "resa": 1.3
          },
          {
            "p": 6,
            "testo": "Nasce subito il comitato contrario. Si riunisce nel tuo posteggio.",
            "resa": 0.65
          }
        ]
      },
      {
        "testo": "Proponi di restare divisi",
        "esiti": [
          {
            "testo": "Si guardano, si abbracciano e ti rincorrono insieme. L’aggregazione è fatta.",
            "rep": 1,
            "resa": 0.85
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
    "titolo": "{L’assemblea di condominio|La riunione del personale|L’assemblea di condominio}",
    "scena": "vicino",
    "momento": "strada",
    "quando": {},
    "storia": "renzo",
    "puntata": 3,
    "tono": "nemico",
    "testo": "{Il Renzo ti blocca in garage con una raccolta firme: i tuoi funghi secchi in lavanderia «profumano il bucato». Ha firmato anche il gatto.|Il Renzo ti blocca nel posteggio della ditta con una raccolta firme: i tuoi funghi secchi nell’armadietto «profumano lo spogliatoio». Ha firmato anche il capo.|Passi dall’appartamento a prendere la gerla e il Renzo ti blocca in garage con una raccolta firme: i tuoi funghi secchi in lavanderia «profumano il bucato». Ha firmato anche il gatto.}",
    "scelte": [
      {
        "testo": "Regalagli due vasetti di porcini",
        "esiti": [
          {
            "testo": "Li annusa, si commuove e strappa le firme. {Il gatto|Il capo|Il gatto} ritira la sua.",
            "legame": 4,
            "rep": 4,
            "franchi": -20
          }
        ]
      },
      {
        "testo": "Prenota {la lavanderia|lo spogliatoio|la lavanderia} fino a Natale",
        "esiti": [
          {
            "testo": "Vinci tu, per regolamento. {Le sue camicie sanno|La sua tuta sa|Le sue camicie sanno} ancora di chanterelle.",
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
            "testo": "Arrivi nel bosco con venti minuti di vantaggio e {un avviso di sfratto|un richiamo scritto|un avviso di sfratto}.",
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
    "titolo": "Il codice dei rolladen",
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
            "testo": "Ti fa leggere. Sei descritt{o|a} benissimo, soprattutto le orecchie.",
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
    "titolo": "I rolladen sono su",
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
    "testo": "Tutti su, fino in cima. Dentro c’è la luce accesa, la tovaglia buona e una tazza in più. In paese non succedeva da trent’anni.",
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
            "testo": "I rolladen scendono di colpo. Li sentono fino ad Airolo.",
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
            "testo": "Portano a casa tua. Nella buca delle lettere c’è l’ultimo: «Brav{o|a}».",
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
      "nota": "Se hai una gabola nel bosco, arriva prima lui della Rega.",
      "finale": "Il Renzo ti ha lasciato il posteggio {davanti al garage|all’ombra, in ditta|davanti al garage}. Per iscritto."
    },
    "nemico": {
      "effetti": {
        "resa": 0.94
      },
      "nota": "Passa sempre dieci minuti prima di te.",
      "finale": "Il Renzo ha messo in vendita la tua cartina dei posti. Su due portali."
    },
    "visita": {
      "testo": "Ti apre in training. Tre caffè dopo ti indica una valle, abbassando la voce e i rolladen.",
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
      "nota": "Se in giro c’è la guardia, i rolladen lampeggiano.",
      "finale": "La Carmela tiene i rolladen su tutto l’anno. L’ha scritto anche il giornale."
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
  },
  {
    "id": "lupo",
    "nome": "Avvistato il lupo",
    "testo": "Una foto mossa e il paese diviso in due. Nel bosco poca gente, ma tutti i guardiacaccia.",
    "valli": [
      "leventina",
      "blenio",
      "vallemaggia",
      "onsernone",
      "malcantone",
      "calanca",
      "poschiavo"
    ],
    "effetti": {
      "folla": 0.5,
      "controllo": 1.5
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
      "«{valle}, fidati. L’ha detto uno al lavoro».",
      "«In {valle} non trattengono niente, nemmeno i porcini. Vai!»"
    ]
  },
  {
    "id": "renzo",
    "nome": "Il Renzo",
    "dice": "male",
    "verita": 0.15,
    "frasi": [
      "«{valle}? Niente. Zero. Resta a casa».",
      "«In {valle} ho trovato solo una zecca». E chiude in fretta il baule.",
      "«{valle}? C’è il lupo. Anzi, due. Stai a casa»."
    ]
  },
  {
    "id": "carmela",
    "nome": "La Carmela",
    "dice": "bene",
    "verita": 0.75,
    "frasi": [
      "«Da {valle} sono tornati in tre, tutti con la schiena storta».",
      "«Il bagagliaio veniva da {valle}. Era basso, basso».",
      "«Chi torna da {valle} non parla più nemmeno di politica. Mangia e tace»."
    ]
  },
  {
    "id": "parroco",
    "nome": "Il parroco",
    "dice": "bene",
    "verita": 0.85,
    "frasi": [
      "«Non dovrei dirlo, ma in confessione si parla molto di {valle}».",
      "«Domenica erano in pochi. Tutti in {valle}, a ringraziare altrove».",
      "«Per {valle} non serve la doppia maggioranza: sono già tutti lassù»."
    ]
  },
  {
    "id": "barbiere",
    "nome": "Il barbiere",
    "dice": "bene",
    "verita": 0.4,
    "frasi": [
      "«Conosco uno che conosce uno di {valle}. Dice che spuntano».",
      "«Con questa luna, {valle}. È scienza».",
      "«In {valle} crescono anche senza sussidi»."
    ]
  },
  {
    "id": "gruppo",
    "nome": "Il gruppo «Fungiatt anonimi»",
    "dice": "male",
    "verita": 0.6,
    "frasi": [
      "Foto di un cestino vuoto, da {valle}. Quarantadue faccine tristi.",
      "«Oggi {valle} è una gabola, non andateci». Tre minuti dopo: messaggio eliminato.",
      "Sondaggio su {valle}: 51% «niente», 49% «colpa del lupo»."
    ]
  },
  {
    "id": "postino",
    "nome": "L’autista della posta",
    "dice": "bene",
    "verita": 0.65,
    "frasi": [
      "«Su per {valle} salgono con la gerla vuota e scendono in piedi: seduti non ci stanno».",
      "«In {valle} oggi il bus sapeva di risotto».",
      "«In {valle} fingono di litigare sul lupo, così nessuno chiede dei porcini»."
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
    "testo": "Foglie bagnate{||, ciabatte lisce}, volo di due metri. La gerla arriva in fondo prima di te."
  },
  {
    "titolo": "Ti sei pers{o|a}",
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
    "testo": "Due minuti dietro a un larice, e più di metà dei porcini non c’è più. In paese si abbassano i rolladen.",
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
    "Il muschio è bellissimo. Purtroppo non si frigge.",
    "Un formulario per i sussidi, compilato fino a pagina due."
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
    "Fai finta di {allacciarti uno scarpone|allacciarti uno scarpone|tirarti su le calze}, per abitudine."
  ],
  "tanti": [
    "Ti inginocchi. Un po’ per raccogliere, un po’ per rispetto.",
    "Una fungaia intera. Abbassi la voce, anche se sei sol{o|a}.",
    "Non sai da che parte cominciare. Cominci da tutte.",
    "Così tanti che per un attimo pensi a uno scherzo del Renzo.",
    "Ti togli il cappello. Ti serve anche quello.",
    "Se lo racconti al grotto non ti credono. Lo racconterai lo stesso."
  ]
};

export const CONTROLLO = {
  "CH": {
    "titolo": "Il controllore",
    "testo": "Sbuca da dietro un larice con la bilancia già in mano. «{Bella giornata. Vediamo la gerla?|Ho visto la targa. Cioè, la gerla. Vediamo?|Bella giornata. Vediamo la gerla?}»",
    "terza": "Attacca bottone in dialetto{|| svizzero tedesco}",
    "terzaBene": "{Scoprite di avere fatto {il militare|le elementari} insieme.|Anche sua moglie è di Luino, stessa via.|Ha fatto il militare a Thun e si commuove.} «Per stavolta non ho visto niente».",
    "terzaMale": "«Bel dialetto. {Anche il verbale lo scrivo in dialetto?»|La targa, però, parla italiano».|Il verbale glielo faccio bilingue».}"
  },
  "IT": {
    "titolo": "I forestali",
    "testo": "Due divise, un fuoristrada e una domanda sola: «Buongiorno. Il patentino?»",
    "terza": "{Fingiti {un|una} turista di Zurigo|Fingiti {un|una} turista di Zurigo|Fai {il|la} turista di Zurigo}",
    "terzaBene": "{«Grüezi, Pilz, schön!». Si guardano, sospirano e ti indicano la strada per il lago.|«Grüezi, Pilz, schön!», con la coppola in testa. Apprezzano il coraggio e ti lasciano andare.|Guardano le ciabatte, poi le calze. Ti danno un dépliant e ti indicano la strada per il lago.}",
    "terzaMale": "{Uno dei due ha lavorato vent’anni a Winterthur. Il verbale è in tedesco.|«Ma Lei non è {il figlio|la figlia} della Pinuccia?» Il verbale lo mandano direttamente alla mamma.|Uno dei due ha lavorato vent’anni a Winterthur. Il verbale è in tedesco.}"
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
    "nota": "Un classico. Se va bene, niente multa. Se va male, si moltiplica per {multaNascondi}.",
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
    "nota": "Se va bene, niente multa e una storia da raccontare per anni. Se va male, la multa si moltiplica per {multaChiacchiera}."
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
    "chi": "ticinese",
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
    "id": "corso",
    "chi": "ticinese",
    "nome": "Il corso serale",
    "testo": "Al corso serale manca il docente, e hanno fatto il tuo nome. Si comincia a metà settembre: per allora devi conoscere {quanto} segni cattivi.",
    "tipo": "segni",
    "quanto": 5,
    "entro": 2,
    "premio": {
      "rep": 6,
      "franchi": 30
    },
    "grazie": "Dodici iscritti e un applauso. Uno era il Renzo, coi baffi finti."
  },
  {
    "id": "zia",
    "chi": "ticinese",
    "nome": "Le chanterelles della zia",
    "testo": "La zia Dolores vuole {quanto} Chanterelles della zia. Solo quelle. Gli altri funghi, dice, sono invidiosi.",
    "tipo": "specie",
    "quale": "zia",
    "quanto": 2,
    "premio": {
      "rep": 6,
      "franchi": 50
    },
    "grazie": "La zia le conta due volte. Poi ti dà la mancia, come quando avevi otto anni."
  },
  {
    "id": "foto",
    "chi": "ticinese",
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
    "id": "turismo",
    "chi": "ticinese",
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
    "id": "garage",
    "chi": "ticinese",
    "nome": "Le gomme invernali",
    "testo": "Il garagista ti tiene le gomme invernali in ostaggio. Metti da parte {quanto} franchi e te le ridà.",
    "tipo": "franchi",
    "quanto": 180,
    "premio": {
      "rep": 7
    },
    "grazie": "Te le monta anche, gratis. In settembre, ma il pensiero conta."
  },
  {
    "id": "suocera",
    "chi": "frontaliere",
    "nome": "Il pranzo a Luino",
    "testo": "A Luino saranno in quattordici e la suocera ha già comprato il riso. Servono {quanto} kg entro fine settembre.",
    "tipo": "kg",
    "quanto": 3,
    "entro": 3,
    "premio": {
      "rep": 5,
      "franchi": 60
    },
    "grazie": "La suocera dice che si poteva fare di più. Lo dice con la bocca piena."
  },
  {
    "id": "nipote",
    "chi": "frontaliere",
    "nome": "La ricerca della nipote",
    "testo": "Tua nipote ha una ricerca sui funghi cattivi e la maestra non perdona. Entro metà settembre devi conoscere {quanto} segni.",
    "tipo": "segni",
    "quanto": 5,
    "entro": 2,
    "premio": {
      "rep": 6,
      "franchi": 30
    },
    "grazie": "Dieci e lode. La maestra ha chiesto se fai anche ripetizioni."
  },
  {
    "id": "capo",
    "chi": "frontaliere",
    "nome": "La cena del capo",
    "testo": "Il capo vuole {quanto} Porcini del Lüis per la cena aziendale. Ha detto «se riesci», ma non era una domanda.",
    "tipo": "specie",
    "quale": "luis",
    "quanto": 2,
    "premio": {
      "rep": 6,
      "franchi": 50
    },
    "grazie": "Lunedì il capo ti tiene aperta la porta dell’ascensore. In ditta non si era mai visto."
  },
  {
    "id": "bar",
    "chi": "frontaliere",
    "nome": "La scommessa al bar",
    "testo": "Al bar di Ponte Tresa dicono che di là i porcini si comprano. Ci vogliono {quanto} kg in un solo sabato, da appoggiare sul bancone.",
    "tipo": "gerla",
    "quanto": 2.4,
    "premio": {
      "rep": 7
    },
    "grazie": "Silenzio. Poi qualcuno, piano, ha chiesto l’indirizzo."
  },
  {
    "id": "macchinetta",
    "chi": "frontaliere",
    "nome": "La macchinetta del caffè",
    "testo": "Al lavoro, ogni lunedì, vogliono una storia nuova. Vai a funghi in {quanto} valli diverse, così non ti ripeti.",
    "tipo": "valli",
    "quanto": 3,
    "premio": {
      "rep": 4,
      "franchi": 60
    },
    "grazie": "Alla macchinetta c’è la coda. Il caffè non lo prende nessuno."
  },
  {
    "id": "collaudo",
    "chi": "frontaliere",
    "nome": "Il collaudo della Panda",
    "testo": "La Panda ha il collaudo e il meccanico l’ha guardata sospirando. Metti da parte {quanto} franchi.",
    "tipo": "franchi",
    "quanto": 180,
    "premio": {
      "rep": 7
    },
    "grazie": "Passata. Il collaudatore ha chiesto se la vendi."
  },
  {
    "id": "fondue",
    "chi": "svizzero",
    "nome": "La fondue con gli amici",
    "testo": "Arrivano dodici amici da oltre Gottardo e hai promesso la fondue ai funghi. Servono {quanto} kg entro fine settembre.",
    "tipo": "kg",
    "quanto": 3,
    "entro": 3,
    "premio": {
      "rep": 5,
      "franchi": 60
    },
    "grazie": "Dieci minuti di silenzio. Poi qualcuno ha perso il pane nella fondue."
  },
  {
    "id": "italiano",
    "chi": "svizzero",
    "nome": "Il corso d’italiano",
    "testo": "Compito per metà settembre: presentare alla classe {quanto} segni cattivi, con la pronuncia giusta.",
    "tipo": "segni",
    "quanto": 5,
    "entro": 2,
    "premio": {
      "rep": 6,
      "franchi": 30
    },
    "grazie": "Nota cinque e mezzo. «Chanterelles» lo dicevi già benissimo."
  },
  {
    "id": "dentista",
    "chi": "svizzero",
    "nome": "Il dentista di Winterthur",
    "testo": "Il tuo dentista ha sentito parlare degli Ovoli del Monsignore. Ne vuole {quanto}, e hai appuntamento in novembre.",
    "tipo": "specie",
    "quale": "monsignore",
    "quanto": 2,
    "premio": {
      "rep": 6,
      "franchi": 50
    },
    "grazie": "Ti ha tolto il tartaro e messo la musica che piace a te."
  },
  {
    "id": "vicina",
    "chi": "svizzero",
    "nome": "La signora Bünzli",
    "testo": "La signora Bünzli, tua vicina di casa, non crede ai tuoi racconti. Vuole vedere {quanto} kg in un solo sabato, con la foto.",
    "tipo": "gerla",
    "quanto": 2.4,
    "premio": {
      "rep": 7
    },
    "grazie": "Adesso ti crede. Purtroppo vuole venire anche lei."
  },
  {
    "id": "rapporto",
    "chi": "svizzero",
    "nome": "Il rapporto per la sezione",
    "testo": "La sezione escursionisti di Winterthur vuole un rapporto scritto su {quanto} valli diverse. Con gli orari.",
    "tipo": "valli",
    "quanto": 3,
    "premio": {
      "rep": 4,
      "franchi": 60
    },
    "grazie": "Diciotto pagine e tre allegati. A pagina dodici c’è una foto delle tue calze."
  },
  {
    "id": "spese",
    "chi": "svizzero",
    "nome": "Le spese condominiali",
    "testo": "L’amministratore dell’appartamento di vacanza aspetta le spese, e aspetta in corridoio. Metti da parte {quanto} franchi.",
    "tipo": "franchi",
    "quanto": 280,
    "premio": {
      "rep": 7
    },
    "grazie": "Ricevuta in tre copie. L’amministratore adesso ti dà del tu."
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
    "grazie": "Nel plastico ci sei anche tu, alt{o|a} due centimetri e già di spalle."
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
      "rep": 5
    }
  },
  {
    "id": "silenzio",
    "nome": "Silenzio irreale",
    "testo": "Il Renzo ha finito la benzina del decespugliatore.",
    "attivita": "riposo",
    "premio": {
      "rep": 3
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
  },
  {
    "id": "voto",
    "nome": "Domenica di votazioni",
    "testo": "{Quattro schede e mezzo paese davanti all’albo. Tutti sanno come hai votato, tranne te.|Tu qui non voti, però ti spiegano tutti come avresti dovuto farlo.|Hai già votato a casa, per posta. Al grotto ti spiegano lo stesso dove hai sbagliato.}",
    "attivita": "grotto",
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
    "testo": "La dottoressa mostra il fungo ai tirocinanti, poi mostra te. Il prossimo sabato lo passi qui. {La cassa malati paga tutto, dopo la franchigia. La franchigia la paghi tu.|Ti chiedono se sei assicurat{o|a} di qua o di là. Nel dubbio, intanto, paghi tu.|Per risparmiare hai scelto la franchigia più alta. Ecco, adesso risparmi.}"
  }
};

export const CAMBIO = {
  "titolo": "Primo freddo",
  "testo": "Con il primo freddo il bosco cambia umore: uno di questi due segni, che erano buoni, è diventato cattivo. Nessuno sa quale. Tutti gli altri restano come li conosci."
};

export const MEMORIA = {
  "titolo": "I segni da non dimenticare",
  "testo": "Ha telefonato la zia Dolores: quest’anno i segni cattivi sono {segniCattivi} in tutto, ma lei se ne ricorda solo {segniNoti}. Guardali bene adesso, perché nel bosco vai a memoria. A meno che tu non compri il taccuino.",
  "cartina": "Il taccuino non ce l’hai: i segni che conosci li rivedi la domenica sera. Dall’Alfio, in bottega, ce n’è uno.",
  "bosco": "Senza taccuino vai a memoria.",
  "domenica": "Ti ricordi tutti i segni? Se hai un dubbio c’è il controllo. Se no li mangi a cena: uno cattivo è mal di pancia, da {cattiviOspedale} in su è ospedale.",
  "sera": "Guardali bene: nel bosco non li avrai sotto gli occhi."
};

export const RADURA = {
  "nome": "Il posto segreto",
  "motto": "Lo conosce solo la Pierina. E il Renzo, e la Carmela, e da oggi tu.",
  "regola": "Un rompicapo: quattro porcini, tre persone che ci girano attorno. Scopri chi arriva dove e trova il porcino che resta a te.",
  "finaleRisolto": "Il tuo porcino non l’ha trovato nessuno, e attorno c’erano altri funghi.",
  "finaleRinuncia": "Quando ci arrivi, gli altri sono già passati. Resta poca roba.",
  "pos": [
    2709000,
    1125500
  ],
  "dal": 2,
  "al": 3,
  "kg": 2,
  "kgAiuto": 0.4,
  "kgAiutoNemico": 0.8,
  "kgRinuncia": 0.4,
  "kgFungo": 0.5,
  "rep": 3,
  "amico": {
    "titolo": "Una croce sulla carta del pane",
    "testo": "La Pierina ti infila in tasca un pezzo di carta del pane. Dentro c’è una croce, fuori c’è scritto «solo oggi». Là ci sarà anche lei, così parti con un vantaggio.",
    "nota": "La Pierina ti è amica: è già al posto giusto.",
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
    "testo": "Mentre la Pierina era a messa, hai fotografato la sua cartina col natel. Lei però lo sa e l’ha raccontato in giro: chi ti aiuta si fa pagare.",
    "nota": "La Pierina ce l’ha con te: qui ogni aiuto costa più caro.",
    "finale": "La Pierina ha cambiato posto segreto. Quello vecchio, adesso, lo conosce anche il Renzo."
  }
};

export const QUIZ = {
  "dal": 2,
  "al": 3,
  "rep": 1,
  "repDifficile": 2,
  "repTre": 3,
  "doppione": "Questa dritta l’avevi già: in cambio, in paese parla bene di te.",
  "finita": "La stagione finisce qui, la dritta non serve più. In cambio, in paese parla bene di te.",
  "dritte": {
    "renzo": {
      "strada": {
        "testo": "«Oggi vai dove ti dico io, una volta tanto».",
        "effetti": {
          "fiuto": true
        }
      },
      "ritorno": {
        "testo": "«La prossima volta so io dove. Non l’hai saputo da me».",
        "dritta": true
      }
    },
    "carmela": {
      "strada": {
        "testo": "«La guardia è già passata, direzione opposta. L’ho segnata».",
        "effetti": {
          "controllo": 0.5
        }
      },
      "ritorno": {
        "testo": "«La guardia, la prossima volta, ha il pranzo dai suoceri. Fino alle quattro».",
        "effetti": {
          "controllo": 0.5
        }
      }
    },
    "pierina": {
      "strada": {
        "testo": "«Questo segno guardalo bene, che poi non te lo ridico».",
        "segno": true
      },
      "ritorno": {
        "testo": "«Per la prossima volta: guarda bene questo segno».",
        "segno": true
      }
    },
    "fausto": {
      "strada": {
        "testo": "Ti presta la sua bilancia. «Solo per oggi. E pulita».",
        "effetti": {
          "pesa": true
        }
      },
      "ritorno": {
        "testo": "Ti promette la sua bilancia. «Solo per la prossima uscita. E pulita».",
        "effetti": {
          "pesa": true
        }
      }
    }
  },
  "incontri": {
    "leventina": {
      "momento": "strada",
      "scena": "colonna",
      "titolo": "Tutto fermo",
      "testo": "Colonna al Gottardo, motori spenti. Davanti hai il Renzo, dietro la Carmela, di fianco il torpedone con la Pierina. La radio dice tre quarti d’ora. Il Renzo tira giù il finestrino: «Facciamo un quiz, così passa».",
      "chi": [
        "renzo",
        "pierina",
        "carmela"
      ],
      "passaggi": [
        "Comincia il Renzo, dal finestrino",
        "La Pierina bussa sul vetro del torpedone",
        "La Carmela arriva a piedi, tra le macchine"
      ],
      "bene": "La colonna riparte proprio adesso. Dietro suonano tutti: per una volta sono applausi.",
      "male": "La colonna riparte. Il Renzo tira su il finestrino senza salutare."
    },
    "onsernone": {
      "momento": "strada",
      "scena": "postale",
      "titolo": "Chi va indietro?",
      "testo": "Curva cieca, strada larga un postale e mezzo. Il postale è lui, il mezzo sei tu. Nessuno dei due vuole fare retromarcia, e l’autista propone di far decidere ai passeggeri: tre domande.",
      "chi": [
        "carmela",
        "pierina",
        "renzo"
      ],
      "passaggi": [
        "In prima fila c’è la Carmela",
        "Vicino alla porta c’è la Pierina",
        "In fondo, su due sedili, c’è il Renzo"
      ],
      "bene": "Il postale fa duecento metri di retromarcia. In Onsernone se ne parlerà fino a Natale.",
      "male": "Duecento metri di retromarcia, con undici persone che ti dicono come si fa."
    },
    "calanca": {
      "momento": "strada",
      "scena": "assemblea",
      "titolo": "Manca il numero legale",
      "testo": "In Calanca l’assemblea comunale va avanti da ieri sera e manca una persona per il numero legale. Ti tirano dentro con la gerla in spalla. Prima però vogliono {essere sicuri che sei di queste parti|sapere quanto conosci queste parti|sapere quanto conosci queste parti}.",
      "chi": [
        "carmela",
        "fausto",
        "pierina"
      ],
      "passaggi": [
        "La Carmela è solo ospite, ma alza la mano",
        "Il Fausto legge dal regolamento",
        "Dall’ultima fila si alza la Pierina"
      ],
      "bene": "Approvato all’unanimità. Non sai che cosa, ma adesso è colpa anche tua.",
      "male": "Ti mettono a verbale come «pubblico». L’assemblea continua."
    },
    "malcantone": {
      "momento": "strada",
      "scena": "vicino",
      "titolo": "L’ultimo posteggio",
      "testo": "È rimasto un posteggio solo, e in mezzo c’è il Renzo. «È occupato, arriva mio cognato». Il cognato non esiste. Per averlo ci vogliono tre risposte.",
      "chi": [
        "renzo",
        "fausto",
        "carmela"
      ],
      "passaggi": [
        "Il Renzo non si sposta di un passo",
        "Il Fausto, che passava a controllare il disco",
        "La Carmela, dalla finestra di fronte"
      ],
      "bene": "Il Renzo si sposta. Ti guida anche nella manovra, senza che nessuno gliel’abbia chiesto.",
      "male": "Posteggi a un chilometro, in salita, con due ruote nel fosso. Il posto resta al cognato che non esiste."
    },
    "cavargna": {
      "momento": "strada",
      "scena": "grottoPierina",
      "titolo": "La parola d’ordine",
      "testo": "Al bar di Cavargna il sentiero buono lo conoscono in quattro, e non lo dicono. Al tavolo in fondo c’è la Pierina, che da queste parti chiamano Capitano. «Chi è dei nostri risponde a tre domande».",
      "chi": [
        "pierina",
        "renzo",
        "carmela"
      ],
      "passaggi": [
        "Comincia il Capitano",
        "Il Renzo, sottovoce, guardando la porta",
        "La Carmela, che è qui «solo per il caffè»"
      ],
      "bene": "Ti fanno un cenno con la testa. Qui vale come un contratto.",
      "male": "Ti offrono il caffè e ti indicano la strada provinciale, quella dei turisti."
    },
    "bregaglia": {
      "momento": "strada",
      "scena": "visita",
      "titolo": "Ti scambiano per la guida",
      "testo": "A Soglio un gruppo in gita vede la gerla{ e gli scarponi| e la coppola|, le ciabatte e la sicurezza con cui le porti,} e non ha dubbi: la guida sei tu. Sono in trentadue, hanno pagato e vogliono sapere le cose. In mezzo c’è gente che conosci.",
      "chi": [
        "pierina",
        "carmela",
        "renzo"
      ],
      "passaggi": [
        "La Pierina, che sa già la risposta",
        "La Carmela, che prende appunti",
        "Il Renzo, in fondo, col berretto del gruppo"
      ],
      "bene": "Applausi e tre inviti a pranzo. La guida vera ti chiede il numero di natel.",
      "male": "Il gruppo passa alla guida vera. Ha nove anni e una bandierina."
    },
    "vallemaggia": {
      "momento": "ritorno",
      "scena": "grotto",
      "titolo": "La tavola dei patrizi",
      "testo": "Al grotto è libera una tavola sola, di granito, ed è quella dei patrizi. Chi viene da fuori si siede solo se risponde a tre domande. L’ultima volta è successo nel 1971.",
      "chi": [
        "fausto",
        "carmela",
        "pierina"
      ],
      "passaggi": [
        "Comincia il Fausto, con le carte in mano",
        "La Carmela, che il posto se l’è già preso",
        "La Pierina, che è seduta lì dal 1971"
      ],
      "bene": "Ti fanno posto e ti passano il boccalino. Domani in valle lo sanno tutti.",
      "male": "Mangi in piedi, vicino alla fontana, con un certo stile."
    },
    "blenio": {
      "momento": "ritorno",
      "scena": "mercato",
      "titolo": "La tombola di Olivone",
      "testo": "Ti fermi a Olivone per un caffè e finisci in mezzo alla tombola. Esce il tuo numero, ma da quest’anno il prosciutto va meritato: tre domande, davanti a tutto il paese.",
      "chi": [
        "pierina",
        "fausto",
        "renzo"
      ],
      "passaggi": [
        "La Pierina tiene il sacchetto dei numeri",
        "Il Fausto controlla che sia tutto in regola",
        "Il Renzo, che quel prosciutto lo voleva"
      ],
      "bene": "Il prosciutto è tuo. Lo tagliano lì, per tutti, com’è giusto.",
      "male": "Il prosciutto torna in palio. A te va il calendario della cassa malati."
    },
    "muggio": {
      "momento": "ritorno",
      "scena": "mercatoSignora",
      "titolo": "Il formaggino buono",
      "testo": "Ti fermi a comprare un formaggino. La signora guarda {gli scarponi|la targa|le calze}, poi te. «Quello dei turisti è qui davanti. Quello buono è in cantina, ma lo diamo solo a chi è di casa». E chiama i testimoni.",
      "chi": [
        "pierina",
        "fausto",
        "carmela"
      ],
      "passaggi": [
        "La Pierina, seduta vicino alla stufa",
        "Il Fausto, con la bilancia già in mano",
        "La Carmela, appena entrata per caso"
      ],
      "bene": "Dalla cantina sale un formaggino che si sente prima di vederlo.",
      "male": "Ti fanno assaggiare quello dei turisti. Ha anche il nastrino."
    },
    "poschiavo": {
      "momento": "ritorno",
      "scena": "radio",
      "titolo": "In diretta alla radio",
      "testo": "A casa mancano ancora ore e la radio prende un canale solo, quello del quiz. Suona il natel, accosti. {Il|La} concorrente di oggi sei tu: ti ha iscritt{o|a} la Carmela. Le domande le mandano gli ascoltatori.",
      "chi": [
        "carmela",
        "renzo",
        "pierina"
      ],
      "passaggi": [
        "In linea c’è la Carmela, da casa",
        "In linea un ascoltatore anonimo: è il Renzo",
        "In linea la Pierina, a tutto volume"
      ],
      "bene": "Vinci un ombrello della radio e la stima di mezza Svizzera italiana.",
      "male": "Ti salutano con il jingle. Ti hanno sentito fino in Engadina."
    },
    "vigezzo": {
      "momento": "ritorno",
      "scena": "dogana",
      "titolo": "La carta d’identità è a casa",
      "testo": "Alla dogana di Camedo scopri che la carta d’identità è nell’altra giacca. {«Allora mi dimostri che abita in Ticino»|«Allora mi dimostri che in Ticino ci lavora davvero»|«Appartamento di vacanza, dice? Allora mi dimostri che conosce il Ticino»}, dice la guardia. Per fortuna in colonna c’è gente che ti conosce. Purtroppo ha voglia di divertirsi.",
      "chi": [
        "fausto",
        "renzo",
        "pierina"
      ],
      "passaggi": [
        "Il Fausto, in prestito alla dogana",
        "Il Renzo scende apposta dalla macchina",
        "La Pierina, dal sedile dietro del Renzo"
      ],
      "bene": "«Passi pure. E mi saluti la zia». Nessuno aveva parlato di una zia.",
      "male": "Ti lasciano passare lo stesso, ma come turista."
    },
    "chiavenna": {
      "momento": "ritorno",
      "scena": "grotto",
      "titolo": "Il menu giusto",
      "testo": "Al crotto ci sono due menu: uno per chi è di casa e uno per gli Zurighesi, con altri prezzi. L’oste ti guarda le {scarpe|scarpe|ciabatte} e {non si fida|non si fida|ha già deciso}. Alla tavola accanto, guarda caso, c’è mezzo paese che si offre di interrogarti.",
      "chi": [
        "carmela",
        "pierina",
        "renzo"
      ],
      "passaggi": [
        "La Carmela, che ha già finito il suo piatto",
        "La Pierina, che il menu lo sa a memoria",
        "Il Renzo, con la bocca piena"
      ],
      "bene": "Arriva il menu di casa. L’oste toglie dal tavolo il cartellino «Reserviert».",
      "male": "Ti portano il menu di Zurigo. Ordini un bicchier d’acqua e fai finta di niente."
    }
  }
};

export const DOMANDE = [
  {
    "id": "base",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Quanto è lunga la galleria di base del San Gottardo?",
    "giusta": "57 km",
    "sbagliate": [
      "17 km",
      "35 km"
    ],
    "spiegazione": "È aperta dal 2016 ed è la galleria ferroviaria più lunga del mondo. Quella dell’autostrada è di 17 km: sembra più lunga solo quando sei in coda.",
    "fonte": "https://www.ticino.ch/it/commons/details/Galleria-di-base-del-San-Gottardo/1219.html"
  },
  {
    "id": "strada",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "In che anno ha aperto la galleria autostradale del San Gottardo?",
    "giusta": "1980",
    "sbagliate": [
      "1964",
      "1992"
    ],
    "spiegazione": "Il 5 settembre 1980. La prima coda non è stata messa a verbale.",
    "curiosita": "Quando aprì, era la galleria stradale più lunga del mondo.",
    "fonte": "https://en.wikipedia.org/wiki/Gotthard_Road_Tunnel"
  },
  {
    "id": "arena",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Chi ha disegnato la Gottardo Arena, la pista dell’Ambrì?",
    "giusta": "Mario Botta",
    "sbagliate": [
      "Renzo Piano",
      "Peter Zumthor"
    ],
    "spiegazione": "Si gioca lì dal settembre 2021. Prima c’era la Valascia, a due passi, dove il freddo era compreso nel biglietto.",
    "fonte": "https://en.wikipedia.org/wiki/Nuova_Valascia"
  },
  {
    "id": "montanara",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Che cosa cantano i tifosi dell’Ambrì quando vincono in casa?",
    "giusta": "«La Montanara»",
    "sbagliate": [
      "«Quel mazzolin di fiori»",
      "Il Salmo svizzero"
    ],
    "spiegazione": "È un canto di montagna, ed è diventato un rito. A Lugano dicono di non conoscerlo.",
    "curiosita": "L’Ambrì è tornato nella massima serie nel 1985, e da allora non è più retrocesso.",
    "fonte": "https://en.wikipedia.org/wiki/HC_Ambr%C3%AC-Piotta"
  },
  {
    "id": "bond",
    "chi": "renzo",
    "testo": "Quale film di James Bond comincia con un salto dalla diga della Verzasca?",
    "giusta": "«GoldenEye»",
    "sbagliate": [
      "«Goldfinger»",
      "«Skyfall»"
    ],
    "spiegazione": "È del 1995, e il salto è di 220 metri. Per andare a funghi non serve.",
    "curiosita": "Nel 2002, in un sondaggio di Sky Movies, quel salto fu votato la migliore acrobazia della storia del cinema.",
    "fonte": "https://en.wikipedia.org/wiki/Contra_Dam"
  },
  {
    "id": "clay",
    "chi": "renzo",
    "testo": "Quale pilota ticinese correva in Formula 1 con la Ferrari negli anni Settanta?",
    "giusta": "Clay Regazzoni",
    "sbagliate": [
      "Jo Siffert",
      "Marc Surer"
    ],
    "spiegazione": "Nato a Lugano nel 1939, ha corso sei stagioni con la Ferrari. Siffert era friburghese, Surer di Basilea Campagna.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/049100/"
  },
  {
    "id": "ritom",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "La funicolare del Ritom, sopra Piotta, è fra le più ripide del mondo. Quanto pende?",
    "giusta": "87,8%",
    "sbagliate": [
      "45%",
      "120%"
    ],
    "spiegazione": "Da Piotta a Piora sono quasi 800 metri di dislivello. In discesa si guarda il panorama, o le scarpe.",
    "fonte": "https://en.wikipedia.org/wiki/Ritom_funicular"
  },
  {
    "id": "tremola",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Come si chiama la vecchia strada a tornanti sul lato sud del San Gottardo?",
    "giusta": "La Tremola",
    "sbagliate": [
      "La Biaschina",
      "La Novena"
    ],
    "spiegazione": "Ventiquattro tornanti di pietra, ognuno con il suo nome. Chi sta dietro a un camper gliene trova altri.",
    "fonte": "https://www.ticino.ch/it/commons/details/La-Strada-della-Tremola/137877.html"
  },
  {
    "id": "tilo",
    "chi": "renzo",
    "testo": "Da dove viene il nome TILO, quello dei treni regionali?",
    "giusta": "Da Ticino e Lombardia",
    "sbagliate": [
      "Dal primo macchinista",
      "Dal tiglio della stazione"
    ],
    "spiegazione": "Vuol dire Treni Regionali Ticino Lombardia. Nel nome non c’è posto per la parola «ritardo».",
    "fonte": "https://en.wikipedia.org/wiki/Treni_Regionali_Ticino_Lombardia"
  },
  {
    "id": "ceneri",
    "chi": "renzo",
    "testo": "In che anno ha aperto la galleria di base del Monte Ceneri?",
    "giusta": "2020",
    "sbagliate": [
      "2008",
      "2016"
    ],
    "spiegazione": "È lunga 15,4 km. Da allora Lugano e Bellinzona sono vicinissime, e nessuna delle due è contenta.",
    "fonte": "https://en.wikipedia.org/wiki/Ceneri_Base_Tunnel"
  },
  {
    "id": "brusio",
    "chi": "renzo",
    "valli": [
      "poschiavo"
    ],
    "testo": "Come fa il trenino del Bernina a perdere quota a Brusio, in Valposchiavo?",
    "giusta": "Gira in tondo su un viadotto",
    "sbagliate": [
      "Scende con un ascensore",
      "Va a marcia indietro"
    ],
    "spiegazione": "Il viadotto è a spirale: il treno fa un giro completo e passa sotto a sé stesso. In automobile si chiama «mi sono perso».",
    "fonte": "https://en.wikipedia.org/wiki/Brusio_spiral_viaduct"
  },
  {
    "id": "centovallina",
    "chi": "renzo",
    "valli": [
      "onsernone",
      "vigezzo"
    ],
    "testo": "Quali città collega la Centovallina, il trenino che attraversa la Val Vigezzo?",
    "giusta": "Locarno e Domodossola",
    "sbagliate": [
      "Lugano e Ponte Tresa",
      "Bellinzona e Luino"
    ],
    "spiegazione": "Di qua si chiama Centovallina, di là Vigezzina. Il ponte è lo stesso, e fa lo stesso effetto.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Domodossola-Locarno"
  },
  {
    "id": "spengler",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "Chi ha battuto l’Ambrì nella finale della Coppa Spengler 2022?",
    "giusta": "Lo Sparta Praga",
    "sbagliate": [
      "Il Davos",
      "Il Team Canada"
    ],
    "spiegazione": "Era il 31 dicembre: 3 a 2 ai rigori, alla sua seconda Spengler. In Leventina il Capodanno è cominciato in anticipo.",
    "fonte": "https://www.swissinfo.ch/ger/ambri-piotta-gewinnt-erstmals-den-spengler-cup/48172908"
  },
  {
    "id": "eurovision",
    "chi": "renzo",
    "testo": "In quale città si è tenuta la prima edizione dell’Eurovision, nel 1956?",
    "giusta": "Lugano",
    "sbagliate": [
      "Sanremo",
      "Zurigo"
    ],
    "spiegazione": "Al Teatro Kursaal, e vinse la Svizzera con Lys Assia. Il Renzo dice che ci si poteva anche fermare lì.",
    "fonte": "https://www.rsi.ch/cultura/musica/speciali/La-prima-edizione-dell%E2%80%99Eurosong-che-si-tenne-a-Lugano--2756094.html"
  },
  {
    "id": "coppi",
    "chi": "renzo",
    "difficile": true,
    "testo": "Chi vinse il Mondiale di ciclismo su strada a Lugano, nel 1953?",
    "giusta": "Fausto Coppi",
    "sbagliate": [
      "Gino Bartali",
      "Hugo Koblet"
    ],
    "spiegazione": "Il 30 agosto, con più di sei minuti sugli altri. Il Renzo, in salita dietro a un ciclista, ne perde di più.",
    "fonte": "https://www.rsi.ch/play/tv/-/video/fausto-coppi-vince-il-mondiale-a-lugano?urn=urn:rsi:video:1220788"
  },
  {
    "id": "patto",
    "chi": "renzo",
    "difficile": true,
    "testo": "Il Patto di Locarno fu negoziato a Locarno, nell’ottobre del 1925. Dove fu firmato?",
    "giusta": "A Londra",
    "sbagliate": [
      "A Ginevra",
      "A Berna"
    ],
    "spiegazione": "Il 1° dicembre. A Locarno misero solo le iniziali, e tanto è bastato per tenersi il nome.",
    "curiosita": "Il Consiglio di Stato preferì restare in disparte: ad accogliere le delegazioni fu il sindaco di Locarno, Giovan Battista Rusca.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/062308/"
  },
  {
    "id": "lema",
    "chi": "renzo",
    "valli": [
      "malcantone"
    ],
    "difficile": true,
    "testo": "Nel 2025 cinque comuni del Malcantone sono diventati uno solo. Come si chiama?",
    "giusta": "Lema",
    "sbagliate": [
      "Alto Malcantone",
      "Magliasina"
    ],
    "spiegazione": "Astano, Bedigliora, Curio, Miglieglia e Novaggio. Il nome è quello del monte: così nessuno ha dovuto cedere il suo.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/002135/2026-02-05/"
  },
  {
    "id": "albigna",
    "chi": "renzo",
    "valli": [
      "bregaglia"
    ],
    "difficile": true,
    "testo": "Quale città ha fatto costruire la diga dell’Albigna, in Bregaglia?",
    "giusta": "Zurigo",
    "sbagliate": [
      "Coira",
      "Milano"
    ],
    "spiegazione": "La volle la sua azienda elettrica, e i lavori cominciarono nel 1955. A Zurigo accendono la luce, in Bregaglia scende il lago.",
    "fonte": "https://www.rsi.ch/rete-due/programmi/cultura/laser/La-diga-dell%E2%80%99Albigna-voci-e-memorie-di-un-cantiere-4071884.html"
  },
  {
    "id": "donetta",
    "chi": "renzo",
    "valli": [
      "blenio"
    ],
    "difficile": true,
    "testo": "Roberto Donetta girava la Val di Blenio a fare fotografie. Che cosa vendeva, intanto?",
    "giusta": "Sementi",
    "sbagliate": [
      "Orologi",
      "Cioccolato"
    ],
    "spiegazione": "Alla sua morte, nel 1932, ha lasciato cinquemila lastre di vetro. Il Renzo ne ha altrettante di porcini, ma sul telefono.",
    "fonte": "https://archiviodonetta.ch/roberto-donetta/"
  },
  {
    "id": "aderenza",
    "chi": "renzo",
    "valli": [
      "poschiavo"
    ],
    "difficile": true,
    "testo": "La linea del Bernina arriva a una pendenza del 70 per mille. Che cosa aiuta il treno a salire?",
    "giusta": "Niente, bastano le ruote",
    "sbagliate": [
      "Una cremagliera",
      "Una fune"
    ],
    "spiegazione": "Va ad aderenza naturale, fino a 2253 metri. Il Renzo ci ha provato con le gomme estive.",
    "curiosita": "All’inizio doveva viaggiare solo d’estate. Furono gli albergatori a insistere per avere i treni anche d’inverno.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_del_Bernina"
  },
  {
    "id": "colonia",
    "chi": "renzo",
    "valli": [
      "vigezzo"
    ],
    "difficile": true,
    "testo": "Quale profumo deve la sua formula a un emigrante della Val Vigezzo?",
    "giusta": "L’acqua di Colonia",
    "sbagliate": [
      "L’acqua di lavanda",
      "Lo Chanel N. 5"
    ],
    "spiegazione": "Giovanni Paolo Feminis, di Crana, emigrato in Germania. Il Renzo se la mette anche per andare nel bosco, e i cinghiali ringraziano.",
    "fonte": "https://museionline.info/musei/casa-del-profumo-femminis-farina"
  },
  {
    "id": "donegani",
    "chi": "renzo",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "La strada dello Spluga è opera dell’ingegner Carlo Donegani. Quale altra strada di passo ha fatto?",
    "giusta": "Quella dello Stelvio",
    "sbagliate": [
      "Quella del San Gottardo",
      "Quella del Sempione"
    ],
    "spiegazione": "Tutte e due nei primi dell’Ottocento. Se in curva ti gira la testa, adesso sai a chi dirlo.",
    "fonte": "https://www.montagna.tv/226655/1823-2023-la-carrozzabile-dello-spluga-compie-200-anni/"
  },
  {
    "id": "novena",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Quale passo stradale collega la Val Bedretto al Vallese?",
    "giusta": "La Novena",
    "sbagliate": [
      "La Furka",
      "La Greina"
    ],
    "spiegazione": "È a 2478 metri: in Svizzera, tra i passi stradali, solo l’Umbrail è più in alto. Il Renzo ci porta i freni a prendere aria.",
    "fonte": "https://it.wikipedia.org/wiki/Passo_della_Novena"
  },
  {
    "id": "swissminiatur",
    "chi": "renzo",
    "testo": "In che scala sono i modelli della Swissminiatur, a Melide?",
    "giusta": "1:25",
    "sbagliate": [
      "1:10",
      "1:100"
    ],
    "spiegazione": "Più di 120 edifici e tre chilometri e mezzo di binari. È l’unica ferrovia che il Renzo supera a piedi.",
    "fonte": "https://it.wikipedia.org/wiki/Swissminiatur"
  },
  {
    "id": "favre",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Chi diresse i lavori della prima galleria ferroviaria del San Gottardo?",
    "giusta": "Louis Favre",
    "sbagliate": [
      "Alfred Escher",
      "Pasquale Lucchini"
    ],
    "spiegazione": "Ginevrino. Morì d’infarto in galleria, sette mesi prima che i due fronti si incontrassero. Il Renzo questa la racconta senza battute.",
    "fonte": "https://it.wikipedia.org/wiki/Louis_Favre"
  },
  {
    "id": "wassen",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Sulla vecchia linea del Gottardo, a che cosa servono le gallerie elicoidali?",
    "giusta": "A guadagnare quota",
    "sbagliate": [
      "A vedere la chiesa",
      "A risparmiare binari"
    ],
    "spiegazione": "Il treno sale girando su se stesso, e la chiesa di Wassen ti passa davanti tre volte. Il Renzo saluta tutte e tre le volte.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_del_Gottardo"
  },
  {
    "id": "figini",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Quale leventinese vinse la discesa olimpica di Sarajevo, nel 1984?",
    "giusta": "Michela Figini",
    "sbagliate": [
      "Maria Walliser",
      "Doris De Agostini"
    ],
    "spiegazione": "Di Prato Leventina, e non aveva ancora diciott’anni. A quell’età il Renzo scendeva in slitta, e non sempre sopra la slitta.",
    "fonte": "https://it.wikipedia.org/wiki/Michela_Figini"
  },
  {
    "id": "lara",
    "chi": "renzo",
    "testo": "In quale gara Lara Gut-Behrami ha vinto l’oro olimpico a Pechino, nel 2022?",
    "giusta": "Il supergigante",
    "sbagliate": [
      "La discesa",
      "Lo slalom"
    ],
    "spiegazione": "È cresciuta a Comano e ha imparato a sciare ad Airolo. Ad Airolo il Renzo ha imparato a montare le catene.",
    "fonte": "https://it.wikipedia.org/wiki/Lara_Gut-Behrami"
  },
  {
    "id": "ambri",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "Quante volte l’Ambrì-Piotta ha vinto il campionato svizzero di hockey?",
    "giusta": "Mai",
    "sbagliate": [
      "Due volte",
      "Sette volte"
    ],
    "spiegazione": "Una Supercoppa europea però sì, in casa, alla Valascia. I sette titoli dal 1986 in poi sono del Lugano, e il Renzo chiede di non insistere.",
    "fonte": "https://it.wikipedia.org/wiki/HC_Ambr%C3%AC-Piotta"
  },
  {
    "id": "sanbernardino",
    "chi": "renzo",
    "testo": "In che anno ha aperto la galleria stradale del San Bernardino?",
    "giusta": "1967",
    "sbagliate": [
      "1951",
      "1980"
    ],
    "spiegazione": "Sei chilometri e mezzo, tredici anni prima di quella del Gottardo. Il Renzo la chiama «la scorciatoia», anche quando non lo è.",
    "fonte": "https://it.wikipedia.org/wiki/Galleria_del_San_Bernardino"
  },
  {
    "id": "corno",
    "chi": "renzo",
    "testo": "Da quale opera vengono le tre note del corno degli autopostali?",
    "giusta": "Dal Guglielmo Tell",
    "sbagliate": [
      "Dalla Traviata",
      "Dalla Carmen"
    ],
    "spiegazione": "Do diesis, mi, la: le ha scritte Rossini, e sui tornanti suonano dal 1924. Il Renzo risponde con il clacson, ma stona.",
    "fonte": "https://www.postauto.ch/it/chi-siamo-e-attualita/organizzazione/corno-postale"
  },
  {
    "id": "melide",
    "chi": "renzo",
    "testo": "Che cosa c’è sotto il ponte-diga di Melide?",
    "giusta": "Una morena",
    "sbagliate": [
      "Una centrale elettrica",
      "Un relitto"
    ],
    "spiegazione": "Un cordone di detriti lasciato dal ghiacciaio. Prima del 1847 lì si aspettava il traghetto, adesso si aspetta la colonna.",
    "fonte": "https://it.wikipedia.org/wiki/Ponte_diga_di_Melide"
  },
  {
    "id": "maloja",
    "chi": "renzo",
    "valli": [
      "bregaglia"
    ],
    "testo": "Quale passo collega la Bregaglia all’Engadina?",
    "giusta": "Il Maloja",
    "sbagliate": [
      "Il Bernina",
      "L’Albula"
    ],
    "spiegazione": "1815 metri. Dalla parte dell’Engadina quasi non sale, da quella della Bregaglia è tutto tornanti: il Renzo lo misura in pastiglie dei freni.",
    "fonte": "https://it.wikipedia.org/wiki/Passo_del_Maloja"
  },
  {
    "id": "luzzone",
    "chi": "renzo",
    "valli": [
      "blenio"
    ],
    "testo": "Che cosa si può fare sul muro della diga di Luzzone?",
    "giusta": "Arrampicare",
    "sbagliate": [
      "Sciare",
      "Guardare film"
    ],
    "spiegazione": "Centosessantacinque metri in verticale, con più di 650 appigli avvitati. Il Renzo è arrivato in cima anche lui, in auto.",
    "fonte": "https://en.wikipedia.org/wiki/Luzzone_Dam"
  },
  {
    "id": "carasc",
    "chi": "renzo",
    "testo": "Quanto è lungo il ponte tibetano Carasc, fra Monte Carasso e Sementina?",
    "giusta": "270 metri",
    "sbagliate": [
      "70 metri",
      "900 metri"
    ],
    "spiegazione": "E nel mezzo, sotto, ci sono 130 metri di niente. Il Renzo l’ha collaudato con lo sguardo: tiene.",
    "fonte": "https://www.ticino.ch/it/commons/details/Ponte-tibetano-Carasc-/137557.html"
  },
  {
    "id": "sansalvatore",
    "chi": "renzo",
    "testo": "Come si sale al San Salvatore senza camminare, dal 1890?",
    "giusta": "In funicolare",
    "sbagliate": [
      "In seggiovia",
      "In ascensore"
    ],
    "spiegazione": "L’inaugurazione slittò perché non era ancora arrivata l’autorizzazione da Berna. Certe tradizioni hanno radici profonde.",
    "fonte": "https://it.wikipedia.org/wiki/Funicolare_Monte_San_Salvatore"
  },
  {
    "id": "passogottardo",
    "chi": "renzo",
    "valli": [
      "leventina"
    ],
    "testo": "A che altitudine è il passo del San Gottardo?",
    "giusta": "2106 metri",
    "sbagliate": [
      "1506 metri",
      "2906 metri"
    ],
    "spiegazione": "Chiude più o meno da novembre a maggio. In quei mesi il Renzo guarda la webcam e sospira.",
    "curiosita": "Nel 1850 il viaggio da Milano a Basilea, fra diligenza, treno e battello, durava circa 50 ore.",
    "fonte": "https://it.wikipedia.org/wiki/Passo_del_San_Gottardo"
  },
  {
    "id": "spluga",
    "chi": "renzo",
    "valli": [
      "chiavenna"
    ],
    "testo": "Quale passo collega Chiavenna ai Grigioni, dalla parte del Reno?",
    "giusta": "Lo Spluga",
    "sbagliate": [
      "Il San Jorio",
      "Il Lucomagno"
    ],
    "spiegazione": "2117 metri, conosciuto fin dall’antichità. I Romani lo facevano a piedi, il Renzo in seconda.",
    "fonte": "https://it.wikipedia.org/wiki/Passo_dello_Spluga"
  },
  {
    "id": "promiscuo",
    "chi": "renzo",
    "valli": [
      "poschiavo"
    ],
    "testo": "In certi tratti della Valposchiavo, dove passa il treno del Bernina?",
    "giusta": "In mezzo alla strada",
    "sbagliate": [
      "Sotto il lago",
      "Su una funivia"
    ],
    "spiegazione": "Binari nell’asfalto e auto in coda dietro. Il Renzo si lamenta che il treno non mette la freccia.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_del_Bernina"
  },
  {
    "id": "mendrisio09",
    "chi": "renzo",
    "valli": [
      "muggio"
    ],
    "difficile": true,
    "testo": "Chi vinse la gara in linea ai Mondiali di ciclismo di Mendrisio, nel 2009?",
    "giusta": "Cadel Evans",
    "sbagliate": [
      "Fabian Cancellara",
      "Paolo Bettini"
    ],
    "spiegazione": "Australiano. Cancellara si prese la cronometro. Il Renzo si prese una multa per divieto di sosta.",
    "fonte": "https://it.wikipedia.org/wiki/Campionati_del_mondo_di_ciclismo_su_strada_2009"
  },
  {
    "id": "acquarossa",
    "chi": "renzo",
    "valli": [
      "blenio"
    ],
    "difficile": true,
    "testo": "Fino al 1973 in Valle di Blenio c’era il treno. Dove finiva la linea?",
    "giusta": "Ad Acquarossa",
    "sbagliate": [
      "A Olivone",
      "A Malvaglia"
    ],
    "spiegazione": "Partiva da Biasca, dal 1911. Doveva arrivare fino a Olivone, ma non se ne fece niente. Il Renzo aspetta ancora la coincidenza.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Biasca-Acquarossa"
  },
  {
    "id": "valmaggina",
    "chi": "renzo",
    "valli": [
      "vallemaggia"
    ],
    "difficile": true,
    "testo": "Fin dove arrivava la Valmaggina, il treno della Vallemaggia?",
    "giusta": "A Bignasco",
    "sbagliate": [
      "A Cevio",
      "A Fusio"
    ],
    "spiegazione": "Partiva da Locarno, dal 1907 al 1965. Adesso c’è la strada, e la domenica si va comunque in fila, uno dietro l’altro.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Locarno-Ponte_Brolla-Bignasco"
  },
  {
    "id": "pontetresa",
    "chi": "renzo",
    "valli": [
      "malcantone"
    ],
    "difficile": true,
    "testo": "Quanto ci mise la corsa inaugurale del treno Lugano–Ponte Tresa, nel 1912?",
    "giusta": "Tre ore",
    "sbagliate": [
      "Quaranta minuti",
      "Un giorno intero"
    ],
    "spiegazione": "Dodici chilometri, con sosta in tutte le stazioni. Il Renzo dice che in auto, verso le cinque e mezza, il primato è in pericolo.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Lugano-Ponte_Tresa"
  },
  {
    "id": "porlezza",
    "chi": "renzo",
    "valli": [
      "cavargna"
    ],
    "difficile": true,
    "testo": "Quali laghi univa il trenino Menaggio–Porlezza?",
    "giusta": "Como e Lugano",
    "sbagliate": [
      "Como e Maggiore",
      "Lugano e Varese"
    ],
    "spiegazione": "Aperto nel 1884, fermo dal 1939. Porlezza è lì sotto la Val Cavargna: per una volta il Renzo avrebbe trovato posto.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Menaggio-Porlezza"
  },
  {
    "id": "colico",
    "chi": "renzo",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "Da quale stazione si stacca la ferrovia per Chiavenna, aperta nel 1886?",
    "giusta": "Da Colico",
    "sbagliate": [
      "Da Sondrio",
      "Da Lecco"
    ],
    "spiegazione": "A Chiavenna i binari finiscono: più in là ci sono le montagne e il Renzo, che offre un passaggio.",
    "fonte": "https://it.wikipedia.org/wiki/Ferrovia_Colico-Chiavenna"
  },
  {
    "id": "coppa22",
    "chi": "renzo",
    "difficile": true,
    "testo": "Contro chi vinse il Lugano la finale di Coppa Svizzera del 2022?",
    "giusta": "Il San Gallo",
    "sbagliate": [
      "Lo Young Boys",
      "Il Basilea"
    ],
    "spiegazione": "Quattro a uno, a Berna, con il ticinese Mattia Croci-Torti in panchina. Il Renzo tornò in colonna, per una volta contento.",
    "fonte": "https://it.wikipedia.org/wiki/Football_Club_Lugano"
  },
  {
    "id": "grigioni",
    "chi": "carmela",
    "valli": [
      "calanca",
      "bregaglia",
      "poschiavo"
    ],
    "testo": "Quante lingue ufficiali ha il Canton Grigioni?",
    "giusta": "Tre",
    "sbagliate": [
      "Due",
      "Quattro"
    ],
    "spiegazione": "Tedesco, romancio e italiano. È l’unico cantone trilingue, e la Carmela ascolta in tutte e tre.",
    "fonte": "https://en.wikipedia.org/wiki/Grisons"
  },
  {
    "id": "moesano",
    "chi": "carmela",
    "valli": [
      "calanca"
    ],
    "testo": "La Mesolcina e la Calanca, insieme, come si chiamano?",
    "giusta": "Moesano",
    "sbagliate": [
      "Sopraceneri",
      "Engadina"
    ],
    "spiegazione": "Dal fiume Moesa. Sono Grigioni, ma l’acqua scende a Bellinzona e i pettegolezzi pure.",
    "curiosita": "C’è chi, da una parte e dall’altra del confine, vorrebbe farlo passare al Ticino.",
    "fonte": "https://it.wikipedia.org/wiki/Moesano"
  },
  {
    "id": "ramina",
    "chi": "carmela",
    "valli": [
      "muggio",
      "cavargna"
    ],
    "testo": "Che cos’è la ramina, per chi abita vicino al confine?",
    "giusta": "La rete della frontiera",
    "sbagliate": [
      "La paga della guardia",
      "Una grappa fatta in casa"
    ],
    "spiegazione": "L’hanno tirata su gli italiani a fine Ottocento, con tanto di campanelli contro i contrabbandieri. I buchi li hanno fatti tutti gli altri.",
    "fonte": "https://www.rsi.ch/news/oltre-la-news/Tra-i-buchi-nella-ramina-12015393.html"
  },
  {
    "id": "crotto",
    "chi": "carmela",
    "valli": [
      "chiavenna"
    ],
    "testo": "In Valchiavenna si mangia al crotto. Che cos’è, in origine?",
    "giusta": "Una cantina naturale nella roccia",
    "sbagliate": [
      "Un forno per il pane",
      "Una stalla sull’alpe"
    ],
    "spiegazione": "Dalle fessure esce aria sempre fresca, buona per vino e formaggi. In Ticino il parente stretto è il grotto.",
    "fonte": "https://it.wikipedia.org/wiki/Crotto"
  },
  {
    "id": "natel",
    "chi": "carmela",
    "testo": "Da dove viene la parola «natel»?",
    "giusta": "Dal tedesco «Nationales Autotelefon»",
    "sbagliate": [
      "Dal cognome dell’inventore",
      "Da «Natale», quando lo regalavano"
    ],
    "spiegazione": "In origine era il telefono da automobile. Poi è diventato quello che suona a messa.",
    "curiosita": "Il modello del 1983 era portatile, ma stava in una valigetta e pesava 12 chili.",
    "fonte": "https://de.wikipedia.org/wiki/Natel"
  },
  {
    "id": "azione",
    "chi": "carmela",
    "testo": "Al supermercato il caffè è «in azione». Che cosa vuol dire?",
    "giusta": "Che è in offerta",
    "sbagliate": [
      "Che è già macinato",
      "Che è finito"
    ],
    "spiegazione": "Viene dal tedesco «Aktion». Con le azioni si riempiono gli armadi, e anche il quaderno.",
    "curiosita": "I linguisti lo chiamano calco semantico: la parola c’era già, il significato nuovo è arrivato da fuori.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "comandare",
    "chi": "carmela",
    "testo": "Al bar, in Ticino, un caffè si può «comandare». Cioè?",
    "giusta": "Ordinarlo",
    "sbagliate": [
      "Offrirlo",
      "Mandarlo indietro"
    ],
    "spiegazione": "Viene dal francese «commander». Il cameriere non si offende.",
    "curiosita": "Circa 15 abitanti della Svizzera su 100 usano l’italiano tutti i giorni.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "classatore",
    "chi": "carmela",
    "testo": "Che cos’è un classatore?",
    "giusta": "Un raccoglitore per documenti",
    "sbagliate": [
      "Un mobile per le scarpe",
      "Chi fa le classi a scuola"
    ],
    "spiegazione": "La Carmela ne ha undici, in ordine alfabetico. Il tuo è sotto la F di funghi.",
    "curiosita": "La parola arriva dal francese «classeur».",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "dipendenza",
    "chi": "carmela",
    "testo": "«A dipendenza della meteo» vuol dire…",
    "giusta": "A seconda della meteo",
    "sbagliate": [
      "Per colpa della meteo",
      "Malgrado la meteo"
    ],
    "spiegazione": "In Italia fa sorridere. Qui ci si organizza la vita.",
    "curiosita": "Qui anche «la meteo» è femminile, probabilmente per influsso del francese. In Italia si dice «il meteo».",
    "fonte": "https://www.rsi.ch/cultura/%E2%80%9CA-dipendenza-della-meteo-prender%C3%B2-la-posta-o-andr%C3%B2-a-piedi%E2%80%9D--3554050.html"
  },
  {
    "id": "rabadan",
    "chi": "carmela",
    "testo": "In quale città si festeggia il Rabadan?",
    "giusta": "Bellinzona",
    "sbagliate": [
      "Locarno",
      "Chiasso"
    ],
    "spiegazione": "Il giovedì il sindaco consegna le chiavi della città al re. A riaverle, di solito, ci mette fino a martedì.",
    "fonte": "https://www.ticino.ch/it/events/details/Rabadan---Carnevale-di-Bellinzona/11276.html"
  },
  {
    "id": "nebiopoli",
    "chi": "carmela",
    "valli": [
      "muggio"
    ],
    "testo": "Al carnevale di Chiasso, il Nebiopoli, non comanda un re. Chi comanda?",
    "giusta": "Un Primo Ministro",
    "sbagliate": [
      "Una regina",
      "Il capo della dogana"
    ],
    "spiegazione": "È una repubblica, l’unica fra tanti re. Dura qualche giorno e poi torna il sindaco.",
    "curiosita": "All’apertura il Comune gli cede le redini della città, che diventa «Libera Repubblica di Nebiopoli».",
    "fonte": "https://www.ticino.ch/it/events/details/Carnevale-Nebiopoli/12020.html"
  },
  {
    "id": "walser",
    "chi": "carmela",
    "valli": [
      "vallemaggia"
    ],
    "testo": "In quale villaggio ticinese si parla ancora un dialetto walser?",
    "giusta": "Bosco Gurin",
    "sbagliate": [
      "Sonogno",
      "Indemini"
    ],
    "spiegazione": "I Walser arrivarono dal Vallese nel Duecento. Il dialetto si chiama Ggurijnartitsch, con due G e senza sconti.",
    "fonte": "https://en.wikipedia.org/wiki/Bosco/Gurin"
  },
  {
    "id": "piazza",
    "chi": "carmela",
    "testo": "In quale piazza si guardano i film all’aperto al festival di Locarno?",
    "giusta": "Piazza Grande",
    "sbagliate": [
      "Piazza della Riforma",
      "Piazza del Sole"
    ],
    "spiegazione": "Più di seimila posti sotto le stelle. O sotto la pioggia, a dipendenza.",
    "curiosita": "Nel 1946 la prima serata si fece al Grand Hotel. In piazza si va dal 1971.",
    "fonte": "https://en.wikipedia.org/wiki/Locarno_Film_Festival"
  },
  {
    "id": "motta",
    "chi": "carmela",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "Giuseppe Motta, di Airolo, restò in Consiglio federale fino alla morte. Per quanti anni?",
    "giusta": "28",
    "sbagliate": [
      "8",
      "16"
    ],
    "spiegazione": "Dal 1912 al 1940, e cinque volte presidente della Confederazione. La Carmela ha controllato: assenze giustificate.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/003524/"
  },
  {
    "id": "frisch",
    "chi": "carmela",
    "valli": [
      "onsernone"
    ],
    "difficile": true,
    "testo": "Quale scrittore svizzero aveva casa a Berzona, in Valle Onsernone?",
    "giusta": "Max Frisch",
    "sbagliate": [
      "Friedrich Dürrenmatt",
      "Robert Walser"
    ],
    "spiegazione": "«L’uomo nell’Olocene» sembra proprio lì: un signore solo, le frane, la pioggia che non smette. In paese lo leggono come bollettino meteo.",
    "fonte": "https://www.rsi.ch/cultura/letteratura/Max-Frisch--1251440.html"
  },
  {
    "id": "trezzini",
    "chi": "carmela",
    "valli": [
      "malcantone"
    ],
    "difficile": true,
    "testo": "Quale architetto ha costruito la fortezza dei Santi Pietro e Paolo, a San Pietroburgo?",
    "giusta": "Domenico Trezzini, di Astano",
    "sbagliate": [
      "Francesco Borromini, di Bissone",
      "Domenico Fontana, di Melide"
    ],
    "spiegazione": "Partì dal Malcantone e finì a lavorare per lo zar Pietro il Grande. Ad Astano aspettano ancora la cartolina.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/019162/2014-04-10/"
  },
  {
    "id": "riformata",
    "chi": "carmela",
    "valli": [
      "bregaglia"
    ],
    "difficile": true,
    "testo": "Che cos’ha di unico la Bregaglia, fra le valli dei Grigioni dove si parla italiano?",
    "giusta": "È di confessione riformata",
    "sbagliate": [
      "È la più popolosa",
      "È la più a ovest"
    ],
    "spiegazione": "La Riforma arrivò verso il 1550, e ci è rimasta. Sul posteggio, invece, tutte le valli hanno la stessa fede.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/008064/2005-11-15/"
  },
  {
    "id": "generoso",
    "chi": "carmela",
    "valli": [
      "muggio"
    ],
    "difficile": true,
    "testo": "Chi comprò nel 1941 la ferrovia del Monte Generoso, che stava per finire al ferrovecchio?",
    "giusta": "Il fondatore della Migros",
    "sbagliate": [
      "Il fondatore della Coop",
      "Le Ferrovie federali"
    ],
    "spiegazione": "Gottlieb Duttweiler, e da allora è rimasta in famiglia. La Carmela ha chiesto se in vetta si prendono i punti.",
    "fonte": "https://blog.nationalmuseum.ch/en/2020/05/monte-generoso-railway/"
  },
  {
    "id": "spagnolo",
    "chi": "carmela",
    "valli": [
      "poschiavo"
    ],
    "difficile": true,
    "testo": "Chi ha fatto costruire il quartiere spagnolo di Poschiavo?",
    "giusta": "Emigranti tornati ricchi",
    "sbagliate": [
      "Soldati spagnoli",
      "Un conte di Madrid"
    ],
    "spiegazione": "Avevano fatto fortuna come pasticcieri nelle grandi città, e gli stucchi sembrano panna. La Carmela sa anche chi non ha finito di pagarli.",
    "fonte": "https://www.graubuenden.ch/it/mete-delle-escursioni/via-dei-palazzi-stazione-2-percorso-hildesheimer"
  },
  {
    "id": "voto",
    "chi": "carmela",
    "difficile": true,
    "testo": "In che anno le donne ticinesi hanno ottenuto il voto in materia cantonale?",
    "giusta": "1969",
    "sbagliate": [
      "1959",
      "1971"
    ],
    "spiegazione": "Disse sì il 63% degli uomini, che votavano da soli. Il voto federale è arrivato nel 1971. L’altro 37% è nel quaderno.",
    "fonte": "https://www.rsi.ch/info/ticino-grigioni-e-insubria/Voto-femminile-Ticino-precursore--1244892.html"
  },
  {
    "id": "soggetta",
    "chi": "carmela",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "A chi era soggetta la Valchiavenna, dal 1512 al 1797?",
    "giusta": "Ai Grigioni",
    "sbagliate": [
      "Ai Savoia",
      "Alla Repubblica di Venezia"
    ],
    "spiegazione": "Alle Tre Leghe, per quasi tre secoli e con qualche interruzione. Adesso i Grigioni ci tornano la domenica, a pranzo.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/007043/2015-05-07/"
  },
  {
    "id": "klee",
    "chi": "carmela",
    "difficile": true,
    "testo": "Paul Klee morì a Muralto il 29 giugno 1940. Che cosa gli fu concesso sei giorni dopo?",
    "giusta": "La cittadinanza svizzera",
    "sbagliate": [
      "Il premio Nobel",
      "Il permesso di dimora"
    ],
    "spiegazione": "Era nato vicino a Berna, ma la domanda era ancora in sospeso. La Carmela dice che certe pratiche bisogna seguirle di persona.",
    "fonte": "https://www.zpk.org/it/paul-klee-biografia"
  },
  {
    "id": "bavona",
    "chi": "carmela",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Che cosa manca a quasi tutta la Val Bavona?",
    "giusta": "L’allacciamento alla rete elettrica",
    "sbagliate": [
      "Una strada",
      "L’acqua"
    ],
    "spiegazione": "In valle ci sono tre centrali idroelettriche, ma allacciato è solo San Carlo. Gli altri vanno a pannelli solari, e a letto presto.",
    "fonte": "https://www.ticino.ch/it/destinazioni/valli/val-bavona"
  },
  {
    "id": "mappetta",
    "chi": "carmela",
    "testo": "Che cos’è una mappetta, in una scuola ticinese?",
    "giusta": "Una cartellina",
    "sbagliate": [
      "Una piccola carta geografica",
      "Un banco per due"
    ],
    "spiegazione": "Viene dal tedesco «Mappe». La Carmela ci tiene quello che nel classatore darebbe nell’occhio.",
    "fonte": "https://edizionicafoscari.it/media/pdf/books/978-88-6969-802-6/978-88-6969-802-6-ch-08.pdf"
  },
  {
    "id": "violino",
    "chi": "carmela",
    "valli": [
      "chiavenna"
    ],
    "testo": "Che cos’è il violino, a tavola in Valchiavenna?",
    "giusta": "Un prosciutto di capra",
    "sbagliate": [
      "Un dolce di castagne",
      "Un coltello per il formaggio"
    ],
    "spiegazione": "Per affettarlo lo si appoggia alla spalla, come lo strumento. Alla seconda bottiglia qualcuno chiede il bis.",
    "fonte": "https://www.fondazioneslowfood.com/it/presidi-slow-food/violino-di-capra-della-valchiavenna/"
  },
  {
    "id": "rolladen",
    "chi": "carmela",
    "testo": "Quando la Carmela tira giù i rolladen, che cosa chiude?",
    "giusta": "Le tapparelle",
    "sbagliate": [
      "Le tende",
      "Il negozio"
    ],
    "spiegazione": "Dal tedesco «Rolladen». Li tira giù quasi del tutto: quel quasi è la parte importante.",
    "curiosita": "Anche «franchetto» viene probabilmente da nord: ricalca lo svizzero tedesco «Fränkli».",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "sagex",
    "chi": "carmela",
    "testo": "Una cassetta di sagex: di che materiale è?",
    "giusta": "Polistirolo",
    "sbagliate": [
      "Legno",
      "Latta"
    ],
    "spiegazione": "È il nome di una marca svizzera. In Italia, se lo chiedi così, ti guardano come guarda la Carmela.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "tippare",
    "chi": "carmela",
    "testo": "In ufficio ti chiedono di tippare una lettera. Che cosa fai?",
    "giusta": "La scrivi al computer",
    "sbagliate": [
      "La strappi",
      "La spedisci"
    ],
    "spiegazione": "Dal tedesco «tippen». La Carmela tippa con un dito solo, e arriva comunque prima del giornale.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "debarcadero",
    "chi": "carmela",
    "testo": "Che cosa si aspetta al debarcadero?",
    "giusta": "Il battello",
    "sbagliate": [
      "Il treno",
      "La funivia"
    ],
    "spiegazione": "Dal francese «débarcadère». In Italia è l’imbarcadero: stesso molo, ma di là pensano a partire e di qua a scendere.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "relegazione",
    "chi": "carmela",
    "testo": "Una squadra finisce in relegazione. Che cosa le succede?",
    "giusta": "Retrocede",
    "sbagliate": [
      "Paga una multa",
      "Gioca a porte chiuse"
    ],
    "spiegazione": "Dal francese «relégation». La Carmela lo dice anche di chi, al pranzo di famiglia, finisce al tavolo dei bambini.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "blu",
    "chi": "carmela",
    "testo": "Sei inciampato e adesso hai un blu sul ginocchio. Che cos’è?",
    "giusta": "Un livido",
    "sbagliate": [
      "Una toppa",
      "Una zecca"
    ],
    "spiegazione": "In francese è «bleu». La Carmela lo nota prima di te, e sa già su quale radice.",
    "curiosita": "In Svizzera l’italiano è la lingua principale di circa 720’000 persone, e non tutte vivono a sud delle Alpi.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "buralista",
    "chi": "carmela",
    "testo": "In Ticino, dove lavora una buralista?",
    "giusta": "Alla posta",
    "sbagliate": [
      "In tabaccheria",
      "A scuola"
    ],
    "spiegazione": "In Italia il buralista vende le sigarette. Qui sta allo sportello, finché ne resta aperto uno.",
    "fonte": "https://it.wikipedia.org/wiki/Italiano_svizzero"
  },
  {
    "id": "remarque",
    "chi": "carmela",
    "testo": "Chi è lo scrittore di «Niente di nuovo sul fronte occidentale», sepolto a Ronco sopra Ascona?",
    "giusta": "Erich Maria Remarque",
    "sbagliate": [
      "Thomas Mann",
      "Ernst Jünger"
    ],
    "spiegazione": "Aveva sposato l’attrice Paulette Goddard, che prima era la moglie di Charlie Chaplin. La Carmela di lui ha letto soprattutto questo.",
    "fonte": "https://it.wikipedia.org/wiki/Erich_Maria_Remarque"
  },
  {
    "id": "highsmith",
    "chi": "carmela",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Quale giallista americana abitò ad Aurigeno e poi a Tegna?",
    "giusta": "Patricia Highsmith",
    "sbagliate": [
      "Agatha Christie",
      "Donna Leon"
    ],
    "spiegazione": "Quella di Tom Ripley. Stava molto per conto suo: per la Carmela è rimasto un caso aperto.",
    "curiosita": "Il suo primo romanzo, «Sconosciuti in treno», è del 1950. L’anno dopo era già un film di Alfred Hitchcock.",
    "fonte": "https://it.wikipedia.org/wiki/Patricia_Highsmith"
  },
  {
    "id": "monteverita",
    "chi": "carmela",
    "testo": "Dove nacque, sopra Ascona, una colonia di vegetariani e naturisti?",
    "giusta": "Al Monte Verità",
    "sbagliate": [
      "Al Monte Brè",
      "A Cardada"
    ],
    "spiegazione": "Ai primi del Novecento: niente carne, tanta aria e pochi vestiti. In paese ne parlarono parecchio, e non della verdura.",
    "fonte": "https://it.wikipedia.org/wiki/Monte_Verit%C3%A0"
  },
  {
    "id": "baronessa",
    "chi": "carmela",
    "testo": "Che cosa fece piantare la baronessa de Saint Léger sulle isole di Brissago?",
    "giusta": "Piante da tutto il mondo",
    "sbagliate": [
      "Vigne di Merlot",
      "Patate"
    ],
    "spiegazione": "Poi finirono i soldi, e nel 1927 dovette vendere. La Carmela ne parla come di una vicina.",
    "curiosita": "Era nata a San Pietroburgo. Il marito, un diplomatico, se ne andò nel 1897, e lei restò sulle isole.",
    "fonte": "https://it.wikipedia.org/wiki/Isole_di_Brissago"
  },
  {
    "id": "pardo",
    "chi": "carmela",
    "testo": "Qual è il premio principale del festival del film di Locarno?",
    "giusta": "Il Pardo d’oro",
    "sbagliate": [
      "Il Leone d’oro",
      "Il Camoscio d’oro"
    ],
    "spiegazione": "Il leone è di Venezia. Il camoscio non ha mai fatto domanda.",
    "curiosita": "Il festival nacque nel 1946 in meno di tre mesi, dopo che Lugano aveva votato no a un anfiteatro per i film.",
    "fonte": "https://it.wikipedia.org/wiki/Locarno_Film_Festival"
  },
  {
    "id": "mina",
    "chi": "carmela",
    "testo": "Quale cantante fondò a Lugano, nel 1967, la sua casa discografica?",
    "giusta": "Mina",
    "sbagliate": [
      "Ornella Vanoni",
      "Patty Pravo"
    ],
    "spiegazione": "Insieme al papà. Dal 1978 non fa più concerti e non si fa vedere: la Carmela è alla finestra da allora.",
    "fonte": "https://it.wikipedia.org/wiki/Mina_(cantante)"
  },
  {
    "id": "martini",
    "chi": "carmela",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Chi ha scritto «Il fondo del sacco»?",
    "giusta": "Plinio Martini",
    "sbagliate": [
      "Francesco Chiesa",
      "Max Frisch"
    ],
    "spiegazione": "Insegnava a Cavergno, dov’era nato. Racconta la Vallemaggia di quando si partiva per la California, e non in vacanza.",
    "fonte": "https://it.wikipedia.org/wiki/Plinio_Martini"
  },
  {
    "id": "como",
    "chi": "carmela",
    "valli": [
      "cavargna"
    ],
    "testo": "In quale provincia italiana è la Val Cavargna?",
    "giusta": "Como",
    "sbagliate": [
      "Varese",
      "Sondrio"
    ],
    "spiegazione": "Cavargna è il comune più in alto di tutta la provincia. Con una vista così, la Carmela non dormirebbe più.",
    "fonte": "https://it.wikipedia.org/wiki/Cavargna"
  },
  {
    "id": "berzona",
    "chi": "carmela",
    "valli": [
      "onsernone"
    ],
    "testo": "In quale valle si trova Berzona, il paese degli scrittori?",
    "giusta": "In Onsernone",
    "sbagliate": [
      "In Verzasca",
      "In Val Colla"
    ],
    "spiegazione": "Ci hanno abitato Max Frisch, Alfred Andersch e Golo Mann. La Carmela dice che in paese finivano sempre le matite.",
    "fonte": "https://it.wikipedia.org/wiki/Berzona"
  },
  {
    "id": "masoni",
    "chi": "carmela",
    "difficile": true,
    "testo": "Chi fu la prima donna eletta nel Consiglio di Stato ticinese?",
    "giusta": "Marina Masoni",
    "sbagliate": [
      "Patrizia Pesenti",
      "Laura Sadis"
    ],
    "spiegazione": "Nel 1995. Fino ad allora in governo sedevano solo uomini: la Carmela dice che si capiva dalla durata delle riunioni.",
    "fonte": "https://it.wikipedia.org/wiki/Marina_Masoni"
  },
  {
    "id": "storni",
    "chi": "carmela",
    "difficile": true,
    "testo": "Quale poetessa argentina era nata a Sala Capriasca, nel 1892?",
    "giusta": "Alfonsina Storni",
    "sbagliate": [
      "Gabriela Mistral",
      "Victoria Ocampo"
    ],
    "spiegazione": "«Alfonsina y el mar» parla di lei. In Capriasca il mare non c’è, ma la canzone la canta anche la Carmela.",
    "fonte": "https://it.wikipedia.org/wiki/Alfonsina_Storni"
  },
  {
    "id": "orelli",
    "chi": "carmela",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "Che cosa racconta il primo romanzo di Giovanni Orelli, nato a Bedretto?",
    "giusta": "L’anno di una valanga",
    "sbagliate": [
      "Lo scavo di una galleria",
      "Un viaggio in Australia"
    ],
    "spiegazione": "«L’anno della valanga», 1965: un paese intero chiuso in casa dalla neve. Per la Carmela, un romanzo d’avventura.",
    "fonte": "https://it.wikipedia.org/wiki/Giovanni_Orelli"
  },
  {
    "id": "hildesheimer",
    "chi": "carmela",
    "valli": [
      "poschiavo"
    ],
    "difficile": true,
    "testo": "Quale scrittore, biografo di Mozart, visse a Poschiavo dal 1957?",
    "giusta": "Wolfgang Hildesheimer",
    "sbagliate": [
      "Elias Canetti",
      "Friedrich Dürrenmatt"
    ],
    "spiegazione": "Nel 1982 lo fecero cittadino onorario. Due anni dopo annunciò che smetteva di scrivere. La Carmela non ha mai annunciato niente del genere.",
    "fonte": "https://de.wikipedia.org/wiki/Wolfgang_Hildesheimer"
  },
  {
    "id": "varlin",
    "chi": "carmela",
    "valli": [
      "bregaglia"
    ],
    "difficile": true,
    "testo": "Quale pittore zurighese, amico di Dürrenmatt, è sepolto a Bondo?",
    "giusta": "Varlin",
    "sbagliate": [
      "Ferdinand Hodler",
      "Paul Klee"
    ],
    "spiegazione": "Si chiamava Willy Guggenheim, e Franca, la sua compagna, era di Bondo. La Carmela dice che è sempre così che si finisce in una valle.",
    "fonte": "https://de.wikipedia.org/wiki/Varlin"
  },
  {
    "id": "golomann",
    "chi": "carmela",
    "valli": [
      "onsernone"
    ],
    "difficile": true,
    "testo": "Quale figlio di Thomas Mann aveva casa a Berzona, vicino a Max Frisch?",
    "giusta": "Golo",
    "sbagliate": [
      "Klaus",
      "Michael"
    ],
    "spiegazione": "Era uno storico, e la casa se la fece costruire nel 1961. La Carmela avrebbe preferito un romanziere: lasciano le tende aperte.",
    "fonte": "https://de.wikipedia.org/wiki/Golo_Mann"
  },
  {
    "id": "valangin",
    "chi": "carmela",
    "valli": [
      "onsernone"
    ],
    "difficile": true,
    "testo": "Quale scrittore antifascista trovò rifugio a Comologno, in casa di Aline Valangin?",
    "giusta": "Ignazio Silone",
    "sbagliate": [
      "Cesare Pavese",
      "Italo Calvino"
    ],
    "spiegazione": "Il palazzo si chiama La Barca, a mille metri di quota. In valle il mare grosso arrivava da fuori.",
    "fonte": "https://it.wikipedia.org/wiki/Aline_Valangin"
  },
  {
    "id": "cassis",
    "chi": "carmela",
    "valli": [
      "malcantone"
    ],
    "difficile": true,
    "testo": "In quale paese del Malcantone è nato Ignazio Cassis?",
    "giusta": "A Sessa",
    "sbagliate": [
      "A Caslano",
      "A Curio"
    ],
    "spiegazione": "Medico, in Consiglio federale dal 2017. La Carmela sostiene che da Sessa a Berna si arriva solo se in paese ti danno il permesso.",
    "fonte": "https://it.wikipedia.org/wiki/Ignazio_Cassis"
  },
  {
    "id": "festival46",
    "chi": "carmela",
    "difficile": true,
    "testo": "Nel 1946 Lugano bocciò un progetto, e il festival del film nacque a Locarno. Che cosa bocciò?",
    "giusta": "Un anfiteatro",
    "sbagliate": [
      "Un tendone",
      "Una tassa sui biglietti"
    ],
    "spiegazione": "In votazione, il 2 giugno. Il 23 agosto a Locarno si proiettava già. A Lugano l’argomento si tocca con i guanti.",
    "fonte": "https://it.wikipedia.org/wiki/Locarno_Film_Festival"
  },
  {
    "id": "carducci",
    "chi": "carmela",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "Quale poeta passava le estati a Madesimo, sopra Chiavenna?",
    "giusta": "Giosuè Carducci",
    "sbagliate": [
      "Giovanni Pascoli",
      "Gabriele D’Annunzio"
    ],
    "spiegazione": "Ci tornò per molte stagioni, e ne scrisse bene. La Carmela dice che per una recensione così oggi ti offrono la mezza pensione.",
    "fonte": "https://it.wikipedia.org/wiki/Madesimo"
  },
  {
    "id": "capitale",
    "chi": "pierina",
    "testo": "Prima che Bellinzona restasse capitale, come si faceva?",
    "giusta": "Si cambiava città ogni sei anni",
    "sbagliate": [
      "Comandava sempre Lugano",
      "Si tirava a sorte"
    ],
    "spiegazione": "Bellinzona, Locarno e Lugano, a turno. Il popolo ha detto basta nel 1878, e dal 1881 il governo non trasloca più.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/002031/"
  },
  {
    "id": "cantone",
    "chi": "pierina",
    "testo": "In che anno il Ticino è diventato un cantone svizzero?",
    "giusta": "1803",
    "sbagliate": [
      "1291",
      "1848"
    ],
    "spiegazione": "Con l’Atto di mediazione, voluto da Napoleone. La Pierina dice che se lo ricorda, ma non è vero.",
    "fonte": "https://en.wikipedia.org/wiki/Subdivisions_of_the_canton_of_Ticino"
  },
  {
    "id": "bona",
    "chi": "pierina",
    "valli": [
      "onsernone"
    ],
    "testo": "Di che cosa è fatta la farina bóna della Valle Onsernone?",
    "giusta": "Mais tostato",
    "sbagliate": [
      "Castagne secche",
      "Grano saraceno"
    ],
    "spiegazione": "Si tosta e poi si macina finissima. Una volta si mangiava nel latte, oggi anche nel gelato.",
    "fonte": "https://www.fondazioneslowfood.com/it/presidi-slow-food/farina-bona/"
  },
  {
    "id": "nocino",
    "chi": "pierina",
    "testo": "In quale notte si prepara il nocino, che i vecchi chiamano ratafià?",
    "giusta": "La notte di San Giovanni",
    "sbagliate": [
      "La notte di San Silvestro",
      "La notte di San Martino"
    ],
    "spiegazione": "Fra il 23 e il 24 giugno, quando le noci sono ancora verdi. In autunno è pronto, e si offre alla guardia.",
    "fonte": "https://www.rsi.ch/food/extra/Il-nocino-15420199.html"
  },
  {
    "id": "zincarlin",
    "chi": "pierina",
    "valli": [
      "muggio"
    ],
    "testo": "Da quale valle viene lo zincarlin, il formaggio con il pepe?",
    "giusta": "Dalla Valle di Muggio",
    "sbagliate": [
      "Dalla Val Bedretto",
      "Dalla Valle Verzasca"
    ],
    "spiegazione": "Ha la forma di una tazza rovesciata e il carattere di chi lo fa.",
    "curiosita": "Era rimasta una sola famiglia a produrlo. A rilanciarlo è stato il primo Presidio Slow Food della Svizzera.",
    "fonte": "https://www.fondazioneslowfood.com/it/presidi-slow-food/zincarlin-della-valle-di-muggio/"
  },
  {
    "id": "processioni",
    "chi": "pierina",
    "valli": [
      "muggio"
    ],
    "testo": "In quale città le processioni della Settimana Santa sono patrimonio dell’UNESCO?",
    "giusta": "Mendrisio",
    "sbagliate": [
      "Lugano",
      "Biasca"
    ],
    "spiegazione": "Si fanno il giovedì e il venerdì sera, con le vie illuminate dai trasparenti. Nella lista dell’UNESCO dal 2019.",
    "fonte": "https://www.ticino.ch/it/commons/details/Processioni-della-Settimana-Santa-di-Mendrisio/37413.html"
  },
  {
    "id": "franscini",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "testo": "Stefano Franscini, di Bodio, fu fra i primi consiglieri federali. Di che cosa è chiamato padre?",
    "giusta": "Della statistica svizzera",
    "sbagliate": [
      "Del franco svizzero",
      "Della polenta uncia"
    ],
    "spiegazione": "Contava tutto e tutti. Oggi conterebbe le auto ferme al San Gottardo.",
    "curiosita": "I dati del primo censimento federale, nel 1850, li elaborò quasi da solo: il Parlamento non aveva dato i soldi.",
    "fonte": "https://en.wikipedia.org/wiki/Stefano_Franscini"
  },
  {
    "id": "borromini",
    "chi": "pierina",
    "testo": "In quale paese sul lago è nato Francesco Borromini, il grande architetto di Roma?",
    "giusta": "Bissone",
    "sbagliate": [
      "Morcote",
      "Gandria"
    ],
    "spiegazione": "Nel 1599. A Roma lavorava con le curve: chi è cresciuto qui sulla strada del lago capisce perché.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/009083/"
  },
  {
    "id": "merlot",
    "chi": "pierina",
    "testo": "Quale uva copre circa l’80% dei vigneti ticinesi?",
    "giusta": "Il Merlot",
    "sbagliate": [
      "La Bondola",
      "Lo Chasselas"
    ],
    "spiegazione": "È arrivato nel 1906 da Bordeaux, dopo che la fillossera si era bevuta quasi tutto il resto.",
    "fonte": "https://www.ticino.ch/it/commons/details/Merlot-del-Ticino-ed-altri-vitigni/2599.html"
  },
  {
    "id": "pane",
    "chi": "pierina",
    "testo": "Da che cosa si parte per fare la torta di pane?",
    "giusta": "Dal pane raffermo nel latte",
    "sbagliate": [
      "Dalla pasta di pane fresca",
      "Dal pane grattugiato nella birra"
    ],
    "spiegazione": "Ogni famiglia ha la ricetta migliore del Ticino. Dirlo ad alta voce è pericoloso.",
    "curiosita": "Una volta si cuoceva nel forno comunale: in casa il forno è arrivato molto più tardi.",
    "fonte": "https://www.rsi.ch/food/extra/territorio-e-tradizioni/Torta-di-pane-un%E2%80%99icona-della-Svizzera-italiana--3581172.html"
  },
  {
    "id": "hesse",
    "chi": "pierina",
    "testo": "Quale premio Nobel ha vissuto a Montagnola dal 1919 al 1962?",
    "giusta": "Hermann Hesse",
    "sbagliate": [
      "Thomas Mann",
      "Albert Einstein"
    ],
    "spiegazione": "Scriveva, dipingeva acquerelli e curava il giardino. Dove andava a funghi, non l’ha lasciato scritto.",
    "fonte": "https://en.wikipedia.org/wiki/Hermann_Hesse"
  },
  {
    "id": "castelli",
    "chi": "pierina",
    "testo": "Quale di questi castelli non è a Bellinzona?",
    "giusta": "Il castello Visconteo",
    "sbagliate": [
      "Montebello",
      "Sasso Corbaro"
    ],
    "spiegazione": "Il Visconteo è a Locarno. A Bellinzona sono tre, con Castelgrande, e dal 2000 li protegge l’UNESCO.",
    "fonte": "https://en.wikipedia.org/wiki/Castles_of_Bellinzona"
  },
  {
    "id": "cimanorma",
    "chi": "pierina",
    "valli": [
      "blenio"
    ],
    "testo": "Che cosa si faceva alla Cima Norma di Dangio, in Val di Blenio?",
    "giusta": "Cioccolato",
    "sbagliate": [
      "Orologi",
      "Scarponi"
    ],
    "spiegazione": "Ha chiuso nel 1968. La Pierina sostiene di averne ancora una tavoletta, e di non volerla dividere.",
    "fonte": "https://en.wikipedia.org/wiki/Fabbrica_di_Cioccolato_Cima_Norma"
  },
  {
    "id": "giacometti",
    "chi": "pierina",
    "valli": [
      "bregaglia"
    ],
    "testo": "Quale scultore dalle figure sottilissime è nato in Bregaglia?",
    "giusta": "Alberto Giacometti",
    "sbagliate": [
      "Vincenzo Vela",
      "Jean Tinguely"
    ],
    "spiegazione": "È nato a Borgonovo nel 1901. Le sue statue sono magre come la tua gerla.",
    "curiosita": "Nel 2015 il suo «L’Homme au doigt» è stato venduto all’asta per 141 milioni di dollari.",
    "fonte": "https://en.wikipedia.org/wiki/Alberto_Giacometti"
  },
  {
    "id": "spalloni",
    "chi": "pierina",
    "valli": [
      "muggio",
      "vigezzo",
      "cavargna"
    ],
    "testo": "Come si chiamavano i contrabbandieri che passavano il confine con il carico sulla schiena?",
    "giusta": "Spalloni",
    "sbagliate": [
      "Gerlatti",
      "Bricconi"
    ],
    "spiegazione": "Il carico era la bricolla. Caffè, zucchero, tabacco: la Pierina non conferma e non smentisce.",
    "fonte": "https://it.wikipedia.org/wiki/Spalloni"
  },
  {
    "id": "pizzoccheri",
    "chi": "pierina",
    "valli": [
      "poschiavo"
    ],
    "testo": "Con quale farina si fanno i pizzoccheri della Valposchiavo?",
    "giusta": "Grano saraceno",
    "sbagliate": [
      "Castagne",
      "Farina bóna"
    ],
    "spiegazione": "Poi verdura, formaggio e burro. Il burro non si misura, si confessa.",
    "curiosita": "Il segreto, dicono in valle, è la miscela di formaggi: uno d’alpe, grasso, e uno da grattugiare.",
    "fonte": "https://www.graubuenden.ch/it/ricette-specialita-grigioni/pizzoccheri"
  },
  {
    "id": "spazzacamini",
    "chi": "pierina",
    "valli": [
      "vigezzo"
    ],
    "testo": "Quale mestiere facevano, lontano da casa, tanti ragazzini della Val Vigezzo e della Verzasca?",
    "giusta": "Gli spazzacamini",
    "sbagliate": [
      "I camerieri",
      "I pastori"
    ],
    "spiegazione": "Erano piccoli, quindi passavano nelle canne fumarie. Su questa la Pierina non scherza.",
    "curiosita": "Su alcune carte delle Alpi del 1548 questa zona è già chiamata «Valle degli Spazzacamini».",
    "fonte": "https://it.wikipedia.org/wiki/Val_Vigezzo"
  },
  {
    "id": "paglia",
    "chi": "pierina",
    "valli": [
      "onsernone"
    ],
    "testo": "Che cosa si intrecciava una volta in Valle Onsernone, per farne cappelli?",
    "giusta": "La paglia",
    "sbagliate": [
      "Il vimini",
      "La lana"
    ],
    "spiegazione": "Ha dato lavoro alla valle fino ai primi del Novecento. I cappelli finivano ai mercati, la valle restava lì.",
    "fonte": "https://it.wikipedia.org/wiki/Valle_Onsernone"
  },
  {
    "id": "sassi",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "testo": "Contro chi si combatté a Giornico nel 1478, nella battaglia dei Sassi Grossi?",
    "giusta": "Contro i Milanesi",
    "sbagliate": [
      "Contro gli Austriaci",
      "Contro i Francesi"
    ],
    "spiegazione": "Qualche centinaio di Confederati e leventinesi mise in fuga un esercito ben più numeroso. A Giornico i sassi non sono mai mancati.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/008900/"
  },
  {
    "id": "rivolta",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "Contro chi si ribellò la Leventina, nel 1755?",
    "giusta": "Contro Uri",
    "sbagliate": [
      "Contro Milano",
      "Contro Berna"
    ],
    "spiegazione": "Finì male: tre capi giustiziati a Faido e niente più parlamento di valle. La Pierina, le targhe di Uri, le conta ancora.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/017207/"
  },
  {
    "id": "vela",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "A chi è dedicato il monumento «Le vittime del lavoro» di Vincenzo Vela?",
    "giusta": "Agli operai morti al San Gottardo",
    "sbagliate": [
      "Ai minatori di Sessa",
      "Ai boscaioli della Leventina"
    ],
    "spiegazione": "I morti contati nella galleria della ferrovia furono 177. Vela lo fece nel 1882, senza farsi pagare. Qui la Pierina non ha battute.",
    "fonte": "https://www.rsi.ch/cultura/storia/Monumento-alle-vittime-del-Gottardo--1868010.html"
  },
  {
    "id": "craveggia",
    "chi": "pierina",
    "valli": [
      "onsernone",
      "vigezzo"
    ],
    "difficile": true,
    "testo": "Chi cercò rifugio ai Bagni di Craveggia, sul confine con l’Onsernone, nell’ottobre del 1944?",
    "giusta": "Un gruppo di partigiani",
    "sbagliate": [
      "Una banda di contrabbandieri",
      "I villeggianti di Milano"
    ],
    "spiegazione": "All’inizio furono respinti. Quando i fascisti aprirono il fuoco, gli ufficiali svizzeri aprirono la frontiera. Qui la Pierina abbassa la voce.",
    "fonte": "https://www.rsi.ch/info/ticino-grigioni-e-insubria/Il-ricordo-dei-partigiani-ai-Bagni-di-Craveggia--3037739.html"
  },
  {
    "id": "altare",
    "chi": "pierina",
    "valli": [
      "calanca"
    ],
    "difficile": true,
    "testo": "Dov’è finito il grande altare gotico di Santa Maria in Calanca?",
    "giusta": "Al Museo storico di Basilea",
    "sbagliate": [
      "Nel duomo di Milano",
      "Nella cattedrale di Coira"
    ],
    "spiegazione": "È del 1512, e dal 1887 sta a Basilea. La Pierina continua a dire che è in prestito.",
    "curiosita": "Lo fece la bottega di Ivo Strigel, a Memmingen, in Baviera: di altari ne mandava in diverse valli dei Grigioni.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/018312/2017-12-08/"
  },
  {
    "id": "rungin",
    "chi": "pierina",
    "valli": [
      "cavargna"
    ],
    "difficile": true,
    "testo": "In Val Cavargna c’era il «rungin». Che cos’era?",
    "giusta": "Il gergo dei calderai ambulanti",
    "sbagliate": [
      "Una polenta con le castagne",
      "Il vento che porta la neve"
    ],
    "spiegazione": "I magnani giravano a riparare pentole. Con il cliente parlavano di rame, fra loro parlavano del cliente.",
    "fonte": "https://lombardiabeniculturali.it/beni-etnoantropologici/schede-complete/R1060-00057"
  },
  {
    "id": "segantini",
    "chi": "pierina",
    "valli": [
      "bregaglia"
    ],
    "difficile": true,
    "testo": "Quale pittore passava l’inverno a Soglio, in Bregaglia?",
    "giusta": "Giovanni Segantini",
    "sbagliate": [
      "Ferdinand Hodler",
      "Antonio Ciseri"
    ],
    "spiegazione": "Il resto dell’anno stava a Maloja. Dipingeva all’aperto, in quota e con il freddo: la Pierina gli avrebbe dato un golf.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/022102/"
  },
  {
    "id": "mogno",
    "chi": "pierina",
    "valli": [
      "vallemaggia"
    ],
    "difficile": true,
    "testo": "Che cosa distrusse la vecchia chiesa di Mogno, prima di quella di Mario Botta?",
    "giusta": "Una valanga",
    "sbagliate": [
      "Un incendio",
      "Un’alluvione"
    ],
    "spiegazione": "Era il 25 aprile 1986. Poi arrivò la seconda valanga, quella delle firme contro la chiesa nuova.",
    "fonte": "https://www.rsi.ch/info/ticino-grigioni-e-insubria/Doppio-anniversario-per-Mogno--946650.html"
  },
  {
    "id": "milizie",
    "chi": "pierina",
    "valli": [
      "blenio"
    ],
    "difficile": true,
    "testo": "Secondo la tradizione, perché in Val di Blenio si sfila ancora in uniforme napoleonica?",
    "giusta": "Per un voto fatto in Russia",
    "sbagliate": [
      "Per una vittoria sui Milanesi",
      "Per il compleanno di Napoleone"
    ],
    "spiegazione": "Nel 1812 i soldati bleniesi fecero un voto: se tornavano vivi, avrebbero onorato la festa in divisa. Aquila, Leontica e Ponto Valentino mantengono la parola.",
    "fonte": "https://www.ticino.ch/it/commons/details/Milizie-storiche-Bleniesi/29970.html"
  },
  {
    "id": "werther",
    "chi": "pierina",
    "valli": [
      "poschiavo"
    ],
    "difficile": true,
    "testo": "Quale romanzo uscì a Poschiavo nel 1782, per la prima volta in italiano?",
    "giusta": "«I dolori del giovane Werther»",
    "sbagliate": [
      "«Robinson Crusoe»",
      "«I viaggi di Gulliver»"
    ],
    "spiegazione": "L’arcivescovo di Milano fece togliere tutte le copie dal mercato. Per farlo leggere a tutti non c’era sistema migliore.",
    "fonte": "https://www.rsi.ch/cultura/letteratura/Goethe-in-Svizzera--2003348.html"
  },
  {
    "id": "piuro",
    "chi": "pierina",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "Che cosa cancellò in pochi secondi il borgo di Piuro, nel 1618?",
    "giusta": "Una frana",
    "sbagliate": [
      "Un incendio",
      "Una piena della Mera"
    ],
    "spiegazione": "La sera del 4 settembre. Un tale era andato a prendere il vino al crotto, e fu la sua fortuna.",
    "fonte": "https://www.rsi.ch/cultura/filosofia-e-religione/Piuro-il-ricordo-di-un-borgo-sepolto-vivo--3079013.html"
  },
  {
    "id": "vocabolario",
    "chi": "pierina",
    "difficile": true,
    "testo": "Il Vocabolario dei dialetti della Svizzera italiana è cominciato nel 1907. A che lettera era arrivato nel 2024?",
    "giusta": "Alla F",
    "sbagliate": [
      "Alla P",
      "Alla Z"
    ],
    "spiegazione": "Il fascicolo di quell’anno va da «fiama» a «fil». Per la zeta di zincarlin la Pierina ha già detto che non aspetta.",
    "fonte": "https://www4.ti.ch/fileadmin/DECS/DCSU/CDE/pubblicazioni_sfogliabili/VDSI_105.pdf"
  },
  {
    "id": "cattaneo",
    "chi": "pierina",
    "difficile": true,
    "testo": "Quale patriota milanese visse in esilio a Castagnola e insegnò al liceo di Lugano?",
    "giusta": "Carlo Cattaneo",
    "sbagliate": [
      "Giuseppe Mazzini",
      "Alessandro Manzoni"
    ],
    "spiegazione": "Insegnava filosofia, dal 1852, e restò qui fino alla morte. Dopo vent’anni gli chiedevano ancora da dove veniva.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/010128/2005-02-01/"
  },
  {
    "id": "spampezie",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "testo": "Che ripieno hanno le spampezie, i biscottoni della Leventina?",
    "giusta": "Noci",
    "sbagliate": [
      "Fichi",
      "Patate"
    ],
    "spiegazione": "Durano così tanto che le famiglie le spedivano ai figli emigrati in America. La Pierina ne ha una in credenza, e non dice di che anno.",
    "fonte": "https://www.ticino.ch/it/commons/details/Le-Spampezie/143071.html"
  },
  {
    "id": "cicitt",
    "chi": "pierina",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Di quale animale sono i cicitt, le salsicce lunghe e sottili del Locarnese?",
    "giusta": "Capra",
    "sbagliate": [
      "Maiale",
      "Cinghiale"
    ],
    "spiegazione": "Una donna di Cavergno diceva che il nome viene da «ci, ci, ci», il richiamo per le capre. Che farebbero bene a non rispondere.",
    "fonte": "https://www.ticino.ch/it/commons/details/Cicitt/143077.html"
  },
  {
    "id": "sanlucio",
    "chi": "pierina",
    "valli": [
      "cavargna"
    ],
    "testo": "Di chi è patrono San Lucio di Cavargna?",
    "giusta": "Dei casari",
    "sbagliate": [
      "Dei minatori",
      "Dei contrabbandieri"
    ],
    "spiegazione": "Con il siero avanzato faceva la mascarpa per i poveri. Lo riconosci perché in mano ha una formaggella: la Pierina approva il modello.",
    "fonte": "https://it.wikipedia.org/wiki/San_Lucio_di_Cavargna"
  },
  {
    "id": "buscion",
    "chi": "pierina",
    "testo": "Che cosa vuol dire «büscion», come il formaggino?",
    "giusta": "Tappo",
    "sbagliate": [
      "Cespuglio",
      "Bottone"
    ],
    "spiegazione": "Dal francese «bouchon», per la forma. La Pierina avvisa: la bottiglia non la chiude.",
    "curiosita": "Un tempo i büscion si facevano maturare nelle «ole», anfore di terracotta.",
    "fonte": "https://www.ticino.ch/it/commons/details/I-B%C3%BCsci%C3%B3n/143070.html"
  },
  {
    "id": "gra",
    "chi": "pierina",
    "valli": [
      "vallemaggia",
      "muggio"
    ],
    "testo": "A che cosa serve una grà?",
    "giusta": "A seccare le castagne",
    "sbagliate": [
      "A stagionare il formaggio",
      "A tenere le galline"
    ],
    "spiegazione": "Fuoco basso per tre settimane, e ogni tre o quattro giorni si rigira tutto. La Pierina ci va volentieri: fa caldo e si chiacchiera.",
    "fonte": "https://www.ticino.ch/it/commons/details/Al-f%C3%BCm-dala-Gr%C3%A0-/146203.html"
  },
  {
    "id": "bruzella",
    "chi": "pierina",
    "valli": [
      "muggio"
    ],
    "testo": "Al mulino di Bruzella macinano anche un mais antico ticinese. Di che colore è?",
    "giusta": "Rosso",
    "sbagliate": [
      "Blu",
      "Nero"
    ],
    "spiegazione": "Si chiama Rosso del Ticino, ed è vivo grazie a pochi contadini testardi. La Pierina non vede altri modi di essere contadini.",
    "fonte": "https://www.ticino.ch/it/blog/mulino-di-bruzella"
  },
  {
    "id": "madonnasasso",
    "chi": "pierina",
    "testo": "Quale santuario sta sulla rupe sopra Locarno?",
    "giusta": "La Madonna del Sasso",
    "sbagliate": [
      "La Madonna d’Ongero",
      "La Madonna di Re"
    ],
    "spiegazione": "Nel 1480 un frate di Ivrea, Bartolomeo, lì vide la Madonna. La Pierina ci sale a piedi: la funicolare, dice, non conta.",
    "fonte": "https://it.wikipedia.org/wiki/Orselina"
  },
  {
    "id": "ollare",
    "chi": "pierina",
    "valli": [
      "chiavenna"
    ],
    "testo": "Che cosa si faceva a Chiavenna con la pietra ollare?",
    "giusta": "Pentole",
    "sbagliate": [
      "Campane",
      "Tegole"
    ],
    "spiegazione": "Si lavora al tornio, e sul fuoco non teme niente. La Pierina ne ha una sul camino, e lì resta: nessuno riesce a spostarla.",
    "fonte": "https://it.wikipedia.org/wiki/Pietra_ollare"
  },
  {
    "id": "gazosa",
    "chi": "pierina",
    "testo": "Come chiamavano una volta la gazosa?",
    "giusta": "Champagne dei poveri",
    "sbagliate": [
      "Latte dei frati",
      "Acqua santa"
    ],
    "spiegazione": "Nella bottiglia c’era una biglia a fare da tappo. La Pierina la mette nel vino rosso, e guai a chi alza un sopracciglio.",
    "fonte": "https://www.rsi.ch/food/extra/Storia-della-gazzosa-bevanda-iconica-della-Svizzera-italiana-16305733.html"
  },
  {
    "id": "suvorov",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "testo": "Quale generale russo passò il San Gottardo con il suo esercito, nel 1799?",
    "giusta": "Suvorov",
    "sbagliate": [
      "Kutuzov",
      "Potëmkin"
    ],
    "spiegazione": "Aveva quasi settant’anni e andava a combattere i francesi. La Pierina dice che a quell’età si comincia appena a camminare bene.",
    "fonte": "https://it.wikipedia.org/wiki/Campagna_svizzera_di_Suvorov"
  },
  {
    "id": "re",
    "chi": "pierina",
    "valli": [
      "vigezzo"
    ],
    "testo": "Secondo la tradizione, che cosa successe a Re, in Val Vigezzo, nel 1494?",
    "giusta": "Un affresco sanguinò",
    "sbagliate": [
      "Apparve un drago",
      "Suonò una campana sommersa"
    ],
    "spiegazione": "Uno di Villette perse al gioco e, dalla rabbia, tirò un sasso alla Madonna. Da allora la Pierina a scopa perde con calma.",
    "fonte": "https://it.wikipedia.org/wiki/Santuario_della_Madonna_del_Sangue"
  },
  {
    "id": "brentan",
    "chi": "pierina",
    "valli": [
      "bregaglia"
    ],
    "testo": "Di quali alberi è fatto il Brentan, a Castasegna?",
    "giusta": "Castagni",
    "sbagliate": [
      "Larici",
      "Noci"
    ],
    "spiegazione": "Una volta era il castagneto più grande d’Europa. Sullo stemma del paese c’è un castagno con sei frutti, e la Pierina li ha contati.",
    "fonte": "https://it.wikipedia.org/wiki/Castasegna"
  },
  {
    "id": "lagoposchiavo",
    "chi": "pierina",
    "valli": [
      "poschiavo"
    ],
    "testo": "Come si è formato il lago di Poschiavo?",
    "giusta": "Con una frana",
    "sbagliate": [
      "Con una diga",
      "Con un meteorite"
    ],
    "spiegazione": "Via il ghiacciaio, venne giù un pezzo di montagna e chiuse la valle. La Pierina lo cita ogni volta che qualcuno si lamenta del trasloco.",
    "fonte": "https://it.wikipedia.org/wiki/Lago_di_Poschiavo"
  },
  {
    "id": "biologico",
    "chi": "pierina",
    "valli": [
      "poschiavo"
    ],
    "testo": "Che cos’ha di particolare l’agricoltura della Valposchiavo?",
    "giusta": "È quasi tutta biologica",
    "sbagliate": [
      "È quasi tutta in serra",
      "È quasi tutta riso"
    ],
    "spiegazione": "Più del 90% dei terreni. La Pierina dice che una volta si chiamava «come si è sempre fatto».",
    "fonte": "https://de.wikipedia.org/wiki/Puschlav"
  },
  {
    "id": "arbedo",
    "chi": "pierina",
    "difficile": true,
    "testo": "Chi vinse la battaglia di Arbedo, nel 1422?",
    "giusta": "Il Ducato di Milano",
    "sbagliate": [
      "I Confederati",
      "I Francesi"
    ],
    "spiegazione": "Comandava il Carmagnola. I Confederati persero tutto quello che avevano a sud delle Alpi. Poi, con pazienza, sono tornati.",
    "fonte": "https://it.wikipedia.org/wiki/Battaglia_di_Arbedo"
  },
  {
    "id": "ossola",
    "chi": "pierina",
    "valli": [
      "vigezzo"
    ],
    "difficile": true,
    "testo": "Quanto durò la repubblica partigiana dell’Ossola, nell’autunno del 1944?",
    "giusta": "Circa quaranta giorni",
    "sbagliate": [
      "Quattro giorni",
      "Un anno"
    ],
    "spiegazione": "Con un governo e le riforme già scritte. Poi gran parte della gente dovette rifugiarsi in Svizzera. La Pierina qui non scherza.",
    "fonte": "https://it.wikipedia.org/wiki/Repubblica_partigiana_dell'Ossola"
  },
  {
    "id": "barbarossa",
    "chi": "pierina",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "A chi chiese soldati il Barbarossa, a Chiavenna, nel 1176?",
    "giusta": "A Enrico il Leone",
    "sbagliate": [
      "A Riccardo Cuor di Leone",
      "A Guglielmo Tell"
    ],
    "spiegazione": "Si racconta che si mise in ginocchio, e il cugino disse di no. La Pierina: mai chiedere favori ai parenti, nemmeno da imperatore.",
    "fonte": "https://en.wikipedia.org/wiki/Chiavenna"
  },
  {
    "id": "acquafraggia",
    "chi": "pierina",
    "valli": [
      "chiavenna"
    ],
    "difficile": true,
    "testo": "Chi descrisse le cascate dell’Acquafraggia nel Codice Atlantico?",
    "giusta": "Leonardo da Vinci",
    "sbagliate": [
      "Galileo Galilei",
      "Alessandro Volta"
    ],
    "spiegazione": "Scrisse che «fanno belvedere». Dopo cinquecento anni la Pierina non ha niente da aggiungere.",
    "fonte": "https://it.wikipedia.org/wiki/Cascate_dell'Acquafraggia"
  },
  {
    "id": "miniere",
    "chi": "pierina",
    "valli": [
      "cavargna"
    ],
    "difficile": true,
    "testo": "Che cosa si estraeva in Val Cavargna, già nel 1430?",
    "giusta": "Ferro",
    "sbagliate": [
      "Oro",
      "Sale"
    ],
    "spiegazione": "Le miniere andarono avanti fino all’Ottocento. In valle il metallo piace ancora, ma ormai lo si trova soprattutto sotto forma di pentola.",
    "fonte": "https://it.wikipedia.org/wiki/Val_Cavargna"
  },
  {
    "id": "pece",
    "chi": "pierina",
    "valli": [
      "calanca"
    ],
    "difficile": true,
    "testo": "Che cosa vendevano in giro molti emigranti della Val Calanca?",
    "giusta": "Pece e resina",
    "sbagliate": [
      "Orologi",
      "Gelati"
    ],
    "spiegazione": "Altri facevano i cestai o i vetrai. La Pierina dice che chi vendeva resina lo riconoscevi dalla stretta di mano: non finiva più.",
    "fonte": "https://de.wikipedia.org/wiki/Calancatal"
  },
  {
    "id": "rasa",
    "chi": "pierina",
    "difficile": true,
    "testo": "Che mestiere facevano quelli di Rasa, nelle Centovalli, al porto di Livorno?",
    "giusta": "I facchini",
    "sbagliate": [
      "I cuochi",
      "I guardiani del faro"
    ],
    "spiegazione": "Avevano il monopolio, fino al 1847. Allenati lo erano: a Rasa la strada non arriva neanche oggi, e la spesa sale in funivia.",
    "fonte": "https://de.wikipedia.org/wiki/Rasa_TI"
  },
  {
    "id": "sannicolao",
    "chi": "pierina",
    "valli": [
      "leventina"
    ],
    "difficile": true,
    "testo": "In quale stile è costruita la chiesa di San Nicolao, a Giornico?",
    "giusta": "Romanico",
    "sbagliate": [
      "Gotico",
      "Barocco"
    ],
    "spiegazione": "È del Millecento, tutta pietra. La Pierina ci va in agosto e si porta il golf.",
    "curiosita": "In basso, sulla facciata, ci sono animali e creature fantastiche di pietra, come nei bestiari medievali.",
    "fonte": "https://it.wikipedia.org/wiki/Chiesa_di_San_Nicolao_(Giornico)"
  },
  {
    "id": "luera",
    "chi": "pierina",
    "valli": [
      "vallemaggia"
    ],
    "difficile": true,
    "testo": "A Sott Piodau, vicino a Cevio, c’è una «lüèra». Che cos’è?",
    "giusta": "Una trappola per lupi",
    "sbagliate": [
      "Un forno per il pane",
      "Una fontana"
    ],
    "spiegazione": "È rarissima in Ticino. Del lupo si discuteva già allora, ma le riunioni erano più corte.",
    "curiosita": "I documenti d’archivio la fanno risalire fra il Trecento e il Quattrocento.",
    "fonte": "https://cevio.ch/sport-e-tempo-libero/tempo-libero/la-trappola-del-lupo/"
  },
  {
    "id": "sessa",
    "chi": "fausto",
    "valli": [
      "malcantone"
    ],
    "testo": "Che cosa si cavava dalla miniera di Sessa, nel Malcantone?",
    "giusta": "Oro",
    "sbagliate": [
      "Carbone",
      "Sale"
    ],
    "spiegazione": "Ha chiuso nel 1952, perché scavarlo costava più di quanto rendeva. Come certi sabati nel bosco.",
    "fonte": "https://www.ticino.ch/it/commons/details/Miniera-d-oro-di-Sessa/136989.html"
  },
  {
    "id": "adula",
    "chi": "fausto",
    "valli": [
      "blenio"
    ],
    "testo": "Qual è la cima più alta del Ticino?",
    "giusta": "L’Adula",
    "sbagliate": [
      "Il Pizzo Campo Tencia",
      "Il Monte Generoso"
    ],
    "spiegazione": "3402 metri, sul confine con i Grigioni. Il Campo Tencia, 3072, è la più alta fra quelle tutte ticinesi.",
    "fonte": "https://en.wikipedia.org/wiki/Rheinwaldhorn"
  },
  {
    "id": "basso",
    "chi": "fausto",
    "testo": "Dov’è il punto più basso della Svizzera?",
    "giusta": "In riva al Lago Maggiore",
    "sbagliate": [
      "In riva al Reno, a Basilea",
      "In riva al Lago Lemano"
    ],
    "spiegazione": "193 metri sul mare. Più in basso c’è solo chi raccoglie funghi di notte.",
    "curiosita": "All’altro estremo c’è Juf, nei Grigioni: a 2126 metri è il villaggio più alto della Svizzera abitato tutto l’anno.",
    "fonte": "https://en.wikipedia.org/wiki/Geography_of_Switzerland"
  },
  {
    "id": "diga",
    "chi": "fausto",
    "testo": "Quanto è alta la diga della Verzasca?",
    "giusta": "220 metri",
    "sbagliate": [
      "90 metri",
      "410 metri"
    ],
    "spiegazione": "Trattiene il lago di Vogorno, ed è fra le più alte della Svizzera.",
    "curiosita": "Riempito il lago, la terra cominciò a tremare. Le scosse, dovute al peso dell’acqua, durarono fino al 1971.",
    "fonte": "https://en.wikipedia.org/wiki/Contra_Dam"
  },
  {
    "id": "campione",
    "chi": "fausto",
    "testo": "Quale comune italiano è tutto circondato dal Ticino?",
    "giusta": "Campione d’Italia",
    "sbagliate": [
      "Luino",
      "Porlezza"
    ],
    "spiegazione": "Si affaccia sul Ceresio. Per arrivarci dall’Italia in auto si passa per forza dalla Svizzera.",
    "fonte": "https://en.wikipedia.org/wiki/Campione_d%27Italia"
  },
  {
    "id": "distretti",
    "chi": "fausto",
    "testo": "In quanti distretti è diviso il Ticino?",
    "giusta": "Otto",
    "sbagliate": [
      "Cinque",
      "Dodici"
    ],
    "spiegazione": "Mendrisio, Lugano, Locarno, Vallemaggia, Bellinzona, Riviera, Blenio e Leventina. Il Fausto li ha multati tutti.",
    "fonte": "https://en.wikipedia.org/wiki/Subdivisions_of_the_canton_of_Ticino"
  },
  {
    "id": "sangiorgio",
    "chi": "fausto",
    "valli": [
      "muggio"
    ],
    "testo": "Perché il Monte San Giorgio è patrimonio dell’UNESCO?",
    "giusta": "Per i fossili marini",
    "sbagliate": [
      "Per i castagni secolari",
      "Per la vista sul lago"
    ],
    "spiegazione": "Hanno più di 230 milioni di anni. Un po’ come il coltello della Pierina.",
    "curiosita": "Dalle sue rocce, fino agli anni Cinquanta, si ricavava anche una pomata per la pelle: il Saurol.",
    "fonte": "https://en.wikipedia.org/wiki/Monte_San_Giorgio"
  },
  {
    "id": "chili",
    "chi": "fausto",
    "testo": "Quanti funghi può raccogliere al giorno una persona in Ticino?",
    "giusta": "Tre chili",
    "sbagliate": [
      "Cinque chili",
      "Quelli che ci stanno nella gerla"
    ],
    "spiegazione": "E dalle 20 alle 7 niente raccolta. Il Fausto queste domande le fa anche fuori dal grotto.",
    "curiosita": "La legge vieta anche di distruggere i funghi che non raccogli.",
    "fonte": "https://www.lexfind.ch/tol/20535/it"
  },
  {
    "id": "tox",
    "chi": "fausto",
    "testo": "Hai mangiato un fungo e ti è venuto un dubbio. Che numero ha Tox Info Suisse?",
    "giusta": "145",
    "sbagliate": [
      "118",
      "117"
    ],
    "spiegazione": "Rispondono giorno e notte. Il 118 sono i pompieri, il 117 la polizia. Questo numero tienilo a mente davvero.",
    "fonte": "https://www.toxinfo.ch/"
  },
  {
    "id": "alto",
    "chi": "fausto",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Qual è il comune più alto del Ticino?",
    "giusta": "Bosco Gurin",
    "sbagliate": [
      "Airolo",
      "Bedretto"
    ],
    "spiegazione": "Circa 1500 metri. Quando in piano arriva l’autunno, lassù hanno già spalato.",
    "curiosita": "È l’unico comune ticinese dove anche il tedesco è lingua ufficiale.",
    "fonte": "https://en.wikipedia.org/wiki/Bosco/Gurin"
  },
  {
    "id": "isole",
    "chi": "fausto",
    "testo": "In quale lago sono le isole di Brissago?",
    "giusta": "Nel Lago Maggiore",
    "sbagliate": [
      "Nel Lago di Lugano",
      "Nel lago di Vogorno"
    ],
    "spiegazione": "Sulla più grande c’è un giardino botanico. Anche i funghi, lì, avrebbero il cartellino.",
    "curiosita": "Nel 1919 ci passò James Joyce, che stava scrivendo l’«Ulisse».",
    "fonte": "https://en.wikipedia.org/wiki/Brissago_Islands"
  },
  {
    "id": "bedretto",
    "chi": "fausto",
    "valli": [
      "leventina"
    ],
    "testo": "In quale valle nasce il fiume Ticino?",
    "giusta": "In Val Bedretto",
    "sbagliate": [
      "In Valle di Blenio",
      "In Valle Verzasca"
    ],
    "spiegazione": "Poi scende la Leventina, la Riviera e il Piano, e passa davanti a tutti i posteggi pieni.",
    "curiosita": "Il cantone ha preso il nome dal fiume. E il nome del fiume, forse, vuol dire «quello che corre».",
    "fonte": "https://en.wikipedia.org/wiki/Ticino_(river)"
  },
  {
    "id": "gratis",
    "chi": "fausto",
    "testo": "Quanto costa far controllare i funghi in Ticino?",
    "giusta": "Niente",
    "sbagliate": [
      "Dieci franchi al chilo",
      "Un porcino a cesta"
    ],
    "spiegazione": "Lo fanno dei volontari. È la domanda più facile e la risposta che conta di più.",
    "curiosita": "A settembre 2025 i controllori ufficiali in Ticino erano tre, tutti nel Sottoceneri.",
    "fonte": "https://www.rsi.ch/info/ticino-grigioni-e-insubria/Funghi-stagione-al-via-ma-%E2%80%9Cserve-pazienza%E2%80%9D--3099404.html"
  },
  {
    "id": "braggio",
    "chi": "fausto",
    "valli": [
      "calanca"
    ],
    "testo": "Come si sale di solito a Braggio, in Val Calanca?",
    "giusta": "In funivia",
    "sbagliate": [
      "In battello",
      "Con un trenino a cremagliera"
    ],
    "spiegazione": "Quasi cinquecento metri di dislivello, a tutte le ore. Il Fausto la prende in divisa, e in cabina non parla più nessuno.",
    "fonte": "https://www.graubuenden.ch/it/mete-delle-escursioni/arvigo-braggio-0"
  },
  {
    "id": "pittori",
    "chi": "fausto",
    "valli": [
      "vigezzo"
    ],
    "testo": "Con quale soprannome è conosciuta la Val Vigezzo?",
    "giusta": "La valle dei pittori",
    "sbagliate": [
      "La valle dei campanari",
      "La valle dei cento mulini"
    ],
    "spiegazione": "Dipingevano le facciate delle case e le cappelle lungo i sentieri. Il Fausto ha chiesto il patentino anche a un cavalletto.",
    "fonte": "https://museionline.info/musei/pinacoteca-rossetti-valentini"
  },
  {
    "id": "roccolo",
    "chi": "fausto",
    "valli": [
      "muggio"
    ],
    "testo": "A che cosa serviva un roccolo, come quelli della Valle di Muggio?",
    "giusta": "A catturare gli uccelli",
    "sbagliate": [
      "A seccare le castagne",
      "Ad avvistare gli incendi"
    ],
    "spiegazione": "Una torretta, gli alberi attorno e le reti tese. Oggi è vietato, e il Fausto non ha voglia di ripeterlo.",
    "fonte": "https://www.rsi.ch/info/natura-e-animali/Il-sorbo-degli-uccellatori-e-l%E2%80%99origine-del-suo-nome--3006945.html"
  },
  {
    "id": "spugnole",
    "chi": "fausto",
    "testo": "Le spugnole si possono mangiare crude?",
    "giusta": "No, vanno cotte bene",
    "sbagliate": [
      "Sì, in insalata",
      "Solo quelle secche"
    ],
    "spiegazione": "Crude o poco cotte fanno stare male, anche quelle secche del negozio. Nel risotto non si buttano all’ultimo momento.",
    "fonte": "https://www.toxinfo.ch/customer/files/1193/Morcheln-Merkblatt_IT_2026-06-05.pdf"
  },
  {
    "id": "maglio",
    "chi": "fausto",
    "valli": [
      "malcantone"
    ],
    "difficile": true,
    "testo": "Il maglio del Malcantone, vicino ad Aranno, ha battuto il ferro fino al 1951. Che cosa lo muoveva?",
    "giusta": "L’acqua della Magliasina",
    "sbagliate": [
      "Una caldaia a vapore",
      "Due muli"
    ],
    "spiegazione": "E fu l’acqua a fermarlo, con una piena, la notte del 10 agosto. Il Fausto lo mette a verbale come recidiva.",
    "fonte": "https://www.ticino.ch/it/commons/details/Edificio-Storico-Maglio-del-Malcantone/2710.html"
  },
  {
    "id": "peccia",
    "chi": "fausto",
    "valli": [
      "vallemaggia"
    ],
    "difficile": true,
    "testo": "In Val di Peccia c’è una cava unica in Svizzera. Che cosa ci si estrae?",
    "giusta": "Marmo",
    "sbagliate": [
      "Ardesia",
      "Gesso"
    ],
    "spiegazione": "È bianco, e si cava dal 1946. Portarsi via un ricordo nella gerla non è previsto.",
    "curiosita": "Grazie alla cava, nel 1984 è nata anche una scuola di scultura.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/002273/2022-07-18/"
  },
  {
    "id": "buzza",
    "chi": "fausto",
    "valli": [
      "blenio"
    ],
    "difficile": true,
    "testo": "Che cosa fu la Buzza di Biasca, nel 1515?",
    "giusta": "L’onda di un lago nato da una frana",
    "sbagliate": [
      "Una banda di briganti",
      "Una tassa sul bestiame"
    ],
    "spiegazione": "La frana aveva chiuso la Val di Blenio nel 1513. Quando la diga cedette, l’acqua arrivò fino al Lago Maggiore.",
    "fonte": "https://www4.ti.ch/generale/argealp/progetti/valorizzazione-dei-corsi-dacqua-nelle-regioni-alpine/fase-ii-mostra-risk-insight/la-mostra/un-evento-storico-in-ticino"
  },
  {
    "id": "nevera",
    "chi": "fausto",
    "valli": [
      "muggio"
    ],
    "difficile": true,
    "testo": "A che cosa servivano le nevère del Monte Generoso?",
    "giusta": "A tenere fresco il latte",
    "sbagliate": [
      "A fermare le valanghe",
      "A misurare la neve"
    ],
    "spiegazione": "Si riempivano di neve d’inverno, e d’estate facevano da frigorifero. Il Fausto, in una, ci ha trovato due birre.",
    "fonte": "https://www.ticino.ch/it/commons/details/Le-nevère-del-Monte-Generoso/43641.html"
  },
  {
    "id": "ambrosiano",
    "chi": "fausto",
    "valli": [
      "blenio",
      "leventina"
    ],
    "difficile": true,
    "testo": "Perché le Tre Valli festeggiano il carnevale dopo Bellinzona?",
    "giusta": "Seguono il rito ambrosiano",
    "sbagliate": [
      "Aspettano che il re sia libero",
      "Aspettano la neve"
    ],
    "spiegazione": "È quello di Milano, e vale anche a Tesserete e a Brissago. Chi si organizza fa due carnevali, e il Fausto due turni.",
    "fonte": "https://www2.sbt.ti.ch/dep/drt/14_carnevale_in_ticino.pdf"
  },
  {
    "id": "lugano1798",
    "chi": "fausto",
    "difficile": true,
    "testo": "Nel 1798, al posto del Ticino, c’erano due cantoni. Quali?",
    "giusta": "Bellinzona e Lugano",
    "sbagliate": [
      "Sopraceneri e Sottoceneri",
      "Locarno e Mendrisio"
    ],
    "spiegazione": "Durarono fino al 1803, poi li misero insieme. Che dovessero anche andare d’accordo, nell’atto non c’è scritto.",
    "fonte": "https://hls-dhs-dss.ch/it/articles/007394/2022-10-24/"
  },
  {
    "id": "proporzionale",
    "chi": "fausto",
    "difficile": true,
    "testo": "Che cosa introdusse il Ticino nel 1892, per eleggere il governo?",
    "giusta": "Il sistema proporzionale",
    "sbagliate": [
      "Il voto per posta",
      "Il ballottaggio"
    ],
    "spiegazione": "Due anni prima c’era stata una rivoluzione, armi alla mano. Da allora si litiga seduti.",
    "curiosita": "Oggi il Ticino è l’unico cantone che elegge ancora così il suo governo.",
    "fonte": "https://www.rsi.ch/info/ticino-grigioni-e-insubria/Maggioritario-che-cosa-cambierebbe--1877470.html"
  },
  {
    "id": "falloide",
    "chi": "fausto",
    "difficile": true,
    "testo": "Dopo quanto tempo, di solito, si sta male se si mangia un’amanita falloide?",
    "giusta": "Dopo 6-15 ore",
    "sbagliate": [
      "Dopo mezz’ora",
      "Dopo una settimana"
    ],
    "spiegazione": "Qualche volta anche dopo 24. Sentirsi bene dopo cena non vuol dire niente: il Fausto questa la ripete due volte.",
    "fonte": "https://www.toxinfo.ch/customer/files/930/MB-Amanita-F-2024.pdf"
  },
  {
    "id": "cesio",
    "chi": "fausto",
    "difficile": true,
    "testo": "Che cosa si misura ancora nei funghi ticinesi, dopo l’incidente di Chernobyl del 1986?",
    "giusta": "Il cesio 137",
    "sbagliate": [
      "Il mercurio",
      "Il piombo"
    ],
    "spiegazione": "I funghi lo prendono dal terreno e lo trattengono, e il Cantone controlla. Al buio non brillano: dalle 20 alle 7 è inutile provarci.",
    "fonte": "https://www4.ti.ch/fileadmin/DSS/DSP/LC/lcinforma/Rapportini/2021/Radioattivita_funghi_ticinesi_2020.pdf"
  },
  {
    "id": "vapko",
    "chi": "fausto",
    "difficile": true,
    "testo": "Chi riunisce la VAPKO, dal 1925?",
    "giusta": "Chi controlla i funghi",
    "sbagliate": [
      "Chi vende le gerle",
      "Chi cucina il risotto"
    ],
    "spiegazione": "È l’associazione svizzera degli organi ufficiali di controllo dei funghi. In cent’anni nessuno li ha mai visti di fretta.",
    "fonte": "https://www.rsi.ch/info/ambiente/Raccolta-funghi-un%E2%80%99annata-particolare--3228978.html"
  },
  {
    "id": "ovolo",
    "chi": "fausto",
    "testo": "Di che colore sono le lamelle dell’ovolo buono?",
    "giusta": "Gialle",
    "sbagliate": [
      "Bianche",
      "Nere"
    ],
    "spiegazione": "È giallo anche il gambo. Nell’amanita falloide sono bianche. E finché è chiuso nell’uovo, il Fausto non accetta scommesse.",
    "fonte": "https://it.wikipedia.org/wiki/Amanita_caesarea"
  },
  {
    "id": "satana",
    "chi": "fausto",
    "testo": "Che cosa fanno i tubuli del porcino malefico, se li tocchi?",
    "giusta": "Diventano blu",
    "sbagliate": [
      "Diventano viola",
      "Si staccano"
    ],
    "spiegazione": "E i pori sono rosso sangue. Però diventano blu anche dei boleti buoni: il colore da solo non basta, e il Fausto lo ripete volentieri.",
    "fonte": "https://it.wikipedia.org/wiki/Boletus_satanas"
  },
  {
    "id": "fiele",
    "chi": "fausto",
    "testo": "Che difetto ha il porcino di fiele?",
    "giusta": "È amarissimo",
    "sbagliate": [
      "È velenosissimo",
      "È durissimo"
    ],
    "spiegazione": "Sembra un porcino, ma ne basta uno in padella per rovinare il risotto a tutti. Al Fausto non lo dicono mai: lo capisce dalle facce.",
    "fonte": "https://it.wikipedia.org/wiki/Tylopilus_felleus"
  },
  {
    "id": "chiodini",
    "chi": "fausto",
    "testo": "Che cosa si fa ai chiodini prima di cucinarli?",
    "giusta": "Si sbollentano",
    "sbagliate": [
      "Si marinano nel vino",
      "Niente, vanno bene crudi"
    ],
    "spiegazione": "L’acqua si butta, poi si cuociono a lungo. Poco cotti fanno stare male, e il Fausto questa la dice senza sorridere.",
    "fonte": "https://it.wikipedia.org/wiki/Armillaria_mellea"
  },
  {
    "id": "parenti",
    "chi": "fausto",
    "testo": "Con chi sono imparentati più da vicino i funghi?",
    "giusta": "Con gli animali",
    "sbagliate": [
      "Con le piante",
      "Con i muschi"
    ],
    "spiegazione": "Lo dice la genetica: più con noi che con gli abeti. Il Fausto dice che con certi cercatori si vede.",
    "fonte": "https://it.wikipedia.org/wiki/Fungi"
  },
  {
    "id": "gigante",
    "chi": "fausto",
    "testo": "Qual è l’essere vivente più esteso del mondo?",
    "giusta": "Un fungo dell’Oregon",
    "sbagliate": [
      "La balenottera azzurra",
      "Una sequoia"
    ],
    "spiegazione": "Una Armillaria: 890 ettari sotto terra, un individuo solo. Il Fausto ha provato a calcolare la multa oltre i tre chili.",
    "fonte": "https://it.wikipedia.org/wiki/Armillaria_ostoyae"
  },
  {
    "id": "muscaria",
    "chi": "fausto",
    "testo": "Da quale animale prende il nome l’amanita muscaria?",
    "giusta": "Dalla mosca",
    "sbagliate": [
      "Dal moscardino",
      "Dal topo muschiato"
    ],
    "spiegazione": "Una volta ci si preparava un moschicida. È rossa, a puntini, bellissima: si fotografa e si va avanti.",
    "fonte": "https://it.wikipedia.org/wiki/Amanita_muscaria"
  },
  {
    "id": "steccherino",
    "chi": "fausto",
    "testo": "Che cos’ha lo steccherino sotto il cappello, al posto delle lamelle?",
    "giusta": "Aculei",
    "sbagliate": [
      "Pori",
      "Niente"
    ],
    "spiegazione": "Basta passarci un dito. Il Fausto apprezza chi si presenta con chiarezza.",
    "curiosita": "Cresce in gruppo o in grandi cerchi, sotto le conifere e sotto le latifoglie.",
    "fonte": "https://it.wikipedia.org/wiki/Hydnum_repandum"
  },
  {
    "id": "coprino",
    "chi": "fausto",
    "testo": "Con che cosa diventa velenoso il coprino (Coprinopsis atramentaria)?",
    "giusta": "Con l’alcol",
    "sbagliate": [
      "Con l’aglio",
      "Con il formaggio"
    ],
    "spiegazione": "Anche a distanza di ore, a volte di giorni. Il Fausto lo ha sconsigliato a tutto il grotto in una volta sola.",
    "fonte": "https://it.wikipedia.org/wiki/Coprinopsis_atramentaria"
  },
  {
    "id": "ceresio",
    "chi": "fausto",
    "testo": "Come si chiama anche il lago di Lugano?",
    "giusta": "Ceresio",
    "sbagliate": [
      "Verbano",
      "Lario"
    ],
    "spiegazione": "Il Verbano è il Maggiore, il Lario è quello di Como. Il Fausto lo chiede a tutti quelli che dicono «tanto è sempre lago».",
    "fonte": "https://it.wikipedia.org/wiki/Lago_di_Lugano"
  },
  {
    "id": "larice",
    "chi": "fausto",
    "testo": "Quale conifera delle Alpi perde tutti gli aghi in autunno?",
    "giusta": "Il larice",
    "sbagliate": [
      "L’abete rosso",
      "Il pino cembro"
    ],
    "spiegazione": "Prima diventano gialli, poi cadono. Il Fausto ogni anno gli chiede se è proprio sicuro.",
    "curiosita": "Il suo legno resinoso non lascia passare l’acqua: nelle Alpi ci si fanno anche i tetti.",
    "fonte": "https://it.wikipedia.org/wiki/Larix_decidua"
  },
  {
    "id": "rega",
    "chi": "fausto",
    "testo": "Che numero ha la Rega?",
    "giusta": "1414",
    "sbagliate": [
      "1411",
      "1291"
    ],
    "spiegazione": "Con l’app parte anche la posizione. «Sono vicino a un abete», ricorda il Fausto, non è una posizione.",
    "fonte": "https://www.rega.ch/"
  },
  {
    "id": "zecche",
    "chi": "fausto",
    "testo": "Quale cantone, per Berna, non è zona a rischio di encefalite da zecche?",
    "giusta": "Il Ticino",
    "sbagliate": [
      "Il Vallese",
      "Uri"
    ],
    "spiegazione": "La borreliosi però le zecche la portano anche qui. A fine giornata il Fausto controlla il cestino, le gambe controllale tu.",
    "fonte": "https://www.bag.admin.ch/it/meningoencefalite-primaverile-estiva-fsme-meningoencefalite-da-zecche-tbe-2"
  },
  {
    "id": "bolle",
    "chi": "fausto",
    "testo": "Che cosa protegge la riserva delle Bolle di Magadino?",
    "giusta": "Una zona umida",
    "sbagliate": [
      "Un ghiacciaio",
      "Un castagneto"
    ],
    "spiegazione": "È dove il Ticino entra nel lago. Il Fausto ci va con gli stivali e torna con le zanzare.",
    "curiosita": "Molti uccelli ci fanno il nido, altri ci si fermano a riposare durante le migrazioni.",
    "fonte": "https://it.wikipedia.org/wiki/Bolle_di_Magadino"
  },
  {
    "id": "parcadula",
    "chi": "fausto",
    "valli": [
      "blenio"
    ],
    "testo": "Nel 2016 molti comuni votarono no al Parc Adula. Che cosa doveva diventare?",
    "giusta": "Un parco nazionale",
    "sbagliate": [
      "Un lago artificiale",
      "Un comprensorio sciistico"
    ],
    "spiegazione": "Sarebbe stato il secondo della Svizzera. Il Fausto aveva già stirato la divisa.",
    "curiosita": "Al progetto si lavorava da sedici anni.",
    "fonte": "https://de.alparc.org/news/thumbs-down-for-the-adula-park"
  },
  {
    "id": "parcocalanca",
    "chi": "fausto",
    "valli": [
      "calanca"
    ],
    "testo": "Quale valle ha il primo parco naturale regionale della Svizzera italiana?",
    "giusta": "La Calanca",
    "sbagliate": [
      "La Verzasca",
      "La Val Colla"
    ],
    "spiegazione": "Ha il marchio della Confederazione dal 2024. Un bosco con il marchio: il Fausto si è commosso.",
    "fonte": "https://www.laregione.ch/cantone/grigioni/1682407/servizi"
  },
  {
    "id": "breggia",
    "chi": "fausto",
    "valli": [
      "muggio"
    ],
    "testo": "Che cos’è, dal 2001, il parco delle Gole della Breggia?",
    "giusta": "Il primo geoparco svizzero",
    "sbagliate": [
      "Il primo zoo ticinese",
      "Il primo parco acquatico"
    ],
    "spiegazione": "Milioni di anni di roccia, uno strato sopra l’altro, tutto in ordine. Il Fausto un archivio così non l’ha mai visto.",
    "fonte": "https://www.tio.ch/newsblog/viaggi-turismo/1506723/parco-breggia-gole-tempo-viaggio"
  },
  {
    "id": "tresa",
    "chi": "fausto",
    "valli": [
      "malcantone"
    ],
    "testo": "Quale fiume porta l’acqua del lago di Lugano nel Lago Maggiore?",
    "giusta": "La Tresa",
    "sbagliate": [
      "Il Vedeggio",
      "La Magliasina"
    ],
    "spiegazione": "Per metà del percorso fa da confine. L’acqua entra ed esce senza dichiarare niente, e il Fausto lascia correre.",
    "fonte": "https://it.wikipedia.org/wiki/Tresa"
  },
  {
    "id": "foroglio",
    "chi": "fausto",
    "valli": [
      "vallemaggia"
    ],
    "testo": "Quanto è alta la cascata di Foroglio, in Val Bavona?",
    "giusta": "110 metri",
    "sbagliate": [
      "30 metri",
      "400 metri"
    ],
    "spiegazione": "Tutti in un salto solo. Il Fausto consiglia la mantellina anche con il sole.",
    "fonte": "https://it.wikipedia.org/wiki/Cascata_di_Foroglio"
  },
  {
    "id": "gipeto",
    "chi": "fausto",
    "testo": "Che cosa mangia soprattutto il gipeto, l’avvoltoio delle Alpi?",
    "giusta": "Ossa",
    "sbagliate": [
      "Marmotte vive",
      "Mirtilli"
    ],
    "spiegazione": "Le lascia cadere sui sassi da molto in alto, finché si rompono. Il Fausto guarda su prima di sedersi.",
    "fonte": "https://it.wikipedia.org/wiki/Gypaetus_barbatus"
  },
  {
    "id": "marmotta",
    "chi": "fausto",
    "testo": "Quanto dura di solito il letargo della marmotta?",
    "giusta": "Da ottobre ad aprile",
    "sbagliate": [
      "Solo gennaio",
      "Due settimane"
    ],
    "spiegazione": "Il cuore rallenta e la temperatura scende sotto i dieci gradi. Il Fausto, a stagione chiusa, fa qualcosa di simile.",
    "fonte": "https://it.wikipedia.org/wiki/Marmota_marmota"
  },
  {
    "id": "satirione",
    "chi": "fausto",
    "testo": "Perché il satirione puzza di carogna?",
    "giusta": "Per attirare le mosche",
    "sbagliate": [
      "Per scacciare i cervi",
      "Perché è marcio"
    ],
    "spiegazione": "Si posano, si sporcano di spore e le portano in giro. Il Fausto lo trova a occhi chiusi, e avrebbe preferito di no.",
    "fonte": "https://it.wikipedia.org/wiki/Phallus_impudicus"
  },
  {
    "id": "linguabue",
    "chi": "fausto",
    "testo": "Come chiamano la Fistulina hepatica, che cresce sui castagni?",
    "giusta": "Lingua di bue",
    "sbagliate": [
      "Naso di gatto",
      "Dente di lupo"
    ],
    "spiegazione": "Rossa, molle e umida. Il Fausto la prima volta ha chiesto scusa e ha richiuso il cestino.",
    "curiosita": "Se la tagli, perde un liquido rosso sangue.",
    "fonte": "https://it.wikipedia.org/wiki/Fistulina_hepatica"
  },
  {
    "id": "dogane",
    "chi": "fausto",
    "testo": "Che cosa racconta il museo di Cantine di Gandria, sul lago di Lugano?",
    "giusta": "Le dogane",
    "sbagliate": [
      "La pesca",
      "I battelli"
    ],
    "spiegazione": "È in un vecchio posto di guardia, proprio sulla riva. Il Fausto ci porta i nipoti e finisce sempre per spiegare lui.",
    "fonte": "https://it.wikipedia.org/wiki/Gandria"
  },
  {
    "id": "camedo",
    "chi": "fausto",
    "difficile": true,
    "testo": "Quale paese ticinese ha il record svizzero di pioggia in un giorno?",
    "giusta": "Camedo",
    "sbagliate": [
      "Airolo",
      "Chiasso"
    ],
    "spiegazione": "455 millimetri, il 26 agosto 1935. Dieci giorni dopo, secondo il Fausto, i funghi crescevano anche in sacrestia.",
    "fonte": "https://www.meteoswiss.admin.ch/climate/the-climate-of-switzerland/records-and-extremes.html"
  },
  {
    "id": "soccorso",
    "chi": "fausto",
    "difficile": true,
    "testo": "Com’è il segnale di soccorso alpino?",
    "giusta": "Sei segnali al minuto",
    "sbagliate": [
      "Tre segnali al minuto",
      "Un segnale lunghissimo"
    ],
    "spiegazione": "Con la voce, il fischietto o la pila. Poi un minuto di pausa e si ricomincia. Chi ti ha sentito risponde con tre.",
    "fonte": "https://de.wikipedia.org/wiki/Alpines_Notsignal"
  },
  {
    "id": "stambecco",
    "chi": "fausto",
    "difficile": true,
    "testo": "Da quale posto discendono tutti gli stambecchi delle Alpi?",
    "giusta": "Dal Gran Paradiso",
    "sbagliate": [
      "Dal Monte Generoso",
      "Dal Parco nazionale svizzero"
    ],
    "spiegazione": "Altrove li avevano fatti sparire. Sono tornati ovunque da lì, e senza patentino.",
    "curiosita": "Nell’Ottocento ne erano rimasti meno di cento.",
    "fonte": "https://it.wikipedia.org/wiki/Capra_ibex"
  },
  {
    "id": "lodano",
    "chi": "fausto",
    "valli": [
      "vallemaggia"
    ],
    "difficile": true,
    "testo": "Dal 2021 un bosco della Vallemaggia è patrimonio dell’UNESCO. Di che alberi è?",
    "giusta": "Faggi",
    "sbagliate": [
      "Larici",
      "Castagni"
    ],
    "spiegazione": "Sono le valli di Lodano, Busai e Soladino. Il Fausto ci entra togliendosi il cappello.",
    "curiosita": "La storia di queste faggete comincia circa 12’000 anni fa, alla fine dell’ultima era glaciale.",
    "fonte": "https://it.wikipedia.org/wiki/Lodano"
  },
  {
    "id": "cadagno",
    "chi": "fausto",
    "difficile": true,
    "testo": "Perché gli scienziati studiano il lago di Cadagno, in Val Piora?",
    "giusta": "Le acque non si mescolano",
    "sbagliate": [
      "Non gela mai",
      "È salato"
    ],
    "spiegazione": "Sotto è pieno di zolfo, in mezzo è rosso di batteri, sopra è acqua buona. Tre piani, e nessuna licenza edilizia.",
    "fonte": "https://it.wikipedia.org/wiki/Lago_di_Cadagno"
  },
  {
    "id": "ticinosuchus",
    "chi": "fausto",
    "difficile": true,
    "testo": "Che animale era il Ticinosuchus, trovato sul Monte San Giorgio?",
    "giusta": "Un rettile",
    "sbagliate": [
      "Un orso",
      "Un pesce"
    ],
    "spiegazione": "Il nome vuol dire «feroce coccodrillo del Ticino». Correva forte, e al Fausto non risulta che si fermasse ai controlli.",
    "fonte": "https://it.wikipedia.org/wiki/Ticinosuchus"
  },
  {
    "id": "olivo",
    "chi": "fausto",
    "difficile": true,
    "testo": "Che cosa fanno al buio le lamelle del fungo dell’olivo?",
    "giusta": "Fanno luce",
    "sbagliate": [
      "Fanno rumore",
      "Si chiudono"
    ],
    "spiegazione": "È velenoso, e c’è chi lo scambia per un finferlo gigante. Se il finferlo si accende, dice il Fausto, lascialo lì.",
    "fonte": "https://it.wikipedia.org/wiki/Omphalotus_olearius"
  },
  {
    "id": "equestre",
    "chi": "fausto",
    "difficile": true,
    "testo": "Che cosa può danneggiare l’agarico equestre, una volta venduto al mercato?",
    "giusta": "I muscoli",
    "sbagliate": [
      "I denti",
      "L’udito"
    ],
    "spiegazione": "In Francia ci sono stati dei morti, e in Italia non si può più vendere. Il ricettario della nonna non lo sa, il Fausto sì.",
    "fonte": "https://it.wikipedia.org/wiki/Tricholoma_equestre"
  }
];

export const AIUTI = {
  "punti": {
    "titolo": "Come si contano i punti",
    "testo": "Ogni chilo vale {puntiKg} punti, ogni punto di reputazione {puntiRep}, ogni franco uno. I funghi cattivi, quando si scoprono, si tolgono dal peso."
  },
  "ora": {
    "titolo": "Che cosa cambia con l’ora",
    "testo": "Chi arriva presto trova il bosco intero: più tardi arrivi, più funghi si sono già presi gli altri. Però prima delle {luceDalle} è buio e senza lampada raccogli solo il {resaBuio}, e in Ticino prima delle 7 raccogliere è vietato. Cambia anche chi incontri. La città da cui parti dipende dal tuo personaggio e cambia a ogni stagione."
  },
  "pioggia": {
    "titolo": "Quanta pioggia ci vuole",
    "testo": "I funghi si prendono il loro tempo: la pioggia della settimana scorsa conta più del doppio di quella di questa. L’ideale sono 50-95 mm in entrambe. Con meno il bosco è avaro, con più qualcosa marcisce. Il favonio asciuga: è come se avesse piovuto un terzo in meno. Le nuvole sulla cartina fanno già questo conto."
  },
  "gradi": {
    "titolo": "Caldo, freddo e favonio",
    "testo": "Il massimo è a {gradiIdeali} °C. Tre gradi in più o in meno tolgono un quarto del raccolto, cinque più della metà. Il favonio scalda di 3 gradi, già contati qui, e asciuga il terreno."
  },
  "posteggio": {
    "titolo": "Che cosa dicono le auto",
    "testo": "Tante auto vogliono dire due cose: o ci va sempre un sacco di gente, o sabato scorso i funghi c’erano. Se ci sei appena stat{o|a} tu, il bosco rende il 45%. Il sabato dopo il 75%, poi torna come prima."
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
    "testo": "Molti funghi hanno due segni: guardali tutti e due, perché ne basta uno cattivo per rovinare il fungo. Quest’anno i segni cattivi sono {segniCattivi}, e cambiano a ogni stagione. Dal sabato numero {cambioSegni}, col primo freddo, se ne aggiunge uno: i sospetti sono due, e scoperto uno sai anche l’altro. Senza taccuino nello zaino li ripassi solo la domenica sera."
  },
  "commissione": {
    "titolo": "Come funziona la commissione",
    "testo": "Ne hai una sola per tutta la stagione. Il conto si aggiorna ogni domenica sera. Due dipendono dal personaggio che hai scelto, la terza può capitare a tutti. Se la manchi, in paese se ne parla."
  },
  "grotto": {
    "titolo": "Chi sono questi",
    "testo": "Giocano la tua stessa stagione, ma con la loro fortuna. I punti sono quelli dell’ultima domenica. Il Rezz ci va più volte e racconta solo la migliore: è forte, ma si può battere."
  },
  "tappa": {
    "titolo": "Fermarsi o andare avanti",
    "testo": "La prima tappa è sicura, poi il rischio cresce. Se capita una gabola, cioè un guaio, perdi una parte della gerla e la giornata finisce lì. Alcuni posti rendono di più col bagnato o con l’asciutto, col caldo o col freddo: leggi l’indizio e guarda il terreno."
  },
  "peso": {
    "titolo": "Quanto pesa la gerla",
    "testo": "Senza bilancino il peso è a occhio e puoi sbagliare fino al {erroreOcchio}. Il controllore invece ha la bilancia: sopra il limite c’è la multa, e l’eccesso se lo tiene."
  },
  "domenica": {
    "titolo": "Funghi cattivi e domenica",
    "testo": "Ogni domenica hai al massimo {opzioniDomenica} proposte, e cambiano. Ne scegli una sola. Quella in giallo oggi rende più del solito, ma non sempre conviene. Il grotto è sempre aperto, e il controllo pure, se hai funghi. I funghi cattivi vengono sempre fuori. Al controllo te li tolgono e basta. A cena uno è mal di pancia, e da {cattiviOspedale} in su è ospedale: salti il sabato dopo. Col risotto ne basta uno. Quello che fai oggi può cambiare anche sabato prossimo."
  },
  "radura": {
    "titolo": "Che cosa si fa qui",
    "testo": "È un rompicapo su una griglia di quattro caselle per quattro. Il Renzo, la Carmela e la Pierina arrivano ognuno a un porcino con un numero preciso di passi. Devi scoprire da dove partono, dove arrivano e dov’è il quarto porcino: quello è tuo. Le istruzioni, con i disegni, arrivano la prima volta. Poi le ritrovi toccando «Regole», in alto."
  },
  "classifica": {
    "titolo": "Come funziona questa classifica",
    "testo": "Ci finisce chi porta a termine una partita. Ogni settimana le partite sono le stesse per tutti, nello stesso ordine: ne giochi quante vuoi e conta solo la migliore. Il lunedì si riparte da zero. Il nome pubblico è composto dal gioco e si può cambiare, al tavolo con gli amici ne usi uno tuo. Chi è segnato «del paese» è un personaggio e gioca solo la prima partita, gli altri sono gente vera. Il Rezz la gioca più volte e racconta solo la migliore: è forte, ma si può battere."
  }
};

export const CLASSIFICA = {
  "titolo": "Classifica della settimana",
  "invito": "Gli amici farebbero meglio? Le partite sono le stesse per tutti.",
  "privacy": "Quando finisci una partita, al server della classifica arrivano il nome composto dal gioco, il personaggio e le scelte della partita. Se ti siedi a una tavolata, anche quella e il nome che usi lì. Restano i nomi, le tavolate e, per ogni settimana, la partita migliore: personaggio, punti e data. Le scelte servono solo a contare i punti e non si salvano. Niente email, niente password. Il server sta su Cloudflare e i dati sono conservati nell’Unione europea. L’indirizzo di rete serve solo a frenare chi esagera con le richieste: il gioco non lo salva. I punteggi si cancellano dopo 60 giorni, il resto dopo un anno che non giochi, oppure subito se ti cancelli tu. Se poi finisci un’altra partita, rientri con un nome nuovo.",
  "funghi": [
    "Il Porcino",
    "Il Chiodino",
    "Il Finferlo",
    "Il Gallinaccio",
    "Il Prataiolo",
    "L’Ovolo",
    "Il Pinarolo",
    "Il Sanguinello",
    "Il Cardoncello",
    "Il Pioppino",
    "Lo Steccherino",
    "Il Boleto",
    "Il Tartufo",
    "La Russola",
    "La Spugnola",
    "La Morchella",
    "La Colombina",
    "La Trombetta",
    "La Vescia",
    "La Famigliola"
  ],
  "caratteri": [
    "ribelle",
    "felice",
    "instancabile",
    "gentile",
    "irascibile",
    "elegante",
    "prudente",
    "inafferrabile",
    "cordiale",
    "impaziente",
    "veloce",
    "tenace",
    "sognante",
    "celebre",
    "infallibile",
    "brillante",
    "silente",
    "insolente"
  ],
  "paesi": [
    "di Airolo",
    "di Faido",
    "di Biasca",
    "di Olivone",
    "di Bellinzona",
    "di Giubiasco",
    "di Locarno",
    "di Ascona",
    "di Cevio",
    "di Bosco Gurin",
    "di Sonogno",
    "di Intragna",
    "di Lugano",
    "di Tesserete",
    "di Sonvico",
    "di Agno",
    "di Mendrisio",
    "di Chiasso",
    "di Cabbio",
    "di Meride",
    "di Mesocco",
    "di Poschiavo",
    "di Soglio",
    "di Domodossola",
    "di Cannobio",
    "di Luino",
    "di Como",
    "di Varese",
    "di Viganello",
    "di Stabio",
    "di Usmate Carate",
    "di Bizzarrone",
    "del Gaggiolo"
  ]
};

export const RIVALI = [
  {
    "id": "rezz",
    "nome": "Il Rezz",
    "strategia": "onesto",
    "giocate": 10,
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
    "strategia": "frettoloso",
    "battuta": "«Fortuna. E un binocolo puntato su di te»."
  },
  {
    "id": "parroco",
    "nome": "Il parroco",
    "strategia": "distratto",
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
    "{Re|Regina} del porcino",
    "Hai un posto segreto e tre persone che ti pedinano."
  ],
  [
    850,
    "Fungiatt di valle",
    "Rispettato, temuto e con le ginocchia che fanno rumore."
  ],
  [
    500,
    "Raccogli{tore|trice} di russole",
    "L’importante è stare all’aria aperta. Così dicono."
  ],
  [
    -99999,
    "Turista della domenica",
    "I porcini migliori li hai trovati surgelati. In azione."
  ]
];
