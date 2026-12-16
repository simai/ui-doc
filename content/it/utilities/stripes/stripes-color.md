---
title: "Colore delle strisce"
description: "Colora le linee dello sfondo a righe con un ruolo cromatico del tema."
---

# Colore delle strisce

Le classi `stripe-{colore}` impostano il colore delle linee disegnate dalle [utilità per le strisce](/it/utilities/stripes/stripes/). Scegli una tinta tenue per lo sfondo di un segnaposto o un colore di accento per evidenziare un’area.

## Esempio

L’etichetta sotto ogni esempio indica la classe del colore. `stripe-3 stripe-size-4` definisce il motivo e il passo.

:::example {id="utilities/stripes/stripes-color" label="Colori delle strisce"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Utilizzo

| Obiettivo | Classi |
| :--- | :--- |
| Linee marcate | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Linee tenui | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Colore del testo | `stripe-current` |
| Nascondere le linee mantenendo la classe del motivo | `stripe-transparent` |

La classe modifica la variabile `--sf-stripe--color`. Se non imposti un colore, le linee usano `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Limiti

- `stripe-inherit` legge la variabile dall’elemento padre, come avviene per un elemento privo di una classe colore.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Strisce](/it/utilities/stripes/stripes/)
- [Passo delle strisce](/it/utilities/stripes/stripes-size/)
