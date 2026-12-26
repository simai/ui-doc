---
title: "Spaziatura interna"
description: "Imposta la distanza tra il contenuto e il bordo dell’elemento su tutti i lati, su un lato o lungo un asse."
---

# Spaziatura interna

Le classi `p-*` impostano `padding`, lo spazio tra il contenuto e il bordo dell’elemento. Lo sfondo copre quest’area, racchiusa dal bordo. Usa la spaziatura interna per lasciare spazio attorno al contenuto di schede, pulsanti, celle e altri blocchi.

## Esempio

### Scala di spaziatura

Il riquadro tratteggiato è l’elemento a cui è applicata la classe di spaziatura interna. Il blocco scuro è il suo contenuto. La fascia chiara fra i due mostra la spaziatura interna.

:::example {id="utilities/indents/padding" label="p-0 fino a p-4"}
:::

### Un lato o un asse

Usa `p-top-*` e `p-bottom-*` per i lati superiore e inferiore, `p-inline-start-*` e `p-inline-end-*` per l’inizio e la fine della riga e `p-x-*` e `p-y-*` per entrambe le estremità dell’asse in linea o dell’asse di blocco.

:::example {id="utilities/indents/padding-sides" label="Lati e assi"}
:::

### Inizio e fine dell’asse in linea

I lati `inline-start` e `inline-end` seguono la direzione del testo. Con `dir="rtl"` la riga inizia a destra, quindi la spaziatura interna iniziale si trova a destra.

:::example {id="utilities/indents/padding-direction" label="p-inline-start in LTR e RTL"}
:::

### Scala fissa

Classi come `p-a4` e `p-c4` usano la scala da `--sf-a0` a `--sf-i9` e mantengono le stesse dimensioni a qualsiasi larghezza del viewport.

:::example {id="utilities/indents/padding-ext" label="p-a4 fino a p-d0"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: a partire da `md` aumenta la spaziatura interna del riquadro.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `p-{value}` | `padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{value}` | `padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{value}` | `padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{value}` | `padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{value}` | `padding-inline-start: var(--sf-space-{value}); padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{value}` | `padding-top: var(--sf-space-{value}); padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{value}` | `padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi) per i nomi precedenti e le loro sostituzioni.

Le [condizioni](/it/guide/utilities/conditions/) supportate sono i prefissi del viewport `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, come in `sm:p-0`. Questa famiglia non prevede varianti di stato.

Le classi e le variabili provengono dal CSS di rilascio e vengono aggiornate con esso.

## Variabili

Queste classi leggono i token del tema. Cambiare un token influisce su tutte le classi, i componenti e i temi che lo usano. Imposta le personalizzazioni nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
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

La scala principale, da `p-0` a `p-8`, legge i token `--sf-space-*`. Questi corrispondono a `m-*`, `gap-*` e `space-*` e aumentano a partire da `lg`. Sugli schermi stretti le coppie seguenti condividono lo stesso valore: `1/3` e `1/2`, `2` e `3`, `5` e `6`.

Usa la scala fissa (da `p-a0` a `p-i9`) per abbinare la spaziatura a un’altra dimensione della stessa scala a ogni larghezza del viewport. Comprende `p-{size}` e le classi per i quattro lati singoli, ma non le classi per asse `p-x-*` e `p-y-*`.

### Lati

Per la spaziatura interna orizzontale usa `inline-start`, `inline-end` o `p-x-*`: lo stesso markup funzionerà anche nelle lingue scritte da destra a sinistra.

```html
<div class="p-2">Scheda</div>
<button type="button" class="p-x-3 p-y-1">Pulsante</button>
<div class="p-top-4 p-inline-end-1/2">Lati diversi</div>
<div class="p-e2">Spaziatura interna dalla scala fissa</div>
```

### Spaziatura interna responsive

```html
<section class="p-2 md:p-4">
  Compact on narrow screens, roomier from md
</section>
```

## Limiti

- La spaziatura interna non può essere negativa.
- Questa famiglia non ha prefissi di stato come `hover:p-1`.

## Vedi anche

- [Margine](/it/utilities/indents/margin/)
- [Spazio tra elementi fratelli](/it/utilities/indents/space/)
