---
title: "Larghezza"
description: "Imposta la larghezza usando la scala delle dimensioni, una frazione o una percentuale della larghezza del padre, il contenuto o la larghezza del viewport."
---

# Larghezza

Le classi di larghezza impostano la proprietà `width`. La larghezza può corrispondere a un valore della scala, a una frazione della larghezza del padre, al contenuto o al viewport.

## Esempi

### Scala delle dimensioni

Le classi da `w-a0` a `w-i9` usano la scala delle dimensioni. La lettera identifica il gruppo e la cifra seleziona un passo all'interno. L'etichetta sopra ogni barra mostra la classe che ne imposta la larghezza.

:::example {id="utilities/sizes/width" label="Larghezza secondo la scala delle dimensioni"}
:::

### Frazioni della dimensione del padre

Le frazioni indicano una parte della larghezza del padre. Usa quinti, sesti e dodicesimi per comporre righe di colonne.

:::example {id="utilities/sizes/width-fractions" label="Frazioni della larghezza del contenitore padre"}
:::

### Percentuali

Le classi da `w-1` a `w-99` impostano una percentuale della larghezza del padre, a incrementi di un punto percentuale.

:::example {id="utilities/sizes/width-percent" label="Larghezza in percentuale"}
:::

### Dimensioni in base al contenuto

Il contorno tratteggiato indica il padre. `w-auto` ne occupa tutta la larghezza. `w-fit` e `w-max` si adattano al testo completo, mentre `w-min` si adatta alla parola più lunga.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min e w-max"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: la barra riempie la colonna sugli schermi stretti, ne occupa metà da `md` e un terzo da `xl` in poi.

:::example {id="utilities/sizes/width-responsive" label="Larghezza responsive"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{value}` | `width: var(--sf-viewport-width-{value})` | `small`, `large`, `dynamic` |
| `w-{value}` | `width: -webkit-{value}-content; width: -moz-{value}-content; width: {value}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{value}` | `width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{value}` | `width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:w-auto`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/) for the full list.

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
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

- Per una specifica icona, avatar, campo o colonna di larghezza fissa, utilizzare una classe di scala delle dimensioni come `w-e8`. Vedi [scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive) per i valori di passo.
- Utilizzare frazioni come `w-1/2`, `w-1/3`, e `w-3/12` per le colonne in una riga. `w-1/1` e `w-full` hanno lo stesso valore.
- Usa le classi da `w-1` a `w-99` per una larghezza in percentuale e `w-full` per la larghezza intera.
- Usa `w-fit` per adattare la larghezza al testo entro i limiti del padre. `w-max` dispone il testo su una sola riga che, se troppo lunga, esce dai limiti del padre.
- Utilizzare `w-auto` per ripristinare la larghezza predefinita, per esempio per sovrascrivere una larghezza impostata a un breakpoint più piccolo.

```html
<div class="flex">
  <aside class="w-3/12">Menù</aside>
  <main class="w-9/12">Contenuto</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Unità relative alla larghezza del viewport

`w-screen` corrisponde alla larghezza del viewport. `w-screen-small`, `w-screen-large` e `w-screen-dynamic` usano le variabili di tema per le larghezze minima, massima e dinamica del viewport (`svw`, `lvw` e `dvw`). Nei browser che non supportano queste unità viene usata la larghezza del viewport.

### Larghezza responsive

La classe base imposta la larghezza sugli schermi stretti. Una classe con prefisso si applica dal suo breakpoint in poi.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Scheda</div>
```

## Limiti

- La larghezza include spaziatura interna e bordi perché il Framework applica `box-sizing: border-box` a tutti gli elementi.
- Le frazioni e le percentuali si riferiscono alla larghezza del padre. La larghezza non ha effetto su un elemento in linea. Assegnagli un tipo di visualizzazione che accetti una larghezza, come `inline-block`.
- Con una barra di scorrimento verticale, `w-screen` supera la larghezza disponibile nella pagina e provoca lo scorrimento orizzontale.
- Questa famiglia non sostiene né prefissi di stato né valori negativi.

## Vedi anche

- [Larghezza minima](/it/utilities/sizes/min-width/)
- [Larghezza massima](/it/utilities/sizes/max-width/)
- [Altezza](/it/utilities/sizes/height/)
- [Scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive)
- [Visualizzazione](/it/utilities/layout/display/)
