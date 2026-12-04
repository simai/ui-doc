---
title: "Spostare e inserire blocchi"
description: "Sposta i nodi nell’area di modifica e inserisci i blocchi della libreria usando il mouse, il tocco o la tastiera."
---

# Spostare e inserire blocchi

Per **spostare un nodo**, trascina la maniglia con l’icona `drag_indicator` nella barra degli strumenti. Se manca la maniglia, trascina l’etichetta sul contorno della selezione. Per spostarlo con la tastiera dall’albero della struttura, premi Spazio per afferrarlo, scegli la destinazione con i tasti freccia e premi Invio per rilasciarlo o Esc per annullare. Il livello sovrapposto emette `sf-editor-overlay-move` con il nuovo elemento padre, lo slot e la posizione.

**Costruisci la libreria dei blocchi** con `<sf-sortable mode="copy">`. La scheda rimane nella libreria e l’area di modifica riceve un evento di inserimento con la scheda in `item`. L’applicazione stabilisce se inserire un nodo o un blocco del progetto (un model Recipe). Imposta `accepts="blocks"` nel livello sovrapposto affinché i suoi punti di inserimento accettino le schede.

L’esempio mostra come l’applicazione gestisce gli spostamenti e gli inserimenti.

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item è una scheda della libreria
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

L’applicazione fornisce `applyAndSave`. Usa `setDropFilter` per nascondere le destinazioni vietate dall’applicazione, per esempio l’intestazione di un modello condiviso. La decisione finale spetta all’applicazione, che valida il Document e lo salva con la revisione prevista.
