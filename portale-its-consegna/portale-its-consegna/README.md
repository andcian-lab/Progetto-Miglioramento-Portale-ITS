# Portale corsi ITS ICT Piemonte

Progetto del laboratorio **L'eredità: perizia e pipeline sul portale ITS**.

Il lavoro parte da un sistema già esistente e interviene senza riscriverlo da zero. Sono stati corretti il calcolo delle ore e l'infrastruttura, rimossi i segreti, aggiunti test e controlli automatici, costruita una pipeline multi-stadio e gestite le tre richieste del cliente.

## Risultato attuale

- 8 unità formative;
- 395 ore complessive;
- nessuna dipendenza applicativa esterna;
- bucket S3 privati, cifrati, versionati e tracciati;
- tabella DynamoDB cifrata con KMS e ripristino puntuale;
- CI su ogni pull request;
- collaudo dell'infrastruttura su Moto;
- approvazione umana prima della produzione;
- pubblicazione su GitHub Pages;
- rollback tramite SHA di una release precedente.

## Binario infrastrutturale

È stato scelto **CloudFormation** come unica fonte di verità. La motivazione completa è in [`docs/SCELTA-BINARIO.md`](docs/SCELTA-BINARIO.md).

## Struttura

```text
.github/workflows/ci.yml       controlli sulle pull request
.github/workflows/release.yml  build, collaudo, approvazione e produzione
data/corsi.json                catalogo delle unità formative
infra/portale-its.yaml         infrastruttura CloudFormation
policy/its_tag_owner.py        regola personalizzata CKV_ITS_1
script/sniffa-segreti.sh       controllo leggibile sui segreti
src/build.mjs                  generatore del sito statico
test/portale.test.mjs          test su dati e pagina generata
PERIZIA.md                     analisi e piano d'intervento
RISPOSTA-CLIENTE.md            riscontro alle tre richieste
DEPLOY.md                      nuova procedura di pubblicazione e rollback
```

## Verifica locale

Requisito: Node.js 22 o successivo.

### Linux, macOS o Git Bash

```bash
bash script/verifica-locale.sh
```

### PowerShell

```powershell
npm ci
npm test
npm run build
bash script/sniffa-segreti.sh .
Start-Process .\dist\index.html
```

Output atteso:

```text
8 corsi, 395 ore
```

## Configurazione GitHub necessaria

Queste impostazioni appartengono al repository e non possono essere salvate dentro i file del progetto.

1. Rendere il repository pubblico e invitare i componenti con permesso di scrittura.
2. Eseguire almeno una pull request, in modo che GitHub registri i nomi dei job.
3. Proteggere `main` richiedendo pull request e i quattro controlli:
   - `Struttura del progetto`;
   - `App - install, test, build`;
   - `Segreti`;
   - `IaC - CloudFormation`.
4. Creare l'environment `produzione`, aggiungere un revisore e impedire l'auto-approvazione.
5. In **Settings → Pages**, scegliere **GitHub Actions** come sorgente.
6. Eseguire le tre prove negative descritte in [`docs/PROVE-GATE.md`](docs/PROVE-GATE.md).
7. Pubblicare almeno due release buone prima della prova di incidente.

## Documenti per la consegna

- [`PERIZIA.md`](PERIZIA.md)
- [`RISPOSTA-CLIENTE.md`](RISPOSTA-CLIENTE.md)
- [`CHECKLIST-CONSEGNA.md`](CHECKLIST-CONSEGNA.md)
- [`DEMO-3-MINUTI.md`](DEMO-3-MINUTI.md)
- [`TABELLINO-DORA.md`](TABELLINO-DORA.md)

## Nota sulle credenziali iniziali

Le credenziali presenti nel materiale originale sono state eliminate e non vengono riportate nella documentazione. Devono essere considerate compromesse e sostituite dai proprietari degli account.
