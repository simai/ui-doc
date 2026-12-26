---
title: "Allineamento degli elementi sull’asse trasversale"
description: "Allinea gli elementi flex o grid all’inizio, al centro, alla fine o sulla linea di base dell’asse trasversale, oppure estendili in altezza."
---

# Allineamento degli elementi sull’asse trasversale

Le classi `items-cross-*` impostano `align-items` e allineano gli elementi sull’asse trasversale: in verticale in una riga flex, oppure in verticale all’interno delle celle in una griglia. Usale per centrare un’icona accanto alla sua etichetta o per evitare che le schede si estendano fino all’altezza di quelle adiacenti.

## Esempio

### Valori

Il contenitore flex ha un’altezza fissa. Il secondo elemento contiene due righe di testo. L’etichetta sopra ogni esempio indica la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Linea di base

Il testo usa caratteri di dimensioni diverse. La centratura fa coincidere i centri degli elementi. L’allineamento alla linea di base allinea il testo al loro interno.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center e items-cross-baseline"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:items-cross-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `items-cross-stretch` estende gli elementi per riempire l'altezza della linea. Questo è il valore predefinito. Utilizzare la classe per ripristinarlo a una larghezza di vista diversa.
- `items-cross-start`, `items-cross-center` e `items-cross-end` posizionano gli elementi all’inizio, al centro o alla fine mantenendone l’altezza.
- `items-cross-baseline` allinea le linee di base del testo. Usala per un’etichetta accanto a un numero grande o per campi di un modulo con etichette di dimensioni diverse.

### Icona ed etichetta

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Profile
</a>
```

Usare le classi [`self-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-self/) per allineare un elemento. Usare le classi [`items-*`](/it/utilities/grid-and-flexbox-utilities/place-items/) per impostare l'allineamento su entrambi gli assi contemporaneamente.

## Limiti

- Con [`flex-col`](/it/utilities/flex/flex-direction/), l'asse è orizzontale e queste classi allineano gli elementi attraverso la larghezza.
- `items-cross-stretch` non può allungare un oggetto con un'altezza esplicita.

## Vedi anche

- [Allineamento di un elemento sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-self/)
- [Allineamento del contenuto sull’asse principale](/it/utilities/grid-and-flexbox-utilities/justify-content/)
- [Allineamento degli elementi su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-items/)
