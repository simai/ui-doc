---
title: "Ombra del riquadro"
description: "Applica l’ombra corrispondente al livello dell’elemento: pagina, rialzato, sovrapposto o finestra."
---

# Ombra del riquadro

Le classi `shadow-{livello}` assegnano l’ombra di uno dei quattro livelli: pagina, rialzato, sovrapposto o finestra. Usale da sole quando serve soltanto un’ombra. Se l’elemento si solleva sopra la pagina, aggiungi lo sfondo del livello, per esempio `bg-surface-popup shadow-overlay`. Vedi [Sfondi](/it/guide/colour/surfaces/).

## Esempio

### I quattro livelli

Ogni etichetta indica la classe dell’ombra. Cambia il tema del sito: nel tema scuro l’ombra è più corta ed è il colore della superficie a distinguere il livello.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Passaggio del puntatore

Con il prefisso `hover:` l’ombra cambia al passaggio del puntatore. Prova sulla scheda per vederla sollevarsi.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:shadow-flat`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-ring-shadow` | Definito dal tema |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Utilizzo

| Classe | Livello | Utilizzo |
| :--- | :--- | :--- |
| `shadow-flat` | Pagina | Rimuove l’ombra. Il contorno dell’elemento è la linea `--sf-outline-variant`. |
| `shadow-raised` | Rialzato | Scheda con link al passaggio del puntatore, intestazione durante lo scorrimento, maniglia o etichetta |
| `shadow-overlay` | Sovrapposto | Menu, elenco a discesa, popover, tooltip o notifica |
| `shadow-modal` | Finestra | Finestra di dialogo o pannello sopra lo sfondo oscurato |

Ogni classe combina due colori del tema: `--sf-shadow-key-color` per l’ombra principale corta e `--sf-shadow-ambient-color` per l’ombra diffusa ampia. Spostamenti e sfocature seguono la scala dimensionale. [Superficie e ombra](/it/guide/colour/elevation/) riporta i valori e i componenti associati a ciascun livello.

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Limiti

- Nel tema scuro resta solo l’ombra principale corta. Per i pannelli rialzati abbina superficie e ombra, per esempio `bg-surface-popup shadow-overlay`. Nel tema scuro il livello si distingue grazie alla superficie più chiara.
- L’ombra e l’[anello](/it/utilities/outline/ring/) impostano la stessa proprietà `box-shadow`. Sullo stesso elemento prevale la regola dichiarata per ultima nel CSS.
- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Colore di sfondo](/it/utilities/background/background-color/)
- [Ombra proiettata](/it/utilities/shadows/drop-shadow/)
- [Superficie e ombra](/it/guide/colour/elevation/)
