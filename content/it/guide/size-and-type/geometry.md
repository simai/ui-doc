---
title: "Geometria: regole e verifiche"
description: "Come misurare i componenti nel browser per verificarne dimensioni, spaziature interne e allineamento con gli elementi vicini."
---

# Geometria: regole e verifiche

Lo standard geometrico definisce dimensioni e allineamenti misurabili. Questa pagina spiega le regole, come verificarle e come si collegano alle scale del framework.

## Geometria: regole e verifiche

Lo standard riunisce i requisiti della sezione e li verifica con misurazioni nel browser. Serve a individuare quelle piccole differenze di dimensione o allineamento che rendono disomogenea un’interfaccia.

### Perché misurare la geometria?

Un’immagine più piccola di 2 px rispetto alla vicina o un’etichetta fuori asse di 3 px possono sembrare fuori posto senza che la causa sia evidente. Ogni volta che modifichi un componente, applica le regole geometriche e verificane l’effetto.

I requisiti sono quattro:

1. **Usa una sola scala.** Il livello scelto stabilisce le dimensioni delle [parti del componente](/it/guide/size-and-type/size-ladder/#dimensioni-delle-parti-del-componente).
2. **Tieni conto del bordo nella spaziatura interna.** La spaziatura interna verticale vale (H − L) / 2 meno lo spessore del bordo. Vedi [Spaziatura interna e assi comuni dei controlli](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli).
3. **Allinea le parti correlate su assi comuni.** Confronta un campo con il suo elenco, un’etichetta con il suo controllo o una riga con la sua intestazione. Vedi [Spaziatura interna e assi comuni dei controlli](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli).
4. **Misura il risultato nel browser.**

### Misurare il risultato nel browser

Anche con una regola CSS corretta, un altro stile, un carattere o un bordo può modificare il risultato. Servono entrambe le verifiche:

- Un **test di contratto** verifica la regola che determina la geometria.
- Una **misurazione nel browser** apre una pagina di prova e misura gli elementi per ogni combinazione di tipo, dimensione e aspetto, **sia alla larghezza desktop sia a quella mobile**, con tolleranza zero. Prima di misurare, attendi il caricamento dei caratteri e la fine delle transizioni.

Confronta un campo a discesa con il suo elenco, diversi tipi di campo nella stessa colonna, pulsanti e tag accanto a un campo, quindi caselle di controllo, pulsanti di opzione e interruttori accanto a un campo. Verifica anche schede, paginazione, righe di elenco e voci di menu.

- La modifica di un componente è completa quando le dimensioni corrispondono alla scala e le parti correlate risultano allineate.

### Calcoli indipendenti dalla notazione dei valori

Se una formula usa una variabile fornita dal progetto, deve accettare tutte le rappresentazioni consentite. Sottrarre uno `0` senza unità da una lunghezza rende invalida l’intera espressione `calc()`. Il browser scarta quindi la dichiarazione.

- Esprimi una lunghezza nulla come `calc(var(--sf-px) * 0)`.
- Se una variabile ammette uno `0` senza unità, registrala come lunghezza con `@property` e `syntax: '<length>'`.

### Quando modifichi un componente

1. Elenca le parti per ciascuna dimensione e confronta le loro misure con la scala.
2. Verifica che la spaziatura interna verticale tenga conto del bordo e che l’altezza complessiva sia `H`.
3. Individua le coppie correlate, come campo ed elenco, etichetta e controllo, pulsante e pannello. Misurane gli assi comuni alle larghezze desktop e mobile.
4. Copri la regola con un test di contratto e aggiungi o estendi la misurazione nel browser.

### Vedi anche

- [Scala dimensionale](/it/guide/size-and-type/size-ladder/): livelli di dimensione dei componenti.
- [Spaziatura interna e assi comuni dei controlli](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli): allineamento all’interno dei controlli e tra controlli vicini.
- [Regole verificate](#regole-verificate): test che coprono questi requisiti.

## Come si collegano le misure

I valori di questa sezione dipendono gli uni dagli altri. Conoscerne le relazioni permette di prevedere quali elementi cambieranno modificando un valore.

Si parte da una primitiva in rem. Un livello adattivo determina corpo e altezza di riga, spaziatura o raggio. Dall’altezza di riga dipendono l’altezza dei controlli e le dimensioni delle loro parti. La spaziatura interna e il raggio dei blocchi determinano insieme la regola di annidamento:

```text
primitiva (rem)
  └─ livello adattivo della scala (mobile / desktop)
       ├─ corpo e altezza di riga → ruoli tipografici
       │     └─ altezza di riga S → altezza del controllo S → dimensioni delle parti
       ├─ spaziatura → ruoli di spaziatura del flusso
       │     └─ spaziatura interna del blocco N ─┐
       └─ raggio N ──────────────────────────────┴→ regola di annidamento
```

In pratica:

- Se modifichi il corpo del testo al livello `1`, cambiano insieme le altezze dei controlli, le icone e le spaziature interne corrispondenti, mantenendo l’allineamento.
- Una modifica alla scala delle spaziature si riflette sul flusso del testo e sui blocchi annidati.
- Una modifica al ruolo del focus, del bordo o del raggio raggiunge tutti i componenti che lo usano.

### Regole verificate

| Regola | Verifica nei sorgenti del framework |
|:---|:---|
| Contratto delle dimensioni verticali e variabili generate | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Ruoli tipografici e titoli in Core e nelle classi di utilità | `typography-54-contract` |
| Le etichette mantengono la propria dimensione quando la finestra si allarga | `label-role` |
| Le spaziature del flusso corrispondono alla documentazione | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Tre dimensioni dei campi | `field-sizes` |
| Due scale per le icone | `icon-size-rule` |
| Uso dei ruoli distinti per i raggi | `radius-roles` |
| Ruoli dei bordi e contrasto del contorno dei controlli | `border-roles`, `control-boundary` (contratto e browser) |
| L’elevazione associa una superficie a un’ombra | `elevation-shadow` |
| Indicatore di focus e relativo contrasto | `focus-ring-mechanism`, `focus-ring-contrast` (browser) |
| Lati logici | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Lingua della pagina | `page-language` (contratto e browser) |
| La geometria rispetta la scala | Misurazioni `*-composition` nel browser |

### Vedi anche

- [Contratto per le dimensioni verticali](/it/guide/size-and-type/adaptive-sizing/#contratto-delle-dimensioni-verticali): origine delle misure verticali.
- [Geometria: regole e verifiche](#geometria-regole-e-verifiche): requisiti geometrici.
- [Ciclo di vita delle modifiche e compatibilità](/it/guide/connection/change-lifecycle/): compatibilità dei nomi fra aggiornamenti.
