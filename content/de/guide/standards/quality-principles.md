---
title: "Qualitätsgrundsätze"
description: "Qualitätsgrundsätze gelten für alle Teile des Frameworks, von Hilfsklassen über Komponenten und Smart-Komponenten bis hin zu Layouts."
---

# Qualitätsgrundsätze

Qualitätsgrundsätze gelten für Hilfsklassen, Komponenten, Smart-Komponenten und Layouts. Sie ergänzen die [Standards](/de/guide/standards/map/) für zusammengesetzte Komponenten und den Lebenszyklus von Änderungen. Das Framework prüft diese Grundsätze selbst.

## Jede Regel braucht eine Prüfung

Jedes Regelwerk des Frameworks existiert gemeinsam mit einer Prüfung, die es sicherstellt. Ein Regelwerk ohne Prüfung wird beim ersten Änderungsvorgang unsichtbar verletzt.

Regeln:

- Neues Regelwerk wird sofort mit dem Test eingeführt;
- Ein Defekt, der die grüne Prüfungsreihe abgeschlossen hat, wird in eine neue Regel mit einer neuen Prüfung umgewandelt.

## Geometrie im Browser messen

Der Geometriestandard enthält keine geringen Abweichungen in den Abmessungen und Achsen im Aufbau: eine Leiter der Abmessungen für alle Teile des Bauteils, vertikaler Abstand, der dem Rahmen Platz macht, miteinander verbundene Teile an gemeinsamen Achsen. Regeln und Formeln siehe [Eine Leiter der Abmessungen](/de/guide/size-and-type/size-ladder/), [Abstand innerhalb des Kontrollbereichs und gemeinsame Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung) und [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung).

Regeln zur Geometrieprüfung:

- **Vertragstest enthält einen Mechanismus, Browser-Messung – Ergebnis.** Der Test bestätigt, dass die CSS-Regel geschrieben wurde; die Messung im aktuellen Browser bestätigt, dass der Benutzer das Erwartete sieht;
- Alle Arten, Größen und Formate werden auf der Tisch- und mobilen Breite gemessen; der Toleranzwert beträgt null.
- Die Änderung des Bauteils ist nicht abgeschlossen, solange seine Abmessungen nicht mit der Leiter verglichen wurden, und die miteinander verbundenen Teile gegenseitig.

## Barrierefreiheit

- Sichtbarer Fokus: Fokusring – kontinuierliche Linie mit 2 px Dicke, 1 px vom Element entfernt (in Pixeln, nicht mit dem Root-Font gewachsen), damit er auch auf einem gefüllten Kontrolle des gleichen Farbtons lesbar ist (siehe [Fokus](/de/guide/size-and-type/focus/)).
- Die Kontrollgrenze im Ruhezustand ist nicht schwächer als 3 : 1 gegenüber der Oberfläche (Anforderung WCAG 1.4.11); Maus- und Fokusaktionen verstärken sie, nicht zu schwächen.
- Jedem Komponenten ist ein verfügbarer Name zugewiesen; Widgets deklarieren unterstützte Tastenkombinationen; Dialoge halten den Fokus und geben ihn an die ursprüngliche Position zurück.

Der Kontrast wird aus den Token-Elementen berechnet, während Browser-Tests den Kontrast in beiden Themen messen. Die Erwartungen der Tests werden aus den Token abgelesen, nicht als Zahl festgelegt: Andernfalls wird der alte Wert als Referenz behalten und der Test wird auf der richtigen Stelle nicht bestehen.

## Tokens konsequent verwenden

Farben, Größen, Abstände und Schattierungen werden durch Tokens definiert.

- Es ist nicht erlaubt, ein eigenes Wert im Komponentenbereich außerhalb des Token-Systems einzugeben: Änderungen der Theme oder der Stufe werden dies nicht beeinflussen.
- Die Prüfung `declared-tokens` lehnt die Anfrage nach einem Token ab, der vom System nicht bekannt ist.
- Der Token gilt nicht als nicht genutzt, solange dies nicht durch die gesammelten Stil-Tabellen bestätigt ist. Die Suche in den Quellen kann dies nicht nachweisen: Generierte Hilfsprogramme lesen Namen, die in keinem Quelldatei vorkommen.

Farbe und Tokens – siehe [Design-Tokens](/de/guide/colour/design-tokens/) und [Kontrast](/de/guide/colour/contrast/).

## Logische Seiten und Schreibrichtung

- Die Parteien werden logisch angegeben – `start`/`end`, `inline`/`block`, – und nicht `left`/`right`.
- Eine Markierung funktioniert in beide Schreibrichtungen; ein Duplikat des Inhalts für RTL besteht nicht.
- Die Richtung wird vom CSS und dem DOM bestimmt und nicht durch Umstellung der Daten.
- Die Parameter der Komponenten verwenden die Namen `icon-start` und `icon-end`.

Im Detail — siehe [Textrichtung](/de/guide/size-and-type/directions/).

## Sprache der Benutzeroberfläche

Eigene Wörter der Komponenten – verfügbare Namen, Standardsignaturen, Hinweise, Nachrichten – sind standardmäßig englisch und russisch auf der russischen Seite. Die Sprache bestimmt einen gemeinsamen Assistenten; der von der Anwendung übermittelte Text wird wie ursprünglich angezeigt. Regel und ihre Struktur – siehe [Schnittstelle-Sprache](/de/guide/size-and-type/language/).

## Entscheidungen mit Messwerten dokumentieren

Das angenommene visuelle Konzept wird zusammen mit der Messung „vor“ und „nach“ sowie der Prüfung, die es sich erlaubt, dokumentiert. Die Aufzeichnung erfolgt, sobald die Frage vollständig analysiert wurde. Dadurch wird verhindert, dass man zu einer abgeschlossenen Frage zurückkehrt und dass eine Prüfung ein falsches Wert als Referenz festhält, da das Konzept nirgends dokumentiert wurde.

## Siehe auch

- [Eine Treppe mit Abmessungen ](/de/guide/size-and-type/size-ladder/), [Geometrie: Standard und Prüfung ](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung) – Treppe mit Abmessungen und geometrischer Standard.
- [Fokus](/de/guide/size-and-type/focus/) – [Schnittstelle](/de/guide/size-and-type/language/) – Fokus, Schreibrichtung, Sprache der Schnittstelle.
- [Design-Tokens](/de/guide/colour/design-tokens/), [Kontrast](/de/guide/colour/contrast/) – Tokens und Kontrast
- [Wie das Framework sich selbst überprüft ](/de/guide/standards/framework-checks/) – Prüfungen, die diese Prinzipien sichern.
