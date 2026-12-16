---
title: "Larghezza massima"
description: "Limita la larghezza in base alla scala delle dimensioni, alla larghezza di un breakpoint o del padre, oppure alla lunghezza della riga."
---

# Larghezza massima

Le classi di larghezza massima impostano `max-width`. L’elemento può essere più stretto del valore specificato. Usale per limitare un blocco sugli schermi larghi, garantire una lunghezza di riga leggibile o mantenere un’immagine entro i limiti del padre.

## Esempi

### Scala delle dimensioni

Le classi da `max-w-a0` a `max-w-i9` impostano un limite secondo la scala delle dimensioni. Ciascuna barra usa `w-full` e si estende nella colonna fino a tale limite. Se il limite supera la larghezza della colonna, la barra la riempie.

:::example {id="utilities/sizes/max-width" label="Limiti secondo la scala delle dimensioni"}
:::

### Limiti denominati in base ai breakpoint

Le classi da `max-w-sm` a `max-w-xxl` usano limiti che prendono il nome dai breakpoint. Se il limite è più largo della colonna, la barra la riempie. Ridimensiona il viewport per confrontare i diversi valori.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Lunghezza della riga

`max-w-prose` limita la lunghezza della linea per una lettura comoda. `max-w-none` rimuove il limite.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose e max-w-none"}
:::

### Larghezze del padre e del contenuto

Il contorno tratteggiato indica il padre. Con `max-w-full` un elemento con larghezza esplicita rimane entro il padre. `max-w-min` restringe il blocco alla larghezza della parola più lunga, mentre `max-w-fit` lo adatta al testo.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min e max-w-fit"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: la barra riempie la colonna sugli schermi stretti, mentre da `md` in poi ha una larghezza massima.

:::example {id="utilities/sizes/max-width-responsive" label="Limiti responsive"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{value}` | `max-width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{value}` | `max-width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:max-w-full`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/) for the full list.

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Utilizzo

### Scelta del valore

- Per un modulo, una scheda o una finestra di dialogo che dovrebbe smettere di crescere su schermi larghi, combinare `w-full` con un limite di scala come `max-w-h0` o un limite di breakpoint come `max-w-md`.
- Per il testo dell’elemento, usare `max-w-prose`.
- Per un'immagine o un altro elemento con una larghezza intrinseca, utilizzare `max-w-full` in modo che si riduca con il suo padre.
- Utilizzare `max-w-none` per rimuovere un limite, per esempio su schermi più ampi.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Centrare un blocco

Per centrare un blocco con una larghezza massima, dare i margini orizzontali automatici.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Limiti responsive

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Limiti

- I limiti da `max-w-sm` a `max-w-xxl` sono valori di pixel fissi nel CSS di rilascio. Le variabili tematiche non li influenzano.
- `max-w-screen` è uguale alla larghezza del viewport, compresa la barra di scorrimento verticale.
- La larghezza massima ha precedenza sulla larghezza. Ad esempio, un elemento con `w-full max-w-f6` rimane all'interno di `max-w-f6`. Larghezza minima ha precedenza sulla larghezza massima.
- Questa famiglia non sostiene né prefissi di stato né valori negativi.

## Vedi anche

- [Larghezza](/it/utilities/sizes/width/)
- [Larghezza minima](/it/utilities/sizes/min-width/)
- [Contenitore](/it/utilities/layout/container/)
- [Dimensione massima del contenitore](/it/utilities/layout/max-container/)
- [Scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive)
