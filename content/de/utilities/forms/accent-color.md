---
title: "Akzentfarbe"
description: "Färbt den markierten Flagge, den ausgewählten Schalter und den ausgefüllten Teil des Schiebers in der Farbe der Thema."
---

# Akzentfarbe

Die Klassen `accent-*` setzen `accent-color`. Dadurch können native Formularelemente wie Kontrollkästchen, Optionsfelder und Schieberegler eine Akzentfarbe des Themes übernehmen.

## Beispiel

### Farbrollen

Jeder Paar wird eine Klasse auf dem Flag und auf dem Schalter zugeordnet. `accent-current` nimmt die Textfarbe des Formularelements selbst, weshalb eine Farbklasse neben dem Element platziert wird.

:::example {id="utilities/forms/accent-color" label="Akzentfarben nach Farbrolle"}
:::

### Ausrichtung

Der Präfix `hover:` ändert die Farbe, solange der Zeiger über dem Element ist. Positionieren Sie den Zeiger über dem Häkchen und über dem Schieberegler.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:accent-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Anwendung

Die Eigenschaft erbt sich: Eine Klasse auf dem Formularelement färbt nur das jeweilige Element, eine Klasse auf der Wrapper-Element färbt alle Schaltflächen und Schaltzeichen innerhalb. Die Farbe der Markierung wählt der Browser automatisch aus, um sie auf dem gewählten Akzent lesbar zu machen.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Benachrichtigungen empfangen
</label>
```

Statusrollen eignen sich für Zustimmung zu Bedingungen (`accent-success`) oder zu gefährlichen Handlungen (`accent-error`); die Hauptentscheidung überlassen Sie bitte `accent-primary`. Die Rollen wechseln gemeinsam mit dem Thema, weshalb eine Klasse sowohl in hell als auch in dunkler Farbtema angezeigt wird.

## Einschränkungen

- `accent-color` gilt nur für Elemente, die der Browser selbst zeichnet: `checkbox`, `radio`, `range`, `progress`. Dem Element mit `appearance-none` sowie den Framework-Komponenten mit eigener Struktur bedarf ein eigener Farbwert.
- Die Form des Icons, die Stärke der Rahmenlinie und die Klasse der Größe ändert der Browser.
- `accent-transparent` macht den Hintergrund transparent und das Flagge-Zustand wird nicht mehr sichtbar. Verwenden Sie es nicht ohne einen anderen Hinweis auf die Auswahl.

## Siehe auch

- [Stil zurücksetzen](/de/utilities/forms/appearance/)
- [Fahrscheibenfarbe ](/de/utilities/forms/caret-color/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
- [Flag](/de/components/forms/checkbox/)
