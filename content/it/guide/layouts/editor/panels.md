---
title: "Pannelli e campi delle proprietà"
description: "Tieni la libreria dei blocchi e le proprietà del nodo selezionato in pannelli ancorati a lato dell’area di modifica."
---

# Pannelli e campi delle proprietà

Usa pannelli laterali ancorati per la libreria dei blocchi e per i campi delle proprietà del nodo selezionato.

## Pannelli laterali

Per tenere visibili la libreria e le proprietà accanto all’area di modifica, imposta `docked` su `<sf-drawer>`. Il pannello diventa un’area della pagina, senza oscurare lo sfondo né limitare il focus. Un contenitore contrassegnato con `data-sf-drawer-dock-host` riceve una spaziatura interna pari alla larghezza dei pannelli aperti.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Blocchi">
  <sf-sortable group="blocks" mode="copy" label="Libreria dei blocchi">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Proprietà">…</sf-drawer>
```

I pannelli ancorati si comportano nel modo seguente.

- È possibile aprire contemporaneamente il pannello sinistro e quello destro. La spaziatura interna viene calcolata separatamente per ciascun lato.
- Sugli schermi stretti il pannello si sovrappone alla pagina, così l’area di modifica conserva la propria larghezza.
- Se l’editor in linea o un’operazione di trascinamento ha già gestito il tasto Esc, il pannello rimane aperto.
- Usa `--sf-drawer-dock-block-start` per indicare l’altezza dell’intestazione dell’editor sopra i pannelli.

I pannelli ancorati sono adatti alle aree di lavoro in cui gli autori passano di frequente dalla pagina alle impostazioni. Per una conferma rapida o un’impostazione dopo la quale l’utente deve tornare alla pagina, usa `<sf-modal>` o un pannello laterale modale. Vedi [riferimento dei pannelli laterali](/it/smart/overlays/drawer/).

## Campi delle proprietà del nodo

Il pannello delle proprietà può generare i campi da un **manifest dell’editor** (`simai.composition.editor-manifest`) per il tipo di nodo. Il manifest specifica quali campi sono modificabili, dove ciascun campo scrive il valore (`props`, `data` o `presentation`), il tipo, i limiti, le opzioni, il valore predefinito e le chiavi delle etichette.

I tipi di campo supportati sono `choice` (selezione da un elenco), `integer`, `text` (stringa) e `toggle` (interruttore). Per esempio, una sezione offre i valori predefiniti `surface` e `contrast`, un layout a colonne accetta da 1 a 12 colonne e un titolo ammette livelli da 1 a 6.

Il manifest dell’editor lascia invariati Recipe e Document. Le indicazioni sui permessi sono nomi che il prodotto cerca nel proprio registro. Il prodotto decide le autorizzazioni e gestisce traduzioni, bozze, salvataggio e pubblicazione. Per un modulo utilizzabile senza JavaScript, usa `renderFieldFallback` per generare i campi sul server e `parseFieldSubmission` per analizzare i valori inviati.
