---
title: "Ombra proiettata"
description: "Proietta un’ombra lungo il contorno visibile di icone, immagini trasparenti o testo."
---

# Ombra proiettata

Le classi `drop-shadow-{livello}` disegnano l’ombra del livello con il filtro `drop-shadow()`. L’ombra segue il contorno visibile dell’elemento. Usale per icone, SVG e immagini con trasparenza. Per un blocco rettangolare usa invece l’[ombra del riquadro](/it/utilities/shadows/element-shadow/).

## Esempio

### I quattro livelli

Ogni etichetta indica la classe dell’ombra.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Ombra proiettata e ombra del riquadro

`shadow-overlay` disegna l’ombra del rettangolo, `drop-shadow-overlay` quella della sagoma.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay e drop-shadow-overlay"}
:::

### Passaggio del puntatore

Con il prefisso `hover:` l’ombra cambia al passaggio del puntatore. Prova sulla stella.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:drop-shadow-flat`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Utilizzo

I livelli sono gli stessi dell’[ombra del riquadro](/it/utilities/shadows/element-shadow/). `drop-shadow-flat` rimuove l’ombra. `drop-shadow-raised`, `drop-shadow-overlay` e `drop-shadow-modal` corrispondono rispettivamente al livello rialzato, a quello sovrapposto e alla finestra. Ogni strato è una funzione `drop-shadow()` distinta e usa uno dei due colori del tema, `--sf-shadow-key-color` e `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Cuffie">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Limiti

- La classe rimuove `box-shadow` dall’elemento. Sullo stesso elemento l’ombra proiettata e quella del riquadro non si sommano.
- Il filtro imposta la proprietà `filter` e sostituisce gli altri filtri applicati allo stesso elemento.
- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Ombra del riquadro](/it/utilities/shadows/element-shadow/)
- [Superficie e ombra](/it/guide/colour/elevation/)
