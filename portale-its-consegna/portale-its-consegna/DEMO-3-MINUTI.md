# Scaletta della demo finale

## 0:00-0:35 - Perizia

- **Difetto più grave:** S1, il bucket permetteva operazioni `s3:*` a chiunque.
- **Difetto più sottile:** S3, cancellare il file non revoca una credenziale già esposta nella cronologia.
- **Scelta rinviata:** collaudo su un vero account AWS separato, perché il laboratorio usa Moto e non dispone di un account dedicato.

## 0:35-1:05 - Correzione infrastrutturale

Mostrare `PublicAccessBlockConfiguration`, versioning, cifratura, logging e tag in `infra/portale-its.yaml`.

## 1:05-1:35 - Gate

Aprire la pull request di prova bloccata dal job `IaC - CloudFormation` e indicare l'ID della regola che ha fallito.

## 1:35-2:00 - Collaudo

Mostrare nel workflow `Release` lo step che elenca i tre bucket, la tabella e il file `index.html` caricato nel bucket di test.

## 2:00-2:25 - Produzione

Aprire la URL GitHub Pages, mostrare la versione nel footer e il nome della persona che ha approvato la release.

## 2:25-2:45 - Rollback

Dichiarare il tempo MTTR e spiegare l'ordine seguito: prima ripubblicazione dello SHA buono, poi revert del commit errato.

## 2:45-3:00 - Risposta al cliente

Leggere la CR-3: rifiuto, rischio, costo e alternativa del bucket di scambio.
