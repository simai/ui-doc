---
title: "Linea iniziale della colonna"
description: "Posiziona un elemento in una colonna numerata della griglia."
---

# Linea iniziale della colonna

Le classi `col-start-*` impostano `grid-column-start`, la linea della griglia da cui inizia l’elemento. Usale per spostare un elemento verso destra lasciando colonne vuote a sinistra o per inserirlo in una colonna specifica indipendentemente dall’ordine del markup.

## Esempio

### Numero della linea

La griglia ha sei colonne, numerate nella prima riga. La linea `1` coincide con il bordo sinistro della prima colonna, quindi `col-start-3` colloca l’elemento nella terza colonna.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:col-start-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `col-start-1` a `col-start-13` indicano la linea da cui inizia l’elemento. Una griglia di dodici colonne ha tredici linee.
- `col-start-auto` lascia che la griglia scelga la posizione. Usala per sostituire `col-start-*` a un altro breakpoint.

Usa `col-span-*` per indicare la linea iniziale e il numero di colonne occupate, oppure [`col-end-*`](/it/utilities/grid/grid-column-end/) per indicare le linee iniziale e finale.

### Centrare un blocco nella griglia

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Articolo</article>
</div>
```

## Limiti

- Specificare una linea oltre il modello esplicito aggiunge colonne alla sua destra.
- Le linee sono numerate secondo la direzione di scrittura. Con `dir="rtl"` la linea `1` coincide con il bordo destro della griglia.

## Vedi anche

- [Linea finale della colonna](/it/utilities/grid/grid-column-end/)
- [Numero di colonne occupate](/it/utilities/grid/grid-column/)
- [Linea iniziale della riga](/it/utilities/grid/grid-row-start/)
