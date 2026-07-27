# Prove negative dei gate

Queste prove vanno eseguite su branch temporanei e non devono essere unite a `main`.

## 1. Protezione di main

Tentare un push diretto su `main`. Il server deve rifiutarlo perché la branch richiede una pull request e i controlli obbligatori.

## 2. Regressione dell'infrastruttura

Creare una pull request temporanea che disattiva una delle quattro voci di `PublicAccessBlockConfiguration`. Il job `IaC - CloudFormation` deve diventare rosso e il merge deve restare bloccato.

## 3. Segreto nel repository

Creare un file temporaneo contenente una finta credenziale nel formato riconosciuto dallo script. Il job `Segreti` deve diventare rosso. Non usare mai una credenziale reale.

Dopo aver raccolto le schermate o i link dei run, chiudere le pull request e cancellare i branch temporanei.
