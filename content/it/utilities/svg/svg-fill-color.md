---
title: "Colore di riempimento"
description: "Riempie le figure SVG con il colore di un ruolo del tema."
---

# Colore di riempimento

Le classi `fill-*` impostano `fill`, il colore di riempimento delle figure SVG, tramite i ruoli del tema. Il colore cambia insieme al tema, mantenendo leggibile l’icona sia sulla superficie chiara sia su quella scura.

## Esempio

### Accento e stato

:::example {id="utilities/svg/svg-fill-color" label="Ruoli di accento e di stato"}
:::

### Contenitori

Tonalità tenui dei ruoli per figure grandi e sfondi delle illustrazioni.

:::example {id="utilities/svg/svg-fill-color-container" label="fill-*-container"}
:::

### Superficie e testo

Colori delle superfici e del testo su di esse. Il tratto rende visibili i contorni delle figure chiare.

:::example {id="utilities/svg/svg-fill-color-surface" label="Ruoli di superficie e testo"}
:::

### Ruoli semitrasparenti

Ruoli semitrasparenti di evidenziazione (`-select`) e sovrapposizione (`-overlay`) sopra uno sfondo.

:::example {id="utilities/svg/svg-fill-color-transparent" label="fill-*-state-select, fill-*-container-strong"}
:::

### Valori speciali

`fill-current` usa il colore del testo e `fill-transparent` rimuove il riempimento visibile.

:::example {id="utilities/svg/svg-fill-color-keywords" label="fill-current e fill-transparent"}
:::

### Al passaggio del puntatore

Passa il puntatore sulle figure. La classe `hover:fill-{ruolo}` applica la variante del ruolo per questo stato, più chiara o più scura del colore base.

:::example {id="utilities/svg/svg-fill-color-hover" label="hover:fill-*"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `fill-{valore}` | `fill: var(--sf-{valore})` | `transparent`, `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-surface-{valore}` | `fill: var(--sf-surface-{valore})` | `page`, `area`, `2`, `3`, `4`, `inverse`, `disabled` |
| `fill-surface-inverse-fixed` | `fill: var(--sf-surface-inverse-fixed)` | — |
| `fill-{valore}-container` | `fill: var(--sf-{valore}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-on-surface` | `fill: var(--sf-on-surface)` | — |
| `fill-on-surface-variant` | `fill: var(--sf-on-surface-variant)` | — |
| `fill-{valore}-state-select` | `fill: var(--sf-{valore}-state-select)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-{valore}-container-strong` | `fill: var(--sf-{valore}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-hue-container-graphic` | `fill: var(--sf-on-hue-container-graphic)` | — |
| `hover:fill-{valore}-container` (`.hover:fill-{valore}-container:hover`) | `fill: var(--sf-{valore}-container-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-on-surface` (`.hover:fill-on-surface:hover`) | `fill: var(--sf-on-surface-hover)` | — |
| `hover:fill-{valore}-state` (`.hover:fill-{valore}-state:hover`) | `fill: var(--sf-{valore}-state-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-{valore}` (`.hover:fill-{valore}:hover`) | `fill: var(--sf-{valore}-hover)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:fill-surface-container`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-state-select` | `light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-90--alfa-8))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-state-select` | `light-dark(var(--sf-secondary-50--alfa-8), var(--sf-secondary-90--alfa-8))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-state-select` | `light-dark(var(--sf-tertiary-50--alfa-8), var(--sf-tertiary-90--alfa-8))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-state-select` | `light-dark(var(--sf-error-50--alfa-8), var(--sf-error-90--alfa-8))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-state-select` | `light-dark(var(--sf-warning-50--alfa-8), var(--sf-warning-90--alfa-8))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-state-select` | `light-dark(var(--sf-success-50--alfa-8), var(--sf-success-90--alfa-8))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-state-select` | `light-dark(var(--sf-info-50--alfa-8), var(--sf-info-90--alfa-8))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-on-hue-container-graphic` | Definito dal tema |
| `--sf-surface-container-hover` | `light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16))` |
| `--sf-on-surface-hover` | `light-dark(var(--sf-neutral-15), var(--sf-neutral-85))` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-primary-hover` | `light-dark(var(--sf-primary-35), var(--sf-primary-85))` |
| `--sf-primary-container-hover` | `light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-28))` |
| `--sf-primary-state-hover` | `light-dark(var(--sf-primary-50--alfa-4), var(--sf-primary-90--alfa-4))` |
| `--sf-secondary-hover` | `light-dark(var(--sf-secondary-35), var(--sf-secondary-85))` |
| `--sf-secondary-container-hover` | `light-dark(var(--sf-secondary-50--alfa-16), var(--sf-secondary-50--alfa-28))` |
| `--sf-secondary-state-hover` | `light-dark(var(--sf-secondary-50--alfa-4), var(--sf-secondary-90--alfa-4))` |
| `--sf-tertiary-hover` | `light-dark(var(--sf-tertiary-35), var(--sf-tertiary-85))` |
| `--sf-tertiary-container-hover` | `light-dark(var(--sf-tertiary-50--alfa-16), var(--sf-tertiary-50--alfa-28))` |
| `--sf-tertiary-state-hover` | `light-dark(var(--sf-tertiary-50--alfa-4), var(--sf-tertiary-90--alfa-4))` |
| `--sf-error-hover` | `light-dark(var(--sf-error-35), var(--sf-error-85))` |
| `--sf-error-container-hover` | `light-dark(var(--sf-error-50--alfa-16), var(--sf-error-50--alfa-28))` |
| `--sf-error-state-hover` | `light-dark(var(--sf-error-50--alfa-4), var(--sf-error-90--alfa-4))` |
| `--sf-warning-hover` | `light-dark(var(--sf-warning-35), var(--sf-warning-85))` |
| `--sf-warning-container-hover` | `light-dark(var(--sf-warning-50--alfa-16), var(--sf-warning-50--alfa-28))` |
| `--sf-warning-state-hover` | `light-dark(var(--sf-warning-50--alfa-4), var(--sf-warning-90--alfa-4))` |
| `--sf-success-hover` | `light-dark(var(--sf-success-35), var(--sf-success-85))` |
| `--sf-success-container-hover` | `light-dark(var(--sf-success-50--alfa-16), var(--sf-success-50--alfa-28))` |
| `--sf-success-state-hover` | `light-dark(var(--sf-success-50--alfa-4), var(--sf-success-90--alfa-4))` |
| `--sf-info-hover` | `light-dark(var(--sf-info-35), var(--sf-info-85))` |
| `--sf-info-container-hover` | `light-dark(var(--sf-info-50--alfa-16), var(--sf-info-50--alfa-28))` |
| `--sf-info-state-hover` | `light-dark(var(--sf-info-50--alfa-4), var(--sf-info-90--alfa-4))` |

