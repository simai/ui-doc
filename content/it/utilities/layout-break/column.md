---
title: "Colonne"
description: "Distribuisci il contenuto di un blocco sul numero di colonne specificato, come nel testo di un giornale."
---

# Colonne

Le classi `layout-col-*` impostano `column-count` e fanno scorrere il contenuto da una colonna alla successiva come nel testo di un giornale. Usale per testo lungo, elenchi o schede di altezze diverse. Per disporre le celle per righe usa [griglia](/it/utilities/grid/grid-template-columns/).

## Esempio

### Numero di colonne

Sei elementi identici sono disposti su due, tre o quattro colonne. Il browser bilancia le altezze delle colonne.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Larghezza del viewport

Un prefisso di breakpoint applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: il testo passa da una colonna sugli schermi stretti a due da `md` in poi e a tre da `xl` in poi.

:::example {id="utilities/layout-break/column-responsive" label="Numero di colonne in base alla larghezza del viewport"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

Per i nomi precedenti delle classi e i relativi sostituti, vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:layout-col-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Colonne e spaziatura

Imposta la distanza fra le colonne con [`col-gap-*`](/it/utilities/layout-break/column-gap/). Controlla le interruzioni con [`break-before-*`](/it/utilities/layout-break/break-before/), [`break-after-*`](/it/utilities/layout-break/break-after/) e [`break-inside-*`](/it/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Scheda 1</article>
  <article class="break-inside-avoid">Scheda 2</article>
</div>
```

### Ripristinare il numero di colonne

`layout-col-1` ripristina una sola colonna. Puoi abbinarla a un prefisso per sostituire la classe usata sugli schermi più stretti.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- paragrafi -->
</div>
```

## Limiti

- `layout-col-auto` imposta `column-count: auto`. In assenza di una larghezza di colonna (`column-width`, per cui non esiste un’utilità) il browser mantiene il contenuto su una sola colonna.
- La lettura procede dall’alto verso il basso lungo ogni colonna prima di passare alla successiva. Usa una griglia per le schede da leggere per righe.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Spaziatura tra le colonne](/it/utilities/layout-break/column-gap/)
- [Interruzione interna a un elemento](/it/utilities/layout-break/break-inside/)
- [Colonne di modelli di griglia](/it/utilities/grid/grid-template-columns/)
