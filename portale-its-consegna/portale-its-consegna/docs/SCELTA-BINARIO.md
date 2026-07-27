# Scelta del binario infrastrutturale

Per la consegna è stato scelto il binario **CloudFormation**.

La traccia permette di utilizzare un solo binario oppure entrambi. È stato preferito un solo linguaggio per mantenere un'unica fonte di verità dell'infrastruttura, ridurre i tempi di collaudo e non creare due insiemi paralleli di risorse. La CI rileva quindi `infra/portale-its.yaml` e avvia soltanto il job `IaC - CloudFormation`.

La scelta non cambia i concetti richiesti: parametri, output, cifratura, versioning, logging, tag, controlli automatici, collaudo e pipeline restano gli stessi. In AWS la pubblicazione del template corrisponde a una action CloudFormation dentro una pipeline multi-stadio.
