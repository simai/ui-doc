---
title: "Interruzione interna a un elemento"
description: "Consenti o impedisci la suddivisione di un elemento tra colonne o pagine."
---

# Interruzione interna a un elemento

Le classi `break-inside-*` impostano `break-inside` per consentire o evitare che un elemento venga suddiviso tra colonne o pagine. Usale per mantenere unite schede, tabelle e figure in un blocco a più colonne ([`layout-col-*`](/it/utilities/layout-break/column/)) o in stampa.

## Esempio

### Mantenere unita una scheda

Senza una classe, la scheda 2, più alta delle altre, si divide tra due colonne. Con `break-inside-avoid` o `break-inside-avoid-column` si sposta interamente nella colonna successiva.

:::example {id="utilities/layout-break/break-inside" label="break-dentro-avoid e break-dentro-avoid-column"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:break-inside-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta del valore

- `break-inside-avoid` mantiene l’elemento intero sia nelle colonne sia sulle pagine.
- `break-inside-avoid-column` evita interruzioni di colonna all’interno dell’elemento. In stampa un’interruzione di pagina può comunque dividerlo.
- `break-inside-avoid-page` evita interruzioni di pagina all’interno dell’elemento in stampa. Un’interruzione di colonna può comunque dividerlo.
- `break-inside-auto` consente al browser di decidere, così come fa senza una classe.

### Schede su più colonne

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Scheda 1</article>
  <article class="break-inside-avoid">Scheda 2</article>
  <article class="break-inside-avoid">Scheda 3</article>
</div>
```

### Stampare una tabella

```html
<table class="break-inside-avoid-page">
  <!-- righe della tabella -->
</table>
```

## Limiti

- Queste classi si applicano solo all'interno di un blocco multicolonna o in stampa.
- Il browser può ancora dividere un elemento che è più alto della colonna o pagina.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Interruzione prima di un elemento](/it/utilities/layout-break/break-before/)
- [Interruzione dopo un elemento](/it/utilities/layout-break/break-after/)
- [Colonne](/it/utilities/layout-break/column/)
