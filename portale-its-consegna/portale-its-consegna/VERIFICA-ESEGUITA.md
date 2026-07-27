# Verifica eseguita sul pacchetto

Controlli completati prima della consegna del progetto:

| Controllo | Esito |
|---|---|
| installazione con `npm ci` | superato |
| test Node.js | 7 su 7 superati |
| generazione del sito | superata |
| numero corsi generati | 8 |
| totale ore generato | 395 |
| scansione locale dei segreti | nessun rilievo |
| sintassi JavaScript | valida |
| sintassi Python della policy | valida |
| sintassi degli script Bash | valida |
| parsing YAML dei workflow | valido |
| parsing YAML del template CloudFormation | valido |

Il file `dist/index.html` è già presente per l'anteprima locale. La CI ripete automaticamente installazione, test, build, scansione dei segreti e controlli CloudFormation su ogni pull request.

La pubblicazione online, l'approvazione umana, la protezione del branch e la misurazione DORA devono essere eseguite nel repository GitHub effettivo, perché sono impostazioni e dati prodotti dall'account della squadra.
