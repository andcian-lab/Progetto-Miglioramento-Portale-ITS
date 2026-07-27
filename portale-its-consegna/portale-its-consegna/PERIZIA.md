# PERIZIA TECNICA - Portale corsi ITS ICT Piemonte

**Data:** 27 luglio 2026  
**Squadra:** Gruppo laboratorio Portale ITS  
**Binario scelto:** CloudFormation  
**Perimetro:** applicazione statica, dati dei corsi, infrastruttura AWS e processo di pubblicazione

## Metodo usato

Abbiamo analizzato il sistema senza modificarlo, seguendo le cinque lenti indicate nella consegna: sicurezza, affidabilità, costi, operabilità ed evolvibilità. Per ogni rilievo sono riportati il fatto osservato, la conseguenza, il rimedio, la gravità e una stima dello sforzo.

Il materiale riepilogativo parla di quindici difetti, mentre le tabelle assegnano sedici codici. Abbiamo mantenuto tutti i codici per non perdere informazioni; A3 e O1 vengono però risolti dalla stessa attività, cioè la nuova pipeline di pubblicazione e rollback.

---

## 1. Sicurezza

### S1 - Bucket modificabile da chiunque

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** meno di un'ora
- **Fatto:** la vecchia bucket policy autorizzava `s3:*` con `Principal: '*'` su tutti gli oggetti del sito.
- **Conseguenza:** una persona esterna avrebbe potuto modificare o cancellare le pagine, causando perdita del portale e danno reputazionale.
- **Rimedio:** eliminare la policy pubblica, bloccare l'accesso pubblico e permettere la pubblicazione soltanto attraverso la pipeline autorizzata.

### S2 - Blocco degli accessi pubblici disattivato

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** pochi minuti
- **Fatto:** nel sistema iniziale il blocco pubblico era assente in CloudFormation e disattivato nel codice Terraform.
- **Conseguenza:** una successiva ACL o policy errata avrebbe potuto esporre nuovamente il bucket.
- **Rimedio:** attivare tutte e quattro le protezioni: blocco ACL pubbliche, blocco policy pubbliche, ignorare ACL pubbliche e restrizione dei bucket pubblici.

### S3 - Credenziali e token nel repository

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** un'ora, esclusa la rotazione effettuata dai proprietari degli account
- **Fatto:** la password FTP e lo stesso token erano presenti in tre file differenti.
- **Conseguenza:** chiunque avesse letto il repository avrebbe potuto usare le credenziali. La semplice cancellazione non le rimuove dalla cronologia Git.
- **Rimedio:** eliminare i valori dal progetto, aggiungere un controllo automatico sui segreti e chiedere la rotazione della password FTP e la revoca del token.

### S4 - Cifratura non dichiarata

- **Gravità:** SERIO
- **Sforzo stimato:** meno di un'ora
- **Fatto:** il bucket e la tabella delle iscrizioni non dichiaravano una cifratura gestita nel codice.
- **Conseguenza:** la protezione dei dati non era verificabile né governata dal progetto.
- **Rimedio:** usare cifratura AES256 sui bucket e una chiave KMS con rotazione per DynamoDB.

---

## 2. Affidabilità

### A1 - Nessuna versione precedente del portale

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** meno di un'ora
- **Fatto:** il bucket non aveva il versioning e il runbook ammetteva che la versione precedente poteva non esistere.
- **Conseguenza:** un caricamento errato poteva cancellare l'unica copia funzionante del sito.
- **Rimedio:** abilitare il versioning e conservare gli artefatti della pipeline per trenta giorni.

### A2 - Nessun ripristino puntuale della tabella

- **Gravità:** SERIO
- **Sforzo stimato:** pochi minuti
- **Fatto:** la tabella delle iscrizioni non aveva il Point-in-Time Recovery.
- **Conseguenza:** una cancellazione o modifica accidentale dei dati non sarebbe stata recuperabile in modo preciso.
- **Rimedio:** attivare il ripristino puntuale nel template.

### A3 - Rollback non definito

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** alcune ore insieme alla pipeline
- **Fatto:** il vecchio processo chiedeva di ricaricare una copia precedente soltanto “se qualcuno ce l'ha”.
- **Conseguenza:** durante un incidente non esistevano né una procedura affidabile né tempi prevedibili di ripristino.
- **Rimedio:** conservare l'artefatto, identificare ogni release con lo SHA e permettere la ripubblicazione di una versione già collaudata.

---

## 3. Operabilità

### O1 - Pubblicazione manuale e dipendente da una persona

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** alcune ore
- **Fatto:** il deploy era composto da nove passaggi manuali, richiedeva un portatile specifico e la conoscenza di Marco.
- **Conseguenza:** assenza della persona, errore umano o indisponibilità del computer bloccavano le modifiche al sito.
- **Rimedio:** introdurre una pipeline multi-stadio con build, collaudo, approvazione e pubblicazione.

### O2 - Mancanza dei log di accesso

- **Gravità:** SERIO
- **Sforzo stimato:** meno di un'ora
- **Fatto:** il bucket non registrava chi aveva caricato o modificato gli oggetti.
- **Conseguenza:** non era possibile ricostruire un incidente o verificare le attività svolte.
- **Rimedio:** creare un bucket dei log separato, cifrato, versionato e non pubblico, e attivare il logging sui bucket operativi.

