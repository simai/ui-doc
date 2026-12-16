---
title: "Beispiele und Projektkomponenten"
description: "Jedes Beispiel auf einer Komponentenseite zeigt die Darstellung im Browser und den zugehörigen öffentlichen Code für einen Anwendungsfall."
---

# Beispiele und Projektkomponenten

Hier erfahren Sie, wie Sie Beispiele aus der Referenz in Ihr Projekt übernehmen und wann eine eigene Projektkomponente sinnvoller ist als eine Kombination aus Hilfsklassen.

## Mit den Beispielen arbeiten

Beispiel auf der Seite des Komponenten zeigt den aktuellen Ansicht und den öffentlichen Code eines Szenarios. Dieser Abschnitt beschreibt, wie das Beispiel in ein Projekt übertragen werden kann, ohne die Struktur zu verlieren. Das Ergebnis und der Code in den Tabs „HTML“ und „JavaScript“ beziehen sich auf dasselbe.

Wie man den Beispielcode in ein Projekt überträgt:

1. Öffnen Sie die Seite des Elements im Referenzverzeichnis (`/ru/components/…`).
2. Sehen Sie sich das Ergebnis in der Registerkarte „Beispiel“ an.
3. Fahren Sie den Code aus der Registerkarte HTML oder JavaScript kopieren.
4. Ersetzen Sie den Beispieltext und die Daten durch Ihre eigenen.
5. Überprüfen Sie die Tastatur, den Fokus, den schmalen Bildschirm und beide Themen – mit der Version des Frameworks, die im Projekt festgelegt ist.

Regeln:

- **Nur öffentliche Klassen und Attribute berücksichtigen** – die, die auf der Seite des Komponenten aufgeführt sind. Hilfsfunktionen um den Beispielcode herum gehören zur Dokumentationsseite und können geändert werden.
- **Sparen Sie Hilfsprogramme an den Teilen des Komponenten** ([Anatomie: Wurzel, Teile, Modifikatoren, Zustände](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen)): dies ist ein Teil der Struktur.
- **Schneiden Sie die Struktur nicht kürzer.** Der verpasste Teil stört die Benutzerfreundlichkeit oder Zugänglichkeit: beispielsweise verliert das Feld ohne `sf-input-field` seine Grenzen und das Fokusring, und ohne `sf-input-text` wird der Feldname durch den gesamten Text der Umhüllung ersichtlich – inklusive Hinweis und Sternchen.
- **Beispiel stellt die Kompatibilität nicht nach.** Es funktioniert mit der Version, die die Website anzeigt; prüfen Sie mit der Version Ihres Projekts.

