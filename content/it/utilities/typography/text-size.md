---
title: "Dimensione del testo"
description: "Imposta insieme la dimensione del carattere e l’altezza di riga secondo la scala tipografica."
---

# Dimensione del testo

Le classi `text-*` impostano con una sola classe la dimensione del carattere e l’altezza di riga sulla scala da `text-1/4` a `text-12`. Il valore `text-1` corrisponde alla dimensione del testo normale.

## Esempio

### Scala del testo

L’etichetta a sinistra indica la classe dell’esempio.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Titolo

Insieme a una classe da `text-1` a `text-12`, la classe `heading` sostituisce l’altezza di riga con quella più compatta dei titoli dello stesso livello.

:::example {id="utilities/typography/text-size-heading" label="text-6 e text-6 heading"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem; a partire dalla larghezza lg: var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; a partire dalla larghezza lg: var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; a partire dalla larghezza lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; a partire dalla larghezza lg: 0.875rem` |
| `--sf-text--height-1/2` | `1rem; a partire dalla larghezza lg: 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); a partire dalla larghezza lg: var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); a partire dalla larghezza lg: var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); a partire dalla larghezza lg: var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); a partire dalla larghezza lg: var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); a partire dalla larghezza lg: var(--sf-e2)` |

Nel CSS la barra obliqua nel nome richiede un carattere di escape: `var(--sf-text--size-1\/4)`.

## Utilizzo

Livelli della scala tipografica:

| Classe | Utilizzo |
|:---|:---|
| `text-1/4` … `text-1/2` | Etichette piccole, contatori e note a piè di pagina |
| `text-1` | Testo normale |
| `text-2` … `text-4` | Testo grande e sottotitoli |
| `text-5` … `text-8` | Titoli |
| `text-9` … `text-12` | Grandi titoli e cifre in vetrina |

Per i titoli è pratico impostare insieme dimensione, altezza di riga e peso:

```html
<h2 class="text-6 heading weight-bold">Titolo della sezione</h2>
<p class="text-1">Normale testo di un paragrafo.</p>
<span class="text-1/2 color-on-surface-variant">Didascalia</span>
```

Per modificare le dimensioni della scala in tutto il progetto, ridefinisci i token `--sf-text--size-*` e `--sf-text--height-*` nel tema.

## Limitazioni

- `text-*` non prevede prefissi di larghezza: la classe `md:text-6` non esiste.
- `text-1/3` e `text-1/2` hanno la stessa dimensione e la stessa altezza di riga.
- `text-*` e `line-*` impostano `line-height` nello stesso livello della cascata. Se combinate, prevale la regola caricata per ultima.

## Vedi anche

- [Dimensione dei titoli](/it/utilities/typography/title-size/)
- [Altezza di riga](/it/utilities/typography/line-height/)
- [Tipografia](/it/guide/size-and-type/typography/)
- [Scala delle dimensioni](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive)
