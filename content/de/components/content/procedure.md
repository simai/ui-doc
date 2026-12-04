---
title: "Anleitungsschritte"
description: "Gliedern Sie eine Anleitung in nummerierte Schritte von oben nach unten. Jeder Schritt kann beliebige Inhalte enthalten."
profile: reference
---

# Anleitungsschritte

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Eine Anleitung zeigt nummerierte Schritte von oben nach unten, etwa für Installation, Einrichtung oder Migration. Jeder Schritt kann Absätze, Listen und Code enthalten. Die Nummer steht in einem Kreis auf Höhe der ersten Zeile, eine Linie verbindet sie mit dem nächsten Schritt. CSS-Zähler und Pseudoelemente erzeugen Nummern und Linien ohne JavaScript.

## Beispiel

:::example {id="components/procedure/overview" label="Schrittfolge mit abgeschlossenem Schritt"}
:::

## HTML-Struktur

`<ol class="sf-procedure">` enthält für jeden Schritt ein `<li class="sf-procedure-step">` mit `sf-procedure-title` und `sf-procedure-content`.

- Verwenden Sie `.sf-procedure` auf einem nativen `ol`. Die Komponente entfernt die Standardlistenmarker und nummeriert die Schritte von 1.
- Verwenden Sie `.sf-procedure-step` auf einem nativen `li` für jeden Schritt. Der Marker sitzt in der ersten Spalte und die Überschrift und der Inhalt nehmen die zweite ein.
- `.sf-procedure-title` ist eine kurze, optionale Überschrift, die neben dem Marker zentriert ist. Ohne sie erscheint die erste Zeile des Inhalts neben dem Marker.
- `.sf-procedure-content` stapelt Step-Inhalte in einer Spalte mit Textabstand und setzt seine Blockränder zurück.

Die Verbindungslinie erreicht den Beginn des nächsten Schritts, wodurch Marker in jeder Schritthöhe verbunden bleiben.

Um anzuzeigen, welchen Bildschirm ein Benutzer in einem Workflow erreicht hat, verwenden Sie [`sf-steps`](/de/components/navigation/step/). Eine Prozedur stellt lesbare Anweisungen vor. Ihre Zahl sieht aus wie ein `sf-steps` Marker: ein hohlen Kreis so hoch wie eine Textzeile (24 px, oder 20 auf Telefonen und in kompakten Regionen).

Der `content.steps` Content Block verwendet diese Komponente. `props.current` markiert frühere Schritte als vollständig und der angegebene Schritt als aktuell. Setze `props.layout` auf `timeline` oder `list`. Siehe [Content blocks](/de/guide/layouts/content-and-data/content-types/).

## Varianten

### Ohne Linie

`sf-procedure--list` • [Bezug](#css-klassen)

Verwenden Sie `sf-procedure--list`, um die Verbindungslinie in einer kurzen Liste zu entfernen.

:::example {id="components/procedure/list" label="Kurze Schrittliste"}
:::

## Zustände

Eine Prozedur kann den Platz des Lesegeräts verfolgen. Verwenden Sie `sf-procedure-step--complete`, um einen abgeschlossenen Schritt-Marker mit der Primärfarbe und `sf-procedure-step--current` zu füllen, um den aktuellen Schritt zu skizzieren.

:::example {id="components/procedure/states" label="Abgeschlossener, aktueller und nächster Schritt"}
:::

## Barrierefreiheit

Markieren Sie auch den aktuellen Schritt mit `aria-current="step"`, damit Bildschirmleser ihn identifizieren können. Im erzwungenen Farbmodus verwenden die Markierungslinien und die Verbindungslinie `CanvasText`.
## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-procedure` |
| Bestandteile | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modifikatoren | `sf-procedure--list` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-procedure`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | Füllfarbe der Schrittmarkierung. Standardmäßig bleibt der Kreis wie bei `sf-steps` leer. Abgeschlossene und aktuelle Schritte haben eigene Füllfarben. Bis zum 1. Januar 2027 wird auch der frühere Name `--sf-procedure-marker-background` als Rückfallwert gelesen. | `transparent` |
| `--sf-procedure-marker-color` | Nummer im Marker des nächsten Schritts; Farbe der Erklärung wie beim Marker sf-steps. Abgeschlossener Schritt zeichnet ein Häkchen, aktueller — seine Nummer im Farbton on-primary. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Farbe der Linie zum nächsten Marker. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Breite der Linie zwischen den Markierungen. | `var(--sf-px)` |
| `--sf-procedure-gap` | Zwischen den Stufen klaffen. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | Abstand zwischen Marker und Schrittinhalt: 12 auf jeder Breite und in jeder Dichte, wie vom Marker bis zur Bezeichnung bei sf-steps. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-procedure`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
