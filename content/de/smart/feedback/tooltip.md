---
title: "Tooltip"
description: "Zeigt kurzen Text, eine Erläuterung und einen Pfeil an. Die aufrufende Komponente steuert Sichtbarkeit und Position."
---

# Tooltip

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

Ein Tooltip zeigt kurze Informationen neben einem Element, etwa den aktuellen Wert eines Schiebereglers, eine Erläuterung zu einer Zahl oder ein Tastenkürzel. Die aufrufende Komponente, zum Beispiel der [Bereichsregler](/de/smart/forms/range-slider/), erkennt das Überfahren mit dem Zeiger und positioniert den Tooltip.

Soll beim Überfahren oder Fokussieren einer Schaltfläche oder eines Feldes ein Tooltip erscheinen, verwenden Sie den [klassenbasierten Tooltip](/de/components/overlays-media/tooltip/).

## Beispiel

:::example {id="smart-components/tooltip/overview" label="Tooltip-Flächen"}
:::

## Markup

Geben Sie den anzuzeigenden Text an:

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Änderungen speichern"
  supporting-text="Strg + S"></sf-tooltip>
```

`text` enthält die Hauptaussage, `supporting-text` eine Erläuterung oder ein Tastenkürzel. Ein bis zwei kurze Sätze genügen. Mit den Slots `text` und `supporting-text` ersetzen Sie die Zeichenfolgen durch Markup. `content` ersetzt den gesamten Inhalt, `tail` den Pfeil.

## Varianten

### Darstellung

`appearance` · Standardwert `dark` · [Attributreferenz](#attribute)

`dark` liefert die kontrastreiche dunkle Standardfläche. `light` zeigt eine helle Fläche ohne Rand. Verwenden Sie sie auf abgedunkeltem oder farbigem Hintergrund, damit sie sich abhebt.

:::example {id="smart-components/tooltip/appearance" label="Helle und dunkle Tooltip-Fläche"}
:::

Die Größe ist für alle auslösenden Elemente gleich: 12 px Schriftgröße bei 16 px Zeilenhöhe und 4 × 8 px Innenabstand. Das frühere Attribut `size` hat keine sichtbare Wirkung. Bis zum 1. Januar 2027 wird jeder Wert außer `1/3` in `SF.deprecations` vermerkt.

### Pfeilposition

`arrow` · Standardwert `none` · [Attributreferenz](#attribute)

Der Pfeil zeigt auf das zugehörige Element. Mit `bottom-center`, `bottom-inline-start` und `bottom-inline-end` sitzt er unten, mit `top-center` oben. `inline-start` und `inline-end` platzieren ihn am logischen Zeilenanfang bzw. -ende. Bei `none` entfällt der Pfeil.

:::example {id="smart-components/tooltip/arrow" label="Pfeilpositionen"}
:::

## Verhalten

### Tooltip am auslösenden Element

Das auslösende Element blendet den Tooltip bei Mauszeigerkontakt und Tastaturfokus ein. Eine [Symbolschaltfläche](/de/smart/actions/icon-buttons/#attribute) kann ihren Namen mit dem Attribut `tooltip` ohne zusätzliches Markup anzeigen. Für andere Auslöser erstellen Sie die Fläche wie beim [klassenbasierten Tooltip](/de/components/overlays-media/tooltip/) mit `sf-tooltip` und verknüpfen sie über `data-tooltip` und `aria-describedby` mit dem Element.

## Barrierefreiheit

- Der Tooltip ergänzt den zugänglichen Namen. Eine Symbolschaltfläche erhält ihren Namen über `aria-label` und die Erläuterung über `aria-describedby`.
- Die aufrufende Komponente stellt die Verbindung her. Die Tooltip-Fläche erhält `role="tooltip"`. Ihre `id` steht im Attribut `aria-describedby` des Auslösers.
- Die Tooltip-Fläche erhält keinen Fokus. Links, Schaltflächen und Felder gehören in ein [Popover](/de/smart/overlays/popover/) oder einen Dialog.
- Verzichten Sie am Auslöser auf `aria-expanded` und `aria-haspopup`. Ein Tooltip hat keine aufklappbare Bedienoberfläche.
- Der dekorative Pfeil ist für Screenreader verborgen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `appearance` | Zeichenfolge | `dark` | `light`, `dark` | `dark` zeigt die dunkle, kontrastreiche Standardfläche, `light` eine helle, angehobene Fläche. |
| `size` | Zeichenfolge | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Veraltetes Attribut ohne sichtbare Wirkung (C160 (3), bis 2027-01-01). Alle Tooltips verwenden 12/16 px und 4 × 8 px Innenabstand. Werte außer `1/3` werden in `SF.deprecations` erfasst. |
| `arrow` | Zeichenfolge | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Logische Position des Pfeils. |
| `text` | Zeichenfolge | leer | — | Kurze Hauptaussage. |
| `supporting-text` | Zeichenfolge | leer | — | Optionale ergänzende Erläuterung. |
| `shortcut` | Zeichenfolge | leer | — | Tastenkürzel der Schaltfläche (etwa `mod+b` oder `shift+/`). Nach der Beschriftung erscheinen dezente Tasten der Komponente `kbd`. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tooltip>`, Vertrag `smart.tooltip` in Version `1.5.6` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Freigegeben und in Produkten im Einsatz. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Tooltip erkennbar. Die Komponente vergibt den Namen. Esc schließt den geöffneten Tooltip. Der Fokus bleibt am Auslöser. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tooltip` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tooltip` |

## Siehe auch

- [Klassenbasierter Tooltip](/de/components/overlays-media/tooltip/) für Mauszeigerkontakt und Fokus.
- [Popover](/de/smart/overlays/popover/) für interaktive Inhalte.
