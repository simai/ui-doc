---
title: "Allineamento del contenuto sull’asse trasversale"
description: "Posiziona le righe di un contenitore flex multilinea o di una griglia quando rimane spazio sull’asse trasversale."
---

# Allineamento del contenuto sull’asse trasversale

Le classi `content-cross-*` impostano `align-content` e posizionano le righe di un contenitore flex multilinea o di una griglia. Quando il contenitore è più alto del contenuto, distribuiscono lo spazio in eccesso. Sono adatte ai blocchi ad altezza fissa con elementi che vanno a capo.

## Esempio

### Valori

Questo contenitore flex ad altezza fissa usa `flex-wrap`. I cinque elementi si dispongono su due righe. L’etichetta sopra ogni esempio indica la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:content-cross-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `content-cross-start`, `content-cross-center` e `content-cross-end` raggruppano le righe rispettivamente all’inizio, al centro o alla fine.
- `content-cross-between`, `content-cross-around` e `content-cross-evenly` distribuiscono lo spazio tra le righe secondo lo stesso criterio di [`justify-between`, `justify-around`, e `justify-evenly`](/it/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` estende le righe affinché si dividano l’altezza disponibile. È il comportamento predefinito dei contenitori flex.

### Etichette in un blocco ad altezza fissa

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Etichetta</span>
  <span>Etichetta</span>
  <span>Etichetta</span>
</div>
```

## Limiti

- In un contenitore flex, la classe richiede [`flex-wrap`](/it/utilities/flex/flex-wrap/) o `flex-wrap-reverse`.
- L'allineamento richiede altezza extra. Senza un'altezza specificata, il contenitore si adatta alle sue linee senza spazio libero da distribuire.
- Le classi `content-cross-*` spostano linee intere. Utilizzare le classi [`items-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-items/) per allineare gli elementi all'interno di una linea.

## Vedi anche

- [Allineamento degli elementi sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-items/)
- [Allineamento del contenuto su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-content/)
- [Ritorno a capo degli elementi flex](/it/utilities/flex/flex-wrap/)
