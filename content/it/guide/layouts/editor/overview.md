---
title: "Come funzionano l’editor e l’area di modifica"
description: "L’editor emette richieste di modifica. L’applicazione aggiorna il proprio Document, lo valida e lo salva."
---

# Come funzionano l’editor e l’area di modifica

L’editor aggiunge i controlli di modifica all’area in cui viene visualizzato il Document.

## Modificare la pagina tramite intenti

L’applicazione conserva il Document che descrive la pagina. L’editor visivo **non conserva una seconda copia della pagina e non ne modifica l’HTML**. Mostra quali nodi l’autore può selezionare, spostare, inserire o modificare. Ogni azione produce un **intento**, ossia un evento che descrive la modifica richiesta.

Ogni modifica segue la stessa sequenza:

1. L’autore interviene nell’area di modifica.
2. L’editor emette un evento che descrive l’intento.
3. L’applicazione applica la modifica richiesta alla propria copia del Document.
4. L'applicazione convalida il risultato con `SF.Composition.validate()` e lo salva usando la revisione prevista.
5. L’applicazione genera nuovamente la pagina.

Se il Document risultante non è valido o il server rifiuta la modifica, la pagina conserva il suo stato precedente e l’autore riceve un messaggio che spiega il problema.

L’editor riunisce [livello sovrapposto all’area di modifica](/it/smart/editor/composition-overlay/) (`<sf-editor-overlay>`), [componente di trascinamento](/it/smart/editor/sortable/) (`<sf-sortable>`), [editor di testo in linea](/it/smart/editor/inline-editor/) (`<sf-editor-inline>`) e [pannelli laterali ancorati](/it/smart/overlays/drawer/) (`<sf-drawer docked>`). Il relativo codice viene caricato solo nella pagina dell’editor. Le altre pagine del sito non devono caricare JavaScript aggiuntivo e l’HTML pubblicato è lo stesso con l’editor aperto o chiuso.

Usa l’editor quando un autore del CMS deve riordinare le sezioni, inserire blocchi dalla libreria o modificare titoli e paragrafi. Per generare una pagina interamente a partire da un Recipe e dalle impostazioni, l’editor è facoltativo.

## Area di modifica e livello sovrapposto

`<sf-editor-overlay for="canvas">` disegna sopra il Document i contorni dei nodi al passaggio del puntatore e alla selezione. Mostra la barra delle azioni sopra il blocco selezionato e un solo punto di inserimento tra i blocchi sotto il puntatore. L’autore può spostare il blocco usando la maniglia della barra o la tastiera. Dopo la modifica del Document, un’animazione accompagna i blocchi nella nuova posizione. Il livello sovrapposto individua i nodi tramite `data-sf-composition-id` e lascia intatta l’area di modifica.

L’applicazione fornisce al livello sovrapposto il Document, le etichette dei nodi e le azioni disponibili. Il livello segnala selezioni, azioni, inserimenti e spostamenti tramite `sf-editor-overlay-select`, `sf-editor-overlay-apply`, `sf-editor-overlay-insert` e `sf-editor-overlay-move`.

Il livello sovrapposto offre un albero della struttura per navigare con la tastiera. Usa le frecce per muoverti tra i nodi, Invio per raggiungere le azioni ed Esc per annullare la selezione. Inserisci il livello sovrapposto prima dell’area di modifica, all’interno della stessa area di scorrimento. Così Tab raggiunge prima l’albero e i contorni e la barra degli strumenti scorrono insieme ai contenuti.

## Esempio

In questo esempio la libreria dei blocchi è un elenco `sf-sortable` in modalità copia. Sopra l’area di modifica si trova `sf-editor-overlay`. Un doppio clic avvia l’editor del testo sul posto. Prima di applicare una modifica alla pagina, l’applicazione la verifica con `SF.Composition.validate()`. Se il Document non è valido, rimane visibile la pagina precedente.

:::internal_preview {size="tall" title="Editor di pagine interattivo"}
[Apri la dimostrazione](/it/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.it.js" lang="javascript" title="index.js"}
:::
