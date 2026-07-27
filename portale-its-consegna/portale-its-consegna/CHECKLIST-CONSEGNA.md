# Checklist di consegna

## File presenti

- [x] `PERIZIA.md` con cinque lenti, gravità, fatto, conseguenza e rimedio
- [x] piano di intervento dentro la perizia
- [x] applicazione corretta e testata
- [x] `package-lock.json`
- [x] segreti rimossi e `.gitignore`
- [x] CloudFormation corretto
- [x] policy personalizzata `CKV_ITS_1`
- [x] gate sui segreti
- [x] `.github/workflows/ci.yml`
- [x] `.github/workflows/release.yml`
- [x] `RISPOSTA-CLIENTE.md`
- [x] nuova procedura `DEPLOY.md`
- [x] CR-1 inserita: totale 395 ore
- [x] CR-2 implementata con bucket di scambio separato

## Operazioni da svolgere sul repository GitHub

- [ ] sostituire il nome generico della squadra, se richiesto dal docente
- [ ] creare il repository pubblico e caricare il progetto
- [ ] aprire la prima pull request e verificare tutti i job
- [ ] proteggere `main`
- [ ] creare l'environment `produzione` con revisore diverso dall'autore
- [ ] impostare GitHub Pages su GitHub Actions
- [ ] eseguire e conservare la PR che dimostra il blocco del bucket pubblico
- [ ] eseguire e conservare la PR che dimostra il blocco di un segreto finto
- [ ] pubblicare due release buone
- [ ] copiare URL pubblica e SHA nel materiale della demo
- [ ] eseguire l'incidente controllato e misurare l'MTTR
- [ ] completare `TABELLINO-DORA.md` con valori reali
- [ ] inserire in `RISPOSTA-CLIENTE.md` il link al run rosso della CR-3

## Controllo prima della demo

- [ ] la URL mostra 8 corsi e 395 ore
- [ ] il footer mostra lo SHA della release
- [ ] i run della CI sono verdi sul branch principale
- [ ] esiste una prova rossa per la regressione IaC
- [ ] è visibile chi ha approvato la produzione
- [ ] il rollback è stato provato in meno di cinque minuti oppure il tempo reale è dichiarato senza modificarlo
