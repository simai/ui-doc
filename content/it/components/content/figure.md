---
title: "Figura"
description: "Presenta un’immagine, un video o un’illustrazione con una didascalia e permette di regolare le proporzioni e l’adattamento al riquadro."
profile: reference
---

# Figura

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

La figura presenta un’immagine, un video o un’illustrazione con determinate proporzioni e una didascalia sottostante. Usala per aggiungere una didascalia in un articolo o per dare alle immagini di una galleria cornici con proporzioni uniformi. Il componente usa gli elementi nativi `figure` e `figcaption` e non richiede JavaScript.

## Esempio

:::example {id="components/figure/overview" label="Figura 16:9 con didascalia"}
:::

## Markup

L’esempio mostra il markup minimo: `<figure class="sf-figure">`, dove `<div class="sf-figure-media">` con immagine e opzionale `<figcaption class="sf-figure-caption">`.

- `.sf-figure` dispone il contenuto multimediale e la didascalia in colonna, separati da un piccolo spazio.
- `.sf-figure-media` — cornice multimedia. Taglia il contenuto secondo il raggio della superficie. `img`, `video`, `svg`, `canvas`, `iframe` o `picture` all'interno occupano tutta la sua larghezza.
- `.sf-figure-caption` è la didascalia facoltativa. Usa un carattere piccolo e il ruolo cromatico `--sf-on-surface-variant`. Puoi aggiungere il credito fotografico sulla stessa riga dopo « · », ad esempio «Magazzino di Kazan dopo il restauro · foto di A. Petrov».

Specifica `width` e `height` affinché la pagina riservi spazio all’immagine. Lascia `alt` vuoto per le immagini decorative.

Il blocco contenuto `content.figure` viene disegnato da questo componente (`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` o `contain`), che stesso disegna la sua immagine `content.media`. Vedi [Blocchi contenuti](/it/guide/layouts/content-and-data/content-types/).

## Varianti

### Proporzioni e adattamento

`sf-figure--ratio-1x1`, `sf-figure--contain` • [riferimento](#classi)

Senza una classe per le proporzioni, il riquadro segue quelle del contenuto. Con `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9` o `-21x9` il riquadro assume il rapporto scelto e il contenuto lo riempie, ritagliando i bordi se necessario. Usa `sf-figure--contain` per mostrare l’intera immagine: lo spazio libero assume il colore `--sf-surface-container`. È utile per loghi e schemi.

:::example {id="components/figure/ratios" label="Un’immagine in cinque proporzioni"}
:::

:::example {id="components/figure/contain" label="Ritaglio e adattamento dell’immagine"}
:::

### Didascalia sopra l’immagine

`sf-figure--caption-over`, `sf-figure--caption-plate` • [riferimento](#classi)

La didascalia si trova normalmente sotto l’immagine. Due varianti permettono di sovrapporla alla foto. `sf-figure--caption-over` mostra testo bianco sul bordo inferiore, sopra un’ombra che sfuma verso l’alto. `sf-figure--caption-plate` aggiunge una fascia scura uniforme, utile per testi lunghi o foto dai colori vari. Entrambe mantengono un contrasto di 4,5:1 su immagini chiare e scure in entrambi i temi. Una didascalia lunga aumenta l’altezza della figura senza fuoriuscire dalla pagina.

:::example {id="components/figure/caption-over" label="Didascalia sopra l’immagine"}
:::

### Didascalia con il nome dell’autore

:::example {id="components/figure/author" label="Didascalia con credito fotografico"}
:::

### Senza immagine

`sf-figure--expressive` • [riferimento](#classi)

In assenza di immagine il riquadro mostra un segnaposto con riempimento uniforme `--sf-surface-container`. Al livello decorativo, attivato con `sf-figure--expressive` sulla figura o `data-sf-style="expressive"` sulla pagina o sul contenitore, il segnaposto diventa una copertina con sfumatura diagonale. La tonalità proviene da `sf-hue-<nome>` sulla figura o su un antenato, altrimenti dal colore primario. Il livello predefinito `data-sf-style="strict"` mantiene lo sfondo uniforme.

:::example {id="components/figure/placeholder" label="Segnaposto e copertina senza immagine"}
:::

### Riquadro

`sf-figure--tile`, `sf-figure--ratio-auto` • [riferimento](#classi)

`sf-figure--tile` — un elemento immagine per qualsiasi insieme: galleria, caricamento file, anteprima nella chat. Tutti gli elementi dell'insieme mantengono una proporzione 1:1, a meno che la classe della proporzione non ne definisca un'altra; `sf-figure--ratio-auto` assegna a ogni immagine la propria proporzione. L'elemento mantiene forma, riempimento e arrotondamento dal primo frame, quindi nulla viene spostato quando arriva un'immagine. `sf-figure-grid` dispone gli elementi in tante colonne quante possono essere inserite in modo ottimale (minimo 160 px, almeno due colonne; `sf-figure-grid--s` — 96 px e tre colonne, `sf-figure-grid--l` — 240 px e una), con un margine di 8 px.

:::example {id="components/figure/tiles" label="Immagini in una griglia"}
:::

## Accessibilità

Gli elementi HTML `figure` e `figcaption` associano la didascalia all’immagine. In modalità colori forzati il bordo del riquadro usa `CanvasText`.
## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-figure` |
| Parti | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modificatori | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-figure`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-figure-background-color` | Sfondo del riquadro multimediale, visibile attorno all’immagine o al video quando non lo riempiono. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Colore del bordo del riquadro multimediale. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | Spessore del bordo del riquadro multimediale. Se non è impostato, il bordo non compare. | `var(--sf-0)` |
| `--sf-figure-radius` | Raggio degli angoli del riquadro multimediale. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Colore della didascalia. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Spazio tra il contenuto multimediale e la didascalia: 8 px a qualsiasi larghezza, 4 px in modalità compatta. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-figure`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-figure--on` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
