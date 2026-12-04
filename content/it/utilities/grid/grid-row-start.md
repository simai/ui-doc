---
title: "Linea iniziale della riga"
description: "Posiziona un elemento in una riga numerata della griglia."
---

# Linea iniziale della riga

Le classi `row-start-*` impostano `grid-row-start`, la linea orizzontale della griglia da cui inizia l’elemento. Usale per posizionare un elemento in una riga specifica indipendentemente dall’ordine del markup.

## Esempio

### Numero della linea

La griglia ha tre colonne. La linea `1` coincide con il bordo superiore della prima riga, quindi `row-start-2` colloca l’elemento nella seconda. Gli altri elementi si dispongono intorno a esso.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 e row-start-3 col-start-2"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:row-start-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `row-start-1` a `row-start-7` indicano la linea da cui inizia l’elemento.
- `row-start-auto` lascia che la griglia scelga la posizione. Usala per sostituire `row-start-*` a un altro breakpoint.

Usa `row-span-*` per indicare la linea iniziale e il numero di righe occupate, oppure [`row-end-*`](/it/utilities/grid/grid-row-end/) per indicare le linee iniziale e finale. Abbina [`col-start-*`](/it/utilities/grid/grid-column-start/) per posizionare l’elemento in una cella specifica.

### Posizionare un elemento per riga e colonna

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Seconda riga, terza colonna</div>
</div>
```

### Alias

Ogni classe ha anche un alias con il prefisso `grid-`, come `grid-row-start-2` o `grid-row-start-auto`. I valori sono identici. Usa i nomi brevi nel markup per coerenza con le classi delle colonne `col-start-*`.

## Limiti

- Un numero di riga oltre le righe del modello aggiunge righe vuote fino a quella riga.
- La griglia colloca gli elementi con una riga esplicita prima degli altri. L’ordine visivo può quindi differire da quello del markup, seguito dal focus della tastiera e dai lettori di schermo.

## Vedi anche

- [Linea finale della riga](/it/utilities/grid/grid-row-end/)
- [Numero di righe occupate](/it/utilities/grid/grid-row/)
- [Linea iniziale della colonna](/it/utilities/grid/grid-column-start/)
