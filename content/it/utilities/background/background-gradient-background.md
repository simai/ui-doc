---
title: "Gradiente di sfondo"
description: "Imposta i colori delle tappe del gradiente con le classi gr1-, gr2- e gr3- basate sui ruoli cromatici del tema."
---

# Gradiente di sfondo

Le classi `gr1-*`, `gr2-*` e `gr3-*` impostano i colori della prima, seconda e terza tappa del gradiente di sfondo. Una classe di tipo disegna il gradiente: `gr-line-*`, `gr-radial-*`, `gr-conic-*` o `bg-gradient-to-*`. Usale per ricavare dal tema i colori del gradiente.

## Esempio

### Due tappe

Gradiente lineare `gr-line-2` con coppie di colori diverse. Sotto ogni esempio sono indicate le classi dei colori.

:::example {id="utilities/background/background-gradient-background" label="gr1- e gr2- con gr-line-2"}
:::

### Tre tappe

Gli stessi tre colori in un gradiente lineare, radiale e conico.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- e gr3- nei gradienti a tre tappe"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|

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
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilizzo

### Come funziona

La classe di colore scrive il valore in una variabile che la classe di tipo legge:

| Classe di colore | Variabile | Tappa |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | Prima |
| `gr2-*` | `--sf-gradient--color-2` | Seconda |
| `gr3-*` | `--sf-gradient--color-3` | Terza |

Le classi `from-*`, `via-*` e `to-*` scrivono nelle stesse variabili. Scegli una notazione e usala in tutta la pagina.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### Colori disponibili

`transparent`, `current`, `inherit`, le superfici da `surface-0` a `surface-2` e `on-surface`, gli accenti `primary`, `secondary` e `tertiary` con i rispettivi contenitori, e gli stati `success` e `warning`.

## Limiti

- Senza una classe di tipo, la sola classe di colore non disegna nulla.
- Le variabili del gradiente si ereditano. Un elemento annidato con una classe di tipo ma senza colori propri usa quelli del genitore.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Tipo di gradiente](/it/utilities/background/background-gradient-type/)
- [Tappe del gradiente](/it/utilities/background/background-gradient-stops/)
- [Ritaglio dello sfondo](/it/utilities/background/background-clip/)
