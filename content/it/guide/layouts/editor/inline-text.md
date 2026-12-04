---
title: "Modifica del testo sul posto"
description: "Modifica titoli e paragrafi direttamente nella pagina."
---

# Modifica del testo sul posto

Gli autori possono modificare titoli e paragrafi direttamente sulla pagina. L’editor integrato usa lo stesso [modello di testo strutturato](/it/guide/layouts/content-and-data/structured-text/) del Document. **Restituisce un array `content`** che l’applicazione può salvare direttamente nel nodo.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // modello dell’applicazione
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Paragrafo'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

Per caricare l'editor:

- Includi `<sf-editor-inline>` nella pagina dell’editor. Loader usa questo tag per caricare il codice necessario alle modifiche.
- Prima di chiamare `startInlineEdit`, attendi il caricamento del componente. Se la chiamata avviene troppo presto, viene generato l’errore `inline_editor_not_loaded`.

L'editor supporta queste azioni:

- Premi Ctrl+B per il grassetto, Ctrl+I per il corsivo o Ctrl+E per il codice. Ctrl+K aggiunge un collegamento controllandone l’URL. Su macOS usa Cmd al posto di Ctrl.
- Ciascun [componente in linea](/it/guide/layouts/content-and-data/structured-text/#componenti-in-linea) (`badge`, `kbd`, `icon` o `button`) occupa una sola posizione del cursore. I tasti freccia lo scavalcano, Backspace e Canc lo eliminano per intero e le operazioni di copia e incolla lo preservano.
- L'editor restituisce le voci sconosciute invariate.
- L’editor in linea conserva una cronologia separata per annullare le modifiche.
- Premi Invio o sposta il focus per salvare. Premi Esc per annullare la modifica e ripristinare il markup originale.
- Quando incolli testo da Word o da una pagina web, l’editor conserva solo la formattazione supportata e i collegamenti sicuri.

Dopo il salvataggio o l’annullamento, l’area di modifica torna a mostrare l’HTML generato dall’applicazione.
