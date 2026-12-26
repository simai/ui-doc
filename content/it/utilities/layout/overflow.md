---
title: "Contenuto in eccesso"
description: "Decidi se il contenuto che supera i limiti dell’elemento resta visibile, viene tagliato o si può scorrere."
---

# Contenuto in eccesso

Le classi `overflow-*` impostano `overflow` per entrambi gli assi oppure `overflow-x` e `overflow-y` per i singoli assi. Usale per elenchi, tabelle, pannelli e schede con altezza o larghezza limitata quando il contenuto può superare lo spazio disponibile.

## Esempio

### Entrambi gli assi

Tutti gli esempi usano la stessa altezza e il testo. L'etichetta sopra mostra la sua classe.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto e overflow-scroll"}
:::

### Un solo asse

Le classi `-x-` e `-y-` controllano un singolo asse. Questi esempi mostrano una riga larga che scorre orizzontalmente e un elenco che scorre verticalmente.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* e overflow-y-*"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:overflow-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta del valore

- `overflow-visible` è il predefinito. Il contenuto si estende oltre l'elemento e può sovrapporsi ai suoi vicini.
- `overflow-hidden` taglia il contenuto in eccesso senza mostrare barre di scorrimento. Usala per le schede con immagini dagli angoli arrotondati o per tagliare i livelli decorativi.
- `overflow-auto` mostra una barra di scorrimento solo quando il contenuto supera i limiti dell’elemento. È adatta alla maggior parte delle aree scorrevoli.
- `overflow-scroll` prevede sempre le barre di scorrimento, anche se tutto il contenuto è visibile. Riservare il loro spazio stabilizza il layout quando il contenuto cambia. Nei sistemi con barre sovrapposte, come macOS per impostazione predefinita, la barra compare solo durante lo scorrimento.

### Scorrere una tabella larga

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Pannello scorrevole ad altezza fissa

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Attivare lo scorrimento a determinati breakpoint

Un prefisso del viewport applica la classe dalla larghezza indicata in poi:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Limiti

- Se un asse usa un valore diverso da `visible`, il browser calcola `visible` sull’altro asse come `auto`. La combinazione `overflow-x-hidden overflow-y-visible` consente quindi lo scorrimento verticale e taglia il contenuto in eccesso.
- Per tagliare o scorrere il contenuto serve una dimensione limitata. Imposta la larghezza o l’altezza dell’area.
- Se l’area scorrevole non contiene discendenti che possano ricevere il focus, rendila accessibile da tastiera. Aggiungi `tabindex="0"` e un’etichetta accessibile.
- Qualsiasi valore diverso da `overflow-visible` taglia ai bordi dell’elemento le ombre e le parti sporgenti dei discendenti, inclusi tooltip e menu con posizionamento assoluto.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Comportamento dello scorrimento](/it/utilities/overscroll/overscroll-behavior/)
- [Troncazione di testo](/it/utilities/typography/text-overflow/)
- [Proporzioni](/it/utilities/layout/aspect-ratio/)
