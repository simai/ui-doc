---
title: "Colore delle linee decorative"
description: "Assegna alla sottolineatura e alle altre linee decorative un ruolo cromatico del tema."
---

# Colore delle linee decorative

Le classi `decoration-*` impostano il colore della linea decorativa indipendentemente dal testo. Usale per dare rilievo alla linea con un colore di accento o di stato, mantenendo il colore normale del testo.

## Esempio

### Ruoli

Ruoli di accento e di stato applicati alle sottolineature.

:::example {id="utilities/text-formatting/text-decoration-color" label="Ruoli di accento e di stato"}
:::

### Valori speciali

`decoration-current` assegna alla linea il colore del testo. `decoration-transparent` la rende invisibile senza modificare il layout.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### Stati

Il prefisso cambia il colore della linea solo nello stato indicato. Passa il puntatore sul primo collegamento, sposta il focus sul secondo con Tab e tieni premuto il terzo.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: e active:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — nessun prefisso; stati — `active:`, `focus:`, `hover:`. Esempio: `active:decoration-inherit`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilizzo

Una classe di colore non disegna la linea. Applicala a un elemento già decorato, per esempio un collegamento o un elemento con `underline`. I ruoli appartengono al gruppo `outline`, destinato a linee e grafica.

```html
<a class="underline decoration-primary hover:decoration-current" href="/it/">Documentazione</a>
<span class="underline decoration-wavy decoration-error">refuso</span>
```

`decoration-transparent` abbinata a `hover:decoration-*` nasconde la linea e la mostra soltanto al passaggio del puntatore.

## Limitazioni

- `decoration-inherit` non eredita il colore della linea del genitore. La variabile `--sf-inherit` con valore `inherit` non trasferisce quel valore alla proprietà, quindi la linea assume il colore del testo.
- `decoration-current` legge il token `--sf-currentColor` che il tema non dichiara. La linea assume comunque il colore del testo, cioè il valore predefinito della proprietà.
- Non affidare il significato al solo colore della linea. Segnala un errore anche con un testo o un’icona.

## Vedi anche

- [Linee decorative del testo](/it/utilities/text-formatting/text-decoration/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
- [Ruoli cromatici](/it/guide/colour/colour-roles/)
