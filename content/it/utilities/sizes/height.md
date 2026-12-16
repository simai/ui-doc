---
title: "Altezza"
description: "Imposta l’altezza usando la scala delle dimensioni, una frazione dell’altezza del padre, il contenuto o una frazione dell’altezza del viewport."
---

# Altezza

Le classi di altezza impostano la proprietà `height`. L’altezza può corrispondere a un valore della scala, a una frazione dell’altezza esplicita del padre, al contenuto o al viewport.

## Esempi

### Scala delle dimensioni

Le classi da `h-a0` a `h-i9` usano la scala delle dimensioni. La lettera indica il gruppo, la cifra il passo all’interno del gruppo. L’etichetta sotto ciascuna barra mostra la classe che ne imposta l’altezza.

:::example {id="utilities/sizes/height" label="Altezza secondo la scala delle dimensioni"}
:::

### Frazioni della dimensione del padre

Ogni frazione rappresenta una parte dell’altezza del padre, che deve essere esplicita. Nell’esempio il contorno tratteggiato indica un padre con `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Frazioni dell’altezza del contenitore padre"}
:::

### Dimensioni in base al contenuto

In una riga flex, un elemento con `h-auto` si estende fino all’altezza della riga. Usa `h-fit`, `h-min` o `h-max` per adattarne l’altezza al contenuto ed evitare che si estenda.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min e h-max"}
:::

### Frazioni del viewport

Le classi da `h-screen-1/4` a `h-screen-3/4` impostano una frazione dell’altezza del viewport. Ridimensiona il viewport in verticale per osservare come cambia l’altezza delle barre.

:::example {id="utilities/sizes/height-screen" label="Frazioni dell’altezza del viewport"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Allarga il viewport: la barra diventa più alta a `md` e cresce ancora a `xl`.

:::example {id="utilities/sizes/height-responsive" label="Altezza responsive"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{value}` | `height: var(--sf-viewport-height-{value})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{value}` | `height: -webkit-{value}-content; height: -moz-{value}-content; height: {value}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{value}` | `height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:h-auto`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/) for the full list.

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

- Per una barra, un'icona o un'anteprima con una specifica altezza, utilizzare una classe di scala delle dimensioni come `h-d6`. Per i valori di passo, vedere la [scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive).
- All'interno di un genitore con un'altezza specificata, utilizzare una frazione da `h-1/2` a `h-5/6`, o utilizzare `h-full`.
- Per adattare l’altezza al contenuto usa il valore predefinito `h-auto`. Nei layout flex e grid usa `h-fit`, `h-min` o `h-max` quando l’elemento altrimenti si estenderebbe.
- `h-min` e `h-max` sono i nomi preferiti. `h-content-min` e `h-content-max` producono gli stessi valori.

```html
<div class="h-f0">
  <div class="h-1/2">Metà altezza del padre</div>
</div>
```

### Altezza del viewport

`h-screen` corrisponde all’altezza del viewport (`100vh`). Classi come `h-screen-1/2` ne usano una frazione. Nei browser mobili l’altezza visibile cambia quando la barra degli indirizzi appare o scompare. `h-screen-small`, `h-screen-large` e `h-screen-dynamic` usano le variabili del tema per le altezze minima, massima e dinamica del viewport (`svh`, `lvh` e `dvh`). Nei browser che non supportano queste unità viene usata l’altezza del viewport.

```html
<section class="h-screen-dynamic">Sezione introduttiva</section>
```

Se il contenuto può superare l’altezza del viewport, imposta un’altezza minima con [`min-h-screen`](/it/utilities/sizes/min-height/).

### Altezza responsive

```html
<div class="h-d6 md:h-e6">Banner</div>
```

## Limiti

- Una frazione dell’altezza del padre (`h-1/2`, `h-full`) richiede che il padre abbia un’altezza esplicita. Altrimenti è il contenuto a determinare l’altezza dell’elemento.
- L'altezza include spaziatura interna e bordi perché il Framework applica `box-sizing: border-box` a tutti gli elementi.
- Se il contenuto supera l’altezza specificata, esce dai limiti dell’elemento. Aggiungi una [utilità per il contenuto in eccesso](/it/utilities/layout/overflow/) per renderlo scorrevole o tagliarlo.
- Questa famiglia non sostiene né prefissi di stato né valori negativi.

## Vedi anche

- [Altezza minima](/it/utilities/sizes/min-height/)
- [Altezza massima](/it/utilities/sizes/max-height/)
- [Larghezza](/it/utilities/sizes/width/)
- [Scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
