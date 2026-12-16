---
title: "Versioni e impronte"
description: "In Node.js, nel browser e in PHP, la normalizzazione dello stesso Document produce lo stesso JSON e la stessa impronta."
---

# Versioni e impronte

- **Formato.** Il nome `schema` (`simai.composition.document`, `simai.composition.recipe` e così via) e la versione principale identificano il formato. Le aggiunte compatibili li mantengono entrambi. Cambia la versione principale solo quando una modifica alle regole del formato interrompe la compatibilità. Vedi [Nome e versione](/it/guide/standards/map/#nomi-e-versioni).
- **Contenuto.** L’impronta SHA-256 identifica il contenuto esatto. Se il contenuto cambia, cambia anche l’impronta.
- **Riproducibilità.** L’elenco delle dipendenze comprende le impronte di esecuzione del contratto, del registro dei tipi e del renderer. Il solo numero di versione di un pacchetto non basta a stabilire la riproducibilità.

La normalizzazione dello stesso Document produce JSON identico e la stessa impronta in Node.js, nel browser e in PHP. Il pacchetto della specifica definisce l’ordine canonico delle chiavi, la rappresentazione dei numeri e le regole di escape.

La lista delle dipendenze memorizza le impronte dell'esecuzione accanto all'impronta Document:

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:risultato-normalizzato",
  "executionContract": {
    "contractDigest": "sha256:contratto",
    "registryDigest": "sha256:registro-dei-tipi",
    "rendererDigest": "sha256:renderer"
  }
}
```

Conserva insieme al risultato l’identificatore del formato (`schema`) e l’elenco delle dipendenze. La versione principale indica le modifiche incompatibili delle regole, mentre l’impronta identifica uno specifico contenuto. Per una verifica esatta, usa i contratti leggibili dalla macchina.

Queste regole si applicano quando si cambia un contratto:

- L'aggiunta di una funzione opzionale può preservare la compatibilità.
- La rimozione di un tipo, slot o valore consentito richiede una nuova versione contrattuale e un piano di migrazione dei dati.
- [Fissare la versione del framework](/it/guide/connection/versions/) per identificare la distribuzione esatta. Durante un aggiornamento, esegui i casi di prova di riferimento prima di attivare il nuovo risultato.
