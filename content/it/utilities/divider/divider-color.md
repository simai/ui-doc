---
title: "Colore del divisore"
description: "Applica un ruolo cromatico del tema alle linee tra elementi adiacenti di un contenitore."
---

# Colore del divisore

Applica le classi `divider-{colore}` al contenitore per colorare le linee disegnate dalle classi di [spessore del divisore](/it/utilities/divider/divider-width/). Scegli `divider-outline-variant` per una separazione discreta e `divider-outline` per renderla più evidente. Usa i ruoli di accento o di stato quando il colore della linea comunica un’informazione.

## Esempio

### Ruoli

Gli elenchi usano `divider-y-2`. L’etichetta sotto ciascuno indica la classe del colore.

:::example {id="utilities/divider/divider-color" label="Ruoli cromatici del divisore"}
:::

### Passaggio del puntatore

Con il prefisso `hover:` il colore cambia quando il puntatore entra nel contenitore. Prova a passarlo sull’elenco.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:divider-transparent`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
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
| Linee discrete per elenchi o menu | `divider-outline-variant` |
| Linee marcate | `divider-outline` |
| Accento | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| Stato | `divider-error`, `divider-warning`, `divider-success` |
| Colore del testo del contenitore | `divider-current` |
| Linea presente ma invisibile | `divider-transparent` |

Per disegnare la linea occorre anche una classe di spessore.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">In arrivo</li>
  <li class="p-y-2">Inviati</li>
</ul>
```

Ogni classe ha un alias con `divide-` al posto di `divider-`: `divide-primary` equivale a `divider-primary`. Nel markup usa `divider-`.

## Limiti

- `hover:` si attiva al passaggio sul contenitore, non sulla singola voce.
- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Spessore del divisore](/it/utilities/divider/divider-width/)
- [Opacità del divisore](/it/utilities/divider/divider-opacity/)
- [Colore del bordo](/it/utilities/border/border-color/)
