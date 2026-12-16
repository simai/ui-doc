---
title: "Spessore del bordo"
description: "Imposta uno spessore del bordo da 0 a 10 pixel per tutto l’elemento, un asse o un solo lato."
---

# Spessore del bordo

Le classi `border-{n}` impostano `border-width` su tutti i lati, su un asse o su un solo lato. Gli spessori principali sono `border-0`, `border-1` e `border-2` e servono a tracciare bordi e linee dell’interfaccia. I valori da `3` a `10` sono riservati a casi particolari, come un bordo decorativo.

## Esempio

### Scala

Sotto ogni campione trovi la classe dello spessore.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Lati e assi

La classe di un lato imposta lo spessore solo su quel lato.

:::example {id="utilities/border/border-width-sides" label="Spessore di un lato o di un asse"}
:::

### Larghezza dello schermo

Con un prefisso di larghezza la classe entra in vigore dalla soglia indicata. Ridimensiona la finestra. La barra inizialmente è priva di bordo, da `md` ha un bordo sottile e da `xl` ne ha uno spesso. Sugli schermi stretti la scheda ha solo la linea superiore e quella inferiore, da `sm` il bordo compare su tutti i lati.

:::example {id="utilities/border/border-width-responsive" label="Spessore in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{valore}` | `border-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{valore}` | `border-top-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{valore}` | `border-inline-end-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{valore}` | `border-bottom-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{valore}` | `border-inline-start-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{valore}` | `border-inline-end-width: var(--sf-a{valore}); border-inline-start-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{valore}` | `border-top-width: var(--sf-a{valore}); border-bottom-width: var(--sf-a{valore})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:border-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Utilizzo

### Scala

| Classe | Spessore con `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | da 1 a 9 px con incrementi di 1 px |
| `border-10` | 10px |

La scala è espressa in `rem` e cresce con la dimensione del carattere.

### Lati

| Schema | Cosa imposta |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | il lato superiore o inferiore |
| `border-inline-start-{n}`, `border-inline-end-{n}` | il lato iniziale o finale della riga |
| `border-x-{n}` | entrambi i lati orizzontali dell’asse inline |
| `border-y-{n}` | i lati superiore e inferiore |

### Colore e stile

Il core assegna uno stile continuo a tutti gli elementi. Basta quindi una classe di spessore per tracciare la linea. Finché non scegli un [colore del bordo](/it/utilities/border/border-color/), la linea usa il colore del testo.

```html
<div class="border-1 border-outline-variant radius-surface p-3">Scheda</div>
<h2 class="border-bottom-2 border-primary">Sezione</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Citazione</blockquote>
```

### La classe border del core

`border` imposta insieme spessore, colore e stile del bordo. `border: var(--sf-px) var(--sf-outline-variant) solid` crea un bordo continuo di un pixel nel colore del contorno della superficie, adatto a una scheda o a un pannello. Lo spessore è espresso in `--sf-px` anziché sulla scala in `rem` e resta costante al variare del corpo del testo. La classe accetta i prefissi di larghezza `sm:`, `md:`, `lg:`, `xl:` e il prefisso `hover:`.

Per eliminare il bordo usa `border-none` della famiglia degli [stili del bordo](/it/utilities/border/border-style/): `border-style: none`. La classe non accetta prefissi. Se il bordo deve comparire solo sugli schermi stretti, applica il prefisso direttamente a `border`.

```html
<div class="border radius-surface p-3">Scheda con bordo</div>
<div class="md:border p-3">Bordo a partire dalla larghezza md</div>
```

## Limiti

- I lati orizzontali usano nomi logici. Nelle scritture da destra a sinistra `inline-start` e `inline-end` si scambiano posizione. Per i browser che non supportano le proprietà logiche, il CSS distribuito imposta i lati fisici in base all’attributo `dir="rtl"` di un antenato.
- Il bordo rientra nelle dimensioni dell’elemento. Il core imposta `box-sizing: border-box`, quindi un bordo spesso riduce lo spazio disponibile per il contenuto.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Colore del bordo](/it/utilities/border/border-color/)
- [Stile del bordo](/it/utilities/border/border-style/)
- [Arrotondamento degli angoli](/it/utilities/border/border-radius/)
- [Bordi](/it/guide/size-and-type/borders-and-radii/#bordi)
