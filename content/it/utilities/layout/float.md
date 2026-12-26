---
title: "Elementi flottanti"
description: "Fai fluttuare l’elemento all’inizio o alla fine della riga per far scorrere il testo sul lato opposto."
---

# Elementi flottanti

Le classi `float-*` impostano `float`. L’elemento esce dal flusso normale e si sposta all’inizio o alla fine della riga. Il testo e gli elementi in linea gli scorrono accanto. Usa questa tecnica per immagini e riquadri inseriti nel testo.

## Esempio

### Direzione degli elementi flottanti

L'etichetta sopra ogni esempio mostra la classe applicata all'immagine.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end e float-none"}
:::

### Elementi flottanti in base alla larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: sotto `md` l’immagine si trova sopra il testo, da `md` in poi il testo le scorre accanto.

:::example {id="utilities/layout/float-responsive" label="float-none e md:float-inline-start"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:float-inline-end`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Lati logici

`float-inline-start` fa fluttuare l’elemento all’inizio della riga, `float-inline-end` alla fine. In un documento scritto da sinistra a destra sono rispettivamente il bordo sinistro e quello destro; l’ordine si inverte nei documenti scritti da destra a sinistra (`dir="rtl"`). Aggiungi il margine sul lato rivolto al testo: `m-inline-end-*` per `float-inline-start` e `m-inline-start-*` per `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Foto">
<p>Il testo scorre sul lato opposto dell’immagine e prosegue sotto di essa.</p>
```

### Far fluttuare un elemento solo sugli schermi più larghi

Sugli schermi stretti un’immagine flottante lascia poco spazio al testo. Mantieni `float-none` come valore di base e attiva il posizionamento flottante al breakpoint desiderato:

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Foto">
```

### Il contenitore e il blocco successivo

Un elemento flottante non contribuisce all’altezza del padre. Applica [`flow-root`](/it/utilities/layout/display/) al contenitore per racchiuderlo. Aggiungi una classe [`clear-*`](/it/utilities/layout/clear/) al blocco successivo per farlo iniziare sotto l’elemento flottante.

## Limiti

- `float` non ha alcun effetto sui figli diretti di contenitori flex e griglia. Utilizzare [Flex](/it/utilities/layout/display/) o griglia per colonne e flottanti per avvolgere il testo.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Interruzione dell’affiancamento agli elementi flottanti](/it/utilities/layout/clear/)
- [Visualizzazione](/it/utilities/layout/display/)
- [Margine](/it/utilities/indents/margin/)
