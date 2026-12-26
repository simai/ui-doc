---
title: "Werte"
description: "Wert — letzter Teil des Benutzerschnittstelle-Namens."
---

# Werte

Wert – der letzte Teil des Werkzeughandlungs. Dieser Abschnitt beschreibt die Wertfamilien; verschiedene Eigenschaften nehmen unterschiedliche Wertfamilien an, weshalb nicht jedes Wertattribut jeder Werkzeuginstanz entspricht.

## UI-Skala mit `0`, `1/4`, `1/3`, `1/2` und `1` bis `8`

Abstande und Lücken (`p-`, `m-`, `gap-`, `space-x-`) nehmen Stufen der semantischen Skala an. Jede Stufe ist ein Verweis auf den Token `--sf-space-*`:

```css
.p-2 { padding: var(--sf-space-2); }
```

Dies sind **proportionale** Werte: Wichtig ist nicht der genaue Wert, sondern die Position auf der Leiter – `2` ist größer als `1`, `1/2` kleiner als `1`. Es handelt sich um dieselbe Leiter wie bei den Größen der Komponenten (vgl. [proportionale Stufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen) und [Intervallskala](/de/guide/size-and-type/spacing/#abstandsskala)): bruchzahlige Stufen für kleine Abstände, ganze Zahlen für größere.

Die Tokenwerte richten sich nach der Gerätebreite. Auf schmalen Bildschirmen entspricht `--sf-space-1` dem Wert `--sf-b2`, ab `lg` dem Wert `--sf-b6`. Die Klasse `p-1` bleibt gleich. Der Abstand wächst automatisch mit, sodass für normale UI-Abstände oft kein eigenes Breitenpräfix nötig ist. Siehe [Mobil- und Desktopmodus](/de/guide/utilities/conditions/#mobil-und-desktopmodus). Die Tabelle [Abstandsskala](/de/guide/size-and-type/spacing-scale/) zeigt die Werte jeder Stufe für Mobilgeräte und Desktop.

Die Schriftgröße ist ebenfalls so festgelegt: `text-1`…`text-12` und bruchzahlig `text-1/4`…`text-1/2` ziehen die Größe und die Zeilenhöhe aus den Text-Token (vgl. [Typographie](/de/guide/size-and-type/typography/)).

## Absolute Werte von `a0` bis `i9`

Bei genauen Abmessungen wird die Grundskala der Abmessungen verwendet: Buchstabe des Bereichs und Zahl von `a0` bis `i9`. Wert – Referenz auf den Primitiv `--sf-a0` … `--sf-i9`, in `rem`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

Absolute Werte existieren für Größen, Abstände, Positionen und Verschiebungen (`p-a4`, `m-top-b2`, `top-c0`, `translate-x-a8`). Verwenden Sie sie, wenn die Größe tatsächlich festgelegt ist (z. B. Ikonen, Avatar, Spalte mit festgelegter Breite). Für den Rhythmus des Interfaces ist die Skala aus [Interface-Skala: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`](#ui-skala-mit-0-1-4-1-3-1-2-und-1-bis-8) vorzuziehen, da sie sich an das Gerät anpasst.

Ein spezielles Wert `px` – ein CSS-Pixel für die dünne Linie (`h-px`). Die Benutzeroberfläche akzeptiert keine anderen Werte in Pixeln. Pixel in den Hilfetabellen sind lediglich bei `1rem = 16px` ein Rechnungswert, kein Grund, Pixel im Projektcode zu schreiben.

## Bruchteile, Prozentwerte und Viewport

Die relative Größe im Verhältnis zum Eltern-Element wird angegeben **als Bruch**: `w-1/2`, `w-2/3`, `w-3/4`, `w-5/12`. Nenner sind 2, 3, 4, 5, 6 und  12; Zwölftel entsprechen der 12-Spalten-Gitterstruktur. `full` entspricht 100% (`w-full`, `h-full`).

Die Breite akzeptiert und **Prozentwerte** – ganze Zahlen von 1 bis 99: `w-23` ist `width: 23%`.

Die Größe im Verhältnis zum Fenster wird mit dem Begriff `screen`: `w-screen`, `h-screen`, `h-screen-1/2`, `min-h-screen` bezeichnet. Für Mobilbrowser, bei denen die Adressleiste die Höhe des Fensters ändert, gibt es `h-screen-small`, `h-screen-large` und `h-screen-dynamic` – sie basieren auf den entsprechenden Einheiten des Fensters über Tokens.

Größe nach Inhalt – `min`, `max`, `fit`: `w-min`, `w-fit`, `min-w-fit`. Für die Rasterpfade – `fr`: `auto-cols-fr`, `auto-rows-fr`.

## Benannte und binäre Werte

Viele Eigenschaften werden durch Wörter dargestellt: `auto`, `none`, `hidden`, `scroll`, `cover`, `contain`, `subgrid`. Eigenschaften mit zwei Zuständen werden als Paare „eingeschaltet/ausgeschaltet“ dargestellt: `italic` und `italic-none`, `visible` und `invisible`, `grow` und `grow-none`, `shrink` und `shrink-none`.

## Zahlenwerte mit fachlicher Bedeutung

Bei einigen Eigenschaften bezeichnet die Zahl einen Wert in der Einheit der Eigenschaft. Dafür steht eine kurze, festgelegte Liste von Werten zur Verfügung.

- Drehung und Neigung – in Grad: `rotate-45` (45°), `rotate-90`, `skew-x-3`; verfügbar: 0, 1, 2, 3, 5, 15, 45, 00, 180 (bei der Neigung bis 15);
- Transparenz – Zehntel: `opacity-5` – 0,5, `opacity-full` – 1
- Reihenfolge als Position von `order-1` bis `order-12`, ergänzt durch `order-first` und `order-last`.
- Stapelreihenfolge als Stufe von `z-0` bis `z-9` sowie `z--1` und `z-auto`.
- Seitenverhältnis, zum Beispiel `aspect-16x9` oder `aspect-1x1`.

## Farben

Die Farbe einer Hilfsklasse bezeichnet eine **Farbrolle**. Jede Rolle ist für das helle und das dunkle Farbschema definiert. Siehe [Farbrollen](/de/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Wählen Sie Hintergrund und Text als Paar. Zum Hintergrund (`bg-primary`, `bg-surface-container`) gehört die passende `on-`-Rolle für den Text (`color-on-primary`, `color-on-surface`). Verwenden Sie `border-outline` für die Rahmen von Bedienelementen und `border-outline-variant` für Bereichsgrenzen.

Spezielle Werte sind `inherit` für die geerbte Farbe, `current` für die aktuelle Textfarbe (etwa bei Rahmen und Symbolen) und `transparent` für einen transparenten Hintergrund.

Für einzelne Palettenstufen gibt es keine Hilfsklassen. Verwenden Sie Farbrollen für die Oberfläche. Für einen Farbton außerhalb dieser Rollen nutzen Sie die [statische Palette](/de/guide/colour/palettes/#statische-palette).

## Richtungen und Ausrichtung

Richtung und Ausrichtung können auch den Wert einer Eigenschaft bezeichnen:

| Wert | Einsatz |
| :--- | :--- |
| `row`, `col` | Richtung einer Flexbox: `flex-row`, `flex-col` |
| `x`, `y` | Achse für Wiederholung oder Scrollen: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Ausrichtung entlang einer Achse unter Berücksichtigung der Schreibrichtung |
| `between`, `around`, `evenly` | Verteilung des freien Platzes |
| `stretch`, `baseline` | Strecken oder Ausrichten an der Grundlinie |
| `top`, `middle`, `bottom` | Vertikale Ausrichtung in der Textzeile: `text-middle` |

`start` und `end` sind logische Werte. In einem RTL-Dokument richtet `text-start` den Text rechts aus.

**Siehe auch:** [Farbrollen](/de/guide/colour/colour-roles/), [aufeinander abgestimmte Größenstufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen), [Abstandsskala](/de/guide/size-and-type/spacing/#abstandsskala) und [Typografie](/de/guide/size-and-type/typography/).
