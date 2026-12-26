---
title: "Editor di contenuti"
description: "L’editor a blocchi sf-editor del set editor sostituisce sf-editor-content del pacchetto pro. Come aprire un documento esistente."
---

# Editor di contenuti

Nel pacchetto `pro`, `<sf-editor-content>` permetteva di modificare una pagina SIMAI come un unico flusso di testo. Il 3 novembre 2026 SIMAI ha scelto come successore l’[editor di pagine](/it/sets/editor/editor/) `<sf-editor>`, distribuito nel [set `editor`](/it/sets/editor/). Questo editor a blocchi gestisce sia il layout sia il testo. Apre direttamente i Composition Document esistenti con profilo `structured-content`. Per migrare basta cambiare il tag:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // lo stesso documento con profilo structured-content
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Come prima, il salvataggio spetta all’applicazione. Dopo ogni modifica l’elemento emette l’evento `change` con il documento aggiornato da salvare.

I progetti vincolati a una versione specifica possono continuare a usare `<sf-editor-content>` fino al 1° marzo 2027 nel solo pacchetto `pro` (vedi [Pro](/it/pro/)). Gli esempi di questo sito caricano i componenti dai set, quindi l’editor precedente non dispone di una dimostrazione interattiva.

## Vedi anche

- [Editor di pagine](/it/sets/editor/editor/) — esempio e riferimento per `<sf-editor>`.
- [Blocchi personalizzati](/it/sets/editor/blocks/) — blocchi forniti dall’applicazione nel catalogo dell’editor.
