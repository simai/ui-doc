---
title: "Textfarbe"
description: "Setzt die Textfarbe über eine Farbrolle, die sich automatisch an das helle oder dunkle Theme anpasst."
---

# Textfarbe

Die Klassen `color-*` verwenden Farbrollen des Themes. Dazu gehören Text auf Oberflächen (`color-on-surface`), Akzent- und Statusfarben (`color-primary`, `color-error`) sowie Text auf entsprechend eingefärbten Flächen. Die Rollen passen sich an das helle oder dunkle Theme an. Für die einzelnen Palettenstufen gibt es keine eigenen Klassen. Farben außerhalb der Rollen finden Sie in der [statischen Palette](/de/guide/colour/palettes/#statische-palette).

## Beispiel

### Text auf Oberflächen

Die Beispiele zeigen drei Abstufungen auf einer normalen Oberfläche, Text auf einer inversen Oberfläche und zwei feste Textfarben. Wechseln Sie das Theme der Website. Die Farbrollen passen sich an, die Werte von `-fixed` bleiben erhalten.

:::example {id="utilities/text-formatting/text-color" label="Textrollen auf Oberflächen"}
:::

### Akzent- und Statusfarben

Akzent- und Statusrollen auf einer normalen Oberfläche.

:::example {id="utilities/text-formatting/text-color-accent" label="Akzent- und Statusrollen"}
:::

### Text auf farbigem Hintergrund

Die Textfarbe `color-on-*` ist für die zugehörige Hintergrundfarbe `bg-*` vorgesehen.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* auf farbigen Flächen"}
:::

### Text und Symbole auf Containern

Auf einem Container mit der dezenten Hintergrundfarbe `bg-*-container` erhält der Text `color-on-*-container` und das Symbol `color-on-*-container-graphic`.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container und -graphic"}
:::

### Zustände

Das Präfix wendet die Farbe nur im jeweiligen Zustand an. Bewegen Sie den Mauszeiger über das erste Beispiel, fokussieren Sie das zweite mit der Tabulatortaste oder einem Klick und halten Sie das dritte gedrückt.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: und active:"}
:::

### Besondere Farbwerte

Mit `color-inherit` und `color-current` können auch Elemente mit eigener Farbe, etwa Schaltflächen, die Farbe ihres Elternelements übernehmen. `color-transparent` macht den Text unsichtbar.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `color-{Wert}` | `color: var(--sf-{Wert})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{Wert}` | `color: var(--sf-on-{Wert})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{Wert}` | `color: var(--sf-on-surface-{Wert})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{Wert}-container` | `color: var(--sf-on-{Wert}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{Wert}-container-graphic` | `color: var(--sf-on-{Wert}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Die weiteren im Änderungsprotokoll unter `utility-c17-legacy-palette-classes` aufgeführten Klassen bleiben bis zum 1. Januar 2027 verfügbar. Verwenden Sie für neues Markup eine möglichst ähnliche Farbrolle, etwa `color-on-surface`. Hinweise zum Umstieg finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/).

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `active:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `active:color-transparent`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | vom Theme festgelegt |
| `--sf-on-hue` | vom Theme festgelegt |
| `--sf-on-hue-container` | vom Theme festgelegt |
| `--sf-on-hue-container-graphic` | vom Theme festgelegt |

## Verwendung

### Text auf Oberflächen

Für gewöhnlichen Text auf einer Oberfläche gibt es drei Abstufungen:

| Klasse | Verwendung |
| :--- | :--- |
| `color-on-surface` | Fließtext |
| `color-on-surface-variant` | Ergänzende Texte wie Erläuterungen, Beschriftungen und Metadaten |
| `color-on-surface-inverse` | Text auf einer inversen Oberfläche `bg-surface-inverse` |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">Überschrift und Haupttext</h2>
  <p class="color-on-surface-variant">Ergänzende Beschreibung oder Metadaten</p>
</article>
```

`color-on-surface-fixed` und `color-on-surface-inverse-fixed` behalten ihre Farbe beim Themewechsel. Verwenden Sie sie auf Hintergründen, die sich ebenfalls nicht ändern, etwa auf einem Foto.

### Akzente und Statusmeldungen

`color-primary`, `color-secondary` und `color-tertiary` sind Akzentfarben. `color-success`, `color-warning` und `color-error` kennzeichnen Erfolgs-, Warn- und Fehlerzustände. `color-on-surface-disabled` ist die Textfarbe für deaktivierte Elemente. Für informative Meldungen gibt es die Statusrolle `info`.

Kombinieren Sie auf farbigen Flächen die passende Text- und Hintergrundrolle. Auf `bg-primary` verwenden Sie `color-on-primary`, auf `bg-primary-container` verwenden Sie `color-on-primary-container`. Auch ein Kindelement mit `color-on-primary` übernimmt auf einer kräftigen Fläche mit `bg-<Rolle>` die zugehörige Vordergrundfarbe. Ein eingebettetes `code`-Element in einer farbigen Kennzeichnung leitet seine Text- und Hintergrundfarbe bereits von dieser ab. Die Endung `-graphic` ist für Symbole und Grafiken auf einem Container vorgesehen. Für Text verwenden Sie die Variante ohne diese Endung.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">Speichern fehlgeschlagen</span>
</div>
```

### Zustände

Die Präfixe `hover:`, `focus:` und `active:` ändern die Farbe beim Überfahren, Fokussieren oder Drücken. `focus:` reagiert auf jede Fokussierung, auch per Mausklick.

```html
<a class="color-on-surface hover:color-primary" href="/de/">Dokumentation</a>
```

## Einschränkungen

- `color-secondary` bezeichnet eine Akzentrolle. Verwenden Sie für ergänzende Texte `color-on-surface-variant`.
- Das fast transparente Token `--sf-surface-disabled` ist für die Hintergrundfläche eines deaktivierten Elements vorgesehen. Verwenden Sie für dessen Text `color-on-surface-disabled`.
- Für das Token `--sf-on-surface-muted` gibt es keine vordefinierte Klasse. Es ist dezenter als `--sf-on-surface-variant`. Falls Ihr Projekt diese Abstufung benötigt, definieren Sie eine eigene Klasse und prüfen Sie den Kontrast in beiden Themes:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- Die Klassen unterstützen keine Breakpoint-Präfixe. Die Textfarbe hängt daher nicht von der Bildschirmbreite ab.
- Vermitteln Sie die Bedeutung einer Farbe zusätzlich durch Text oder ein Symbol, etwa bei Fehler- und Erfolgsmeldungen.

## Siehe auch

- [Farbrollen](/de/guide/colour/colour-roles/)
- [Farben und Themes](/de/guide/colour/palettes/)
- [Hintergrundfarbe](/de/utilities/background/background-color/)
