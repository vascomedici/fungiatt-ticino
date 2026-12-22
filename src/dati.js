// Regole reali, semplificate per il gioco. Importi delle multe e probabilità sono inventati.
// TI: 3 kg a testa, divieto 20-7, sequestro totale fuori orario (legge cantonale 30.5.2005, tio.ch)
// GR: 2 kg a testa, raccolta chiusa dal 1° al 10 del mese (gr-lex.gr.ch)
// IT: titolo a pagamento, giornaliero 5 euro in Piemonte (regione.piemonte.it); 3 kg (legge 352/1993)
export const PAESI = {
  TI: { nome: 'Ticino', limite: 3, regola: 'Vietato raccogliere dalle 20 alle 7. Massimo 3 kg a testa.' },
  GR: { nome: 'Grigioni', limite: 2, regola: 'Vietato raccogliere dal 1° al 10 del mese. Massimo 2 kg a testa.' },
  IT: { nome: 'Italia', limite: 3, regola: 'Serve il patentino. Massimo 3 kg a testa.' },
};

// pos: coordinate svizzere LV95. viaggio: ore da Bellinzona. folla: 0-1. habitat: quanto è generoso il bosco.
export const VALLI = {
  leventina: { nome: 'Leventina', paese: 'TI', pos: [2702000, 1150000], quota: 1500, bosco: 'abete rosso', viaggio: 0.75, folla: 0.7, habitat: 1, motto: 'Sotto passa il mondo in galleria. Sopra, si spera, i porcini.' },
  blenio: { nome: 'Blenio', paese: 'TI', pos: [2718500, 1143500], quota: 1300, bosco: 'abete e faggio', viaggio: 0.75, folla: 0.6, habitat: 1, motto: 'La valle del sole. Per i funghi, dipende.' },
  vallemaggia: { nome: 'Vallemaggia', paese: 'TI', pos: [2692000, 1137000], quota: 1400, bosco: 'larice e abete', viaggio: 1.25, folla: 0.5, habitat: 1.05, motto: 'Più tornanti che abitanti.' },
  onsernone: { nome: 'Onsernone', paese: 'TI', pos: [2691000, 1117000], quota: 900, bosco: 'castagno e faggio', viaggio: 1.25, folla: 0.4, habitat: 1, motto: 'Se soffri l’auto, i funghi li guadagni due volte.' },
  malcantone: { nome: 'Malcantone', paese: 'TI', pos: [2710000, 1098000], quota: 700, bosco: 'castagno', viaggio: 0.75, folla: 0.9, habitat: 1.05, motto: 'Il posteggio è pieno dal 1987.' },
  muggio: { nome: 'Valle di Muggio', paese: 'TI', pos: [2723500, 1084500], quota: 850, bosco: 'faggio', viaggio: 1, folla: 0.7, habitat: 1, motto: 'Male che vada, torni a casa col formaggino.' },
  calanca: { nome: 'Val Calanca', paese: 'GR', pos: [2730000, 1134000], quota: 1350, bosco: 'abete rosso', viaggio: 0.75, folla: 0.35, habitat: 1.1, motto: 'Nessuno ne parla. Un motivo ci sarà.' },
  bregaglia: { nome: 'Bregaglia', paese: 'GR', pos: [2764000, 1133000], quota: 1050, bosco: 'castagno e abete', viaggio: 2.25, folla: 0.3, habitat: 1.1, motto: 'Castagni, granito e gente che ti ha già visto.' },
  poschiavo: { nome: 'Valposchiavo', paese: 'GR', pos: [2801500, 1133000], quota: 1600, bosco: 'larice e abete', viaggio: 3.25, folla: 0.25, habitat: 1.15, motto: 'Svizzera italiana anche questa. Porta il pranzo.' },
  vigezzo: { nome: 'Val Vigezzo', paese: 'IT', pos: [2677500, 1109500], quota: 1100, bosco: 'faggio e abete', viaggio: 1.5, folla: 0.45, habitat: 1.3, motto: 'La valle dei pittori. E dei controlli.' },
  cavargna: { nome: 'Val Cavargna', paese: 'IT', pos: [2731000, 1104500], quota: 1200, bosco: 'faggio e larice', viaggio: 1.25, folla: 0.4, habitat: 1.25, motto: 'Terra di contrabbandieri: sei in buona compagnia.' },
  chiavenna: { nome: 'Valchiavenna', paese: 'IT', pos: [2750500, 1128000], quota: 1350, bosco: 'abete e castagno', viaggio: 2, folla: 0.4, habitat: 1.3, motto: 'Mal che vada, pizzoccheri.' },
};

