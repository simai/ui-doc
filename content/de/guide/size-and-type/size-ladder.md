---
title: "Eine gemeinsame Größenskala"
description: "Die gemeinsame Größenskala legt die Stufen `1/3` bis `3` für alle Komponenten fest."
---

# Eine gemeinsame Größenskala

Die Stufen `1/3` bis `3` bilden die gemeinsame Größenskala. Schaltflächen, Eingabefelder, Tags und Listenzeilen derselben Stufe verwenden einheitliche Höhen und aufeinander abgestimmte Teile. Dadurch lassen sie sich ohne Nachjustieren nebeneinander ausrichten.

Die Felder der Form verwenden nur drei Stufen: `1/2`, `1` und `2`. Das Feld `1/3` wird wie `1/2` dargestellt, und `3` wie `2`, wobei eine Warnung in der Konsole angezeigt wird. Setzen Sie die Schaltfläche neben dem Feld auf dieselbe der drei Stufen (siehe [Felder der Form – drei Größen](#drei-größen-für-formularfelder)).

## Grundregel

Die Komponentengröße entspricht einer **Stufe auf einer gemeinsamen Skala**: `1/3`, `1/2`, `1`, `2` oder `3`. Die Einstellung `size` bestimmt für Schaltflächen, Eingabefelder, Auswahllisten, Tags und Listenzeilen dieselbe Höhe. Eingabefelder unterstützen die Stufen `1/2`, `1` und `2`. Ein Feld der Größe `1` und eine Schaltfläche der Größe `1` lassen sich deshalb ohne Nachjustieren nebeneinandersetzen. Eine Listenzeile der Größe `1` ist so hoch wie ein Bedienelement der Größe `1`.

- Der Komponente kann ihre Skalierung nicht initialisieren.

## Wie sich die Höhe ergibt

Die Höhe eines Bedienelements ergibt sich aus seiner Zeilenhöhe und den beiden vertikalen Innenabständen:

```text
Höhe des Bedienelements = Höhe der Zeile + 2 × vertikaler Abstand
```

Der Rahmen wird als **innerhalb** dieser Höhe betrachtet. Der Schritt `S` nimmt die Höhe der Zeile des Textes desselben Schritts: die Zeile der Schaltfläche `1` ist identisch mit der des Textes `1`.

| Stufe | Zeile (mob. / fest) | Höhe des Controls (mob. / fest) | Token |
| :--- | ---: | ---: | :--- |
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

Werte gelten für die normale Dichte ([Höhe: `height`](#höhe-height)). Der Vertrag erlaubt eine Abweichung der Höhe zwischen verschiedenen Kontrollen derselben Stufe und eine Dichte von bis zu 0,5 CSS-Pixel; Browsermessungen weisen einen Null-Toleranzwert auf ([Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung)).

## Höhe: `height`

Die Größe bestimmt den Inhalt. Die Höhe bestimmt, wie viel Luft um ihn herum vertikal vorhanden ist. Dies ist eine separate Einstellung mit vier Werten:

| `height` | Höhe des Bedienelements `1` (Desktop) |
| :--- | ---: |
| `low` | 32 px |
| `default` (Standardmäßig) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

Die Höhe verändert den vertikalen Abstand und somit die endgültige Höhe; die Schriftgröße und die Symbolgrößen bleiben dabei wie `size`.

- **Gleiche Breite und Höhe ergeben gleiche Höhe**: die Regel einer Linie wird beibehalten.
- Die Höhe ersetzt nicht die Größe. Falls ein Element größer sein soll, wählen Sie eine größere Größe, nicht `highest`.

`height` ändert die Größe eines einzelnen Bedienelements. Mit `data-sf-density="compact"` machen Sie einen ganzen Bereich oder die gesamte Anwendung kompakt. Jede enthaltene Komponente wechselt dabei zur nächstkleineren Größenstufe (siehe [Anzeigedichte](/de/guide/size-and-type/density/)).

Die Smart-Schaltfläche unterstützt das Attribut `height` (siehe [Höhe der Schaltfläche](/de/smart/actions/buttons/#höhe)). Für eine Schaltfläche im HTML-Markup verwenden Sie die Klassen `sf-button--height-low`, `sf-button--height-high` und `sf-button--height-highest` (siehe [Schaltflächen](/de/components/actions/buttons/#höhe)).

## Größenstufen für die Bestandteile einer Komponente

Die Größenskala legt sowohl die Höhe der Komponente als auch die Größen ihrer Bestandteile fest. Für die Stufe `S` gilt:

| Teil | Größe |
| :--- | :--- |
| Textzeile `L` | `--sf-text--height-S` |
| Höhe des Bedienelements `H` | `--sf-ui-S--control-height` |
| Symbol, Avatar, Farbpunkt, Flagge, Pfeil, Häkchen | `L` |
| Flag (rechteckiges Bild) | `3/4 · L` — optischer Größenwert des Ikonglyphs |
| Schritt von dem Bild bis zur Überschrift | `--sf-ui-S--text-space-x` |
| Horizontal interner Abstand | `--sf-ui-S--space-x` |

Auf dem Desktop entspricht Stufe `1` einer Zeilenhöhe von 24 px und 24 px großen Bildern in einem 40 px hohen Bedienelement.

- **Verkleinern Sie einen Bestandteil nicht, nur damit er hineinpasst.** Ist für das Symbol in seiner vorgesehenen Größe kein Platz, korrigieren Sie den Innenabstand. Andernfalls kann dasselbe Symbol in einer Komponente 2 px kleiner erscheinen als in der benachbarten.

## Drei Größen für Formularfelder

Feldertypen (Eingabefeld, Mehrzeilige Eingabe, Dropdown-Liste, Zahl, Bestätigungscode, Telefonnummer mit Landescode, Dateiupload, Datumsauswahl) unterstützen drei Größenstufen: `1/2` (32 px), `1` (40 px) und `2` (48 px) auf dem Desktop-Bildschirm. Bei der Größe `1/3` passen keine Tags, Avatare oder Löschen-Symbole in das Feld, und die Klickzielgrößen betragen weniger als 24 px.

Bei einem Feld wird die Größe `1/3` als `1/2` dargestellt und die Größe `3` als `2`. Die Komponente meldet diese Anpassung einmal in der Konsole. Schaltflächen, Symbolschaltflächen, Tags, Badges und Listenzeilen unterstützen die gesamte Skala, da sie auch außerhalb von Feldern verwendet werden.

## Siehe auch

- [Innenabstand von Bedienelementen und gemeinsame Ausrichtung](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)
- [Geometrie: Standard und Prüfung ](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung) – geometrischer Standard und Abmessungen
- [Was keine Einstellung darstellt ](/de/guide/components/settings/#abgrenzung-zu-anderen-komponentenmerkmalen) – Dichteklassen.
- [Eine gemeinsame Größenskala für alle Komponenten](/de/guide/components/settings/#eine-gemeinsame-größenskala-für-alle-komponenten) zeigt ihre Anwendung.
- [Vertikale Größenwerte](/de/guide/size-and-type/vertical-sizing/): Höhe der Bedienelemente und Zeilenhöhe für alle Stufen und Anzeigedichten.
- [Dichte ](/de/guide/size-and-type/density/) – kompakte Region `data-sf-density`.
