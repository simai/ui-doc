---
title: "Spaziatura delle lettere"
description: "Aumenta o riduce la distanza tra le lettere."
---

# Spaziatura delle lettere

Le classi `tracking-*` impostano la spaziatura tra le lettere. Aumentala per etichette brevi in maiuscolo e riducila per titoli grandi in cui la distanza normale appare eccessiva.

## Esempio

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/typography/letter-spacing" label="Scala della spaziatura tra le lettere"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Utilizzo

La distanza è espressa in `em`, quindi cresce con la dimensione del carattere.

```html
<p class="uppercase tracking-wider text-1/2">Sezione</p>
<h1 class="text-12 tracking-tight">Titolo grande</h1>
```

`tracking-no-tracking` azzera la spaziatura aggiuntiva, per esempio per annullare quella ereditata dal genitore.

## Limitazioni

- Una spaziatura ampia rende difficile riconoscere le parole intere nei testi lunghi. Riservala alle etichette.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Formattazione del testo](/it/utilities/text-formatting/text-formatting-text/)
- [Dimensione del testo](/it/utilities/typography/text-size/)
