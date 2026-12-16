---
title: "Altezza massima"
description: "Limita l’altezza in base alla scala delle dimensioni, all’altezza del padre o del viewport, oppure al contenuto."
---

# Altezza massima

Le classi di altezza massima impostano `max-height`. L’elemento cresce con il contenuto fino al limite specificato. Usale per limitare l’altezza di elenchi scorrevoli, pannelli e menu a discesa.

## Esempi

### Scala delle dimensioni

Le classi da `max-h-a0` a `max-h-i9` impostano un limite dalla scala delle dimensioni. L'esempio utilizza `overflow-auto` in modo che una lista più alta dei suoi scorrimenti limite.

:::example {id="utilities/sizes/max-height" label="Limiti secondo la scala delle dimensioni"}
:::

### Altezza del padre e valore zero

Il contorno tratteggiato indica il padre di altezza `h-e6`. Senza un limite l’elenco oltrepassa il padre. Con `max-h-full` scorre al suo interno. Per nascondere tutto il contenuto abbina `max-h-0` a `overflow-hidden`.

:::example {id="utilities/sizes/max-height-full" label="max-h-full e max-h-0"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Allarga il viewport per vedere l’elenco diventare più alto a partire da `md`.

:::example {id="utilities/sizes/max-height-responsive" label="Limiti responsive"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{value}` | `max-height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:max-h-full`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/) for the full list.

| Variabile | Valore predefinito |
|:---|:---|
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

- Per una lista o un pannello scorribile, combinare un limite di scala delle dimensioni con `overflow-auto`.
- Utilizzare `max-h-full` per un blocco all'interno di un genitore con un'altezza specificata.
- Per mantenere un blocco, ad esempio il contenuto di una finestra di dialogo, entro l’altezza del viewport usa `max-h-screen`.
- Usa `max-h-min`, `max-h-max` o `max-h-fit` per limitare l’altezza a quella del contenuto se l’elemento altrimenti si estenderebbe, ad esempio in un layout flex o grid.
- Utilizzare `max-h-px` per ridurre un elemento a un pixel o `max-h-0` per ridurrelo a zero.

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">Contenuto della finestra</div>
```

### Limiti responsive

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## Limiti

- Impostare solo un’altezza massima non rende il contenuto scorrevole e non lo taglia. Senza una [utilità per il contenuto in eccesso](/it/utilities/layout/overflow/) il contenuto può oltrepassare il bordo.
- `max-h-full` richiede un genitore con un'altezza specificata.
- `max-h-screen` corrisponde all’altezza del viewport (`100vh`). Nei browser mobili può superare l’area visibile quando compare la barra degli indirizzi.
- L'altezza minima ha precedenza rispetto all'altezza massima.
- Questa famiglia non sostiene né prefissi di stato né valori negativi.

## Vedi anche

- [Altezza](/it/utilities/sizes/height/)
- [Altezza minima](/it/utilities/sizes/min-height/)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
- [Scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive)
