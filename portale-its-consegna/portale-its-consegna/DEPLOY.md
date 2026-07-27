# Pubblicazione e rollback del portale

La vecchia procedura manuale è stata ritirata. Non si usano più FileZilla, credenziali salvate nel repository o modifiche ai permessi pubblici del bucket.

## Pubblicazione ordinaria

1. Creare un branch partendo da `main`.
2. Modificare i file necessari.
3. Aprire una pull request.
4. Attendere i job `Struttura del progetto`, `App - install, test, build`, `Segreti` e `IaC - CloudFormation`.
5. Fare merge soltanto quando tutti i controlli sono verdi.
6. Il workflow `Release` costruisce una volta l'artefatto e lo collauda sul finto AWS.
7. Un componente diverso dall'autore approva l'environment `produzione`.
8. Lo stesso artefatto viene pubblicato su GitHub Pages.

## Rollback rapido

1. Aprire la scheda **Actions** del repository.
2. Selezionare il workflow **Release** e scegliere **Run workflow**.
3. Inserire nel campo `versione_da_ripubblicare` lo SHA dell'ultima release buona.
4. Approvare immediatamente il passaggio in produzione.
5. Verificare che la pagina riporti nuovamente dati e numero di versione corretti.
6. Dopo il ripristino, annullare definitivamente il commit errato con una pull request di revert.

## Regole che non vanno aggirate

- Non pubblicare direttamente da un computer locale.
- Non fare push diretto su `main`.
- Non approvare la propria release.
- Non rendere pubblico il bucket S3.
- Non inserire credenziali nei file del progetto.
