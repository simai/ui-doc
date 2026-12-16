---
title: "Diagnostica"
description: "Ogni errore indica un codice, il percorso del valore e un messaggio. Gli errori di compilazione di una Recipe includono anche la catena dei riferimenti ai modelli."
---

# Diagnostica

Ogni errore riporta un **codice**, il **percorso** del valore interessato e un messaggio che descrive il problema. Quando si compila una Recipe, l’errore include anche la **catena dei riferimenti** ai modelli.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Gli errori di validazione del Document hanno la forma `{code, path, message}`. Il percorso parte dalla radice del documento:

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

Il codice è stabile e consente di gestire l’errore da programma. L’editor può usare il percorso per evidenziare il campo.

Per presentare gli errori:

- Mostra la diagnostica accanto al JSON sorgente.
- Blocca la pubblicazione in presenza di un errore.
- Conserva i dettagli e il percorso esatto. Un generico «documento non valido» non aiuta chi sviluppa o uno strumento di IA a individuare il valore da correggere.

Gli errori si suddividono in tre gruppi:

- **Compilazione della Recipe:** JSON non valido, campo o parametro sconosciuto, input o sorgente mancante, riferimento circolare, revisione, provenienza o impronta discordanti, accesso negato, errore della sorgente o limite superato.
- **Validazione del Document:** tipo, slot o variante sconosciuti, identificatore duplicato, collegamento pericoloso, campo vietato o limite superato.
- **Rendering:** renderer mancante per il tipo indicato (`renderer_unavailable`).

In tutti questi casi il processo si interrompe senza produrre un Document parziale. Se il modello di un articolo rimanda a se stesso, la compilazione restituisce `reference_cycle` con il percorso del riferimento e l’intera catena di chiamate. Se il prodotto nega l’accesso al testo, restituisce `access_denied`.

Il pacchetto normativo contiene l’elenco completo dei codici. Vedi [Dove trovare la specifica](/it/guide/layouts/reference/specification/).
