---
title: "Colore del tratto"
description: "Applica al tratto di una figura SVG il colore di un ruolo di bordo del tema."
---

# Colore del tratto

Le classi `stroke-*` impostano `stroke`, il colore del tratto, usando i ruoli di bordo del tema. Usale per icone lineari, diagrammi e grafici.

## Esempio

### Ruoli

:::example {id="utilities/svg/svg-stroke-color" label="Colori del tratto"}
:::

### Al passaggio del puntatore

Passa il puntatore sul cerchio per applicare al tratto il colore `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:stroke-transparent`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilizzo

### Scegliere il ruolo

| Classe | Ruolo |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | Bordo discreto: `--sf-outline-variant` |
| `stroke-outline` | Bordo marcato: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | Bordo del ruolo di accento: `--sf-primary-outline` … |
| `stroke-error`, `stroke-warning`, `stroke-success` | Bordo di un ruolo di stato |
| `stroke-current` | Colore del testo |
| `stroke-transparent` | Nessun tratto visibile |

I colori del tratto si basano sui ruoli di bordo (`--sf-outline-*`). Il colore `stroke-primary` coincide con il bordo di un campo di accento, che può differire dal riempimento `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limiti

- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Spessore del tratto](/it/utilities/svg/svg-stroke-width/)
- [Colore di riempimento](/it/utilities/svg/svg-fill-color/)
- [Colore del bordo](/it/utilities/border/border-color/)
