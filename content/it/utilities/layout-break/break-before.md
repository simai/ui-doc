---
title: "Interruzione prima di un elemento"
description: "Stabilisci se un elemento deve iniziare su una nuova colonna o pagina."
---

# Interruzione prima di un elemento

Le classi `break-before-*` impostano `break-before` per consentire, evitare o forzare un’interruzione di colonna o di pagina prima di un elemento. Usale in un blocco a più colonne ([`layout-col-*`](/it/utilities/layout-break/column/)) o in stampa quando una sezione deve iniziare su una nuova colonna o pagina.

## Esempio

### Interruzione di colonna

A sinistra le colonne si riempiono automaticamente. A destra l’elemento 2 ha `break-before-column`, quindi apre la seconda colonna, seguito dagli altri elementi.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:break-before-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Colonne

`break-before-column` fa iniziare l’elemento in una nuova colonna anche se nella precedente rimane spazio.

```html
<div class="layout-col-2">
  <section>Prima parte</section>
  <section class="break-before-column">La seconda parte inizia in una nuova colonna</section>
</div>
```

### Stampa

`break-before-page` fa iniziare l’elemento su una nuova pagina. In stampa fronte-retro, `break-before-left` e `break-before-right` fanno avanzare di una o due pagine affinché l’elemento inizi rispettivamente su una pagina sinistra o destra. `break-before-all` interrompe tutti i contesti annidati, compresi colonna e pagina. Controlla il risultato nell’anteprima di stampa.

```html
<section>Capitolo 1</section>
<section class="break-before-page">Il capitolo 2 inizia su una nuova pagina</section>
```

### Evitare un’interruzione

`break-before-avoid` chiede al browser di evitare interruzioni sia di colonna sia di pagina prima dell’elemento, per esempio prima della didascalia di una figura. `break-before-avoid-page` evita solo le interruzioni di pagina. `break-before-auto` lascia decidere al browser.

```html
<figure>
  <img src="chart.png" alt="Grafico">
  <figcaption class="break-before-avoid">Didascalia della tabella</figcaption>
</figure>
```

## Limiti

- Queste classi si applicano solo all’interno di un blocco a più colonne o in stampa. Non creano interruzioni nei contenitori flex o grid.
- Se l’elemento non entra nello spazio disponibile, il browser può comunque inserire un’interruzione. Nei layout a colonne il supporto dei browser per `avoid` è parziale.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Interruzione dopo un elemento](/it/utilities/layout-break/break-after/)
- [Interruzione interna a un elemento](/it/utilities/layout-break/break-inside/)
- [Colonne](/it/utilities/layout-break/column/)
- [Visualizzazione nella stampa](/it/utilities/print/display-print/)
