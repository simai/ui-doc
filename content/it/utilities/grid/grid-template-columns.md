---
title: "Definizione delle colonne della griglia"
description: "Dividi il contenitore della griglia nel numero desiderato di colonne della stessa larghezza."
---

# Definizione delle colonne della griglia

Le classi `grid-col-*` impostano `grid-template-columns` e definiscono il numero di colonne della griglia. Le colonne hanno la stessa larghezza e gli elementi le riempiono da sinistra verso destra. Combinale con [`grid`](/it/utilities/layout/display/) per creare griglie di schede, moduli e layout di pagina.

## Esempio

### Numero di colonne

L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: la griglia ha una colonna sugli schermi stretti, due da `sm` in poi e quattro da `lg` in poi.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Griglia annidata

`grid-col-subgrid` eredita le colonne della griglia padre. Gli elementi del blocco annidato si allineano così alle colonne del padre.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:grid-col-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i seguenti token del tema. Modificare un token influisce su tutte le classi, i componenti e le impostazioni del tema che lo usano. Imposta il token nel tema del progetto. Per l’elenco completo vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Utilizzo

### Scelta della classe

- Le classi da `grid-col-1` a `grid-col-12` creano colonne della stessa larghezza. Applica le classi [`col-span-*`](/it/utilities/grid/grid-column/) a un elemento per farlo estendere su più colonne.
- `grid-col-none` rimuove il modello. La griglia crea le colonne automaticamente e le classi [`auto-cols-*`](/it/utilities/grid/grid-auto-columns/) ne impostano la larghezza.
- Usa `grid-col-subgrid` su un blocco che occupa più colonne nella griglia padre.

### Griglia di schede

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Scheda</article>
  <article>Scheda</article>
  <article>Scheda</article>
</div>
```

### Dodici colonne

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Pannello</aside>
  <main class="col-span-12 md:col-span-9">Contenuto</main>
</div>
```

## Limiti

- Le colonne usano `minmax(0, 1fr)`. Una parola lunga o un’immagine larga può uscire dalla colonna senza allargarla.
- Tutte le colonne del modello hanno la stessa larghezza. Queste classi non impostano larghezze individuali delle colonne.
- L'ordine della colonna segue la direzione di scrittura. Con `dir="rtl"`, la prima colonna è sulla destra.

## Vedi anche

- [Numero di colonne occupate](/it/utilities/grid/grid-column/)
- [Definizione delle righe della griglia](/it/utilities/grid/grid-template-rows/)
- [Spaziatura tra gli elementi](/it/utilities/grid-and-flexbox-utilities/gap/)
- [Visualizzazione](/it/utilities/layout/display/)
