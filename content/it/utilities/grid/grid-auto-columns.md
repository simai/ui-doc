---
title: "Larghezza delle colonne implicite della griglia"
description: "Imposta la larghezza delle colonne che la griglia crea al di fuori del modello esplicito."
---

# Larghezza delle colonne implicite della griglia

Le classi `auto-cols-*` impostano `grid-auto-columns`, la larghezza delle colonne che la griglia crea al di fuori del modello esplicito. Abbinale a `grid-flow-col` quando il numero di elementi determina il numero di colonne, ad esempio in una barra degli strumenti, un elenco di schede o una riga di card.

## Esempio

### Larghezza delle colonne

La griglia usa `grid-flow-col` senza un modello di colonne esplicito. Ogni elemento occupa quindi una propria colonna. L’etichetta sopra ciascun esempio mostra la classe del contenitore.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:auto-cols`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `auto-cols` dimensiona le colonne in base al contenuto e distribuisce tra loro lo spazio libero. È il comportamento predefinito.
- `auto-cols-min` assegna alle colonne la larghezza della parola più lunga. Il testo va a capo e la colonna occupa la larghezza minima possibile.
- `auto-cols-max` dimensiona le colonne sul testo disposto su una sola riga e lascia inutilizzato lo spazio in eccesso.
- `auto-cols-fr` assegna a tutte le colonne la stessa larghezza, indipendentemente dal loro numero.

### Pulsanti della stessa larghezza

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Indietro</button>
  <button type="button">Salva bozza</button>
  <button type="button">Avanti</button>
</div>
```

## Limiti

- Queste classi si applicano solo alle colonne esterne al modello esplicito. Con `grid-col-*` modificano le colonne aggiunte a destra del modello per accogliere gli elementi.

## Vedi anche

- [Posizionamento automatico nella griglia](/it/utilities/grid/grid-auto-flow/)
- [Altezza delle righe implicite della griglia](/it/utilities/grid/grid-auto-rows/)
- [Definizione delle colonne della griglia](/it/utilities/grid/grid-template-columns/)
