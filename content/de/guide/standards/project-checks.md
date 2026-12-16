---
title: "Die Framework-Nutzung im Projekt prüfen"
description: "Wie ein Projekt seine Releasebindung und die auf der veröffentlichten Website ausgelieferten Dateien prüft."
---

# Die Framework-Nutzung im Projekt prüfen

Ein Projekt mit SIMAI Framework prüft seine eigene Integration. Welche Prüfungen das Framework bereits abdeckt, steht unter [Wie das Framework seine Anforderungen prüft](/de/guide/standards/framework-checks/). Im Projekt weisen Sie drei Dinge nach: Das Projekt legt ein bestimmtes Release fest, verwendet es korrekt und liefert auf der veröffentlichten Website genau diesen Stand aus.

Für projektspezifische Prüfungen der Releasebindung und der veröffentlichten Website gibt es kein universelles Framework-Skript. Legen Sie diese Prüfungen im Projekt-Repository nach den folgenden Regeln an. Zum Aktualisieren verwenden Sie `sf-upgrade` aus einer lokalen Kopie der Framework-Quellen. Checken Sie dafür die Revision des angestrebten Releases aus. Siehe [Werkzeug `sf-upgrade`](/de/guide/connection/updating/#das-werkzeug-sf-upgrade).

## Eine Releaseversion festlegen

Der Projekt bindet den Framework-Ausgabe sowie gegebenenfalls die Bestätigungsbescheinigung des Produktpakets, exakt mit den entsprechenden Revisionen und Datei-Hashes im eigenen lock-Datei. Die Prüfung des Projekts lehnt folgende Fälle ab:

- Festlegung, die der Lieferung entgegenkommt;
- Produkt-Paket, dessen Rechnung einen anderen Framework-Ausgabe namenshaft macht, der neben dem festgehalten ist.

## Was der Browser tatsächlich erhält

Die Dateien im Projektrepository und die grünen Prüfungen stellen nicht sicher, dass die Seite im Browser auf der gleichen Version funktioniert. Deshalb wird der veröffentlichte Website direkt getestet.

- Fügen Sie die Ausgabekennung in den Pfad der Lieferdateien oder in die Cache-Labels `cacheVersion` und `pluginListVersion` (siehe [Projektverbindung](/de/guide/connection/project-setup/)): dann ändert jede neue Veröffentlichung alle Adressen und der Browser hält keine alte Kopie mehr.
- Die Prüfung einer veröffentlichten Website fordert jede Seite über HTTP an, liest die Lieferadresse der Seite und berechnet den Hash des tatsächlich übermittelten Inhalts.
- Sicherstellen, dass die Website überprüft wird, nicht die Dateien im Repository.

## Einsatz auf Seiten

Auf jeder geänderten Seite:

- `SF.deprecations.list()` leer — Komponenten haben kein einziges altes Name über einen Pseudonym gelesen (es handelt sich nicht um eine vollständige Liste, siehe [Was auf der funktionierenden Seite veraltet ist](/de/guide/connection/change-lifecycle/#veraltete-namen-auf-einer-laufenden-seite));
- `node scripts/sf-upgrade.mjs <Projekt>`, der aus den Quellen des Frameworks gestartet wurde, findet nichts;
- In der Konsole gibt es keine Fehler beim Laden; alle Komponenten sind definiert;
- Tastatur und Fokus überprüft, beide Themen, Desktop- und Mobilbreite, beide Schreibrichtungen, falls der Projekt diese Unterstützung bietet;
- Für jeden Host-Port wurde eine Reihe von Prüfungen der angegebenen Version durchgeführt und die Version des Sets, die Revision des Projekts sowie das Ergebnis dokumentiert.

## Welche Nachweise nicht ausreichen

- Ablauf des Beispiels im Playground: Er stellt keine Kompatibilität mit der Projektversion sicher.
- Grüne Tests des Projekts in einer anderen Ausgabe.
- Keine Fehler in der Konsole ohne Prüfung des äußeren Aussehens: Wenn ein externer Vorlage nicht gefunden wird, zeichnet der Komponente ohne Fehler den eingebauten.

## Ein Framework-Fehler im Projekt

- Der entdeckte Defekt des Framework-Projekts wird zusammen mit der Version, in der er gefunden wurde, und dem Messwert im [Issues-Repository `simai/ui-source`](https://github.com/simai/ui-source/issues) gemeldet und nicht kontinuierlich behoben.
- Die vorübergehende Korrektur im Projekt wird zusammen mit der Ausgabe dokumentiert, auf der sie gelöscht werden kann.

## Siehe auch

- [Ausgabe und Ausgabebeschreibung](/de/guide/connection/delivery/#release-und-release-eintrag), [Versionen: wie die Ausgabe festlegen](/de/guide/connection/versions/) — Ausgabeid und Festlegung.
- [Lebenszyklus von Änderungen und Kompatibilität](/de/guide/connection/change-lifecycle/) und [Das Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren) behandeln frühere Namen sowie `SF.deprecations` und `sf-upgrade`.
- [Schnittstellen und Prüfungssets ](/de/guide/standards/ports/) – Host-Schnittstellen und Prüfungssets.
- [Wie das Framework seine Anforderungen prüft](/de/guide/standards/framework-checks/) beschreibt die bereits vom Framework abgedeckten Prüfungen.
