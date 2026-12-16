---
title: "Allineamento degli elementi della griglia sull’asse in linea"
description: "Allinea orizzontalmente tutti gli elementi della griglia nelle rispettive celle."
---

# Allineamento degli elementi della griglia sull’asse in linea

Le classi `items-main-*` impostano `justify-items`. Ogni elemento della griglia può allinearsi orizzontalmente all’inizio, al centro o alla fine della cella oppure estendersi per occuparne tutta la larghezza. Usale per mantenere la larghezza degli elementi più stretti delle proprie colonne.

## Esempio

### Valori

La griglia ha tre colonne. Ogni elemento è ampio come il suo testo. L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:items-main-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `items-main-stretch` estende gli elementi fino a riempire la larghezza della cella. È il comportamento predefinito. Usa questa classe per ripristinarlo a un altro breakpoint.
- `items-main-start`, `items-main-center` e `items-main-end` posizionano gli elementi all’inizio, al centro o alla fine delle rispettive celle mantenendone la larghezza.

### Centrare i pulsanti nelle colonne

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">Uno</button>
  <button type="button">Due</button>
  <button type="button">Tre</button>
</div>
```

Usa le classi [`self-main-*`](/it/utilities/grid-and-flexbox-utilities/justify-self/) per allineare un solo elemento o [`items-*`](/it/utilities/grid-and-flexbox-utilities/place-items/) per allineare su entrambi gli assi.

## Limiti

- Queste classi si applicano solo alle griglie. I contenitori flex ignorano `justify-items`. Per posizionare gli elementi flex sull’asse principale usa le classi [`justify-*`](/it/utilities/grid-and-flexbox-utilities/justify-content/).
- L’inizio della cella segue la direzione di scrittura. Con `dir="rtl"`, `items-main-start` allinea gli elementi al bordo destro.

## Vedi anche

- [Allineamento di un elemento della griglia sull’asse in linea](/it/utilities/grid-and-flexbox-utilities/justify-self/)
- [Allineamento degli elementi sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-items/)
- [Allineamento degli elementi su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-items/)
