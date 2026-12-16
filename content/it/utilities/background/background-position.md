---
title: "Posizione dello sfondo"
description: "Posiziona l’immagine di sfondo in un angolo dell’elemento, lungo un lato o al centro."
---

# Posizione dello sfondo

Le classi di posizione impostano `background-position` per allineare l’immagine a un angolo, a un lato o al centro. Usale per immagini non ripetute o più piccole dell’elemento, oppure per scegliere quale parte tenere visibile con `bg-cover`.

## Esempio

### Angoli, lati e centro

Nove posizioni di un’immagine senza ripetizione. Sotto ogni esempio trovi la classe applicata.

:::example {id="utilities/background/background-position" label="Nove posizioni"}
:::

### Nomi alternativi

`bg-top` e `bg-bottom` centrano l’immagine sul lato superiore o inferiore. Le classi con `inline-start` e `inline-end` corrispondono alle posizioni `left` e `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom e classi inline-start e inline-end"}
:::

### Larghezza dello schermo

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi. Ridimensiona la finestra: l’immagine parte dall’angolo superiore sinistro, passa al centro da `md` e va nell’angolo inferiore destro da `xl`.

:::example {id="utilities/background/background-position-responsive" label="Posizione secondo la larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-bottom`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Come scegliere

| Classi | Posizione dell’immagine |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | In alto: a sinistra, al centro, a destra |
| `bg-left`, `bg-center`, `bg-right` | A metà altezza: a sinistra, al centro, a destra |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | In basso: a sinistra, al centro, a destra |
| `bg-top`, `bg-bottom` | Al centro del lato superiore o inferiore |
| `bg-inline-start…`, `bg-inline-end…` | Equivalente a `bg-left…` e `bg-right…` |

### Inquadrare il soggetto di una copertina

Con `bg-cover` i bordi dell’immagine vengono ritagliati. La posizione determina quale zona rimane visibile: la parte alta per un ritratto, quella bassa per la linea dell’orizzonte.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Icona in un campo

Una piccola immagine senza ripetizione al margine di un campo di input:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Limiti

- Le classi `bg-inline-start…` e `bg-inline-end…` impostano i valori fisici `left` e `right`, che non si invertono con la scrittura da destra a sinistra.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Dimensione dello sfondo](/it/utilities/background/background-size/)
- [Ripetizione dello sfondo](/it/utilities/background/background-repeat/)
- [Area di origine dello sfondo](/it/utilities/background/background-origin/)
