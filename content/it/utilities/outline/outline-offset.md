---
title: "Distanza del contorno"
description: "Allontana il contorno esterno dal bordo di un elemento di 1–4 pixel."
---

# Distanza del contorno

Le classi `outline-offset-{n}` impostano `outline-offset`, la distanza tra il bordo e il contorno esterno. Usale per distinguere il contorno dal riempimento o dal bordo, per esempio su un pulsante che ha il focus.

## Esempio

Il contorno `outline-2 outline-primary` senza distanza e con i livelli da `1` a `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilizzo

| Classe | Distanza con `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

Senza la classe la distanza è zero e il contorno aderisce al bordo.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Collegamento</a>
```

## Limiti

- Non sono disponibili classi per distanze nulle o negative.
- La famiglia non ha prefissi di breakpoint o di stato. Imposta la distanza in modo permanente e cambia per stato il colore o lo spessore.

## Vedi anche

- [Spessore del contorno](/it/utilities/outline/outline-width/)
- [Colore del contorno](/it/utilities/outline/outline-color/)
- [Anello di selezione](/it/utilities/outline/ring/)
