---
title: "Input e fonti dei dati"
description: "Un Recipe dichiara gli input e i collegamenti alle fonti. Il prodotto recupera i dati dal proprio database o da un’API."
---

# Input e fonti dei dati

Un Recipe dichiara gli ingressi di cui ha bisogno. Nel Document risolto, un nodo può mantenere un legame che identifica da dove provengono i suoi dati.

## Input del Recipe

Un Recipe **dichiara** input e lascia il database e l'accesso API al prodotto. Ci sono tre tipi di input:

- `parameter` è un valore semplice senza sorgente esterna.
- `setting` è un’impostazione del sito, della sezione o della pagina.
- `content` fornisce contenuto.

Ogni input dichiara uno schema di valore. Impostazioni e contenuto dichiarano anche `expectedOrigin` con il proprietario atteso, nome e, se necessario, revisione.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

Il valore predefinito di un input deve essere un valore letterale.

Usa gli input per testi, schede o impostazioni provenienti da un database, dall’API del progetto o da un CMS. Il progetto verifica gli accessi e passa al framework uno [snapshot degli input](/it/guide/layouts/content-and-data/snapshots-and-cache/#snapshot-degli-input) attendibile. Token, SQL, URL privati e query devono restare fuori dal Recipe.

## Collegamenti alle fonti dei dati

Un nodo che riceve contenuti esterni conserva un **collegamento alla fonte** in `bindings`. Nel Recipe scrivi la forma abbreviata `{input, target}`. Nel Document risolto il collegamento viene espanso in una registrazione completa della provenienza.

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

Il collegamento identifica l’insieme di dati dietro al nodo, indicando `owner`, il nome (`ref`), il campo del nodo (`target`) e la revisione. Il collegamento non carica dati né concede l’accesso. La funzione `normalize()` raccoglie i collegamenti del Document nell’elenco delle dipendenze.

Il progetto fornisce il valore solo dopo aver controllato l’accesso. Il framework ne verifica l’ambito, la provenienza, la revisione e l’impronta. Se l’accesso viene negato, la generazione si interrompe senza produrre un Document parziale.
