---
title: "Skalen und Basiseinheit"
description: "Skalen legen gemeinsam verwendete Reihen zulässiger Werte fest."
---

# Skalen und Basiseinheit

Alle Größen des Frameworks werden aus Skalen abgeleitet und nicht beliebig festgelegt. Hier ist die Grundeinheit, die Skala der Primitivs und die entsprechenden Stufen.

## Größen aus den Skalen wählen

Skalen sind gemeinsame Reihen erlaubter Werte. Sie bieten dem Interface Rhythmus und ermöglichen es, Größen zentral, über eine Variable, zu verändern.

### Wozu dienen die Skalen?

Der Interface wird ruhig gelesen, wenn darin wenige verschiedene Größen vorhanden sind und diese eine Ordnung aufweisen. Skalen liefern drei Dinge:

- **Rhythmus.** Abstände, Höhen und Schriftgrößen folgen demselben Raster und passen zusammen.
- **Zentrales Ändern.** Der Vorschlag ändert eine Variable und nicht hunderte Werte im CSS.
- **Adaptivität ohne unnötige Regeln.** Das Rolle-Wert ändert sich automatisch zwischen mobilen und Desktop-Modus; der Komponente ist kein spezielles Regel für die Bildschirmbreite erforderlich (siehe [Adaptive Größen](/de/guide/size-and-type/adaptive-sizing/)).

### Drei Ebenen für Größenangaben

| Stufe | Was ist das? | Beispiele | Wann wählen? |
| :--- | :--- | :--- | :--- |
| Primitive Elemente | Unveränderbare Stufen der Grundskala in `rem` | `--sf-b6`, `--sf-c2`, `--sf-px` | Genaue Systemgröße oder Basis für Ihren Token benötigt? |
| Adaptive Skalen | Gleichmäßige Stufen mit mobilen und desktop-Werten | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Rhythmus des Interfaces und des Textes |
| Rollen | Werte mit Zuweisung | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | Fast immer im Anwendungscode |

Die Rolle bezieht sich auf eine Stufe der Skala, die Stufe auf einen Primitiv. Wenn ein Projekt die Skala neu einstellt, ändern sich die Rollen entsprechend.

### Auswahlreihenfolge

Im CSS des Projekts wird der Wert in folgender Reihenfolge gewählt:

1. bereitgestellte Hilfsprogramm oder Token-Rolle mit der erforderlichen Funktion;
2. Stufe der adaptiven Skala;
3. Primitive `--sf-a0`…`--sf-i9`, falls genau die Größe erforderlich ist;
4. eigener Token des Projekts, der auf den systemeigenen verweist.

Regeln:

- Es ist nicht erlaubt, nackte Zahlen im AnwendungscSS zu verwenden.
- Pixel in Referenztabellen – nur ein Equivalenz für das Verständnis, kein Empfehlung.
- Ausnahme – Geometrie, die vom Browser gemessen wird: Koordinaten eines Popup-Fensters, Position bei Drag-and-Drop, Breite der Scrollleiste. Dies ist keine Designentscheidung, sondern ein Messwert, der in Pixeln bleibt.

### Arten von Werten

Jeder Größe ist ein Werttyp zugeordnet. Die Darstellung von Werten in der Klasse wird in [Werte](/de/guide/utilities/values/) beschrieben.

