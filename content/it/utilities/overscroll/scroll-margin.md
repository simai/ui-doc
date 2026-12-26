---
title: "Margine di scorrimento"
description: "Lascia uno spazio attorno all’elemento quando viene raggiunto tramite un’ancora, uno script o un punto di aggancio."
---

# Margine di scorrimento

Le classi `scroll-m*` impostano `scroll-margin`, la distanza che il browser lascia intorno all’elemento quando lo raggiunge tramite un’ancora, `scrollIntoView` o un punto di aggancio. L’elemento mantiene la sua posizione nel layout. Usa queste classi per le sezioni sotto un’intestazione fissa e per le schede che devono fermarsi a una certa distanza dal bordo.

## Esempio

Scorri entrambi gli elenchi in orizzontale. Le schede si agganciano all’inizio: senza margine si fermano a filo del bordo, con `scroll-m-inline-start-4` resta visibile parte della scheda precedente.

:::example {id="utilities/overscroll/scroll-margin" label="Margine sul punto di aggancio"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `scroll-m-{valore}` | `scroll-margin: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-top-{valore}` | `scroll-margin-top: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-end-{valore}` | `scroll-margin-inline-end: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-bottom-{valore}` | `scroll-margin-bottom: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-start-{valore}` | `scroll-margin-inline-start: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-{valore}` | `scroll-margin-inline-end: var(--sf-space-{valore}); scroll-margin-inline-start: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-block-{valore}` | `scroll-margin-top: var(--sf-space-{valore}); scroll-margin-bottom: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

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

Nel CSS la barra nel nome della classe richiede un carattere di escape: `var(--sf-space-1\/4)`.

## Utilizzo

### Sezione sotto un’intestazione fissa

Un’intestazione fissa può coprire l’inizio di una sezione raggiunta tramite ancora. Aggiungi un margine di scorrimento superiore per lasciare la sezione visibile:

```html
<header class="sticky top-0">…</header>
<section id="price" class="scroll-m-top-8">…</section>
```

### Lati e scala

| Schema | Lato |
| :--- | :--- |
| `scroll-m-{valore}` | Tutti i lati |
| `scroll-m-top-{valore}`, `scroll-m-bottom-{valore}` | Sopra o sotto |
| `scroll-m-block-{valore}` | Sopra e sotto |
| `scroll-m-inline-start-{valore}`, `scroll-m-inline-end-{valore}` | All’inizio e alla fine della riga |
| `scroll-m-inline-{valore}` | All’inizio e alla fine della riga |

I nomi seguono la stessa convenzione dei margini `m-*`. Le forme brevi `scroll-mt-*`, `scroll-mb-*` e `scroll-my-*` sono nomi precedenti della scala di base e funzionano fino al 1º gennaio 2027.

La scala di base usa i livelli `0`, `1/4`, `1/3`, `1/2`, `1` … `8` (token `--sf-space-*`, che crescono sugli schermi più larghi). La scala estesa usa i valori esatti dei token dimensionali da `a0` a `i9` e comprende classi negative `-scroll-m-*`. Non comprende `scroll-my-*` e `scroll-m-inline-*`.

```html
<div class="scroll-mt-c6">Margine di 2 rem a qualsiasi larghezza</div>
```

## Limiti

- Il margine agisce solo quando si scorre fino all’elemento. Per lasciare spazio tra elementi nel layout usa i [margini](/it/utilities/indents/margin/).
- `inline-start` e `inline-end` indicano lati logici. Nella scrittura da destra a sinistra si scambiano.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Spaziatura interna di scorrimento](/it/utilities/overscroll/scroll-padding/)
- [Allineamento dei punti di aggancio](/it/utilities/overscroll/scroll-snap-align/)
- [Scorrimento fluido](/it/utilities/overscroll/overscroll-behavior-smooth/)
