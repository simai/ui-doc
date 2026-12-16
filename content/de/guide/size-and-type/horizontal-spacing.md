---
title: "Horizontale Abstände"
description: "Horizontale Abstände haben sechs Rollen: innerhalb eines Bedienelements, in einer Zeile, im Fließtext, am Feldrand, zwischen benachbarten Elementen und zwischen Gruppen. Jede Rolle verwendet einen Wert der Abstandsskala."
---

# Horizontale Abstände

Der horizontaler Abstand beantwortet drei Fragen: Wie weit ist das Symbol von seinem Text entfernt, wie weit ist der Inhalt von der Seite des Containers entfernt und wie weit sind benachbarte Elemente voneinander entfernt. Jede Frage wird durch eine Regel behandelt. Der Wert jeder Rolle ist ein bestehender Token: Dichte und Breite des Telefons ändern die Zahl selbst, die Regel bleibt unverändert.

Die vertikalen Größen werden in [„Werten der vertikalen Abmessungen“](/de/guide/size-and-type/vertical-sizing/), Skala `--sf-space-*` — im [„Raum“](/de/guide/size-and-type/spacing/) beschrieben.

## Sechs Abstandsrollen

Zahlen in Pixeln: normale Dichte auf einem großen Bildschirm, Dichte `compact`, Telefon. Die unten angeführten Beispiele zeigen die normale Dichte; öffnen Sie das Beispiel in der Breite eines Telefons, um die Telefonwerte zu sehen.

