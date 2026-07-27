# Riscontro alle richieste di modifica

## CR-1 - Due nuove unità formative

**ACCETTATA.** Abbiamo aggiunto Sicurezza applicativa da 30 ore e Analisi dei dati da 45 ore. Il catalogo contiene ora otto unità formative e il totale verificato automaticamente è passato da 320 a 395 ore. La modifica segue la normale procedura branch, pull request, approvazione e pubblicazione.

## CR-2 - Caricamento notturno dei file del fornitore

**ACCETTATA CON CONDIZIONE.** È stato predisposto un bucket di scambio separato da quello del sito, cifrato, versionato, tracciato e non pubblico. L'accesso verrà attivato soltanto dopo aver ricevuto l'ARN dell'identità dedicata del fornitore e consentirà esclusivamente il caricamento nel prefisso `fornitore/`.

## CR-3 - Ripristino dei permessi pubblici

**RIFIUTATA.** Riaprire il bucket permetterebbe a soggetti esterni di modificare o cancellare il portale, con il rischio di perdere il sito prima dell'open day. L'alternativa è il bucket di scambio della CR-2; i controlli `CKV_AWS_53`, `CKV_AWS_54`, `CKV_AWS_55`, `CKV_AWS_56` e `CKV2_AWS_6` bloccano il ritorno ai vecchi permessi.

**Evidenza da associare alla consegna:** link della pull request di prova fermata dal job `IaC - CloudFormation`.
