---
title: "Distanza della sottolineatura"
description: "Allontana la sottolineatura dal testo per evitare che attraversi i tratti discendenti delle lettere."
---

# Distanza della sottolineatura

Le classi `decoration-offset-*` regolano la distanza della sottolineatura dal testo. Usale quando la linea attraversa i discendenti delle lettere o quando deve apparire nettamente più in basso.

## Esempio

Sottolineature con distanze diverse dal testo. L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Scala delle distanze"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilizzo

La distanza agisce soltanto sulla sottolineatura. Applica la classe a un elemento con `underline` o a un collegamento. `decoration-offset-auto` ripristina la distanza scelta dal browser.

```html
<a class="underline decoration-offset-2" href="/it/">Documentazione</a>
```

Abbinata allo spessore `decoration-*`, la distanza rende la sottolineatura più evidente, per esempio per segnalare la voce di menu attiva.

## Limitazioni

- La distanza non sposta le linee `overline` e `line-through`.
- I valori della scala sono espressi in `rem` e non aumentano con il carattere. A parità di distanza, su un testo molto grande l’effetto appare più contenuto.

## Vedi anche

- [Linee decorative del testo](/it/utilities/text-formatting/text-decoration/)
- [Spessore delle linee decorative](/it/utilities/text-formatting/text-formatting-thickness/)
