---
title: "Spaziatura interna di scorrimento"
description: "Sposta il punto d’arrivo dello scorrimento verso l’interno, per esempio sotto un’intestazione fissa o a una certa distanza dal bordo di un elenco."
---

# Spaziatura interna di scorrimento

Le classi `scroll-p*` impostano `scroll-padding`, lo spazio interno di cui il browser tiene conto quando raggiunge un elemento tramite un’ancora, `scrollIntoView` o un punto di aggancio. Applicale al contenitore per riservare lo stesso spazio a tutti gli elementi, per esempio sotto un’intestazione fissa.

## Esempio

Scorri i due elenchi in orizzontale. Senza la classe, le schede si fermano a filo del bordo. Con `scroll-p-inline-start-4` sul contenitore, resta uno spazio all’inizio della riga.

:::example {id="utilities/overscroll/scroll-padding" label="Spaziatura al bordo dell’elenco"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `scroll-p-{valore}` | `scroll-padding: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{valore}` | `scroll-padding-top: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{valore}` | `scroll-padding-inline-end: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{valore}` | `scroll-padding-bottom: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{valore}` | `scroll-padding-inline-start: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{valore}` | `scroll-padding-inline-end: var(--sf-space-{valore}); scroll-padding-inline-start: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{valore}` | `scroll-padding-top: var(--sf-space-{valore}); scroll-padding-bottom: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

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

### Spaziatura sul contenitore o sul singolo elemento

`scroll-padding` si applica all’area scorrevole e vale per ogni elemento al suo interno. Il [margine di scorrimento](/it/utilities/overscroll/scroll-margin/) si applica al singolo elemento. Per una pagina con intestazione fissa è più semplice usare una sola classe sull’elemento radice:

```html
<html class="scroll-p-top-8">
```

### Lati e scala

| Schema | Lato |
| :--- | :--- |
| `scroll-p-{valore}` | Tutti i lati |
| `scroll-p-top-{valore}`, `scroll-p-bottom-{valore}` | Sopra o sotto |
| `scroll-p-y-{valore}` | Sopra e sotto |
| `scroll-p-inline-start-{valore}`, `scroll-p-inline-end-{valore}` | All’inizio e alla fine della riga |
| `scroll-p-x-{valore}` | All’inizio e alla fine della riga |

I nomi seguono la convenzione della spaziatura interna `p-*`. Le forme brevi `scroll-pt-*`, `scroll-pb-*`, `scroll-py-*`, `scroll-pl-*`, `scroll-pr-*` e `scroll-px-*` sono nomi precedenti della scala di base e funzionano fino al 1º gennaio 2027.

La scala di base usa i livelli `0`, `1/4`, `1/3`, `1/2`, `1` … `8` (token `--sf-space-*`, che crescono sugli schermi più larghi). La scala estesa usa i valori esatti dei token da `a0` a `i9` e comprende classi negative `-scroll-p-*`. I lati della riga sono indicati da `scroll-p-inline-start-*` e `scroll-p-inline-end-*`. La scala non prevede `scroll-py-*` e `scroll-px-*`.

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## Limiti

- `scroll-p-inline-start-*` e `scroll-p-inline-end-*` indicano i lati logici (`scroll-padding-inline-start` e `-end`). Nella scrittura da destra a sinistra si scambiano.
- La spaziatura si applica solo allo scorrimento verso l’elemento. Per cambiare lo spazio interno di un blocco nel layout usa il [padding](/it/utilities/indents/padding/).
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Margine di scorrimento](/it/utilities/overscroll/scroll-margin/)
- [Tipo di aggancio allo scorrimento](/it/utilities/overscroll/scroll-snap-type/)
