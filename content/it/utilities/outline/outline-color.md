---
title: "Colore del contorno"
description: "Colora il contorno con un ruolo del tema, anche al passaggio del puntatore, al focus o durante la pressione."
---

# Colore del contorno

Le classi `outline-{colore}` impostano `outline-color`, il colore del contorno disegnato oltre il bordo senza occupare spazio nel layout. Abbinale alle classi di spessore e stile per evidenziare un elemento senza spostare quelli adiacenti.

## Esempio

### Ruoli

L’etichetta indica la classe colore. `outline outline-2` attiva il contorno e `outline-offset-2` lo distanzia dal bordo.

:::example {id="utilities/outline/outline-color" label="Ruoli cromatici del contorno"}
:::

### Stati

Il prefisso applica il colore soltanto nello stato indicato. Passa il puntatore sul primo pulsante, raggiungi il secondo con Tab e tieni premuto il terzo.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: e active:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `active:`, `focus-visible:`, `focus:` e `hover:`. Esempio: `active:outline-transparent`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Utilizzo

| Obiettivo | Classe |
| :--- | :--- |
| Contorno discreto | `outline-outline-variant` |
| Contorno neutro evidente | `outline-outline` |
| Evidenziazione o selezione | `outline-primary` |
| Stato | `outline-error`, `outline-warning`, `outline-success` |
| Colore del testo | `outline-current` |
| Contorno presente ma invisibile | `outline-transparent` |

La classe colore da sola non disegna il contorno: lo stile predefinito è `none`. La classe `outline` del core attiva un contorno continuo di 1 px nel colore `outline-variant`. Usa le classi colore per modificarlo e quelle di [spessore](/it/utilities/outline/outline-width/) per regolarne la larghezza.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Scheda selezionata</div>
```

### Focus

Il core segnala il focus da tastiera (`:focus-visible`) disegnando un contorno con i token `--sf-focus--*`. La classe `focus-visible:outline-*` ne cambia il colore su un solo elemento. Per modificarlo in tutto il progetto, cambia i token.

## Limiti

- `focus:` si attiva anche con un clic del mouse. Per il focus da tastiera usa `focus-visible:`.
- Questa famiglia non prevede prefissi di breakpoint.
- Nei browser moderni il contorno segue gli angoli arrotondati dell’elemento. Nei browser meno recenti rimane rettangolare.

## Vedi anche

- [Spessore del contorno](/it/utilities/outline/outline-width/)
- [Stile del contorno](/it/utilities/outline/outline-style/)
- [Distanza del contorno](/it/utilities/outline/outline-offset/)
- [Focus](/it/guide/size-and-type/focus/)
