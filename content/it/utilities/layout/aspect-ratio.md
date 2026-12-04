---
title: "Proporzioni"
description: "Mantieni un rapporto fisso tra larghezza e altezza, ad esempio 1:1 o 16:9."
---

# Proporzioni

Le classi `aspect-{width}x{height}` impostano `aspect-ratio` affinché il browser calcoli una dimensione a partire dall’altra. Usale per immagini, video, schede e segnaposto che devono mantenere le loro proporzioni a qualsiasi larghezza.

## Esempio

### Proporzioni quadrate e orizzontali

Tutti i campioni hanno la stessa larghezza. Solo la classe determina l'altezza. L'etichetta sopra ogni campione identifica la sua classe.

:::example {id="utilities/layout/aspect-ratio" label="Proporzioni"}
:::

### Proporzioni in base alla larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: sotto `sm` l’area è quadrata, da `sm` in poi ha proporzioni 16:9.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 e sm:aspect-16x9"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

Per i nomi precedenti delle classi e i relativi sostituti, vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:aspect-1x1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Impostare una dimensione e calcolare l’altra

Impostare la larghezza, ad esempio con `w-full`, e lasciare l'altezza automatica in modo che il browser può calcolare. Per immagini e video, aggiungere [`object-cover`](/it/utilities/objects/object-fit/) per riempire l'area senza distorsioni.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Scelta delle proporzioni

- `aspect-1x1` per avatar, icone e piastrelle di catalogo.
- `aspect-4x3` e `aspect-3x2` per le foto di paesaggio.
- `aspect-16x9` per video e coperture.
- `aspect-21x9` per banner e strisce ampi.
- `aspect-3x4` per ritratti e coperture di libri.
- `aspect-auto` per cancellare un rapporto, ad esempio su uno schermo stretto.

Le proporzioni corrispondono a quelle delle immagini. Le vecchie classi `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1` e `aspect-9x16` funzionano fino al 1º gennaio 2027.

### Proporzioni diverse in base alla larghezza del viewport

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Limiti

- Se sia la larghezza che l'altezza sono impostate, il rapporto non ha effetto. `aspect-ratio` calcola solo una dimensione automatica.
- Il contenuto più alto dell'altezza calcolata estende l'elemento. Per preservare il rapporto, aggiungere [`overflow-hidden`](/it/utilities/layout/overflow/) o [`min-h-0`](/it/utilities/sizes/min-height/).
- Le utility offrono un insieme fisso di rapporti. Impostare `aspect-ratio` nel progetto CSS per un altro rapporto.

## Vedi anche

- [Adattamento dell’oggetto](/it/utilities/objects/object-fit/)
- [Larghezza](/it/utilities/sizes/width/)
- [Altezza](/it/utilities/sizes/height/)
