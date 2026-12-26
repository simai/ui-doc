---
title: "Definizione delle righe della griglia"
description: "Dividi il contenitore della griglia nel numero desiderato di righe della stessa altezza."
---

# Definizione delle righe della griglia

Le classi `grid-row-*` impostano `grid-template-rows` e definiscono il numero di righe della stessa altezza. Usale per disporre gli elementi per colonna (`grid-flow-col`) o suddividere un blocco di altezza fissa in fasce uguali.

## Esempio

### Numero di righe

Con `grid-flow-col` gli elementi riempiono una colonna dall’alto verso il basso. Il modello di righe determina dove comincia la colonna successiva. In un blocco ad altezza fissa le righe si dividono equamente lo spazio anche se una contiene più testo.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:grid-row-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `grid-row-1` a `grid-row-6` creano righe della stessa altezza.
- `grid-row-none` rimuove il modello di righe. La griglia crea le righe in base al contenuto e le classi [`auto-rows-*`](/it/utilities/grid/grid-auto-rows/) ne controllano l’altezza.
- `grid-row-subgrid` permette a un blocco annidato di ereditare le righe della griglia padre. Il blocco deve occupare più righe nel padre.

### Elenco su più colonne

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Articolo 1</li>
  <li>Articolo 2</li>
  <li>Articolo 3</li>
  <li>Articolo 4</li>
  <li>Articolo 5</li>
</ul>
```

## Limiti

- `grid-row-2` definisce il modello di righe del contenitore. La classe `row-span-2`, dal nome simile, imposta il numero di righe occupate da un elemento. Vedi [Numero di righe occupate](/it/utilities/grid/grid-row/).
- Le righe usano `minmax(0, 1fr)`. Se il blocco ha un’altezza fissa, il contenuto che richiede più spazio oltrepassa i limiti della riga.

## Vedi anche

- [Definizione delle colonne della griglia](/it/utilities/grid/grid-template-columns/)
- [Numero di righe occupate](/it/utilities/grid/grid-row/)
- [Posizionamento automatico nella griglia](/it/utilities/grid/grid-auto-flow/)
