---
title: "Come funziona la generazione"
description: "La procedura di generazione risolve un Recipe e uno snapshot dei dati in un Document. Il renderer trasforma quindi il Document in HTML."
---

# Come funziona la generazione

La procedura di generazione risolve un Recipe e uno snapshot dei dati in un Document. Il renderer trasforma quindi il Document in HTML. L’esito di ciascun passaggio determina se è possibile procedere alla pubblicazione.

## Dal Recipe all’HTML

La generazione segue sempre la stessa sequenza.

```text
Recipe + snapshot delle impostazioni e dei contenuti
              ↓ SF.Composition.resolveRecipe()
     Document + elenco delle dipendenze
              ↓ SF.Composition.render()
        HTML + risorse + informazioni per l’idratazione
```

1. **Risoluzione del Recipe.** Il framework legge il Recipe, riceve dal prodotto le impostazioni e i contenuti consentiti ed espande soltanto i modelli e le varianti selezionati.
2. **Validazione e normalizzazione.** Il framework valida l’albero risultante come Document, lo converte in forma canonica e ne calcola l’impronta.
3. **Rendering.** Per ciascun tipo, una funzione di rendering genera il markup corrispondente. Il rendering converte il Document in HTML ed elenca le risorse necessarie.

## Generazione atomica

Un errore in qualsiasi passaggio interrompe l’intera generazione. Il campo `document` e l’elenco delle dipendenze valgono entrambi `null`. La diagnostica spiega la causa e non viene prodotto alcun Document parziale da pubblicare. Bastano, per esempio, un accesso negato al testo, una revisione del modello diversa da quella prevista, un riferimento circolare o il superamento di un limite.

Le stesse regole si applicano all’anteprima, alla pubblicazione e alla rigenerazione dopo una modifica al modello o al contenuto. Puoi quindi risalire dal risultato ai dati di origine. La pagina diventa attiva solo quando è completa.

## Il renderer usa i dati già risolti

Una volta creato il Document, il renderer **usa le varianti e i dati che contiene già**. Il risultato è riproducibile. Lo stesso Document produce lo stesso HTML sul server e nel browser.

## Quando il prodotto genera il Recipe

Un prodotto può generare autonomamente un Recipe. Un generatore di siti statici, per esempio, legge il Markdown e le impostazioni ereditate da sito, sezione e pagina, genera un Recipe e lo passa al framework. I renderer del prodotto trasformano il Document risultante in HTML statico.

```text
Markdown + impostazioni del sito
             ↓ adattatore del prodotto
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ renderer del prodotto
       HTML statico
```

Il prodotto legge i file sorgente e risolve le impostazioni ereditate. Lo standard comune definisce come costruire e validare l’albero. Il rapporto della pagina contiene le impronte del Recipe e del Document, così da poter risalire dal risultato alle origini.

Sul server il prodotto può usare il modulo di composizione direttamente dalla distribuzione `ui`. I moduli ESM si trovano insieme a Core in `distr/core/js/composition/`. Nel browser, `SF.Composition` è disponibile appena termina l’esecuzione di Core (`core.min.js` o la versione leggibile `core.js`), già prima degli eventi [Eventi di caricamento](/it/guide/connection/loader/#eventi-del-loader).

Sul server o durante la generazione in Node.js, importa il modulo dalla distribuzione. Le esportazioni con nome di `index.mjs` corrispondono ai membri di `SF.Composition`, tra cui `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS` e `compositionTypeFromSmartManifest`. L’esportazione predefinita è l’oggetto `Composition`.

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// Il tipo del componente smart proviene dal suo manifest nella stessa distribuzione.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // documento simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

Se il Document contiene un nodo di tipo componente smart, includi Core e Loader nella pagina generata. Il renderer produce il tag del componente e Loader carica il componente. Vedi [Componenti smart in un layout](/it/guide/layouts/building/smart-component/).

Il modulo richiede soltanto le variabili globali `crypto.subtle`, `TextEncoder` e `URL`, tutte disponibili a partire da Node.js 20. Il modulo è indipendente dagli oggetti del browser, come `window` e `document`. Il framework esegue le verifiche su Node.js 20. I browser espongono `crypto.subtle` solo in un contesto sicuro (HTTPS o `localhost`). In sua assenza, `render()` genera l’errore `composition_crypto_unavailable`.

## Vedi anche

- [Modelli, inserti e varianti](/it/guide/layouts/building/recipe-templates-and-variants/) illustra come espandere un Recipe.
- [Contenuti e dati](/it/guide/layouts/content-and-data/) descrive gli input, gli snapshot e l’elenco delle dipendenze.
- [API di generazione e rendering](/it/guide/layouts/reference/api/) illustra le operazioni, gli argomenti e i risultati.