## Utilizzo

### Scegliere il ruolo

| Obiettivo | Classi |
| :--- | :--- |
| Icona dello stesso colore del testo accanto | `fill-current` |
| Icona di accento o di stato | `fill-primary`, `fill-secondary`, `fill-tertiary`, `fill-error`, `fill-warning`, `fill-success` |
| Figura grande o sfondo di un’illustrazione | `fill-*-container` |
| Grafica neutra | `fill-on-surface`, `fill-on-surface-variant`, `fill-surface-*` |
| Evidenziazione sopra altri elementi grafici | `fill-*-state-select`, `fill-*-container-strong` |

### Icona del colore del testo

`fill-current` usa il colore del testo dell’elemento. Quando cambia il testo cambia anche l’icona, per esempio al passaggio del puntatore su un link.

```html
<a class="flex items-center gap-1 color-primary" href="#">
  <svg class="svg-1 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  Scarica
</a>
```

### Al passaggio del puntatore

Le classi `hover:fill-*` esistono per i ruoli `surface-container`, `on-surface`, `primary`, `secondary`, `tertiary`, `error`, `warning` e `success`, per i relativi contenitori (`hover:fill-primary-container` …) e per i ruoli semitrasparenti (`hover:fill-primary-state` …). Applicano il colore di hover del ruolo (`--sf-primary-hover` …) al posto di quello base. Per esempio, `fill-primary hover:fill-primary` cambia tonalità al passaggio del puntatore. L’elenco completo si trova nella tabella delle classi.

## Limiti

- La riga delle condizioni sotto la tabella non menziona `hover:` perché le regole di hover di questa famiglia si trovano nel suo file CSS principale. Le classi `hover:fill-*` elencate nella tabella sono disponibili.
- `hover:fill-surface-state` e le altre classi `hover:fill-*-state` non hanno una variante identica senza prefisso. La classe ordinaria del ruolo semitrasparente si chiama `fill-*-state-select` o `fill-*-container-strong`.
- La classe di riempimento non modifica una figura con il colore impostato tramite l’attributo `style`. Ha invece la precedenza sull’attributo `fill`.

## Vedi anche

- [Colore del tratto](/it/utilities/svg/svg-stroke-color/)
- [Riempimento SVG con colori di marca](/it/utilities/svg/svg-fill-brand/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
