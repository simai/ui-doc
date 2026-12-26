---
title: "Allineamento del contenuto sull’asse principale"
description: "Allinea gli elementi flex o le colonne di una griglia all’inizio, al centro o alla fine, oppure distribuisci lo spazio libero tra loro."
---

# Allineamento del contenuto sull’asse principale

Le classi `justify-*` impostano `justify-content`, che posiziona gli elementi flex sull’asse principale e distribuisce lo spazio libero tra loro. In una griglia posizionano le colonne quando la loro larghezza complessiva è inferiore a quella del contenitore. Usale per barre degli strumenti, intestazioni e navigazione.

## Esempio

### Valori

Il contenitore flex ha tre elementi. L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: sugli schermi stretti gli elementi sono centrati; da `md` in poi si distribuiscono fino ai bordi.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:justify-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `justify-start`, `justify-center` e `justify-end` raggruppano gli elementi rispettivamente all’inizio, al centro o alla fine.
- `justify-between` porta il primo e l’ultimo elemento ai bordi e distribuisce equamente lo spazio libero tra gli elementi.
- `justify-around` lascia lo stesso spazio sui due lati di ciascun elemento. La distanza da ogni bordo esterno è metà della distanza tra due elementi.
- `justify-evenly` rende uguali le distanze tra gli elementi e quelle dai due bordi.

### Intestazione con logo a sinistra e menu a destra

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logo</a>
  <nav>Menù</nav>
</header>
```

L’asse principale segue la direzione flex. Con [`flex-col`](/it/utilities/flex/flex-direction/) queste classi allineano gli elementi in verticale. Usa [`items-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-items/) per allinearli sull’altro asse o [`start-start` fino a `end-end`](/it/utilities/grid-and-flexbox-utilities/flex-align/) per allinearli su entrambi.

### Alias

Ogni classe ha un alias equivalente: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, e `content-main-evenly`. Utilizzare `justify-*` nel contrassegno.

## Limiti

- Le classi distribuiscono solo lo spazio libero. Se un elemento si espande fino a occuparlo tutto (`grow`, `flex-1`), l’allineamento non ha effetti visibili.
- `justify-start` e `justify-end` seguono la direzione di scrittura. Con `dir="rtl"` la riga inizia a destra.

## Vedi anche

- [Allineamento degli elementi sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-items/)
- [Allineamento flex sui due assi](/it/utilities/grid-and-flexbox-utilities/flex-align/)
- [Allineamento del contenuto su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-content/)
- [Direzione flex](/it/utilities/flex/flex-direction/)
