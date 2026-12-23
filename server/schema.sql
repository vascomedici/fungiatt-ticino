-- Il database della classifica. Si può rilanciare senza perdere niente.
-- giocatori.id è l'impronta della chiave segreta che sta nel browser: la chiave qui non arriva mai in chiaro nel database.
-- pubblico: in classifica ci vanno tutti, quindi vale sempre 1. La colonna resta per non toccare il database già in rete.
CREATE TABLE IF NOT EXISTS giocatori (id TEXT PRIMARY KEY, nome TEXT NOT NULL, pubblico INTEGER NOT NULL, visto TEXT NOT NULL) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS giocatori_nome ON giocatori (nome);
-- La partita migliore di ognuno per ogni settimana. giorno: il lunedì di quella settimana.
CREATE TABLE IF NOT EXISTS risultati (giorno TEXT NOT NULL, giocatore TEXT NOT NULL, tipo TEXT NOT NULL, punti INTEGER NOT NULL, ora INTEGER NOT NULL, PRIMARY KEY (giorno, giocatore)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS risultati_punti ON risultati (giorno, punti);
-- I giorni in cui si sono già fatte le pulizie. impronta: non serve più e resta vuota, per non toccare il database già in rete.
CREATE TABLE IF NOT EXISTS giorni (giorno TEXT PRIMARY KEY, impronta TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS tavolate (codice TEXT PRIMARY KEY, nome TEXT NOT NULL, capo TEXT NOT NULL) WITHOUT ROWID;
-- fuori: chi è stato fatto alzare. La riga resta, così non può risedersi.
CREATE TABLE IF NOT EXISTS posti (tavolata TEXT NOT NULL, giocatore TEXT NOT NULL, soprannome TEXT NOT NULL, unico TEXT NOT NULL, fuori INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tavolata, giocatore)) WITHOUT ROWID;
CREATE UNIQUE INDEX IF NOT EXISTS posti_unico ON posti (tavolata, unico);
CREATE INDEX IF NOT EXISTS posti_giocatore ON posti (giocatore);