export const LUNE = [
  'Luna crescente: «Adesso o mai più», garantisce il barbiere.',
  'Luna piena: «Spuntano di notte», dice uno che di notte dorme.',
  'Luna calante: «Inutile andarci», dice chi sta caricando la gerla.',
  'Luna nuova: «Non si vede, ma si sente», spiega il Gianni.',
];

// Ogni esito può avere: p (peso, 1 se manca), rep, franchi, resa (moltiplica il raccolto), dritta (indica la valle migliore)
const si = { TI: 1, GR: 1 };
export const IMPREVISTI = [
  {
    id: 'frontaliere', titolo: 'Il frontaliere delle 4:30', quando: c => c.paese === 'TI' && c.arrivo < 9,
    testo: 'Furgone targato Varese, lampada da minatore in fronte. È in piedi dalle due e ha già la gerla mezza piena. Lunedì, comunque, sarà al lavoro prima di te.',
    scelte: [
      { testo: 'Seguilo di nascosto', esiti: [{ testo: 'Ti porta dritto alla sua fungaia. Rispetto.', resa: 1.5 }, { testo: 'Se n’è accorto. Ti fa girare due ore attorno allo stesso castagno.', resa: 0.6 }] },
      { testo: 'Offrigli un caffè dal thermos', esiti: [{ testo: 'Parlate di dogana e di suocere. Prima di andare ti indica un versante.', resa: 1.2, rep: 2 }] },
      { testo: 'Digli che qui è casa tua', esiti: [{ testo: '«Anche i porcini fanno i pendolari», risponde. E si porta via gli ultimi.', resa: 0.7, rep: -2 }] },
    ],
  },
  {
    id: 'zurighese', titolo: 'Lo Zurighese smarrito', quando: c => si[c.paese],
    testo: 'Zaino nuovo, cartina al contrario. «Grüezi! Grotto?». È in piedi esattamente sopra la tua fungaia.',
    scelte: [
      { testo: 'Accompagnalo al grotto', esiti: [{ testo: 'Mattina persa, ma offre lui. In contanti, e con la mancia.', resa: 0.7, rep: 4, franchi: 20 }] },
      { testo: 'Mandalo dalla parte opposta', esiti: [{ p: 6, testo: 'Ringrazia tre volte. Un po’ ti vergogni, poi vedi i porcini.', resa: 1.15, rep: -1 }, { p: 4, testo: 'Ritorna. Con tutta la sezione del Club alpino.', resa: 0.5 }] },
      { testo: 'Rispondi solo in dialetto', esiti: [{ testo: 'Trova tutto «mega authentisch» e ti filma per un quarto d’ora.', resa: 0.9, rep: 2 }] },
    ],
  },
  {
    id: 'cinghiale', titolo: 'Il cinghiale', quando: () => true,
    testo: 'Grufola sulla tua fungaia con l’aria del proprietario. Tecnicamente, lo è.',
    scelte: [
      { testo: 'Fai rumore col bastone', esiti: [{ p: 6, testo: 'Se ne va, senza fretta e senza rispetto.', resa: 1.15, rep: 1 }, { p: 4, testo: 'Non si è spaventato lui. Ti sei spaventato tu.', resa: 0.6, rep: -1 }] },
      { testo: 'Aspetta che finisca', esiti: [{ testo: 'Buongustaio. Ti lascia le russole.', resa: 0.65 }] },
      { testo: 'Arrampicati su un albero', esiti: [{ testo: 'Da lassù vedi una radura piena di porcini. Tutto calcolato.', resa: 1.35 }, { testo: 'Lui se ne va dopo dieci minuti. Tu scendi dopo un’ora.', resa: 0.7, rep: -1 }] },
    ],
  },
  {
    id: 'cacciatore', titolo: 'Il cacciatore', quando: c => si[c.paese] && c.mese === 8,
    testo: 'È stagione di caccia, sei vestito di marrone e ti muovi a quattro zampe nel sottobosco. Non è la tua idea migliore.',
    scelte: [
      { testo: 'Mettiti il gilet arancione', esiti: [{ testo: 'Ti si vede da Göschenen. I funghi, per fortuna, non scappano.', rep: 1 }] },
      { testo: 'Canta a squarciagola', esiti: [{ testo: 'Lui attacca con la seconda voce. Nasce una corale.', rep: 4, resa: 0.95 }, { testo: 'Il cervo è scappato. Il cacciatore, purtroppo, no.', rep: -2, resa: 0.8 }] },
      { testo: 'Cambia versante', esiti: [{ testo: 'Vivo e vegeto, su un versante dove non cresce niente.', resa: 0.7 }] },
    ],
  },
  {
    id: 'fosso', titolo: 'L’auto nel fosso', quando: () => true,
    testo: 'Strada sterrata, foglie bagnate, retromarcia ottimista. La ruota posteriore gira nel vuoto, molto bene.',
    scelte: [
      { testo: 'Chiama il soccorso stradale', esiti: [{ testo: 'Professionali, veloci, indimenticabili: come la fattura.', franchi: -90 }] },
      { testo: 'Chiama il cugino col trattore', esiti: [{ p: 6, testo: 'Una cassa di birra e non se ne parla più. Cioè, ne parlerà per anni.', franchi: -20, rep: 1, resa: 0.9 }, { p: 4, testo: 'Adesso nel fosso ci sono l’auto e il trattore.', franchi: -120, resa: 0.6, rep: 1 }] },
      { testo: 'Lasciala lì e vai a funghi', esiti: [{ testo: 'Priorità chiarissime. La tiri fuori la sera, senza paraurti.', resa: 1.2, franchi: -60 }] },
    ],
  },
  {
    id: 'vicino', titolo: 'Il Renzo del piano di sotto', quando: () => true,
    testo: 'Da tre tornanti hai dietro la stessa Subaru bianca. È il tuo vicino. Dice che sta facendo jogging. In stivali.',
    scelte: [
      { testo: 'Depistalo', esiti: [{ p: 6, testo: 'Lo lasci davanti a un magnifico prato di niente.', rep: 2 }, { p: 4, testo: 'Era una finta anche la sua. Ti ha seguito il figlio.', resa: 0.65 }] },
      { testo: 'Dividi il posto con lui', esiti: [{ testo: 'Metà funghi, ma da stasera non parcheggia più davanti al tuo garage.', resa: 0.75, rep: 4 }] },
      { testo: 'Chiedigli cosa ci fa qui', esiti: [{ testo: 'Nega tutto, con un porcino che gli spunta dalla tasca.', resa: 0.9, rep: 1 }] },
    ],
  },
  {
    id: 'temporale', titolo: 'Il temporale', quando: () => true,
    testo: 'Cielo nero, primo tuono, e tu sei sotto l’unico albero isolato della valle.',
    scelte: [
      { testo: 'Scendi subito', esiti: [{ testo: 'Saggio. Noioso, ma saggio.', resa: 0.7, rep: 1 }] },
      { testo: 'Riparati in cascina', esiti: [{ p: 7, testo: 'Dentro c’è l’Alfio con una bottiglia di nocino. Quando smette di piovere, non te ne accorgi.', rep: 4, resa: 0.75 }, { p: 3, testo: 'Dentro c’è una capra. La cascina è sua.', resa: 0.75 }] },
      { testo: 'Ancora cinque minuti', esiti: [{ testo: 'La pioggia manda a casa tutti gli altri. Il bosco è tuo.', resa: 1.4 }, { testo: 'Scarponi pieni, telefono annegato, dignità dispersa.', franchi: -80, resa: 0.8 }] },
    ],
  },
  {
    id: 'capre', titolo: 'Le capre della Rosina', quando: () => true,
    testo: 'Dodici capre, una gerla incustodita e il tempo di allacciarti uno scarpone.',
    scelte: [
      { testo: 'Tuffati sulla gerla', esiti: [{ testo: 'Salvi quasi tutto, manico escluso.', resa: 0.85 }] },
      { testo: 'Chiama la Rosina', esiti: [{ testo: 'Arriva, ti sgrida e ti vende due formaggini. In quest’ordine.', franchi: -15, rep: 3, resa: 0.9 }] },
      { testo: 'Tratta con la capra capo', esiti: [{ p: 4, testo: 'In cambio del panino ti accompagna ai porcini. Affare fatto.', resa: 1.4, rep: 1 }, { p: 6, testo: 'Mangia il panino, i funghi e la cartina.', resa: 0.6 }] },
    ],
  },
  {
    id: 'sbarra', titolo: 'La strada patriziale', quando: c => si[c.paese],
    testo: 'Sbarra, cartello di divieto e cassetta per i soldi. Il patriziato ha pensato a tutto, tranne che alle buche.',
    scelte: [
      { testo: 'Paga il pedaggio', esiti: [{ testo: 'Dieci franchi ben spesi: sopra non c’è nessuno.', franchi: -10, resa: 1.1 }] },
      { testo: 'Vai a piedi', esiti: [{ testo: 'Seicento metri di dislivello. I polpacci ringraziano, tu meno.', resa: 0.8, rep: 1 }] },
      { testo: '«Conosco il presidente»', esiti: [{ testo: 'Sei davvero suo cugino. In valle lo sono tutti.', resa: 1.15, rep: 1 }, { testo: '«Piacere», dice l’uomo dietro la sbarra. «Il presidente».', franchi: -60, rep: -2 }] },
    ],
  },
  {
    id: 'pierina', titolo: 'La Pierina, 87 anni', quando: c => si[c.paese],
    testo: 'Ciabatte, borsa della spesa e il doppio dei tuoi porcini. Sale senza fiatone e senza guardarti.',
    scelte: [
      { testo: 'Portale la borsa', esiti: [{ testo: 'Pesa come un vitello. In cambio ti sussurra dove andare sabato prossimo.', resa: 0.8, rep: 3, dritta: true }] },
      { testo: 'Chiedile dov’è il posto', esiti: [{ testo: '«Nel bosco».' }] },
      { testo: 'Prova a starle dietro', esiti: [{ p: 7, testo: 'Dopo il secondo tornante senti solo la sua risata.', resa: 0.7 }, { p: 3, testo: 'Si ferma a salutare il parroco. Tu no.', resa: 1.5 }] },
    ],
  },
  {
    id: 'influencer', titolo: 'L’influencer del porcino', quando: c => c.arrivo >= 7,
    testo: 'Lino bianco, cestino mai usato, cavalletto. Sta per geolocalizzare il tuo bosco a quarantamila persone.',
    scelte: [
      { testo: 'Fai la comparsa nel video', esiti: [{ testo: 'Sei «il nonno autentico». Al grotto non si parla d’altro.', rep: 4, resa: 0.8 }] },
      { testo: 'Suggerisci un altro posto', esiti: [{ p: 7, testo: 'Domani in quarantamila cercheranno porcini in un posteggio di Sant’Antonino.', rep: 3, resa: 1.05 }, { p: 3, testo: 'Era in diretta. Adesso lo sanno tutti.', resa: 0.6 }] },
      { testo: 'Fai il verso dell’orso', esiti: [{ testo: 'Scappa e lascia il cestino. Finalmente servirà a qualcosa.', resa: 1.25, rep: 1 }, { testo: 'Il video dell’«orso» fa il giro del Cantone. Hai anche gli stivali spaiati.', rep: -2, resa: 0.9 }] },
    ],
  },
  {
    id: 'ribaltone', titolo: 'Stavolta il frontaliere sei tu', quando: c => c.paese === 'IT', subito: true,
    testo: 'Targa ticinese, scarponi da trecento franchi. Il pensionato del posto ti squadra: «Anche di qua venite, adesso?»',
    scelte: [
      { testo: 'Scusati e offri il caffè', esiti: [{ testo: '«Al bar, però». Paghi quattro caffè meno di uno a Lugano. Ti indica un faggeto.', franchi: -5, rep: 2, resa: 1.15 }] },
      { testo: '«Ma io qui ci faccio la spesa!»', esiti: [{ testo: 'Argomento inattaccabile. Ti lascia passare.', resa: 1.1 }, { testo: '«Allora vai al supermercato». Il paese intero annuisce.', rep: -2, resa: 0.7 }] },
      { testo: 'Rispondi in svizzero tedesco', esiti: [{ testo: 'Ti scambia per un turista e ti vende un salame.', franchi: -25, rep: 2, resa: 0.95 }] },
    ],
  },
  {
    id: 'dogana', titolo: 'Niente da dichiarare?', quando: c => c.paese === 'IT',
    testo: 'Valico deserto, un solo doganiere, una sola auto: la tua. L’abitacolo profuma come un risotto.',
    scelte: [
      { testo: 'Dichiara i funghi', esiti: [{ testo: 'Li guarda, annuisce e ti dà la ricetta di sua mamma.', rep: 2, resa: 0.95 }] },
      { testo: '«Solo la spesa»', esiti: [{ p: 6, testo: '«Buon appetito», dice. E alza un sopracciglio, non la voce.', rep: 1 }, { p: 4, testo: 'Apre il baule. Un porcino rotola fuori, al rallentatore.', franchi: -60, resa: 0.6 }] },
      { testo: 'Lamentati del traffico', esiti: [{ testo: 'Quaranta minuti dopo sta ancora parlando lui. Ti lascia andare per sfinimento.', rep: 2, resa: 0.9 }] },
    ],
  },
];

