---
title: "Linea finale della colonna"
description: "Indica la linea verticale della griglia in cui termina un elemento."
---

# Linea finale della colonna

Le classi `col-end-*` impostano `grid-column-end`, la linea della griglia in cui termina l’elemento. Combinale con [`col-start-*`](/it/utilities/grid/grid-column-start/) quando è più pratico indicare le linee iniziale e finale che specificare una larghezza.

## Esempio

### Numero della linea

La griglia ha sei colonne, numerate nella prima riga. La linea `7` coincide con il bordo destro della sesta colonna, quindi `col-start-1 col-end-7` occupa l’intera riga.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:col-end-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `col-end-1` a `col-end-13` specificano la linea finale dell’elemento. Senza `col-start-*`, l’elemento occupa la colonna che precede immediatamente quella linea.
- `col-end-auto` lascia che la griglia scelga la linea finale. Usala per sostituire `col-end-*` a un altro breakpoint.

### Inizio e fine

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Colonne da due a cinque</div>
</div>
```

## Limiti

- Specificare una linea oltre il modello esplicito aggiunge colonne alla sua destra.
- Le linee sono numerate secondo la direzione di scrittura. Con `dir="rtl"` l’ultima linea è sul bordo sinistro della griglia.

## Vedi anche

- [Linea iniziale della colonna](/it/utilities/grid/grid-column-start/)
- [Numero di colonne occupate](/it/utilities/grid/grid-column/)
- [Linea finale della riga](/it/utilities/grid/grid-row-end/)
