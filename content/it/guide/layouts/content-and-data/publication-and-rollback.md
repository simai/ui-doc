---
title: "Pubblicazione e ripristino"
description: "Pubblica la pagina completa e ripristina un risultato precedente usando snapshot immutabili."
---

# Pubblicazione e ripristino

Il prodotto pubblica pagine. Il framework definisce le regole che impediscono ai visitatori di vedere una costruzione incompleta.

**Snapshot del risultato.** Una volta generata tutta la pagina, il prodotto salva insieme il Document risolto, l’HTML e l’elenco delle dipendenze in uno **snapshot immutabile del risultato**. Un record separato punta allo snapshot attivo.

| Elemento | Contenuto |
|:---|:---|
| Snapshot degli input | Impostazioni e contenuto utilizzati per avviare la compilazione |
| Snapshot del risultato | Document risolto, HTML e dipendenze |
| Record attivo | Riferimento ad un risultato completo da visualizzare |

Applicare queste regole nella pubblicazione:

- **Cambio di snapshot.** Prima del passaggio, verifica che il record attivo corrisponda ancora a quello letto all’inizio della generazione. Se nel frattempo un altro processo ha pubblicato una revisione più recente, interrompi l’operazione senza sovrascriverla. Così un lavoro avviato prima e terminato dopo non sostituisce una versione più recente.
- **Il ripristino crea una nuova revisione.** Attiva uno snapshot completo precedente assegnandogli un **nuovo** numero di revisione. Una richiesta obsoleta non potrà riportare la pagina a uno stato ancora precedente.
- **Una generazione fallita non attiva lo snapshot.** I visitatori continuano a vedere la pagina precedente finché l’accesso è autorizzato. Se viene revocato, interrompi anche la distribuzione dello snapshot precedente.
- **La pagina è l’unità di pubblicazione.** Una coda può aggiornare le pagine progressivamente. Lo standard richiede la pubblicazione atomica di ogni pagina e consente aggiornamenti del sito in più fasi.

## Esempio di cambio di versione e ripristino

Supponiamo che l’articolo pubblicato abbia l’intestazione compatta. Il record attivo indica la revisione `7` e punta allo snapshot con l’intestazione compatta.

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

Il prodotto definisce questo formato di registrazione e sceglie il suo nome `schema`.

1. Il prodotto costruisce l'articolo con l'intestazione espansa e salva un nuovo snapshot.
2. Prima del passaggio verifica che la revisione attiva sia ancora `7`. Se un altro processo ha già pubblicato la revisione `8`, interrompe l’operazione lasciando intatto il record attivo.
3. Dopo un interruttore di successo, la revisione attiva è `8`.
4. Per ripristinare la versione precedente, il prodotto seleziona lo snapshot già verificato e imposta la revisione `9`. Una richiesta precedente, che si aspetta la revisione `7` o `8`, non può così ripristinare uno stato obsoleto.

Per leggere dalla cache usa l’impronta dello snapshot attivo. Quando cambia una dipendenza, genera un nuovo snapshot e conserva il risultato già archiviato.

## Opzioni di implementazione

Due approcci comuni sono:

- Un’applicazione con database conserva più snapshot completi e un record separato per quello attivo. Verifica nuovamente i permessi prima della lettura, del cambio di versione o del ripristino.
- Un sito statico può considerare l’intera build come snapshot attivo. Genera il sito in una directory temporanea, validalo per intero e poi sostituisci la build precedente in un’unica operazione.
