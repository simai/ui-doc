---
title: "Snapshot e cache"
description: "Ogni build legge uno snapshot di input coerente e restituisce le dipendenze che il prodotto necessita per la cache."
---

# Snapshot e cache

Ogni compilazione inizia con uno snapshot di ingresso. Ritorna una lista di dipendenze che il prodotto può utilizzare per mantenere la cache.

## Snapshot degli input

Prima della generazione il prodotto verifica i permessi e fornisce uno **snapshot degli input** (`simai.composition.inputs`). Ogni voce contiene il tipo di input, il valore, l’impronta e i dati di provenienza, ossia l’ambito del sito, il proprietario, il nome e la revisione.

Il framework controlla il tipo, lo schema, l’ambito e la provenienza e ricalcola l’impronta. Se le impronte coincidono, il valore è arrivato intatto. **Spetta al prodotto verificare l’autenticità della fonte e autorizzare l’accesso.**

Le regole seguenti mantengono coerente lo snapshot.

- Lo snapshot rimane fissata per l'intera compilazione, in modo che una pagina non possa miscelare un vecchio modello con contenuti più recenti.
- Ogni input viene letto una volta. I riferimenti successivi riutilizzano lo stesso valore.
- **La negazione di accesso produce un errore `access_denied`.** Un valore predefinito può riempire un input mancante, ma non può mascherare una negazione di accesso o una fonte corrotta.

Il framework ottiene l'ambito del sito (`scope`) dal contesto affidabile del prodotto. Recipe non può impostarlo.

## Lista e cache delle dipendenze

Accanto alla Document, la compilazione restituisce una **dependence list** (`simai.composition.dependencies`) per il cache. Registra solo ciò che ha contribuito al risultato:

- Modelli e frammenti letti, con le loro revisioni e impronte.
- Ingressi utilizzati, compreso se ogni valore è stato fornito o preso da un default.
- L’impronta del Document risolto.
- Le impronte di esecuzione del contratto, del registro dei tipi e del renderer.

Per un articolo con intestazione compatta, il risultato dipende dal modello dell’articolo, dal frammento `header.compact`, dall’impostazione `headerMode` e dal testo. L’elenco esclude `header.expanded`, quindi la modifica di quel frammento non influisce sulla pagina. Se la generazione incontra più volte lo stesso input, riusa il valore già letto.

Ecco una parte dell'elenco delle dipendenze per l'intestazione compatta:

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

I risultati previsti nella [file JSON di prova](/it/demos/guide/composition-recipe/header-switch.json) includono l'elenco completo e le sue impronte.

Quando un default fornisce un input mancante, l'elenco delle dipendenze identifica ancora la fonte mancante ****. Questo consente al prodotto di rilevare quando quella fonte diventa disponibile.

Includi l’impronta del Document e le impronte di esecuzione nella chiave della cache del prodotto. Il framework segnala le dipendenze. Il prodotto decide dove conservare i risultati, per quanto tempo e quando attivarli.
