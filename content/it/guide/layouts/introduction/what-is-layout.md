---
title: "Che cos’è un layout?"
description: "Un layout descrive la struttura di una pagina indipendentemente dall’HTML."
---

# Che cos’è un layout?

Un layout descrive la struttura di una pagina indipendentemente dall’HTML. Il server, il browser, l’editor e gli strumenti di IA possono leggere e validare la stessa descrizione.

## Definizione

Un **layout** descrive in JSON le parti di una pagina, il loro ordine e la loro gerarchia. Il risultato della risoluzione è un `simai.composition.document` con `"schema_version": 1`. Il framework accetta anche il vecchio identificatore `simai.composition.document.v1`, usato, per esempio, nei documenti generati dal formato Recipe precedente. Vedi [Nome e versione](/it/guide/standards/map/#nomi-e-versioni). Il documento contiene i tipi degli elementi, le impostazioni e i contenuti. Il framework lo valida e genera HTML sicuro.

**Lo stesso documento rappresenta ovunque la stessa pagina.** Il server, il browser, l’editor, il generatore di documentazione e gli strumenti di IA seguono le stesse regole. In Node.js, nel browser e durante la validazione in PHP, ogni documento produce la stessa forma normalizzata e la stessa impronta SHA-256. Puoi salvare il risultato in cache, confrontarlo e riprodurlo.

## A cosa serve un layout

- **Generare il markup dalla struttura.** La struttura della pagina si conserva come dato sorgente. L’HTML viene generato al termine della compilazione.
- **Creare pagine in un CMS.** L’editor permette di riordinare le sezioni e modificare direttamente il testo.
- **Offrire più varianti della stessa pagina.** Un’impostazione del sito può selezionare un’intestazione compatta o estesa. Il generatore espande solo il ramo selezionato.
- **Validare la pagina prima di visualizzarla.** La validazione rileva tipi sconosciuti, slot non validi, collegamenti non sicuri e superamenti dei limiti di dimensione prima che la pagina raggiunga il visitatore.
- **Generare e validare con l’IA.** Lo schema dichiara tutti i campi ammessi e rifiuta quelli inventati.

## Esempio di catalogo

La pagina di un catalogo può contenere una sezione con un titolo, un paragrafo introduttivo e due colonne per i filtri e i prodotti. Il JSON specifica cosa visualizzare. Il framework lo valida e genera l’HTML. Il progetto carica i prodotti e stabilisce a quali può accedere il visitatore.

:::internal_preview {size="tall" title="Catalogo generato da un layout JSON"}
[Apri la dimostrazione](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.it.json" lang="json" title="Documento del catalogo"}
:::

## Cosa rimane fuori dal layout

Il layout specifica **cosa visualizzare**. Restano esclusi i seguenti elementi.

- HTML, JavaScript, PHP, SQL, query ed espressioni.
- Classi CSS arbitrarie. Sono ammesse soltanto le opzioni di presentazione registrate.
- Segreti, tra cui password, token, cookie e intestazioni di autorizzazione.
- Decisioni sul controllo degli accessi e regole di business.

In qualsiasi punto del documento, la validazione rifiuta chiavi come `html`, `script`, `class`, `query`, `sql`, `token` e `password` con il codice `executable_or_secret_field_forbidden`.

## Quando usare un layout

Per una pagina statica puoi scrivere direttamente l’HTML con [utilità](/it/guide/utilities/what-is/) e [componenti](/it/guide/components/what-is/). Un layout è utile quando devi conservare la struttura separatamente, scambiarla tra sistemi, assemblare la pagina in base alle impostazioni, modificarla visivamente o generarla con l’IA.

## Il significato di «layout» nel framework

In [Utilità di layout](/it/guide/utilities/layout/), il layout indica il posizionamento CSS tramite utilità come `grid` e `flex`. In questa parte della guida, invece, il layout è un documento di composizione che descrive l’albero della pagina. Le utilità di layout dispongono gli elementi nell’HTML risultante.

## Vedi anche

- [Recipe, Document e HTML](/it/guide/layouts/introduction/recipe-document-html/) descrive le tre rappresentazioni di una pagina.
- [Utilità di layout](/it/guide/utilities/layout/) illustra la disposizione degli elementi con CSS.
- [Che cos'è un componente?](/it/guide/components/what-is/) presenta i componenti.
