---
title: "Numero di righe occupate"
description: "Imposta il numero di righe occupate da un elemento della griglia."
---

# Numero di righe occupate

Le classi `row-span-*` impostano `grid-row`, il numero di righe occupate dall’elemento. Usale per estendere una scheda, un’immagine o una barra laterale in modo che copra l’altezza di più elementi adiacenti.

## Esempio

### Numero di righe

La griglia ha tre colonne. L’elemento evidenziato mostra la propria classe. Usa `row-span-full` in una griglia con un modello di righe esplicito, come `grid-row-3` in questo esempio.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 e row-span-full"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:row-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `row-span-1` a `row-span-6` indicano quante righe occupa l’elemento a partire dalla posizione assegnata dalla griglia.
- Con `row-span-full` l’elemento si estende dalla prima all’ultima riga del modello [`grid-row-*`](/it/utilities/grid/grid-template-rows/).
- `row-auto` fa sì che l’elemento occupi nuovamente una sola riga.

Usa [`row-start-*`](/it/utilities/grid/grid-row-start/) e [`row-end-*`](/it/utilities/grid/grid-row-end/) per indicare le linee iniziale e finale dell’elemento.

### Scheda grande nella galleria

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Foto principale</figure>
  <figure>Fotografia</figure>
  <figure>Fotografia</figure>
  <figure>Fotografia</figure>
  <figure>Fotografia</figure>
</div>
```

### Alias

Ogni classe ha anche un alias con il prefisso `grid-`, come `grid-row-span-2`, `grid-row-span-full` o `grid-row-auto`. I valori sono identici. Usa i nomi brevi nel markup per coerenza con le classi delle colonne `col-span-*`.

## Limiti

- `row-span-full` comprende solo le righe del modello. In una griglia senza modello esplicito l’elemento occupa una riga.
- `row-span-2` imposta il numero di righe occupate dall’elemento. La classe `grid-row-2`, dal nome simile, imposta il modello di righe sul contenitore.

## Vedi anche

- [Definizione delle righe della griglia](/it/utilities/grid/grid-template-rows/)
- [Linea iniziale della riga](/it/utilities/grid/grid-row-start/)
- [Linea finale della riga](/it/utilities/grid/grid-row-end/)
- [Numero di colonne occupate](/it/utilities/grid/grid-column/)
