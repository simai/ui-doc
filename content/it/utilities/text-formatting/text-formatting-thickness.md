---
title: "Spessore delle linee decorative"
description: "Imposta lo spessore della sottolineatura e delle altre linee decorative del testo."
---

# Spessore delle linee decorative

Le classi `decoration-*` con un numero impostano lo spessore della linea decorativa. Usale per una linea più marcata, per esempio sotto una voce di menu attiva o un termine in evidenza, oppure per una linea più sottile.

## Esempio

Testi sottolineati con spessori diversi. L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Scala degli spessori"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilizzo

Lo spessore non disegna la linea. Aggiungi la classe a un elemento con `underline`, `overline` o `line-through` oppure a un collegamento. `decoration-auto` lascia scegliere lo spessore al browser. `decoration-font` usa quello previsto dal carattere.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/it/">Sezione attiva</a>
```

## Limitazioni

- `decoration-0` assegna uno spessore pari a zero. Per eliminare la linea in ogni caso usa `decoration-none`.
- I valori della scala sono espressi in `rem` e non aumentano con la dimensione del carattere.

## Vedi anche

- [Linee decorative del testo](/it/utilities/text-formatting/text-decoration/)
- [Stile delle linee decorative](/it/utilities/text-formatting/text-decoration-style/)
- [Distanza della sottolineatura](/it/utilities/text-formatting/text-decoration-offset/)
