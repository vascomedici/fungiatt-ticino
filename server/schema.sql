-- Il database della classifica. Si può rilanciare senza perdere niente.
-- giocatori.id è l'impronta della chiave segreta che sta nel browser: la chiave qui non arriva mai in chiaro nel database.
CREATE TABLE IF NOT EXISTS giocatori (id TEXT PRIMARY KEY, nome TEXT NOT NULL, pubblico INTEGER NOT NULL, visto TEXT NOT NULL) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS giocatori_nome ON giocatori (nome);
CREATE TABLE IF NOT EXISTS risultati (giorno TEXT NOT NULL, giocatore TEXT NOT NULL, tipo TEXT NOT NULL, punti INTEGER NOT NULL, ora INTEGER NOT NULL, PRIMARY KEY (giorno, giocatore)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS risultati_punti ON risultati (giorno, punti);
-- impronta: come va la stagione di quel giorno con le regole in vigore. Se cambia a metà giornata, i punti non si possono confrontare.
CREATE TABLE IF NOT EXISTS giorni (giorno TEXT PRIMARY KEY, impronta TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS tavolate (codice TEXT PRIMARY KEY, nome TEXT NOT NULL, capo TEXT NOT NULL) WITHOUT ROWID;
-- fuori: chi è stato fatto alzare. La riga resta, così non può risedersi.
CREATE TABLE IF NOT EXISTS posti (tavolata TEXT NOT NULL, giocatore TEXT NOT NULL, soprannome TEXT NOT NULL, unico TEXT NOT NULL, fuori INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tavolata, giocatore)) WITHOUT ROWID;
CREATE UNIQUE INDEX IF NOT EXISTS posti_unico ON posti (tavolata, unico);
CREATE INDEX IF NOT EXISTS posti_giocatore ON posti (giocatore);
