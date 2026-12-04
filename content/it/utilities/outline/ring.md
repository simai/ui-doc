---
title: "Anello di selezione"
description: "Disegna attorno all’elemento un anello tramite un’ombra e ne imposta spessore e colore senza modificare le dimensioni."
---

# Anello di selezione

Le classi `ring-{n}` disegnano un anello continuo attorno all’elemento con `box-shadow`. Le classi `ring-{colore}` ne impostano il colore. Usalo per evidenziare un piano, una scheda o un campione di colore selezionato senza spostare gli elementi vicini.

Per il [focus da tastiera](/it/guide/size-and-type/focus/) il Framework fornisce già un indicatore uniforme. Le classi dell’anello servono a segnalare la selezione.

## Esempio

### Spessore

Ogni etichetta indica la classe di spessore. Il colore è definito da `ring-primary`.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Colore

Ogni etichetta indica la classe colore. Lo spessore è definito da `ring-2`.

:::example {id="utilities/outline/ring-color" label="Colori dell’anello"}
:::

### Stati

Un anello senza prefisso segnala l’elemento selezionato. Il prefisso `hover:` lo mostra solo al passaggio del puntatore. Prova sulla seconda scheda.

:::example {id="utilities/outline/ring-states" label="Selezione e hover:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `ring-{valore}` | `--sf-ring-color: var(--sf-{valore})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{valore}` | `--sf-ring-color: var(--sf-surface-{valore})` | `page`, `area`, `veil`, `inverse` |
| `ring-{valore}-container` | `--sf-ring-color: var(--sf-{valore}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{valore}-container-strong` | `--sf-ring-color: var(--sf-{valore}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{valore}` | `--sf-ring-color: var(--sf-{valore}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{valore}` | `--sf-ring-offset-color: var(--sf-{valore})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{valore}` | `--sf-ring-offset-color: var(--sf-surface-{valore})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{valore}-container` | `--sf-ring-offset-color: var(--sf-{valore}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{valore}-container-strong` | `--sf-ring-offset-color: var(--sf-{valore}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{valore}` | `--sf-ring-offset-color: var(--sf-{valore}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `focus-visible:`, `focus:` e `hover:`. Esempio: `focus-visible:ring-transparent`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | Definito dal tema |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | Definito dal tema |
| `--sf-ring--alfa` | Definito dal tema |
| `--sf-place-shadow` | Definito dal tema |

## Utilizzo

### Comporre un anello

| Obiettivo | Classi |
| :--- | :--- |
| Spessore | Da `ring-1` a `ring-4`: da 1 a 4 px. `ring-0` rimuove l’anello. |
| Colore | `ring-primary`, `ring-error`, `ring-outline` e altri ruoli |
| Anello all’interno dell’elemento | [`ring-inset`](/it/utilities/outline/ring-inset/) |
| Opacità | [`ring-opacity-*`](/it/utilities/outline/ring-opacity/) |

Specifica sia lo spessore sia il colore. Senza una classe colore l’anello non viene disegnato.

```html
<div class="ring-2 ring-primary radius-surface">Piano selezionato</div>
```

### Quando compare l’anello

| Prefisso | Quando si attiva |
| :--- | :--- |
| `hover:` | Al passaggio del puntatore |
| `focus-visible:`, `focus:` | Al focus. Il Framework mostra già l’indicatore di focus: evita di sovrapporgli l’anello di selezione. |

### Anello e ombra

L’anello è realizzato con `box-shadow`. Se applichi allo stesso elemento una classe dell’anello e una classe di [ombra del riquadro](/it/utilities/shadows/element-shadow/), prevale la regola che compare per ultima nel CSS. Per combinare ombra e selezione, usa un contenitore aggiuntivo o un contorno [`outline-*`](/it/utilities/outline/outline-color/).

## Limiti

- Senza una classe colore l’anello non appare. Il core lascia vuota la variabile del colore dell’anello e non ripiega sul colore del testo.
- Nella distribuzione le classi `ring-offset-{n}` non creano uno spazio vuoto: l’anello si allarga della distanza indicata e copre il colore `ring-offset-{colore}` sottostante. `ring-offset-0` rimuove l’intero anello. Per lasciare uno spazio vuoto, usa un contorno con [`outline-offset-*`](/it/utilities/outline/outline-offset/).
- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Anello interno](/it/utilities/outline/ring-inset/)
- [Opacità dell’anello](/it/utilities/outline/ring-opacity/)
- [Colore del contorno](/it/utilities/outline/outline-color/)
- [Focus](/it/guide/size-and-type/focus/)
