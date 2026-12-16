---
title: "Margine"
description: "Imposta lo spazio esterno su tutti i lati, su un lato o lungo un asse. Quando occorre, usa margini negativi o automatici."
---

# Margine

Le classi `m-*` impostano la proprietà `margin`, che crea spazio tra l’elemento e quelli adiacenti o i bordi del padre. I margini permettono di distanziare i blocchi, allineare un elemento a un bordo con `auto` o spostarlo verso l’esterno con un valore negativo.

## Esempio

### Scala di spaziatura

Il blocco scuro è all’interno del contorno tratteggiato. La fascia chiara tra i due indica il margine. L’etichetta mostra la classe applicata al blocco scuro.

:::example {id="utilities/indents/margin" label="m-0 fino a m-4"}
:::

### Un lato o un asse

Usa `m-top-*` e `m-bottom-*` per i lati superiore e inferiore, `m-inline-start-*` e `m-inline-end-*` per l’inizio e la fine della riga e `m-inline-*` e `m-block-*` per entrambe le estremità dell’asse in linea o dell’asse di blocco.

:::example {id="utilities/indents/margin-sides" label="Lati e assi"}
:::

### Inizio e fine dell’asse in linea

I lati `inline-start` e `inline-end` seguono la direzione del testo. Con `dir="rtl"` la riga inizia a destra e anche il margine iniziale si sposta a destra.

:::example {id="utilities/indents/margin-direction" label="m-inline-start in LTR e RTL"}
:::

### Margine negativo

Il segno meno iniziale sposta l’elemento verso l’esterno, sopra un blocco adiacente o oltre il bordo del padre.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 e -m-inline-start-3"}
:::

### Margine automatico

Un margine `auto` assorbe lo spazio disponibile sul proprio lato. Usalo per centrare un blocco di larghezza fissa o per spingere un elemento flex fino al bordo opposto.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto e m-top-auto"}
:::

### Scala fissa

Classi come `m-a4` e `m-c4` usano la scala da `--sf-a0` a `--sf-i9` e mantengono le stesse dimensioni a qualsiasi larghezza del viewport.

:::example {id="utilities/indents/margin-ext" label="m-a4 fino a m-d0"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: il margine intorno al blocco aumenta a partire da `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi) per i nomi precedenti e le loro sostituzioni.

Le [condizioni](/it/guide/utilities/conditions/) supportate sono i prefissi del viewport `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, come in `sm:m-auto`. Questa famiglia non prevede varianti di stato.

Le classi e le variabili provengono dal CSS di rilascio e vengono aggiornate con esso.

## Variabili

Queste classi leggono i token del tema. Cambiare un token influisce su tutte le classi, i componenti e i temi che lo usano. Imposta le personalizzazioni nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; da lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; da lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; da lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); da lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); da lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); da lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); da lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); da lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); da lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); da lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); da lg: var(--sf-e0)` |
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

Nei nomi delle variabili CSS, anteponi una barra inversa alla barra, come in `var(--sf-space-1\/4)`.

## Utilizzo

### Scelta della scala

La scala principale, da `m-0` a `m-8`, legge i token `--sf-space-*`. Questi corrispondono a `p-*`, `gap-*` e `space-*` e aumentano a partire da `lg`, aggiungendo spazio sui layout larghi senza richiedere prefissi. Sugli schermi stretti le coppie seguenti condividono lo stesso valore: `1/3` e `1/2`, `2` e `3`, `5` e `6`.

Usa la scala fissa (da `m-a0` a `m-i9`) quando il margine deve corrispondere a una larghezza, un’altezza o un raggio della stessa scala a ogni larghezza del viewport. Comprende i singoli lati e le varianti negative, ma non le classi per asse `m-inline-*` e `m-block-*`.

### Lati

Utilizzare `inline-start` e `inline-end` per i margini orizzontali in modo che lo stesso markup funzioni in lingue da destra a sinistra.

```html
<div class="m-bottom-3">Paragrafo con margine inferiore</div>
<span class="m-inline-start-1">Icona dopo il testo</span>
<section class="m-block-4">Sezione con margini superiore e inferiore</section>
```

### Centratura e allineamento al bordo

```html
<div class="w-f4 m-inline-auto">Blocco centrato</div>

<div class="flex gap-1">
  <a href="#">Sezione</a>
  <a href="#">Sezione</a>
  <button type="button" class="m-inline-start-auto">Accedi</button>
</div>
```

### Margine negativo

Usa un margine negativo per estendere un elemento nella spaziatura interna del padre, come un’immagine a tutta larghezza in una scheda, o per sovrapporre elementi. Il prefisso del breakpoint precede il segno meno: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Testo della scheda</p>
</div>
```

## Limiti

- Il CSS contiene classi `auto` negative come `-m-auto`, `-m-top-auto` e `-m-inline-auto`. Poiché i valori non sono validi, il browser scarta la dichiarazione e il margine risultante è zero. Evita queste classi.
- Nel flusso normale i margini verticali di blocchi adiacenti collassano: la distanza risultante è pari al maggiore dei due margini. Nei contenitori flex e grid i margini non collassano.
- Questa famiglia non ha prefissi di stato come `hover:m-1`.

## Vedi anche

- [Spaziatura interna](/it/utilities/indents/padding/)
- [Spazio tra elementi fratelli](/it/utilities/indents/space/)
- [Visualizzazione](/it/utilities/layout/display/)
