---
title: "Numero di colonne occupate"
description: "Imposta il numero di colonne occupate da un elemento della griglia."
---

# Numero di colonne occupate

Le classi `col-span-*` impostano `grid-column`, il numero di colonne occupate dall’elemento. Usale per estendere una scheda, un campo di un modulo o un’area della pagina su più colonne.

## Esempio

### Numero di colonne

La griglia ha sei colonne. Ogni elemento mostra la sua classe.

:::example {id="utilities/grid/grid-column" label="col-span-2 fino a col-span-full e col-auto"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: ogni elemento occupa l’intera riga sugli schermi stretti e due delle sei colonne da `md` in poi.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:col-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `col-span-1` a `col-span-12` indicano quante colonne occupa l’elemento a partire dalla posizione assegnata dalla griglia.
- Con `col-span-full` l’elemento si estende dalla prima all’ultima colonna del modello.
- `col-auto` fa sì che l’elemento occupi nuovamente una sola colonna.

Usa [`col-start-*`](/it/utilities/grid/grid-column-start/) e [`col-end-*`](/it/utilities/grid/grid-column-end/) per indicare le linee iniziale e finale dell’elemento.

### Campo del modulo a tutta larghezza

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>First name <input type="text"></label>
  <label>Last name <input type="text"></label>
  <label class="md:col-span-full">Comment <textarea></textarea></label>
</form>
```

## Limiti

- Un valore di `col-span-*` superiore al numero di colonne del modello aggiunge colonne a destra, allargando la griglia oltre la dimensione prevista.
- `col-span-full` comprende solo le colonne del modello [`grid-col-*`](/it/utilities/grid/grid-template-columns/). In una griglia senza modello, l'elemento occupa una colonna.

## Vedi anche

- [Definizione delle colonne della griglia](/it/utilities/grid/grid-template-columns/)
- [Linea iniziale della colonna](/it/utilities/grid/grid-column-start/)
- [Linea finale della colonna](/it/utilities/grid/grid-column-end/)
- [Numero di righe occupate](/it/utilities/grid/grid-row/)
