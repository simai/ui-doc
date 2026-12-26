---
title: "Rahmen, Eckenradien und Ebenen"
description: "Rahmen machen Bedienelemente erkennbar und grenzen Bereiche voneinander ab."
---

# Rahmen, Eckenradien und Ebenen

Grenze, Rundung und Höhe über die Seite bestimmen die Form des Elements und seine Position innerhalb der Schichten. Hier finden Sie die Skalen, Rollen und Regeln für die Auswahl.

## Rahmen

Die Grenze zeigt, wo sich das Steuerelement befindet oder wo der Rand eines Bereichs verläuft. Dieser Abschnitt definiert die Rollen der Grenzen und ihre Geometrie: die Dicke sowie die Position der Rahmenlinie in der Höhe des Steuerelements.

### Zwei Aufgaben eines Rahmens

Die Grenze im Interface erfüllt eine der beiden Aufgaben. Entweder wird **durch sie ein Steuerelement** gefunden, oder sie **umrahmt einen Bereich** und teilt ihn innerhalb. Die Aufgaben sind unterschiedlich und die Rollen dafür ebenfalls.

| Was wird dargestellt? | Rolle |
| :--- | :--- |
| Rahmen von Bedienelementen: Eingabefeld, umrandete Schaltfläche, Kontrollkästchen, Optionsfeld oder Schalter | `--sf-outline` |
| Gestrichelte Linie, entlang der etwas gefunden wird: Scrollbalken, Rahmen eines Tags, Badges, Benachrichtigung | `--sf-outline` |
| Randbereich: Panel, Karte, Tabelle | `--sf-outline-variant` |
| Linie innerhalb der Region: Zeile der Tabelle, Eintrag der Liste | `--sf-outline-variant` |
| Rahmen eines deaktivierten Bedienelements | `--sf-outline-disabled` |
| Status: Fehler, Erfolg, Warnung | `--sf-error-outline` und andere |

