---
title: "Seitenverhältnis"
description: "Legt das Verhältnis von Breite zu Höhe fest, etwa für ein Quadrat oder das Format 16 : 9."
---

# Seitenverhältnis

Mit `aspect-{Breite}x{Höhe}` setzen Sie die CSS-Eigenschaft `aspect-ratio`. Der Browser berechnet die fehlende Abmessung aus der vorgegebenen. So behalten Bilder, Videos, Karten und Platzhalter bei jeder verfügbaren Breite ihre Form.

## Beispiel

### Quadratische und breite Formate

Alle Beispiele sind gleich breit. Die jeweils darüber angegebene Klasse bestimmt die Höhe.

:::example {id="utilities/layout/aspect-ratio" label="Seitenverhältnisse"}
:::

### Seitenverhältnis je nach Bildschirmbreite

Mit einem Breakpoint-Präfix gilt die Klasse ab der angegebenen Breite. Ändern Sie die Breite des Vorschaufensters. Unterhalb von `sm` ist die Fläche quadratisch, ab `sm` hat sie das Format 16 : 9.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 und sm:aspect-16x9"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:aspect-1x1`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Eine Abmessung vorgeben und die andere berechnen lassen

Geben Sie die Breite vor, zum Beispiel mit `w-full`, und lassen Sie den Browser die Höhe automatisch berechnen. Mit [`object-cover`](/de/utilities/objects/object-fit/) füllen Bilder und Videos die Fläche ohne Verzerrung.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Das passende Seitenverhältnis wählen

- `aspect-1x1` für Avatare, Icons und quadratische Katalogkacheln.
- `aspect-4x3` und `aspect-3x2` für Fotos im Querformat.
- `aspect-16x9` für Videos und Titelbilder.
- `aspect-21x9` für breite Banner und Streifen.
- `aspect-3x4` für Porträts und Buchcover.
- Mit `aspect-auto` heben Sie das feste Seitenverhältnis auf, etwa auf schmalen Bildschirmen.

Für Bilder stehen dieselben Seitenverhältnisse zur Verfügung. Die bisherigen Klassen `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1` und `aspect-9x16` funktionieren bis zum 1. Januar 2027.

### Unterschiedliche Seitenverhältnisse je nach Bildschirmbreite

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Einschränkungen

- Sind Breite und Höhe ausdrücklich festgelegt, bleibt das Seitenverhältnis wirkungslos. Mit `aspect-ratio` berechnet der Browser nur eine automatische Abmessung.
- Ist der Inhalt höher als die berechnete Höhe, wächst das Element mit. Mit [`overflow-hidden`](/de/utilities/layout/overflow/) oder [`min-h-0`](/de/utilities/sizes/min-height/) behalten Sie das Seitenverhältnis bei.
- Die verfügbaren Seitenverhältnisse sind fest vorgegeben. Weitere Verhältnisse können Sie in Ihrem Projekt-CSS mit `aspect-ratio` festlegen.

## Siehe auch

- [Inhalte in eine Fläche einpassen](/de/utilities/objects/object-fit/)
- [Breite](/de/utilities/sizes/width/)
- [Höhe](/de/utilities/sizes/height/)
