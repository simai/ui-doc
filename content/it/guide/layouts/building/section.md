---
title: "Sezione"
description: "Usa layout.section per raggruppare contenuti affini, per esempio un’introduzione, un elenco di vantaggi, i risultati di un catalogo o i recapiti."
---

# Sezione

Usa `layout.section` per elementi con lo stesso argomento o la stessa funzione, per esempio un’introduzione, i vantaggi di un prodotto, i risultati del catalogo o i recapiti. La sezione seguente contiene un titolo e specifica le opzioni di presentazione.

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "Chi siamo"}]}}
  ]}
}
```

Il campo `presentation` accetta solo opzioni dichiarate nel manifest del tipo. Una sezione supporta i preset `surface` e `contrast` e i modificatori `contained` e `spacious`. La validazione rifiuta altri valori. Nel markup il renderer integrato omette queste impostazioni di presentazione. Vedi [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati). Un Document non può specificare classi CSS arbitrarie.

Per impostazione predefinita la sezione ha una spaziatura interna superiore e inferiore e mantiene il testo distante dai bordi della pagina. Il renderer applica le utilità SIMAI Framework secondo i valori predefiniti del tipo, larghezza `normal` e `padding_y: 8`. L’esempio precedente genera questo markup.

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">Chi siamo</h1>
    </div>
  </div>
</section>
```

- `frame` centra il contenitore di pagina e fornisce i suoi margini laterali.
- `content` contiene i blocchi della sezione. Una colonna `flex flex-col` con `gap-y-3` li distanzia uniformemente, con 24 px sui desktop e 16 px sui telefoni. Imposta `gap` per personalizzare la distanza a ogni breakpoint. Con `columns` il contenuto diventa una griglia e la spaziatura dipende da `gap`.
- Un contenitore all'interno della sezione riceve `container-flush` per evitare una seconda serie di margini laterali. Su un telefono, il suo testo ha la stessa larghezza disponibile del testo della sezione.

I valori Document superano questi valori predefiniti. Ad esempio, una sezione con `"props": {"width": "full", "padding_y": 4}` rende `<section class="p-y-4" data-sf-composition-id="intro">` senza le parti `frame` e `content`.

La sezione conserva l’ordine dei nodi figli. Al progetto spettano il caricamento dei dati e le azioni. Nell’esempio [Catalogo prodotti](/it/guide/layouts/examples/catalog/), titolo, introduzione e colonne appartengono alla stessa sezione. Modifica il JSON per vedere subito il risultato.