Der Rahmen eines Bedienelements erreicht gegenüber seiner Oberfläche ein Kontrastverhältnis von 3:1 (WCAG 1.4.11). Bereichsgrenzen treten weniger hervor. Bei deaktivierten Bedienelementen ist der Rahmen bewusst schwächer. Beim Überfahren mit dem Zeiger, beim Drücken oder beim Fokussieren wechselt die Farbe. Die beiden Rollen, ihre Kontraste und ihr Verhalten in den Farbschemata beschreiben [Rahmen](/de/guide/colour/colour-roles/#rahmen) und [Kontrast](/de/guide/colour/contrast/).

Nutztools übernehmen Rollen, nicht Farben:

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

Klasse `border` aus dem Kern ohne Farbeklasse liefert eine Rahmenbreite von einem Pixel der Kantenzone (`--sf-outline-variant`): Bereiche auf dem Bildschirm sind größer als Steuerelemente mit eigener Rahmenlinie. Die Statusfarbe werden festgelegt durch `border-error` und andere. Die Stärke des Trennstrichs wird durch `divide-y-1` für horizontale Linien und `divide-x-1` für vertikale Linien bestimmt, die Farbe wird durch eine separate Klasse definiert. Der vollständige Satz befindet sich im Verzeichnis: [Grenzstärke](/de/utilities/border/border-width/), [Grenzfarbe](/de/utilities/border/border-color/), [Trennlinien](/de/utilities/divider/).

### Rahmenstärke

Haarlinie – `--sf-px`, genau ein Pixel ([spezielle Werte](/de/guide/size-and-type/scales/#sonderwerte)).

- Geben Sie die Rahmenstärke nicht in `rem` an: Bei größerer Schrift würde dieser Rahmen dicker, während der benachbarte, in Pixeln definierte Rahmen gleich bliebe.

Die Werkzeuge `border-0`, `border-1` und weitere legen die Dicke explizit fest, wenn keine Haarlinie erforderlich ist.

Der Rahmen ist in der [Höhe des Bedienelements](/de/guide/size-and-type/size-ladder/#wie-sich-die-höhe-ergibt) enthalten und verringert den verfügbaren [vertikalen Innenabstand](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung).

### Siehe auch

- [Grenzen](/de/guide/colour/colour-roles/#rahmen) und [Kontrast](/de/guide/colour/contrast/) – Farbe, Kontrast und Themen für Grenzen.
- [Spezielle Werte](/de/guide/size-and-type/scales/#sonderwerte) – Wert `--sf-px`.
- [Innerer Abstand im Kontrollbereich und allgemeine Achsen ](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung) – vertikaler Abstand und Rahmen.

## Abgerundete Ecken

Kreisbogen werden durch eine adaptive Skala von Radien und zwei Rollen definiert: eine für die Kontrolle und eine für den Block. Zusammen mit dem Abstand bildet der Radius eine Regel der Hierarchie, nach der eingebettete Blöcke als geschachtelt interpretiert werden.

### Skala der Eckenradien

Die Radien liegen auf einer adaptiven Skala `--sf-radius-*`:

| Stufe | Mobiler | Desktop |
| :--- | ---: | ---: |
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Für Kreise und „Pillen“ gibt es zwei Token mit dem gleichen Wert von 1000 px:

- `--sf-radius-circle` — Stufe der Skala; sie wird von der Mehrheit der Komponenten gelesen;
- `--sf-radius-rounded` — Wert der Hilfsfunktion `radius-rounded`.

Ihre Werte sind identisch; um die Form „Tablette“ im gesamten Interface zu ändern, werden beide überschrieben.

### Zwei Rollen

Im Anwendungscode übernimmt die Rolle, nicht die Stufe:

- `--sf-radius--ui` gilt für kleine Bedienelemente wie Felder, Schaltflächen, Kontrollkästchen und Tooltips. Der Radius entspricht Stufe `1/2`, also 4 px.
- `--sf-radius--surface` — großer Block: Karte, Panel, Dialog, Menü, Dropdown-Liste, Kalender, Benachrichtigung. Belegt die Stufe `1`, 8 px.

Die Stufe mit Bruch wird im CSS mit abgeschirmter schräge Strich geschrieben: `var(--sf-radius-1\/2)`. Ohne umgekehrte schräge Strich funktioniert die Deklaration nicht.

Der Block ist zweimal stärker abgerundet als der Kontrolle. Der eingeschlossene Winkel muss kleiner als der äußere sein, sonst ist die Eingebettung nicht lesbar. Menüs und Dropdown-Listen werden als Oberflächen betrachtet, obwohl sie sich auftreten; ein Tipp wird als Beschriftung und nicht als Oberfläche betrachtet.

Nutzprogramme übernehmen die Rollen: `radius-ui`, `radius-surface`, `radius-N` (Syntax: [Wie ist der Name des Nutzprogramms](/de/guide/utilities/naming/)).

Die Rolle, die auf eine Stufe verweist, bleibt anpassungsfähig. Die Stufen der Skala werden durch einen Desktop-Breiten-Media-Abfrage auf `:root` neu definiert, und die Rolle auf `:root` erhält jedes Mal den Wert der aktuellen Stufe. Wenn der Projekt-Parameter `--sf-radius--surface: var(--sf-radius-2)` festgelegt wird, erhalten die Blöcke 12 px auf engen Bildschirmen und 16 px auf breiten Bildschirmen. Die Zahl anstelle der Stufe (`8px`) entfernt die Anpassungsfähigkeit.

**Rollen ändern die runden Teile nicht.** Komponenten, deren Form im Sinne der Form runder ist, erhalten `--sf-radius-circle`, nicht `--sf-radius--ui`: Badge, fliessende Schaltfläche, Pfad und Schieberegler, Radio-Button-Kasten und andere. Die Überschreibung von `--sf-radius--ui` betrifft diese nicht: Die runde Teil bleibt runder, unabhängig von der Rundung der Steuerungselemente.

**Teile der festen Stufe.** Mehrere Teile nehmen die Stufe der Skala, nicht die Rolle, und folgen dem Umdefinieren von Rollen nicht:

- Für die quadratische Form `sf-featured-icon` richtet sich die Stufe nach der Symbolgröße (`1/2`, `1` oder `2`);
- Schaltflächen `sf-quantity` — Stufe `1/2`;
- Fenster der Schiebereglerpunkt `sf-slider-dots--framed` – Stufe `3`;
- Farbproben des Smart-Components `sf-input-color` (`sf-color-chip`, `sf-color-preset`) — Stufe `1`;
- Unterschrift, Leiste und Textknöpfe für Aktionen `sf-editor-overlay` und Leiste `sf-editor-inline` – Stufe `1`; Rahmen für Mauszeiger und Auswahl mit Overlay ohne abgerundeten Konturen.

Die auf `:root` definierte Stufe wird für alle, die sie lesen, geändert, einschließlich der nützlichen Programme `radius-N`.

### Verschachtelung: Innenabstand und Eckenradius aus derselben Stufe

Der Block nimmt einen inneren Abstand und einen Winkel **einer Stufe**: `p-3` – das bedeutet `radius-3`. Ein eingebetteter Block sinkt auf die nächste Stufe ab.

| Stufe | Klassen | Abstand (mob. / fest) | Winkel (mob. / fest) |
| :--- | :--- | ---: | ---: |
| Äußerer | `p-4 radius-4` | 24 / 32 | 24 / 32 |
|  | `p-3 radius-3` | 16 / 24 | 16 / 24 |
|  | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| Interne | `p-1 radius-1` | 12 / 16 | 8 / 8 |

Die Radiusskala wurde so gewählt, dass der Winkel der Stufe nicht größer ist als der Abstand derselben Stufe. Damit fällt der Inhalt in den Winkel ohne Lücke, und `p-N radius-N` wird als eine Lösung interpretiert, nicht als zwei aneinandergepresste Größen.

Die Skala endet bei `radius-1`, dem Standardradius für einen Block. Kleinere Elemente zählen bereits zu den Bedienelementen.

Der Beispiel zeigt vier Ebenen der Verkettung und eine Schaltfläche im tiefsten Block:

:::example {id="guide/fundamentals/nesting" label="Verkettung"}
:::

Ab welcher Stufe man beginnen soll, hängt von der Tiefe der Struktur ab. Eine flache Karte reicht aus `p-2 radius-2`. Falls innerhalb dieser eine weitere Karte existiert, beginnen Sie höher, damit der inneren Karte ein Abstiegsmöglichkeit bleibt.

- **Die Verschachtelung ändert den Radius der Bedienelemente nicht.** Felder, Schaltflächen und Kontrollkästchen verwenden auf jeder Ebene `--sf-radius--ui`. Ihre Maße richten sich nach der [gemeinsamen Größenskala](/de/guide/size-and-type/size-ladder/). Im Beispiel behält die Schaltfläche deshalb auch im innersten Block ihren Eckenradius.

### Siehe auch

- [Innerer Abstand innerhalb des Blocks ](/de/guide/size-and-type/spacing/#innenabstand-eines-blocks) – innerer Abstand innerhalb des Blocks.
- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): Größenstufen der Bedienelemente.
- [Wie das Name der Tool-Instanz ](/de/guide/utilities/naming/) aufgebaut ist – Syntax der Tools `radius-*`.

## Ebenen über der Seite

Die Höhe über die Seite zeigt, dass ein Element über dem Inhalt schwebt: Menü, Dialog, ausklappbare Leiste. Dieser Abschnitt erklärt, wo ein Element platziert werden sollte.

Ein über die Seite positionierter Element zeigt den Ort in Form einer Paar: Oberfläche und Schatten dieses Ortes. Alles, was über die Seite schwebt, nimmt beide Komponenten. Warum eine Paar benötigt wird, wie es in einer dunklen Thematik verhält und welche Komponenten wo positioniert sind – siehe [Oberfläche und Schatten](/de/guide/colour/elevation/).

| Platz | Schatten | Wohin? |
| :--- | :--- | :--- |
| Auf der Seite | `--sf-shadow-flat` | Karte im Fluss, Bereich: Grenze – Linie, Schatten vorhanden: nein |
| Herausgezogenes | `--sf-shadow-raised` | Kartelle mit Zeiger, Header bei Scrollen, Schieberegler, Markierung |
| Das Popup-Element | `--sf-shadow-overlay` | Menü, Kontextmenü, Dropdown-Liste, Kalender, Hinweis, Benachrichtigung |
| Fenster | `--sf-shadow-modal` | Dialog und Schleife über der Dunkelung |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Contextmenü</div>
```

Dem Kartenrahmen im Seitenfluss ist eine Schattenerscheinung nicht nötig: Ihm genügt die Fläche der Zone und der Rand der Bereichszone.

### Was Sie vermeiden sollten

- Grenze des Kontrollbereichs an der Kantenregion nicht zeichnen: Sie erfüllt den Schwellenwert 3 : 1 nicht.
- Verwenden Sie die Rahmenrolle für Bedienelemente nicht für Tabellenlinien. Sonst erscheinen alle Zellen gleich stark umrandet und die Gewichtung geht verloren.
- Keinen rohen Farbton der Palette berücksichtigen: Die Rolle kennt beide Themen, die Farbe nicht.
- Das Element nicht mit einer Schatten-Operation und nicht mit der Hand aufzubauen: bei einer dunklen Thematik ist ein solcher Aufbau nicht sichtbar, und die eigene Schatten-Operation weiß nichts über die Thematik. Nehmen Sie eine der vier Schatten des Ortes zusammen mit seiner Oberfläche.
- Keinen gedämpften Text auf der aufgeklappten Leiste manuell einstellen: die Hintergrundklasse des Ortes hat bereits den Wert für ihre Oberfläche festgelegt.

### Siehe auch

- [Oberfläche und Schatten](/de/guide/colour/elevation/) – vier Orte, ihre Schatten und Oberflächen, Hilfsprogramme `shadow-*` und Hintergrundbilder der Orte `bg-surface-*`.
- [Zwei Arbeitsschranken ](#zwei-aufgaben-eines-rahmens) – Rand der Region.
