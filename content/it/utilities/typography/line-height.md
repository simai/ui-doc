---
title: "Altezza di riga"
description: "Imposta l’altezza di riga come multiplo della dimensione del carattere o come valore della scala."
---

# Altezza di riga

Le classi `line-*` impostano l’altezza di riga. I valori nominali (`line-tight`, `line-relaxed` e altri) sono moltiplicatori della dimensione del carattere. I valori numerici da `line-1` a `line-12` seguono la scala tipografica. Usali per compattare le righe dei titoli o aumentare lo spazio nei paragrafi lunghi.

## Esempio

### Moltiplicatore

L’altezza ottenuta con un moltiplicatore cresce insieme al carattere. Lo sfondo evidenzia l’altezza delle righe.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Scala

Un livello della scala imposta un’altezza di riga indipendente dalla dimensione del carattere.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Larghezza dello schermo

Ridimensiona la finestra. A partire dalla larghezza `md` aumenta lo spazio tra le righe.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessun prefisso. Esempio: `sm:line-1/4`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem; a partire dalla larghezza lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; a partire dalla larghezza lg: 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); a partire dalla larghezza lg: var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); a partire dalla larghezza lg: var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); a partire dalla larghezza lg: var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); a partire dalla larghezza lg: var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); a partire dalla larghezza lg: var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

Nel CSS la barra obliqua nel nome richiede un carattere di escape: `var(--sf-text--height-1\/4)`.

## Utilizzo

| Classe | Moltiplicatore | Utilizzo |
|:---|:---|:---|
| `line-none` | 1 | Riga singola: icone, cifre e pulsanti |
| `line-tight` | 1,25 | Titoli grandi |
| `line-snug` | 1,375 | Sottotitoli |
| `line-normal` | 1,5 | Testo normale |
| `line-relaxed` | 1,625 | Paragrafi lunghi |
| `line-loose` | 2 | Testo molto distanziato, etichette con spazio aggiuntivo |

La classe di dimensione `text-*` imposta anche l’altezza di riga. Il livello `line-*` con lo stesso numero produce la stessa altezza di riga di `text-*`.

```html
<h1 class="text-10 line-tight">Titolo su più righe</h1>
<p class="line-relaxed measure">Un lungo paragrafo dell’articolo…</p>
```

## Limitazioni

- `text-*` e `line-*` impostano `line-height` nello stesso livello della cascata. A parità di specificità prevale la regola caricata dopo. Per un titolo con interlinea stretta, usa preferibilmente `title-*` o `text-* heading`.
- Alcuni livelli coincidono: `line-1/3` e `line-1/2`, come anche `line-2` e `line-3`, producono la stessa altezza.

## Vedi anche

- [Dimensione del testo](/it/utilities/typography/text-size/)
- [Dimensione dei titoli](/it/utilities/typography/title-size/)
- [Tipografia](/it/guide/size-and-type/typography/)