**Siehe auch:** [Anatomie: Wurzel, Teile, Modifikatoren, Zustände](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen) – Anatomie des Komponenten; [Barrierefreiheit: was der Komponente bietet und was bleibt dem Autor](/de/guide/components/surfaces-and-accessibility/#barrierefreiheit-in-der-komponente-und-im-projekt) – Barrierefreiheit.

## Projektkomponente oder Hilfsklassen?

Nicht jeder wiederholbare Fragment muss zu einem Komponenten werden. Dieses Kapitel hilft zu entscheiden, ob die vorhandenen Hilfsprogramme ausreichen, und legt Regeln für einen eigenen Projekt-Komponente fest.

**Ausreichend, um Hilfsprogramme** zu verwenden, wenn der Fragment eine Ausrichtung oder eine einzelne Korrektur ist: eine Karte aus Standardteilen, Abstand zwischen Feldern, Ausrichtung einer Zeile. Die Verwendung einer Hilfsfunktion über einem Komponenten ist erlaubt für eine einzelne Korrektur außerhalb (Abstand, Breite, Position in einem Gitter).

**Ein Projektkomponente benötigt**, wenn:

- Die gleiche Struktur wird an mehreren Stellen des Projekts wiederholt;
- Sie hat Möglichkeiten oder Zustände, die identisch aussehen müssen;
- Die Sammlung von Tools auf dem Element ist lang geworden und wird vollständig kopiert.

**Suchen Sie zunächst im Framework.** Falls ein ähnlicher Komponente vorhanden ist, verwenden Sie seine Modifikatoren. Falls kein passender Variante vorhanden ist, die nicht nur für Sie, sondern für andere relevant ist – dies ist eine Aufgabe für das Framework, nicht der Grund, Klasse im Projekt neu zu definieren.

Regeln des Projektkomponenten:

- **Mein Name.** Der Präfix `sf-` wird von Framework- und Komponentenpaketen verwendet; der Projekt-Komponente wird der Präfix zugewiesen, wie den Projekt-Smart-Taggen.
- **Die gleiche Grammatik:** Stamm, Teile durch Bindestriche, Modifikatoren durch zwei Bindestriche, Zustände durch kurze Wörter.
- **Nur Tokens.** Farben nach Rollen (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), Größen nach Stufen der Treppe, Seiten nach logischen Eigenschaften.
- **Vorhandene Komponenten innerhalb – vollständig.** Die Schaltfläche innerhalb der Projekt-Karte bleibt `.sf-button` mit ihren Modifikatoren; überziehen Sie sie nicht mit eigenen Regeln.
- **Zustände nach Vorlage [Zustände](/de/guide/components/states/):** native Merkmale, Fokusring, Unzugänglichkeit ohne Reaktionen, Fehlermeldung.
- **Höhe – in Paar**, Kontrollgrenze – `--sf-outline`.
- **Messung:** Prüfen Sie die Höhe neben dem Feld und der Taste der gleichen Stufe, beide Themen, beide Breiten.

Das Erscheinungsbild des Framework-Komponenten kann über Modifikatoren, allgemeine Klassen (`spacing-*`, `radius-*`) und allgemeine Token verändert werden; der tiefere Erscheinungsbild eines smarten Komponenten ist sein externer Vorlage (vgl. [Wie man das Design ändert](/de/guide/colour/themes/#das-design-ändern)).

**Siehe auch:** [Tools und Komponenten: wo liegt die Grenze](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten) – die Grenze zwischen Tools und Komponenten; [Zustände](/de/guide/components/states/) – Zustände; [Flächen, Höhe und Grenzen](/de/guide/components/surfaces-and-accessibility/#oberflächen-ebenen-und-rahmen) – Flächen und Grenzen.

## Siehe auch

- Wie man das Design ändert – [Wie man das Design ändert](/de/guide/colour/themes/#das-design-ändern).
- Tokens, Farbrollen und Themen – [Design-Tokens](/de/guide/colour/design-tokens/), [Farbrollen](/de/guide/colour/colour-roles/) und [Themen](/de/guide/colour/themes/#farbschemata); Größenstufen, Abstände, Fokus – [Eine Größenstufe](/de/guide/size-and-type/size-ladder/), [Räumliche Abstände](/de/guide/size-and-type/spacing/) und [Fokus](/de/guide/size-and-type/focus/).
- Nutztools, die Teile eines Komponenten aufspalten und darüber positioniert werden – [Aufteilung](/de/guide/utilities/layout/) und [Nutztools und Komponenten: wo liegt die Grenze](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten).
- Lader und Lieferung — [Wie funktioniert der Lader](/de/guide/connection/loader/); Kompatibilität und Aktualisierung — [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).
- Verhalten, Ereignisse und Zustand auf der Ebene der gleichen Klassen – [Smart-Components](/de/guide/smart-components/).
- Wie Sie Seiten und Blöcke aus Komponenten zusammenstellen, erfahren Sie unter [Layouts und Komposition](/de/guide/layouts/) und [Ein Layout aufbauen](/de/guide/layouts/building/).
- Prüfungen, die diese Regeln (Kontrollgrenze, Höhe-Paar, Geometrie, Fokus) halten – [Qualitätsprinzipien für das gesamte Framework](/de/guide/standards/quality-principles/) und [Wie das Framework sich prüft](/de/guide/standards/framework-checks/).
