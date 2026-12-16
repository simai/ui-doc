---
title: "Rahmenfarbe"
description: "Färbt den Rand des Elements mit dem Farbton der Theme, um sich an helle und dunkle Themen anzupassen."
---

# Rahmenfarbe

`border-{Farbe}` setzt `border-color` anhand einer Farbrolle des Themes. Verwenden Sie `border-outline-variant` für gewöhnliche Trennlinien und `border-outline` für die Kontur eines Eingabefelds. Akzent- und Statusrollen können eine Auswahl, einen Fehler oder einen Erfolg kennzeichnen.

## Beispiel

### Farbrollen

Hauptrollen der Rahmenstruktur. Zu jedem Beispiel – Farbklasse; die Dicke wird durch `border-4` bestimmt.

:::example {id="utilities/border/border-color" label="Farbrollen für Rahmen"}
:::

### Sanfte und flächige Farben

`-container` und `-transparent-overlay` geben einer Rolle eine leichte Rahmen. Die Farben der Oberfläche stimmen mit dem Hintergrund der Seite überein: auf der Ausfüllung sieht der Rahmen wie ein Ausschnitt aus.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay und Oberflächenfarben"}
:::

### Zustände

Der Präfix wendet die Farbe nur im Zustand an. Positionieren Sie den Mauszeiger auf das Feld, klicken Sie dann darauf; halten Sie die Taste gedrückt.

:::example {id="utilities/border/border-color-states" label="hover:, focus: und active:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `border-{Wert}` | `border-color: var(--sf-{Wert})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{Wert}` | `border-color: var(--sf-surface-{Wert})` | `page`, `area`, `veil`, `inverse` |
| `border-{Wert}-container` | `border-color: var(--sf-{Wert}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{Wert}-container-strong` | `border-color: var(--sf-{Wert}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{Wert}` | `border-color: var(--sf-{Wert}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Die weiteren im Änderungsprotokoll unter `utility-c17-legacy-palette-classes` aufgeführten Klassen bleiben bis zum 1. Januar 2027 verfügbar. Verwenden Sie für neues Markup eine möglichst ähnliche Farbrolle, etwa `border-on-surface`. Hinweise zum Umstieg finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/).

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `active:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `active:border-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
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
| `--sf-hue-outline` | vom Theme festgelegt |

## Anwendung

### Wie wird ausgewählt?

| Aufgabe | Klasse |
| :--- | :--- |
| Dezenter Kartenrahmen oder Trennlinie | `border-outline-variant` |
| Feld-Eingabefeldrahmen mit auffälligem Umrandungsdurchmesser | `border-outline` |
| Ausgewählter Element, Fokus | `border-primary` |
| Fehler, Warnung, Erfolg, Informationen | `border-error`, `border-warning`, `border-success`, `border-info` |
| Färbung des Texts in der Rahmenfarbe | `border-current` |
| Ausnahme um den Avatar auf der Insel | `border-surface-area`, `border-surface-page` |
| Sichtbare Rahmen, der die Größen festlegt | `border-transparent` |

Farbklasse umfasst keine Rahmen: Die Dicke wird durch die Klassen [Grenzlinienthickness](/de/utilities/border/border-width/) bestimmt. Die Klasse `border` aus dem Kern enthält einen Rahmen mit 1px Farbe `outline-variant`, die Farbklasse überzeichnet diesen.

```html
<div class="border border-primary radius-surface p-3">Ausgewählter Tarif</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### Rahmen, der Nachbarn nicht verschiebt

Wenn der Rahmen nur im Zustand angezeigt wird, legen Sie ihn vorab transparent fest: die Größen des Elements ändern sich nicht.

```html
<button class="border-2 border-transparent hover:border-primary">Tarif</button>
```

## Einschränkungen

- Das Family hat keine Präfixe für die Bildschirmbreite; es gibt die Zustände `hover:`, `focus:` und `active:`.
- Die Farbe des Rahmens gibt den Programmen für die Bildschirmbarriere keine Informationen zum Status: Fehlerfelder sollten mit dem Text der Meldung verknüpft werden.

## Siehe auch

- [Grenzendiene](/de/utilities/border/border-width/)
- [Stil der Grenze](/de/utilities/border/border-style/)
- [Abgerundete Grenze](/de/utilities/border/border-radius/)
- [Grenzen](/de/guide/size-and-type/borders-and-radii/#rahmen)
