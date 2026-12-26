---
title: "Interruzione dopo un elemento"
description: "Stabilisci se iniziare una nuova colonna o pagina dopo un elemento."
---

# Interruzione dopo un elemento

Le classi `break-after-*` impostano `break-after` per consentire, evitare o forzare un’interruzione di colonna o di pagina subito dopo un elemento. Usale in un blocco a più colonne ([`layout-col-*`](/it/utilities/layout-break/column/)) o in stampa quando una sezione deve concludere la colonna o la pagina.

## Esempio

### Interruzione di colonna

A sinistra le colonne si riempiono automaticamente. A destra l’elemento 2 ha `break-after-column`, quindi l’elemento 3 apre la seconda colonna.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:break-after-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Colonne

`break-after-column` termina la colonna dopo l’elemento. L’elemento successivo inizia una nuova colonna anche quando in quella corrente rimane spazio.

```html
<div class="layout-col-2">
  <section class="break-after-column">Prima parte</section>
  <section>La seconda parte inizia in una nuova colonna</section>
</div>
```

### Stampa

`break-after-page` inizia una nuova pagina dopo l’elemento. In stampa fronte-retro, `break-after-left` e `break-after-right` fanno avanzare di una o due pagine affinché la pagina successiva sia rispettivamente sinistra o destra. `break-after-all` interrompe contemporaneamente tutti i contesti annidati, compresi colonna e pagina. Controlla il risultato nell’anteprima di stampa.

```html
<section class="break-after-page">Capitolo 1</section>
<section>Il capitolo 2 inizia su una nuova pagina</section>
```

### Evitare un’interruzione

`break-after-avoid` chiede al browser di evitare interruzioni sia di colonna sia di pagina dopo l’elemento. Usalo dopo un titolo per tenerlo insieme al suo testo. `break-after-avoid-page` evita solo le interruzioni di pagina. `break-after-auto` lascia decidere al browser.

```html
<h2 class="break-after-avoid">Titolo della sezione</h2>
<p>Primo paragrafo della sezione</p>
```

## Limiti

- Queste classi si applicano solo all’interno di un blocco a più colonne o in stampa. Non creano interruzioni nei contenitori flex o grid.
- Se l’elemento non entra nello spazio disponibile, il browser può comunque inserire un’interruzione. Nei layout a colonne il supporto dei browser per `avoid` è parziale.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Interruzione prima di un elemento](/it/utilities/layout-break/break-before/)
- [Interruzione interna a un elemento](/it/utilities/layout-break/break-inside/)
- [Colonne](/it/utilities/layout-break/column/)
- [Visualizzazione nella stampa](/it/utilities/print/display-print/)
