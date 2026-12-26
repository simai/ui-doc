---
title: "Linea finale della riga"
description: "Indica la linea orizzontale della griglia in cui termina un elemento."
---

# Linea finale della riga

Le classi `row-end-*` impostano `grid-row-end`, la linea orizzontale della griglia in cui termina l’elemento. Combinale con [`row-start-*`](/it/utilities/grid/grid-row-start/) quando è più pratico indicare le linee iniziale e finale che specificare un’altezza.

## Esempio

### Inizio e fine

La griglia ha tre colonne. L’elemento con `row-start-1 row-end-3` occupa le prime due righe. La linea `3` coincide con il bordo inferiore della seconda riga.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 e row-start-2 row-end-4"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:row-end-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `row-end-1` a `row-end-7` indicano la linea finale dell’elemento. Senza `row-start-*` l’elemento occupa la riga immediatamente precedente a quella linea.
- `row-end-auto` lascia che la griglia scelga la linea finale. Usala per sostituire `row-end-*` a un altro breakpoint.

### Barra laterale su tre righe

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Barra laterale</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Alias

Ogni classe ha anche un alias con il prefisso `grid-`, come `grid-row-end-3` o `grid-row-end-auto`. I valori sono identici. Usa i nomi brevi nel markup per coerenza con le classi delle colonne `col-end-*`.

## Limiti

- Un numero di riga oltre le righe del modello aggiunge righe vuote fino a quella riga.

## Vedi anche

- [Linea iniziale della riga](/it/utilities/grid/grid-row-start/)
- [Numero di righe occupate](/it/utilities/grid/grid-row/)
- [Linea finale della colonna](/it/utilities/grid/grid-column-end/)