export const CONTROLLO = {
  CH: {
    titolo: 'Il controllore',
    testo: 'Sbuca da dietro un larice con la bilancia già in mano. «Bella giornata. Vediamo la gerla?»',
    terza: 'Attacca bottone in dialetto',
    terzaBene: 'Scoprite di avere fatto il militare insieme. «Per stavolta non ho visto niente».',
    terzaMale: '«Bel dialetto. Anche il verbale lo scrivo in dialetto?»',
  },
  IT: {
    titolo: 'I forestali',
    testo: 'Due divise, un fuoristrada e una domanda sola: «Buongiorno. Il patentino?»',
    terza: 'Fingiti un turista di Zurigo',
    terzaBene: '«Grüezi, Pilz, schön!». Si guardano, sospirano e ti indicano la strada per il lago.',
    terzaMale: 'Uno dei due ha lavorato vent’anni a Winterthur. Il verbale è in tedesco.',
  },
};

export const INFRAZIONI = {
  notte: { testo: 'raccolta prima delle 7', multa: 150, tutto: true },
  divieto: { testo: 'raccolta nei giorni di divieto', multa: 180, tutto: true },
  patentino: { testo: 'raccolta senza patentino', multa: 160, tutto: true },
  peso: { testo: 'gerla sopra il limite', multa: 100, tutto: false },
};

export const TITOLI = [
  [2700, 'Leggenda del grotto', 'Quando entri si fa silenzio. Poi qualcuno ti offre da bere.'],
  [2100, 'Re del porcino', 'Hai un posto segreto e tre persone che ti pedinano.'],
  [1500, 'Fungiatt di valle', 'Rispettato, temuto e con le ginocchia che fanno rumore.'],
  [900, 'Raccoglitore di russole', 'L’importante è stare all’aria aperta. Così dicono.'],
  [-Infinity, 'Turista della domenica', 'I porcini migliori li hai trovati surgelati.'],
];
