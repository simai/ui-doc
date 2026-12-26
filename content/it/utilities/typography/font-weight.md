---
title: "Peso del carattere"
description: "Imposta il peso del carattere su una scala da 100 a 900 oppure in rapporto al genitore."
---

# Peso del carattere

Le classi da `weight-1` a `weight-9` usano la scala da 100 a 900. `regular` e `bold` indicano il peso normale e il grassetto. `lighter` e `bolder` rendono il testo più leggero o più marcato del genitore. Usale per titoli, enfasi ed etichette.

## Esempio

### Scala

L’etichetta sopra ogni esempio indica la classe applicata. La differenza è visibile se il carattere supporta quel peso.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Pesi nominali e relativi

`bolder` e `lighter` variano il peso rispetto al genitore.

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### Larghezza dello schermo e passaggio del puntatore

Ridimensiona la finestra: da `md` in poi il primo esempio diventa grassetto. Passa il puntatore sul secondo.

:::example {id="utilities/typography/font-weight-conditions" label="md: e hover:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — `hover:`. Esempio: `sm:weight-regular`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Utilizzo

| Classe | Peso |
|:---|:---|
| `weight-3` | 300, leggero, per grandi cifre e titoli |
| `weight-4`, `regular` | 400, testo normale |
| `weight-5` | 500, medio, per etichette e pulsanti |
| `weight-6` | 600, semigrassetto, per sottotitoli |
| `weight-7`, `bold` | 700, grassetto, per titoli ed enfasi |

```html
<h2 class="weight-6">Sottotitolo</h2>
<p>Totale: <span class="weight-7">12.400 €</span></p>
```

Mantieni lo stesso peso per lo stesso ruolo in tutta l’interfaccia. La combinazione di peso e dimensione stabilisce la gerarchia.

## Limitazioni

- Il browser mostra solo i pesi disponibili nel carattere. Per un livello intermedio mancante sceglie il più vicino.
- `hover:` cambia il peso e quindi la larghezza del testo: gli elementi vicini possono spostarsi.

## Vedi anche

- [Tipografia](/it/guide/size-and-type/typography/)
- [Dimensione del testo](/it/utilities/typography/text-size/)
