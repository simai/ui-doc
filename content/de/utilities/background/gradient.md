---
title: "Vordefinierte Farbverläufe"
description: "Sechs vorbereitete Gradienten für die Seite der Seite: Lichteffekt, Farbton, lebendige Markierung, Cover, Untertönen unter der Unterschrift und Abnahme an der Kante."
---

# Vordefinierte Farbverläufe

Gradient schmückt die Seite, ohne dem Lesen zu widersprechen: das Leuchten hinter dem ersten Bildschirm, ein leichter Farbton unter dem Abschnittsheader, ein heller Tarif-Abzeichen, eine Hintergrundumschaltung ohne Foto, ein Verdunkeln unter dem Bildunterschrift und ein Verschwinden an der Kante eines langen Textes. Jeder Typ ist ein eigener Klassentyp `gradient-<Typ>`; die Farben werden ausschließlich aus den Tönen der Palette und den Transparenzstufen gewählt, weshalb der Gradient sich automatisch an die helle oder dunkle Thematik anpasst. Der Gradient liegt stets über dem flächenhaften Hintergrund des Bereichs.

Beliebige Übergänge aus ihren Punkten bleiben auf den Seiten [Gradientansicht](/de/utilities/background/background-gradient-type/) und [Gradientpunkte](/de/utilities/background/background-gradient-stops/).

## Beispiel

### Sechs Arten

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Farbe und Richtung

Die Farbe bestimmt `gradient-color-<Farbton>`, die zweite Farbe — `gradient-to-<Farbton>`, die Richtung — `gradient-dir-<Seite>`. Ohne diese werden die primary- und tertiary-Themen verwendet.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Kraft

Die Transparenz von Art-arten (`gradient-glow`, `gradient-tint`) – vier Stufen der Transparenz: 8, 12, 16 (Standard) und 24. Nehmen Sie unter dem Text 8 oder 12.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Unterschrift auf dem Bild

`gradient-scrim` schattiert den unteren Bereich des Bildes sanft aus, damit die weiße Beschriftung auf jedem Foto lesbar ist; `gradient-scrim-plate` – eine feste dunkle Fläche unter der kurzen Beschriftung.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim und gradient-scrim-plate"}
:::

## Klassen

| Klasse | Wirkung |
| :--- | :--- |
| `gradient-glow` | Zwei weiche, durchscheinende Farbflecken in den oberen Ecken, etwa für den Einstiegsbereich oder einen Leerzustand |
| `gradient-glow-spot` | zusammen mit `gradient-glow`: ein rundes Fleck (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | Transparenter Farbton vom Rand aus, der sich auf `--sf-gradient--tint-size` vermindert |
| `gradient-duo` | Gleichmäßiger Übergang aus zwei Farbtönen; Text, Symbole und Buttons innerhalb nehmen den weißen Farbton auf. |
| `gradient-cover` | heller (im dunklen Thema – dunkler) Übergang eines Farbton zu seinem Textton; für Schutzumschläge |
| `gradient-scrim` | Dunkelung mit Unterschrift auf dem Bild, weißer Text |
| `gradient-scrim-plate` | mit `gradient-scrim`: stetige dunkle Leinwand anstelle des Übergangs |
| `gradient-fade` | Maske: der Rand des Elements verschwindet sanft auf `--sf-gradient--fade-size` |
| `gradient-text` | Gradient im Text in Buchstaben |
| `gradient-color-<Farbton>` | Hauptfarbe: `primary`, `secondary`, `tertiary` oder eine Farbtonvariation der Palette (`red` … `gray`); ebenso `sf-hue-<Farbton>` |
| `gradient-to-<Farbton>` | Farbwechsel zweiter Farbe |
| `gradient-strength-8`, `-12`, `-16`, `-24` | Kraft transparenter Arten |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Richtung des Übergangs |

## Variablen

| Variable | Einstellung |
| :--- | :--- |
| `--sf-gradient--angle` | Übergangswinkel; Klassen `gradient-dir-*` ändern ihn |
| `--sf-gradient--strength` | Kraft transparenter Arten, Standardwert 16 |
| `--sf-gradient--tint-size` | Auf welcher Distanz geht `gradient-tint` aus? |
| `--sf-gradient--fade-size` | Ausbreitungsbreite `gradient-fade` |
| `--sf-gradient--scrim-ramp` | Höhe der glatten Teil `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | Ort und Größe der Fleckbildung `gradient-glow-spot` |

## Anwendung

| Aufgabe | Klasse |
| :--- | :--- |
| erster Bildschirm, leerer Zustand | `gradient-glow` |
| Überschrift des Abschnitts, Einstellkarte | `gradient-tint` |
| aufgesetzte Marke: Tarif, Aufforderung | `gradient-duo` |
| Umschlag ohne Foto, Verschluss ab 64 px | `gradient-cover` |
| Unterschrift über dem Foto | `gradient-scrim` |
| Hinweis auf weiteren Inhalt bei abgeschnittenem Text | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Einschränkungen

- Der Gradient definiert `background-image` und ersetzt den Hintergrund des gleichen Elements; das Foto legen Sie in ein separates Element unter `gradient-scrim`.
- Transparente Elemente werden über den Hintergrund des Bereichs gerendert: Weisen Sie dem Element einen festen Hintergrund (`bg-surface-page`, `bg-surface-container`) zu.
- Avatar sind weiterhin flach; `gradient-cover` – für Verschraubungen mit 64 px.

## Siehe auch

- [Gradientansicht](/de/utilities/background/background-gradient-type/)
- [Gradientenpunkte](/de/utilities/background/background-gradient-stops/)
- [Hintergrundfarbe](/de/utilities/background/background-color/)