| Art | Beispiele | Aus welchem Punkt? |
| :--- | :--- | :--- |
| Größenbezogene | `0`, `px`, `a4`, `c2` | Skala von Primitiven ([Grundeinheit und Skala von Primitiven](#basiseinheit-und-grundwertskala)) |
| Gleichwertige | `1/4`, `1/3`, `1/2`, `1`…`12` | Adaptive Skalen ([Gleichmäßige Stufen](#aufeinander-abgestimmte-stufen)) |
| Prozente und Anteile | `25`, `50`, `full` | Anteile der Breite und Höhe |
| Farbliche | `primary`, `surface-container` | Farbrollen ([Farbrollen](/de/guide/colour/colour-roles/)) |
| Richtungen und Ausrichtung | `inline-start`, `start`, `center` | Logische Seiten ([Textrichtung](/de/guide/size-and-type/directions/)) |

### Siehe auch

- [Grundeinheit und Skala von Primitiven](#basiseinheit-und-grundwertskala) – Skala von Primitiven.
- [Anpassbare Größen](/de/guide/size-and-type/adaptive-sizing/) – anpassbare Größen.
- [Werte](/de/guide/utilities/values/) erklärt die Schreibweise von Werten in Klassen.

## Basiseinheit und Grundwertskala

Die Skala der Primitivs ist eine unveränderliche Reihe von Größen in `rem`, auf der alle anderen Skalen basieren. Sie liefert genaue systematische Größen und ermöglicht die Umrechnung von Pixeln des Mockups in Stufen und umgekehrt.

### Warum `rem`?

Alle Größen des Frameworks sind in `rem` angegeben, also in Anteilen des Root-Keils des Browserfensters. Das Framework **verändert** den Root-Keil weder auf Mobilgeräten noch auf Desktop-Systemen. Wenn der Benutzer die Schriftgröße in den Browser-Einstellungen vergrößert, wächst das Interface vollständig und proportional: Text, Buttons, Abstände und Ecken wachsen entsprechend.

Daraus folgt: Ein Pixelwert ist kein Vertrag. Alle Tabellen in diesem Abschnitt wurden bei `1rem = 16px` berechnet. Bei einem anderen Grundschriftgröße werden die Pixel anders sein, die Skala bleibt jedoch unverändert.

Der Hauptkern der Seite wird auf `body` (oder auf den externen Container der Anwendung) zugewiesen, nicht auf `html`.

### Buchstabe und Ziffer

Primitive werden mit Buchstaben und Zahlen bezeichnet: `a4`, `b6`, `d2`. Der Buchstabe wählt die Gruppe (Intervall und Schrittweite) aus, die Ziffer bestimmt die Schrittnummer innerhalb der Gruppe. Es gibt neun Gruppen, in jeder sind zehn Stufen.

| Gruppe | Anfang | Schritt | Letzte Stufe |
| :--- | ---: | ---: | ---: |
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

Ab dem B wird jede nächste Buchstabe verdoppelt und der Anfang sowie der Schritt. Die Gruppe A ist ein besonderer Fall: Es handelt sich einfach um Pixel von 0 bis 9.

Die relative Genauigkeit der Skala ist konstant: unten unterscheiden sich einzelne Pixel, oben hunderte von Pixeln. Bei einer größeren Auflösung ist ein Unterschied von ein bis zwei Pixeln nicht erkennbar, und solche Stufen sind nicht erforderlich.

Alle neunzig Primitive (Pixel – bei `1rem = 16px`):

| Token | rem | px | Token | rem | px | Token | rem | px |
| :--- | ---: | ---: | :--- | ---: | ---: | :--- | ---: | ---: |
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Token | rem | px | Token | rem | px | Token | rem | px |
| :--- | ---: | ---: | :--- | ---: | ---: | :--- | ---: | ---: |
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Token | rem | px | Token | rem | px | Token | rem | px |
| :--- | ---: | ---: | :--- | ---: | ---: | :--- | ---: | ---: |
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

Beispiel zeigt die Primitiven im eigenen CSS-Projekt:

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

Ein Primitiv ersetzt keine Rolle. Wenn der Wert eine dauerhafte Rolle des Interfaces ausdrückt, erstellen Sie eine Projektvariable mit einem klaren Namen und verweisen darauf.

### Zwischen Skalenwerten und Pixeln umrechnen

Von Stage zu Pixel:

```text
Pixel = Anfang der Gruppe + Schritt × Zahl

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

Von Pixeln zur Stufe:

1. Finden Sie die Gruppe: das größte Vorwort, das nicht größer als die Zahl ist.
2. Subtrahieren Sie das Anfangsdatum.
3. Teilen Sie den Rest durch die Schrittweite der Gruppe. Das Ergebnis ist die Ziffer.

```text
48 px → Gruppe D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → Gruppe B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

Wenn der Quotient keine ganze Zahl ergibt, gibt es keine exakte Stufe. Dann nimm die nächstgelegene. Die Skala ist eine gemeinsame Reihe und kein Mittel, um jede Zahl darzustellen: ein Ausnahme ist teurer als der Unterschied von zwei Pixeln.

**Wie man im Kopf rechnet.** Es genügt, die Folge der Verdoppelungen zu merken: die Anfangsgruppen 10, 20, 40, 80, 160, 320, 640, 1280, die Schritte 1, 2, 4, 8, 16, 32, 64, 128. Der Buchstabe bestimmt beide Werte gleichzeitig.

### Sonderwerte

- `--sf-0` — null.
- `--sf-auto` — `auto`.
- `--sf-px` — genau ein CSS-Pixel. Dies ist **kein** Anfang der zweiten Skala, sondern ein benannter Abstand für Haarlinien: Grenzen, Trennungen, Umrisse, Fokusringe. `--sf-a1` eignet sich hier nicht: Es ist in `rem` definiert und wächst mit der Schriftgröße, während die Rahmenstärke dagegen konstant bleibt.

### Größen für das Layout

Drei Werte für die Seite mit Panels. Es handelt sich um Größen, nicht um Layouts: Die Seite begrenzt ihre Platzierung, den Platz, den sie besitzt.

| Variable | Wert | Verwendung |
| :--- | :--- | :--- |
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48rem | Spaltenbreite der Lesekolonne: Korrespondenz, Artikel zwischen den Paneeleien |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25rem | Breite der Leiste, die sich an der Ecke der Seite schmiegt: Chat-Fenster, Hilfe |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42.5rem | Höhe |

Spalte zum Lesen – Stufe der Skala. Eine schwimmende Platte ist keine Stufe, daher wird sie als Summe aus zwei Stufen aufgefasst: Werte außerhalb der Skala des Frameworks werden nicht erfinden. Der Satz, der eine schwimmende Platte benötigt, nimmt diese anstelle der nächstgelegenen Stufe.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

An den angedockten Panelen neben dem Lesesäule wird normalerweise ein eigener Anhebepunkt benötigt – siehe [Seitenpanel](/de/smart/overlays/drawer/#angedocktes-panel).

### Vielfache von vier

Die endgültige Höhe des sichtbaren Elements (Schaltflächen, Felder, Listenzeilen, Textzeilen) ist ein Vielfaches von `0.25rem`, also 4 Pixel bei `1rem = 16px`. Die inneren Teile können nicht ein Vielfaches sein, die endgültige Höhe ist jedoch immer ein Vielfaches. Die Höhe aller Steuerelemente sowie die Höhe der Textzeilen folgt dieser Regel; bei Überschriften gibt es drei Zeilenhöhen, die nicht ein Vielfaches sind – 18 und 26 Pixel (siehe [Eine Leiter der Größen](/de/guide/size-and-type/size-ladder/) und [Typographie](/de/guide/size-and-type/typography/)).

### Siehe auch

- [Gleichmäßige Stufen](#aufeinander-abgestimmte-stufen) – gleichmäßige Stufen adaptiver Skalen.
- [Dicke ](/de/guide/size-and-type/borders-and-radii/#rahmenstärke) – Dicke der Grenze `--sf-px`.
- [Alle Variablen](/de/guide/colour/all-tokens/) – Rollen und adaptive Stufen, die auf Primitiven stehen.

## Aufeinander abgestimmte Stufen

Gleichmäßige Stufen – eine einheitliche Aufzeichnung der Stufen für alle adaptiven Skalen. Sie ermöglicht es, die Größe anhand des Namens zu verstehen, ohne eine Tabelle zu benutzen.

Fast alle adaptiven Skalen des Frameworks werden gleich benannt: `1` – die normale Stufe, Brüche kleiner als diese, ganze Zahlen größer.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
          weniger    normal    mehr
```

`1/2` wird als „normalerweise kleiner“ gelesen, `3` als „signifikant größer“. Abkürzungen wie `sm` und `lg` für Größen werden nicht verwendet, um Verwechslungen mit den Bildschirmbreitenprefixen zu vermeiden (vgl. [Bildschirmbreite: Kontrollpunkte](/de/guide/utilities/conditions/#bildschirmbreite-und-haltepunkte)).

Die gleiche Stufe in verschiedenen Familien bedeutet **eine gleiche Rolle**, aber nicht identische Pixel. `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px) und `--sf-radius-1` (8 px) sind die „normale“ Stufe ihrer Familie. Wo Skalierungen semantisch übereinstimmen, werden sie explizit miteinander verbunden: Die Höhe des Kontrollgrößen `1` wird aus der Höhe des Textzeilen `1` ([Eine Leiter der Größen](/de/guide/size-and-type/size-ladder/)) gebildet, der Winkel des Blockstufen `3` aus dem Abstand der Stufe `3` ([Rundungen](/de/guide/size-and-type/borders-and-radii/#abgerundete-ecken)).

### Siehe auch

- [Adaptive Größen](/de/guide/size-and-type/adaptive-sizing/): die Werte jeder Stufe für Mobilgeräte und Desktop.
- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): Größenstufen der Komponenten.
- [Bildschirmbreite und Breakpoints](/de/guide/utilities/conditions/#bildschirmbreite-und-haltepunkte): Präfixe für die Breite des Ansichtsfensters.