### O3 - Controllo finale soltanto visivo

- **Gravità:** SERIO
- **Sforzo stimato:** circa un'ora
- **Fatto:** dopo il caricamento si apriva il sito e si controllava “a occhio”.
- **Conseguenza:** un file mancante o un'infrastruttura non creata potevano essere scoperti tardi.
- **Rimedio:** nel collaudo verificare via API la presenza delle risorse e controllare che `index.html` sia stato caricato realmente.

---

## 4. Evolvibilità

### E1 - Nessun test e totale ore errato

- **Gravità:** BLOCCANTE
- **Sforzo stimato:** circa un'ora
- **Fatto:** la funzione di calcolo saltava il primo corso usando `slice(1)`. La pagina indicava 260 ore invece delle 320 reali.
- **Conseguenza:** un errore visibile ai visitatori è rimasto in produzione senza essere rilevato.
- **Rimedio:** correggere il calcolo e aggiungere test sui dati, sul totale e sulla pagina generata.

### E2 - Dipendenze non riproducibili

- **Gravità:** SERIO
- **Sforzo stimato:** pochi minuti
- **Fatto:** mancava il lockfile.
- **Conseguenza:** installazioni eseguite in momenti diversi potevano produrre risultati differenti.
- **Rimedio:** generare `package-lock.json`, versionarlo e usare `npm ci` nella pipeline.

### E3 - Un solo ambiente e nomi fissi

- **Gravità:** SERIO
- **Sforzo stimato:** meno di un'ora
- **Fatto:** i nomi delle risorse erano scritti direttamente nel codice e non esisteva un parametro ambiente.
- **Conseguenza:** non era possibile creare un ambiente di test separato dalla produzione.
- **Rimedio:** introdurre il parametro `Env` con valori `dev`, `test` e `prod` e derivare i nomi delle risorse.

### E4 - Dipendenza non utilizzata

- **Gravità:** DA SISTEMARE
- **Sforzo stimato:** pochi minuti
- **Fatto:** `left-pad` era dichiarata ma non veniva importata dal codice.
- **Conseguenza:** aumentava inutilmente la superficie di attacco e il lavoro di manutenzione.
- **Rimedio:** rimuovere la dipendenza.

---

## 5. Costi e responsabilità

### C1 - Risorse senza tag

- **Gravità:** SERIO
- **Sforzo stimato:** meno di un'ora
- **Fatto:** bucket e tabella non avevano tag di proprietario, ambiente e progetto.
- **Conseguenza:** costi e responsabilità non erano attribuibili.
- **Rimedio:** aggiungere i tag `Owner`, `Env` e `Progetto` e applicare la regola personalizzata `CKV_ITS_1`.

### C2 - Segreto esposto ma inutilizzato

- **Gravità:** SERIO
- **Sforzo stimato:** pochi minuti
- **Fatto:** il token del gestionale era dichiarato sia in CloudFormation sia in Terraform, ma nessuna risorsa lo utilizzava.
- **Conseguenza:** veniva esposto un segreto senza alcun vantaggio operativo.
- **Rimedio:** rimuoverlo completamente e usare in futuro un secret manager soltanto quando esiste una reale integrazione.

---

# Piano di intervento

## Attività svolte oggi

1. Correzione del totale ore e introduzione dei test, perché E1 era bloccante.
2. Rimozione dei segreti, del file di configurazione e della dipendenza inutilizzata; aggiunta del lockfile.
3. Riscrittura dell'infrastruttura CloudFormation con bucket privati, cifratura, versioning, logging, PITR, tag e ambienti.
4. Creazione della policy `CKV_ITS_1`, del controllo sui segreti e della CI su ogni pull request.
5. Creazione della pipeline con build unica, collaudo su Moto, approvazione umana, GitHub Pages e rollback tramite SHA.
6. Implementazione della CR-1 e del bucket separato richiesto nella CR-2.
7. Riscrittura del runbook di deploy, perché la procedura precedente consigliava di riaprire il bucket.

## Attività da completare con i proprietari dei servizi

- Rotazione della password FTP e revoca del vecchio token. Il gruppo non dispone degli account reali e quindi non può eseguire direttamente queste due operazioni.
- Inserimento dell'ARN verificato del fornitore nel parametro `FornitorePrincipalArn`. Fino ad allora il bucket di scambio rimane chiuso.
- Prima pubblicazione e prova del rollback sul repository GitHub della squadra, perché approvazione, URL e tempi DORA dipendono dall'account effettivo.

## Attività rinviate

- Verifica finale su un vero account AWS di test separato. Moto riduce il rischio, ma non implementa ogni comportamento di AWS.
- Eventuale collegamento del bucket privato a CloudFront con Origin Access Control, se il cliente deciderà di pubblicare su AWS invece di GitHub Pages.

## Attività escluse

- Riscrittura completa del sito o migrazione a un framework, perché non sono richieste e aumenterebbero tempi e rischio.
- Riapertura pubblica del bucket, perché ripristinerebbe i difetti S1 e S2.
- Conservazione delle vecchie credenziali come “backup”, perché sono da considerare compromesse.
