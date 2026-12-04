---
title: "Strumento di ispezione dei layout"
description: "Modifica il JSON del layout e controlla l’esito della validazione, l’impronta, l’HTML generato e la diagnostica."
---

# Strumento di ispezione dei layout

Modifica il JSON nello **strumento di ispezione dei layout** per vedere subito il risultato. Lo strumento usa la stessa distribuzione di Core fissata per la documentazione e ne richiama le funzioni di validazione, normalizzazione e rendering. Mostra l’impronta Document, l’HTML generato e la diagnostica con i percorsi dei campi non validi. Un iframe isolato visualizza l’anteprima senza eseguire gli script dell’output. Gli stili essenziali rendono leggibile la struttura. Stili e comportamento per la produzione spettano al progetto.

Prova a cambiare un tipo di nodo in `unknown.type`. L'ispettore segnala un errore con il percorso verso quel campo.

La documentazione di layout include l'ispettore con esempi già fatti. Utilizzare il selettore di esempio per aprire un catalogo, una pagina informativa o un'interfaccia composita.

:::internal_preview {size="tall" title="Strumento interattivo di ispezione dei layout"}
[Apri la dimostrazione](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.js" lang="javascript" title="index.js"}
:::

Usa lo strumento di ispezione per esplorare un esempio, preparare dati di prova, discutere un errore o fornire un compito a uno strumento di IA. Il progetto controlla le autorizzazioni e la pubblicazione.
