---
title: "Altezza delle righe implicite della griglia"
description: "Imposta l’altezza delle righe che la griglia crea al di fuori del modello esplicito."
---

# Altezza delle righe implicite della griglia

Le classi `auto-rows-*` impostano `grid-auto-rows`, l’altezza delle righe che la griglia crea al di fuori del modello esplicito quando si aggiungono elementi. Usale per dare alle righe la stessa altezza o evitare che si estendano fino a riempire il contenitore.

## Esempio

### Altezza delle righe

La griglia a tre colonne ha un’altezza fissa. Il secondo elemento contiene due righe di testo. L’etichetta sopra ogni esempio indica la classe del contenitore.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:auto-rows`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `auto-rows` dimensiona le righe in base al contenuto e distribuisce tra loro l’altezza residua del contenitore. È il comportamento predefinito.
- `auto-rows-min` e `auto-rows-max` adattano le righe al contenuto senza estenderle. Lo spazio libero rimane sotto le righe.
- `auto-rows-fr` dà a tutte le righe l'altezza della riga più alta.

### Schede della stessa altezza

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Scheda corta</article>
  <article>Scheda con una descrizione lunga su più righe</article>
  <article>Scheda</article>
</div>
```

## Limiti

- Queste classi si applicano solo alle righe esterne al modello [`grid-row-*`](/it/utilities/grid/grid-template-rows/).

## Vedi anche

- [Larghezza delle colonne implicite della griglia](/it/utilities/grid/grid-auto-columns/)
- [Definizione delle righe della griglia](/it/utilities/grid/grid-template-rows/)
- [Posizionamento automatico nella griglia](/it/utilities/grid/grid-auto-flow/)
