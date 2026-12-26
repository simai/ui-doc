---
title: "Pagina"
description: "Usa layout.page come radice di un documento che descrive una schermata completa o una pagina autonoma."
---

# Pagina

`layout.page` è il tipo di radice usato per la pagina di un documento di interfaccia. Ogni documento ha esattamente una radice. Usa una pagina per una schermata completa o per contenuti autonomi pubblicati a un URL dedicato. Per un frammento inserito in una pagina esistente, usa una sezione o un [blocco](/it/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

Il valore `ui-layout` di `profile` identifica il documento come interfaccia. L’array `default` contiene gli elementi nell’ordine di visualizzazione. Una pagina integrata viene resa come `<main>`. Se la pagina che la ospita contiene già un elemento `<main>`, usa una sezione come radice del documento.

La pagina integrata ha un unico slot, `default`. Un model Recipe può dichiarare punti di inserimento come `header` e `main`. Durante la generazione, il loro contenuto viene inserito nello slot `default` sotto forma di nodi figli ordinari, nell’ordine specificato.
