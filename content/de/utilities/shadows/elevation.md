---
title: "Oberflächenebenen"
description: "Klassen `elevation-{n}` werden ab dem 01.01.2027 aus dem SIMAI Framework entfernt: Statt einer Klasse gibt es nun zwei, Hintergrund des Ortes und dessen Schatten."
---

# Oberflächenebenen

Die Klassen `elevation-{n}` werden ab **2027-01-01** aus dem SIMAI Framework entfernt. Statt einer Klasse schreiben Sie zwei – den Hintergrund des Ortes und den Schatten dieses Ortes: `bg-surface-popup shadow-overlay` anstelle von `elevation-2` und `elevation-3`. Bis zu diesem Datum erzeugt die Klasse das gleiche Ergebnis wie die Kombination beider. Erstellen Sie keine neuen Orte für diese Klassen.

Die Höhe des Elements – seine Position: auf der Seite, angehoben, pop-up oder Fenster. Die Oberfläche der Position bestimmt den Farbton des sekundären Texts darauf. Wählen Sie ein Paar für Panels, Menüs, modale Fenster und andere Schichten über dem Inhalt.

## Beispiel

### Orte

Leiste mit Hintergrund; unter jeder – ein Paar von Klassen. Wechseln Sie die Website-Thematik: in hellen Bereichen wird der Schatten angezeigt, in dunklen Bereichen wird die helle Oberfläche angezeigt.

:::example {id="utilities/shadows/elevation" label="Vier Orte"}
:::

### Schatten ohne Oberfläche

`shadow-overlay` an der Oberfläche der Seite und ein paar `bg-surface-popup shadow-overlay`. In der hellen Theme sehen sie sich ähnlich; in der dunklen Theme verschmelzen sie mit dem Hintergrund.

:::example {id="utilities/shadows/elevation-compare" label="Eine Schatten und ein Schatten mit der Oberfläche"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Anwendung

### Wie wird ausgewählt?

| Platz | Klassen | Oberfläche | Schatten | Wohin? |
| :--- | :--- | :--- | :--- | :--- |
| auf der Seite | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | Element auf die Seite zurückbringen |
| hochgezogenes | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | eine angehobene Komponente im Strom |
| Popup | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | Menü, Dropdown-Liste, Popover, Hinweis |
| Fenster | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | Dialog und Schleife über der Dunkelung |

Die Oberfläche des Ortes bestimmt `--sf-on-surface-variant`, weshalb der sekundäre Text auf der aufgerückten Leiste lesbar bleibt. Die Klasse `bg-surface-*` – Ort: innerhalb des farbigen Blocks weist den Elementen, die darauf basieren, die Rolle des Themas zu, während die ursprüngliche Klasse `elevation-{n}` dies nicht tat. Welche Komponenten stehen an welchen Orten – im Handbuch [Oberfläche und Schatten](/de/guide/colour/elevation/#komponenten-nach-ebene).

```html
<!-- es war -->
<div class="elevation-2 radius-surface p-2">Menü</div>
<!-- es wurde -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menü</div>
```

Die früheren Namen funktionieren bis zum 1. Januar 2027. Die Klassen `elevation-{n}` entsprechen jeweils einer Kombination aus zwei Klassen: `0` entspricht `bg-surface-page shadow-flat`, `1` entspricht `bg-surface-card shadow-raised`, `2` und `3` entsprechen `bg-surface-popup shadow-overlay`, `4` und `5` entsprechen `bg-surface-popup-nested shadow-modal`. Verwenden Sie bei neuem Markup die jeweilige Kombination. Die Migrationstabelle finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#neue-namen-für-schatten). Der zugehörige Protokolleintrag heißt `utility-c20-elevation-former`.

### Oberflächenebenen in CSS

Ein Platz ist ein Paar: eine Fläche und ihre Schatten. Nehmen Sie sie immer gemeinsam: ein Schatten ohne Fläche ist in einer dunklen Thematik nicht sichtbar.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Konfiguration in der Thema

Schatten werden durch Variablen für Position oder zwei Schattentönen angepasst, ohne die Komponenten zu verändern. Zum Beispiel kann der Schatten des Popup-Elements in einer dunklen Theme entfernt werden – dort zeigt die Oberfläche den Schatten bereits an:

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Einschränkungen

- Klassen `elevation-{n}` verlassen ab 01.01.2027 (`utility-c20-elevation-former`); `sf-upgrade` findet sie und nennt die Paare, schreibt jedoch selbst nicht um: Austausch – zwei Klassen.
- Zwei Klassen für Position definieren `background-color` und `box-shadow`: Eine andere Farbklasse für Hintergrund oder Schatten auf demselben Element streitet mit ihnen.

## Siehe auch

- [Schein des Elements](/de/utilities/shadows/element-shadow/)
- [Oberfläche und Schatten](/de/guide/colour/elevation/)
- [Hintergrundfarbe](/de/utilities/background/background-color/)
- [Grenzen](/de/guide/size-and-type/borders-and-radii/#rahmen)
