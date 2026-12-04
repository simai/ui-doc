---
title: "Lunghezza della riga"
description: "Limita la larghezza del blocco di testo a un numero di caratteri adatto alla lettura."
---

# Lunghezza della riga

Le classi `measure-*` limitano la larghezza massima del blocco a un livello della scala espressa in caratteri: 52, 80 o 96. Usale per articoli, descrizioni e moduli, evitando righe troppo lunghe sugli schermi ampi.

## Esempio

### Valori

Lo sfondo indica la larghezza del blocco.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Larghezza dello schermo

Ridimensiona la finestra. A partire da `lg` la riga diventa più lunga.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessun prefisso. Esempio: `sm:measure`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Utilizzo

La larghezza corrisponde a un livello della scala `--sf-measure-*`: un carattere equivale a metà della dimensione del testo principale (`--sf-measure--char`), mentre un livello equivale a N caratteri. Il limite segue quindi le impostazioni di dimensione del testo, densità e carattere del browser, mantenendo stabile il numero di caratteri per riga.

| Classe | Larghezza | Con testo di 16 px | Utilizzo |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | Colonne strette, didascalie e testo accanto a immagini |
| `measure` | `--sf-measure-80` | 640 px | Testo principale |
| `measure-wide` | `--sf-measure-96` | 768 px | Testo di riferimento e tabelle nel testo |

I livelli da 20, 28, 36, 44 e 64 caratteri si applicano al blocco con le classi [`w-measure-*`, `max-w-measure-*` e `min-w-measure-*`](/it/utilities/sizes/width/).

```html
<article class="measure">
  <p>Un paragrafo dell’articolo…</p>
</article>
```

## Limitazioni

- La classe imposta soltanto `max-width`. Per centrare il blocco, aggiungi i margini esterni `m-inline-auto` o usa il layout del genitore.
- Con lettere molto larghe o caratteri monospaziati il numero effettivo di caratteri per riga può differire da quello indicato.

## Vedi anche

- [Dimensione del testo](/it/utilities/typography/text-size/)
- [Larghezza massima](/it/utilities/sizes/max-width/)
