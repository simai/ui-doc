---
title: "Traslazione"
description: "Sposta l’elemento in orizzontale o verticale di un livello della scala, di metà della sua dimensione o della dimensione intera senza modificare il layout."
---

# Traslazione

Le classi `translate-x-*` e `translate-y-*` spostano l’elemento in orizzontale o verticale lasciando fermi quelli adiacenti. Usale per centrare elementi con posizione assoluta, creare pannelli a scorrimento o introdurre un piccolo movimento al passaggio del puntatore.

## Esempio

### Scala di base

Il tratteggio indica la posizione originale. L’etichetta indica la classe. La scala di base va da 1 px a 1 rem.

:::example {id="utilities/transform/transform-translate" label="Traslazione sulla scala di base"}
:::

### Metà o intera dimensione

`*-half` sposta l’elemento di metà della sua larghezza o altezza, `*-full` dell’intera dimensione.

:::example {id="utilities/transform/transform-translate-half" label="Traslazione di metà o dell’intera dimensione"}
:::

### Scala estesa

Le classi che includono un token dimensionale nel nome (`b6`, `c6`, `d0`, …) spostano l’elemento esattamente del valore del token.

:::example {id="utilities/transform/transform-translate-ext" label="Traslazione sulla scala estesa"}
:::

### Al passaggio del puntatore

Il prefisso `hover:` sposta l’elemento finché il puntatore vi rimane sopra. Per uno spostamento negativo al passaggio del puntatore usa `-hover:translate-*`. Prova sugli esempi: la classe `transition-transform` rende graduale il passaggio.

:::example {id="utilities/transform/transform-translate-hover" label="Traslazione al passaggio del puntatore"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `translate-x-0` | `--sf-translate-x: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-0` | `--sf-translate-y: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-0` | `--sf-translate-x: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-0` | `--sf-translate-y: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-1` | `--sf-translate-x: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-1` | `--sf-translate-y: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-1` | `--sf-translate-x: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-1` | `--sf-translate-y: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-2` | `--sf-translate-x: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-2` | `--sf-translate-y: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-2` | `--sf-translate-x: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-2` | `--sf-translate-y: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-3` | `--sf-translate-x: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-3` | `--sf-translate-y: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-3` | `--sf-translate-x: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-3` | `--sf-translate-y: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-4` | `--sf-translate-x: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-4` | `--sf-translate-y: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-4` | `--sf-translate-x: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-4` | `--sf-translate-y: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-5` | `--sf-translate-x: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-5` | `--sf-translate-y: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-5` | `--sf-translate-x: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-5` | `--sf-translate-y: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-6` | `--sf-translate-x: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-6` | `--sf-translate-y: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-6` | `--sf-translate-x: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-6` | `--sf-translate-y: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-7` | `--sf-translate-x: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-7` | `--sf-translate-y: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-7` | `--sf-translate-x: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-7` | `--sf-translate-y: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-8` | `--sf-translate-x: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-8` | `--sf-translate-y: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-8` | `--sf-translate-x: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-8` | `--sf-translate-y: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-9` | `--sf-translate-x: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-9` | `--sf-translate-y: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-9` | `--sf-translate-x: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-9` | `--sf-translate-y: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-half` | `--sf-translate-x: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-half` | `--sf-translate-y: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-half` | `--sf-translate-x: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-half` | `--sf-translate-y: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-full` | `--sf-translate-x: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-full` | `--sf-translate-y: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-full` | `--sf-translate-x: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-full` | `--sf-translate-y: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:translate-x-0`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b6` | `1rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b5` | `0.9375rem` |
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

### Scale

| Valore | Spostamento |
| :--- | :--- |
| `0` … `9` | `0`, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px |
| `half` | 50% della dimensione dell’elemento |
| `full` | 100% della dimensione dell’elemento |
| `a0` … `i9` | Valore del token dimensionale `--sf-<valore>` |

I valori in pixel si riferiscono a `1rem = 16px`. Una classe positiva sposta verso destra o in basso. Con un segno meno iniziale, lo spostamento è verso sinistra o in alto, per esempio `-translate-x-4`.

### Traslazione su due assi

Le classi `x` e `y` si possono combinare. Ognuna imposta la propria variabile (`--sf-translate-x` e `--sf-translate-y`) e `transform` le usa entrambe.

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">
  Al centro del contenitore
</div>
```

### Pannello a scorrimento

`-translate-x-full` sposta il pannello oltre il bordo sinistro della sua posizione. Rimuovi la classe per farlo rientrare:

```html
<aside class="fixed top-0 inline-start-0 h-full transition-transform -translate-x-full">…</aside>
```

## Limiti

- La traslazione imposta l’intera proprietà `transform`. Se la combini sullo stesso elemento con `rotate-*`, `scale-*` o `skew-*`, avrà effetto una sola classe.
- Il layout conserva lo spazio dell’elemento nella posizione originale. Dopo lo spostamento l’elemento può sovrapporsi a quelli adiacenti.
- La direzione è fisica: `translate-x-*` sposta verso destra anche nella scrittura da destra a sinistra. Le classi logiche di posizione (`inset-center`, `inline-start-0`) in quel caso partono dal bordo destro. Gli esempi del centraggio e del pannello a scorrimento presuppongono la scrittura da sinistra a destra.
- Gli unici prefissi disponibili sono `hover:` e, per i valori negativi, `-hover:`. Non esistono varianti per breakpoint.

## Vedi anche

- [Posizionamento dell’elemento](/it/utilities/layout/element-position/)
- [Rotazione](/it/utilities/transform/transform-rotate/)
- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
