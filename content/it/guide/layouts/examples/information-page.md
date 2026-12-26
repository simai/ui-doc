---
title: "Pagina informativa"
description: "Crea un Document minimo con una pagina, una sezione, un titolo e un paragrafo."
---

# Pagina informativa

Un Document minimo contiene una pagina con una sola sezione, che a sua volta contiene un titolo e un paragrafo. L’albero è `layout.page → layout.section → content.heading, content.paragraph`. Non servono dati esterni.

Usa questa struttura per una pagina «Chi siamo», per le condizioni del servizio o per una breve spiegazione. Parti dall’esempio, aggiungi una sezione alla volta e valida il Document dopo ogni aggiunta.

## Provalo nel browser

Seleziona la pagina informativa nell’elenco degli esempi. Dopo la validazione, lo strumento di ispezione mostra l’impronta Document e l’anteprima HTML. Modifica il titolo dell’azienda nel JSON sopra l’anteprima e ripeti la validazione per vedere il risultato. Espandi l’HTML generato sotto l’anteprima per esaminare il markup.

:::internal_preview {size="tall" title="Strumento interattivo di ispezione dei layout"}
[Apri la dimostrazione](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.js" lang="javascript" title="index.js"}
:::
