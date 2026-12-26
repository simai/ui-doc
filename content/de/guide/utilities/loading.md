---
title: "Wie Hilfsklassen geladen werden"
description: "Nutztools werden automatisch eingefügt: Der Loader sucht Klassen in der Markierung und lädt nur die erforderlichen Module."
---

# Wie Hilfsklassen geladen werden

Die Tools werden automatisch eingefügt: Der Loader identifiziert Klassen in der Markierung und lädt nur die erforderlichen Module. Die Funktion des Loaders wird in [Wie funktioniert der Loader](/de/guide/connection/loader/); hier werden nur die für die Tools relevanten Aspekte dargestellt.

## Laden bei Bedarf

Die Familie der Werkzeuge ist in **Module** unterteilt, je nach den folgenden Kriterien: In der Regel ein einzelner Klasse ohne Bedingung, jede Kontrollstelle und jedes Zustands. Zum Beispiel gibt es für Abstände die Module `padding/default`, `padding/sm` … `padding/xxl`. Die Datei des Moduls befindet sich in der Distribution im Pfad der Art `utility/padding/md/css/md.css`, daneben liegt eine komprimierte Version `md.min.css`. Der Loader zieht die komprimierte Datei; die lesbare Version wird bei der Aktivierung der Debug-Mode auf der Seite geladen: `SF_BOOT_CONFIG.minified = false`, der Parameter `?sf-debug` in der URL oder der Attribut `data-sf-debug` des Elements `<html>` (vgl. [Wie funktioniert der Loader](/de/guide/connection/loader/)).

Der Loader überprüft die Annotation, teilt den Attribut `class` in einzelne Klassen auf und vergleicht jede mit den Regeln der Module. Er fand `md:p-x-4` – er hat `padding/md` aktiviert. Keine Übereinstimmung gefunden – nichts aktiviert. Hinter der Seite überwacht der Loader und führt nach der Ladung durch, weshalb auch Klassen, die durch Skripte hinzugefügt wurden, erfasst werden.

Die Module werden in konstanter Reihenfolge angeschlossen: ohne Bedingung, `sm`, `md`, `lg`, `xl`, `xxl`, dann `hover`, `focus`, `focus-visible`, `active`. Daraus folgt, dass eine breitere Bedingung die engeren zuverlässig abdeckt, während der Zustand das Basiswert ist.

Alle Hilfsklassen gehören zur Kaskadenebene `sf.utilities`. Wie sich das auf das Zusammenspiel mit Komponenten auswirkt, erklärt der Abschnitt [Aufgaben von Hilfsklassen und Komponenten](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten).

## Regeln mit exaktem Klassennamen

Die Regel des Moduls kennt einen endlichen Liste seiner Klassen. Sie wird beim Aufbau des Frameworks aus den tatsächlichen Namen in der Stil-Tabelle zusammengesetzt und nicht anhand des Anfangsnamens erraten. Deshalb führt ein Tippfehler oder ein nicht existierendes Wert (`gap-999`, `flex-invalid`) nicht dazu, dass der Modul leerrückend geladen wird – die Klasse funktioniert einfach nicht.

Von hier folgt ein praktisches Regel: Eine Klasse, die nicht im Referenzdienst ist, erscheint nicht, weil sie „eher korrekt“ aussieht. Erstellen Sie keine Namen nach Analogie; überprüfen Sie sie.

## Kompatibilität

Wenn ein Name in der Markierung vorkommt, den das Framework nicht mehr als kanonisch betrachtet, bleibt er im Rahmen der Kompatibilität aktiv; die Art und Weise, wie das Framework solche Namen meldet und sie aus dem Gebrauch bringt, siehe [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).

Für die Hilfsmodul hat der Loader eine kurze Liste von Abkürzungen: Die alten Module `column-gap/*` (`column-gap/default` … `column-gap/xxl`) werden als Hauptmodule `gap/*` geladen. Diese Regel betrifft die Datei-Auswahl und nicht die Genehmigung, gleichnamige Klassen zu erstellen: Welche Klassen existieren, zeigt ausschließlich die Seiten der Hilfsmodule im Handbuch. Bei einem festgelegten Ressourcenplan der Arbeitsversion werden Abkürzungen nicht verwendet – der Plan nennt selbst seine Dateien.

Wie der alten Bezeichnung entgehen:

1. Schlagen Sie den regulären Klassennamen auf der entsprechenden Referenzseite nach.
2. ersetzen Sie den alten Namen und stellen Sie sicher, dass der erforderliche Modul verbunden ist;
3. Prüfen Sie den Ansichtsansicht unter Bedingungen, auf verschiedenen Bildschirmbreiten und in beiden Schriftrichtungen.

## Alle Hilfsklassen laden

Die Auslieferung enthält auch die vollständige Klassendatei `core/css/utility.full.css`. Verwenden Sie sie in Umgebungen ohne Loader, etwa wenn JavaScript fehlt. Auf einer regulären Seite lädt der Loader selbst die benötigten Module.

**Siehe auch:** [Wie funktioniert Loader](/de/guide/connection/loader/) – Loader und Bereitstellung; [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/) – Kompatibilität und Aktualisierung; [Tools und Komponenten: wo liegt die Grenze](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten) – Kaskadenschicht von Tools.
