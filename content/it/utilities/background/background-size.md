---
title: "Dimensione dello sfondo"
description: "Ridimensiona l’immagine di sfondo per riempire l’elemento, per mostrarla per intero o per assegnarle una larghezza della scala."
---

# Dimensione dello sfondo

Le classi `bg-auto`, `bg-cover`, `bg-contain` e `bg-size-*` impostano `background-size`, che determina con quale scala viene disegnata l’immagine. Usa `bg-cover` per copertine a tutta superficie, `bg-contain` per mostrare l’immagine intera e `bg-size-*` per assegnare una larghezza precisa a tessere o icone.

## Esempio

### Parole chiave

`bg-auto` mantiene la dimensione originale, `bg-cover` riempie l’elemento ritagliando le parti in eccesso e `bg-contain` mostra l’intera immagine lasciando eventuali spazi ai bordi.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover e bg-contain"}
:::

### Percentuali e scala

`bg-size-{percentuale}` imposta la larghezza come percentuale della larghezza dell’elemento, `bg-size-{livello}` sceglie una larghezza dalla scala delle dimensioni. L’altezza mantiene le proporzioni dell’immagine.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-auto`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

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

### Come scegliere

| Classe | Comportamento |
| :--- | :--- |
| `bg-auto` | Dimensioni originali dell’immagine, il valore predefinito del browser |
| `bg-cover` | Riempie tutto l’elemento ritagliando i bordi dell’immagine |
| `bg-contain` | Mostra l’immagine intera, con eventuale spazio libero ai bordi |
| `bg-size-0` … `bg-size-100` | Larghezza percentuale rispetto all’elemento |
| `bg-size-a0` … `bg-size-i9` | Larghezza dalla scala delle dimensioni |

### Copertina

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### Tessera della trama

Una dimensione della scala determina il passo della tessera indipendentemente dalle dimensioni del file:

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### Larghezza dello schermo

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi. `bg-contain md:bg-cover` mostra l’immagine intera su schermi stretti e riempie il blocco su quelli larghi.

## Limiti

- `bg-size-*` imposta una sola dimensione, la larghezza. Le classi non controllano separatamente l’altezza.
- La scala da `bg-size-a0` a `bg-size-i9` è espressa in `rem` e cresce con la dimensione del carattere.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Posizione dello sfondo](/it/utilities/background/background-position/)
- [Ripetizione dello sfondo](/it/utilities/background/background-repeat/)
- [Area di origine dello sfondo](/it/utilities/background/background-origin/)
