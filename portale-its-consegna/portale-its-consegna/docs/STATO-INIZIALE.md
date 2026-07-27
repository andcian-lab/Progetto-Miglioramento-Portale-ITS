# Sintesi dello stato iniziale

Il materiale ricevuto conteneva un generatore statico Node.js, un file JSON con sei corsi, un foglio di stile, due versioni alternative dell'infrastruttura e un runbook manuale.

L'applicazione produceva una pagina formalmente corretta ma calcolava 260 ore invece delle 320 reali. L'infrastruttura esponeva il bucket con permessi eccessivi, non aveva versioning, log, tag o ripristino puntuale. Erano inoltre presenti credenziali in chiaro e il deploy dipendeva da una persona, un computer e diversi passaggi manuali.

I valori delle vecchie credenziali non vengono ripetuti in questo documento. Devono essere revocati o cambiati dai proprietari dei relativi servizi.