| Rolle | Wo | Token | Normalerweise | Dicht | Telefonnummer |
| :--- | :--- | :--- | ---: | ---: | ---: |
| **H1** Symbol → Beschriftung im Steuerelement | Knopf, Tag, Register, Segment, Linkknopf | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** Symbol → Text in der Zeile | Liste, Menü-Spalte, Auswahlpunkte, Feld mit Symbol, Benachrichtigung, Tabellenzelle, Baum | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** Symbol → Text im Fließtext | Brotkrumennavigation, Link mit Symbol, Hinweis | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Rand → Inhalt des Felds Wert | Feld, Dropdown-Liste und ihre Einträge, Liste, Menü, Inhaltsverzeichnis | Je nach Größe, siehe [H4](#h4-abstand-zum-rand-von-feldern-listen-und-menüs) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** zwischen den Nachbarn | Schaltflächen einer Gruppe · Tags und Markierungen · Registerkarten | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** zwischen den Gruppen und der Oberflächenfläche | Gruppen, Feld und Schaltfläche, Meldung, Zelle · Karte, Fenster | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

Drei Werte durch einen Punkt in H1 und H4 – die Größen `1/2`, `1` und `2`; in H5 und H6 – die Werte für die Teile, aufgeführt durch einen Punkt. Bestimmen Sie zunächst, was vor Ihnen liegt: **eine Steuerelement** (ein kompakter Objekt, das als Ganzes angeklickt wird) oder **eine Zeile** (eine Zeile mit Inhalt in einem Container). Ein Steuerelement ist dichter als eine Zeile: das Symbol der Schaltfläche steht der Bezeichnung näher als das Symbol des Liste-Elements gegenüber seinem Text.

Der Komponente wird die Geometrie aus den Layout-Utilitäten (`gap-2`, `p-2`) nicht extrahiert: Sie liest den Rolletoken über ihre Variable. Die Utilitäten dienen der Seite, die die Komponenten positioniert.

## H1. Innenabstand von Bedienelementen

Das Symbol und die Beschriftung der Schaltfläche teilen das Beschriftungsfeld `--sf-ui-S--text-space-x` derselben Ebene wie die Schaltfläche. Ebenso sind Tag, Register, Segment und Schaltflächen-Link konstruiert. Ein Steuerelement mit Symbol beginnt mit `--sf-ui-S--space-x`, ohne Symbol mit `--sf-ui-S--space-x` plus dem Beschriftungsfeld: Der Text steht dort, wo der Symbolplatz wäre.

:::example {id="guide/horizontal-spacing/controls" label="Knopf und Tag mit drei Größen"}
:::

## H2 und H3. Symbol und Text in einer Zeile oder im Fließtext

Im Text wird das Symbol vom Text `--sf-space-1/2` getrennt: üblicherweise 12, 8 in dichter Region und auf dem Telefon. Dies ist ein einheitiges Wert für Listen, Menüs, Auswahlpunkte, Felder mit Symbol, Benachrichtigungen, Tabellenzellen und Zeilen in einem Baum. Wenn die Seite die Zeile zusammenstellt, liefert die Hilfsfunktion `gap-1/2` denselben Abstand.

Innerhalb des laufenden Textes steht das Symbol direkt an der Wortgrenze: `--sf-space-1/4` (4). So sind Brötchenkrümel, Link mit Symbol und Hilfsmarke konzipiert.

:::example {id="guide/horizontal-spacing/rows" label="Zeilen, Benachrichtigungen und Breadcrumbs"}
:::

Ausschneide- und Ausrichtungsregeln für Zeilen:

- **Feld und dessen Liste – auf derselben Achse.** Der Punktzeichen steht unter dem Feldzeichen, der Text des Punkts steht unter dem Feldwert.
- **Das Symbol hält sich.** Wenn ein Symbol in einer Zeile des Listenfelds vorhanden ist, bleibt die Position der Zeile ohne Symbol leer, und der gesamte Text steht vertikal allein.
- **Überschrift der Gruppe – über den Zeichen der Zeilen**, in der Liste ohne Zeichen – über dem Text.

:::example {id="guide/horizontal-spacing/row-gap" label="Richtig und falsch: Abstände"}
:::

## H4. Abstand zum Rand von Feldern, Listen und Menüs

Der Abstand vom Rand bis zum ersten Symbol oder zum Text hängt von der Größenordnung ab und ist unabhängig davon, ob ein Symbol vorhanden ist. Der Rahmen wird in diesen Abstand einbezogen.

| Größe | Token | Normalerweise | Dicht | Telefonnummer |
| :--- | :--- | ---: | ---: | ---: |
| `1/2` | `--sf-space-1/2`, in der dichten Region und auf dem Telefon `--sf-space-1` | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Rundung.** Dem gerundeten Feld wird die Hälfte der Differenz hinzugefügt, um wie viel der Winkel größer ist als 4: `Abstand = Regel + (Winkel − 4) / 2`. Der Winkel ist nicht größer als die Hälfte der Höhe eines einzeiligen Feldes; ein mehrzeiliges Feld nimmt den Winkel des einzeiligen Feldes, der Winkel des Tags innerhalb des Feldes ist um 4 kleiner als der Winkel des Feldes. Die Symbole stehen am Abstand der Regel.
- **Leiste.** In der Dropdown-Leiste, im Kontextmenü und im Spaltenmenü liegt die Zeile auf der Marke: die Marke ist vom Rand der Leiste entfernt um `--sf-space-1/4` (4), während der Inhalt der Zeile auf den Rest folgt, sodass vom Rand der Leiste der gleiche Abstand wie die Regel ergibt.
- **Verkettete Liste.** Liste, Menü und Inhaltsverzeichnis innerhalb einer Rahmenstruktur verhalten sich wie eine Leiste: Hintergrund 4 und Zeile gemäß der Regel.

Die vorbereiteten Felder und Listen des Frameworks halten dieser Regel derzeit nicht (vgl. [Wo das Framework den Standard noch nicht befolgt](#wo-das-framework-noch-vom-standard-abweicht)), weshalb hier kein praktischer Beispielfall vorliegt.

## H5 und H6. Benachbarte Elemente und Gruppen

- Schaltflächen einer Gruppe – `--sf-space-1/3`: 8, in der dichten Region 4. In der Markierung – `gap-1/3`.
- Schaltflächen und Markierungen nebeneinander – `--sf-space-1/4` (4), `gap-1/4`.
- Gruppe neben Gruppe und Feld neben der Schaltfläche – `--sf-space-1`: 16, in dichtem Bereich und auf dem Smartphone 12. In der Ausrichtung – `gap-1`.
- Feld der Oberfläche: Benachrichtigung und Tabelle-Zelle — `--sf-space-1`, Karte und Fenster — `--sf-space-2` (20, in dichtem Bereich und auf dem Telefon 16).

:::example {id="guide/horizontal-spacing/neighbours" label="Gruppen von Schaltflächen und Tags"}
:::

Die Registerkarten stehen aneinander an, ohne Abstand: Der Klick fällt vollständig in die Registerkarte, wobei der Bereich der Registerkarte an den Seiten dem des entsprechenden Buttons (14 · 16 · 20, auf Mobiltelefonen 12 · 14 · 18) entspricht; das Feld der Bezeichnung besitzt kein eigenes Feld. Die Linie der ausgewählten Registerkarte mit einer Dicke von 2 liegt genau unter den Buchstaben. Die erste Registerkarte hat kein Feld am Anfang, die letzte hat keines am Ende: Die ersten Buchstaben stehen an der Textgrenze, wie ein Titel darüber. In der dicht besetzten Zone ist das Feld um eine Stufe kleiner, wie bei den Buttons.

## Eine Größenstufe pro Zeile

Unterschrift, Wert und die Taste daneben (Kopieren, Aktionssymbol, Link-Icon) in einer Zeile befinden sich auf **einer Stufe** der Größenschalteinheit:

- Text `1/2` — Schaltfläche `size="1/2"` (Höhe 32, Symbol 20);
- Text `1` — Schaltfläche `size="1"` (Höhe 40, Symbol 24).

Die Unterschrift in dieser Zeile macht den Wert nicht kleiner: Eine kleinere Unterschrift tritt nur über dem Wert auf, wie bei einem Feldunterschrift. Eine Schaltfläche in einer Reihe von Schaltflächen oder in einem Feld nimmt die Größe der Reihe oder des Feldes an. Die Dichte schiebt die ganze Zeile zusammen: In der Zone `compact` und der Text sowie die Schaltfläche werden eine Stufe nach unten verschoben.

:::example {id="guide/horizontal-spacing/one-row" label="So zu machen: eine Zeile"}
:::

## Scrollbereich in einem Bedienfeld

Innerhalb der Scrollbereich ist jeder Abstand `I = --sf-space-1/4` (4) von allen Seiten der Zeilenfelder. Die Scrollleiste, die Platz einnimmt, besteht aus Abstand, Scrollbalken und Abstand: `I + --sf-scroll-thumb-width + I` (14, das ist `--sf-scroll-bg-width`). Wenn nichts zu scrollen ist, bleibt rechts der gleiche `I`, es gibt keine leere Scrollleiste.

```text
ohne Spur:   Rand | 4 | Zeilenablage | 4 | Randecke
mit Streifen:   Rand | 4 | Zeilenablage | 4 | Schieber 6 | 4 | Randecke
```

Der Abstand bis zur Scrollspur entspricht dem Abstand vom linken Rand.

## Verschachtelte Ebenen

Der eingebettete Level verschiebt sich um eine Spalte: Die erste Spalte des Kindes (Pfeil, Flagge oder Symbol) steht unter der zweiten Spalte des Elterns. Der Schritt wird nicht separat gewählt, er ergibt sich aus der Breite der Spalte und dem Zeilenabstand H2. Blätter halten den Platz des Pfeils. Ein Liste aus einem Text wird um den eigenen Abstand H4 verschoben: Menü – 16 · 12 · 12, Inhaltsverzeichnis – 12. Auf Mobilgeräten gilt die Regel ebenfalls; ab einem Tiefe von vier Ebenen ist auf Mobilgeräten eine Panel-Öffnung vorteilhaft. Komponenten: [Baum](/de/smart/navigation/tree/), [Menü](/de/smart/navigation/menu/), [Inhaltsverzeichnis](/de/smart/navigation/contents/).

## Wo das Framework noch vom Standard abweicht

Die Regel wurde vor der Korrektur der Komponenten angenommen. Solange in der Tabelle eine Zeile vorhanden ist, verwenden Sie diese Komponente nicht als Abstandsbeispiel.

| Komponente | Aktuell | Nach dem Standard |
| :--- | :--- | :--- |
| [Liste](/de/smart/content/list/) `sf-list` | Symbol → Text 28 (normalerweise), 23 (dicht), 22 (Telefon), unabhängig von der Größe; in der Rahmenmitte Symbol ab der Kante 25; Überschrift der Gruppe nicht über den Symbolen, nicht über dem Text | H2: 12 · 8 · 8; H4 mit Substrat 4; Überschrift über den Symbole |
| [Menü](/de/smart/navigation/menu/) `sf-menu`, Spalte | Symbol → Text 8, in der dichten Region 4 | H2: 12 · 8 · 8 |
| [Auswahlliste](/de/smart/navigation/dropdown/) `sf-dropdown` | Wert im Feld 25 von der Kante, Punkte 16 – nicht auf derselben Achse; Punkte 16 auf allen Abmessungen | H4: 12 · 16 · 20 sowohl für das Feld als auch für die Einträge |
| [Eingabefelder](/de/smart/forms/inputs/) `sf-input` | Wert am Rand bei 22 · 25 · 31, Rahmen außerhalb der Abstandszone; Symbol → Wert 8 | H4: 12 · 16 · 20; H2: 12 |
| [Registerblätter](/de/smart/navigation/tabs/) `sf-tabs`, Zeile | Abstand zwischen Tabs: 20 · 24 · 32; der Tab selbst hat keinen Innenabstand, die Beschriftung hat einen eigenen | Ohne Zwischenraum, Innenabstand wie bei einer Schaltfläche, Linie unter dem Text |
| [Segment-Schalter](/de/smart/actions/segmented/), Leitungsbahn | Abschnitt mit einer Höhe von 32 und einem Feld der Stufe 1: Buchstaben an der Stelle 28 vom Rand der Spur | Segment in der Spur – eine Stufe dichter |
| [Inhalt](/de/smart/navigation/contents/) `sf-contents`, Größe `1/2` | Text am Rand des Telefons; Schritt der Verkettung 8 am Telefon und in der dichten Zone | H4: 12 überall |
| [Baum](/de/smart/navigation/tree/) `sf-tree` | Schritt der Ebene `--sf-space-3`, nicht aus der Spalte der Zeile; auf dem Telefon fährt die Kinderpfeil auf den Elternpfeil; keine Größen `1/2` und `2` | Schrittweite = Spaltenbreite + H2; Größen aus der Größenskala |
| Menü mit Ebenen | Die Regel „Text unter Text“ gilt nur für die zweite Ebene. | auf allen Ebenen |
| Contextmenü und Dropdown-Panel, Scrollbar | Schieber: 4, Spur: 12 | Läufer `--sf-scroll-thumb-width` (6), Spur 14 |

Beispiele der Dokumentation werden ebenfalls auf diese Rollen übersetzt: In den Beispielen der Buttons und Tags stehen die Platzhalter noch über `gap-2` (20).

## Siehe auch

- [Abstände](/de/guide/size-and-type/spacing/): Skala `--sf-space-*` und Abstände zwischen Blöcken.
- [Abstandswerte](/de/guide/size-and-type/spacing-scale/): alle Stufen für schmale und breite Ansichten.
- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): `--sf-ui-S--space-x` und `--sf-ui-S--text-space-x` je Stufe.
- [Dichte](/de/guide/size-and-type/density/) – als Bereich `compact` senkt Komponenten auf die Stufe.
- [Geometrie: Standard und Prüfung ](/de/guide/size-and-type/geometry/) – Abstände werden durch Maßprüfung überprüft.
