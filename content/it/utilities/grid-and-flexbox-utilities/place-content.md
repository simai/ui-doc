---
title: "Allineamento del contenuto su entrambi gli assi"
description: "Posiziona il contenuto in orizzontale e in verticale in una griglia o in un contenitore flex multilinea con una sola classe."
---

# Allineamento del contenuto su entrambi gli assi

Le classi `content-*` impostano `place-content` assegnando lo stesso valore a `align-content` e `justify-content`. In una griglia posizionano colonne e righe. In un contenitore flex multilinea posizionano sia gli elementi su ciascuna riga sia le righe stesse. Usa `content-center` per centrare il contenuto in un blocco ad altezza fissa.

## Esempio

### Valori

Questo contenitore flex di altezza fissa utilizza `flex-wrap`. L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:content-center`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `content-start`, `content-center` e `content-end` raggruppano il contenuto all’inizio, al centro o alla fine su entrambi gli assi.
- `content-between`, `content-around` e `content-evenly` distribuiscono lo spazio libero tra gli elementi e tra le righe su entrambi gli assi.
- `content-stretch` estende le righe in modo che si dividano l’altezza disponibile. In orizzontale gli elementi flex rimangono all’inizio della riga.

### Centrare il contenuto in un blocco

```html
<div class="grid content-center h-f0">
  <p>Centrato su entrambi gli assi</p>
</div>
```

Utilizzare le classi [`justify-*`](/it/utilities/grid-and-flexbox-utilities/justify-content/) e [`content-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-content/) per l'allineamento a singolo asse.

## Limiti

- Senza [`flex-wrap`](/it/utilities/flex/flex-wrap/), la parte verticale della classe non ha effetto in un contenitore flex.
- L'allineamento verticale richiede un'altezza extra. Senza un'altezza specificata, il blocco non ha spazio libero per la distribuzione verticale.
- `content-*` e `content` servono a scopi diversi. Quest'ultimo imposta `display: contents` ed è documentato in [Visualizzazione](/it/utilities/layout/display/).

## Vedi anche

- [Allineamento del contenuto sull’asse principale](/it/utilities/grid-and-flexbox-utilities/justify-content/)
- [Allineamento del contenuto sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-content/)
- [Allineamento degli elementi su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-items/)
