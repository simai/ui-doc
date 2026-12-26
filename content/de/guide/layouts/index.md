---
title: "Layouts und Komposition"
description: "Wie SIMAI Framework eine Seitenstruktur als Komposition beschreibt, prüft und in HTML umwandelt."
---

# Layouts und Komposition

In diesem Teil des Leitfadens beschreiben Sie eine **vollständige Seite** als strukturierte Daten. Sie können die Seite speichern, prüfen, auf dem Server und im Browser erzeugen, im visuellen Editor bearbeiten und als vollständigen Stand veröffentlichen.

Ein **Layout** ist eine überprüfbare JSON-Beschreibung der Seite. Im Code finden Sie die zugehörigen Funktionen und Formate unter dem Begriff **Komposition** (`SF.Composition`, Schemas `simai.composition.*`).

Recipe hat im Lebenszyklus der Manifeste den Status `experimental`. Der Standard ist veröffentlicht. Seine Einführung in externen Projekten steht noch aus.

Das durchgehende Beispiel ist ein Artikel mit zwei Varianten für den Kopfbereich. Ein Recipe enthält die gemeinsame Seitenvorlage und je einen Einfügepunkt für Kopf und Artikeltext. Eine Einstellung wählt den kompakten oder erweiterten Kopf. Den Text liefert das Projekt. Daraus erzeugt das Framework ein fertiges Document und rendert es als HTML.

Wenn Sie Seiten zusammenstellen, beginnen Sie mit [Was ist ein Layout?](/de/guide/layouts/introduction/what-is-layout/) und lesen Sie weiter bis [Slots und Reihenfolge](/de/guide/layouts/building/slots/). Für die Anbindung an ein Produkt und seine Daten lesen Sie die Kapitel von [Vorlagen, Einfügepunkte und Varianten](/de/guide/layouts/building/recipe-templates-and-variants/) bis [Inhalte und Daten](/de/guide/layouts/content-and-data/). Die Entwicklung eines Editors behandelt der [Seiteneditor](/de/guide/layouts/editor/). Technische Einzelheiten stehen in der [Referenz](/de/guide/layouts/reference/), konkrete Umsetzungen unter [Beispiele](/de/guide/layouts/examples/).

## Weitere Kapitel

Hier finden Sie die Grundlagen aus anderen Kapiteln, auf denen Layouts aufbauen.

- Komponenten als Layouttypen erklärt [Was ist eine Komponente?](/de/guide/components/what-is/#was-ist-eine-komponente). Smart-Komponenten, Kompositionen, Routen und Host-Ports beschreiben [Kompositionen](/de/guide/smart-components/assemblies/) und [Serverdaten](/de/guide/smart-components/data/).
- Wie Sie eine Arbeitsoberfläche aus Fragmenten zusammensetzen und ihren Inhalt ohne vollständiges Neuladen austauschen, zeigen [Oberflächenfragmente](/de/guide/layouts/building/interface-fragments/) und [Navigation zwischen Seitenbereichen](/de/guide/layouts/building/region-navigation/).
- Die Layout-Hilfsklassen für das erzeugte HTML beschreibt die [Layoutreferenz](/de/guide/utilities/layout/).
- Zum Festlegen und Aktualisieren des Framework-Releases siehe [Release festlegen](/de/guide/connection/versions/) und [Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).
- Standard Composition Recipe unter anderen Standards – [Recipe (`simai.composition-recipe`)](/de/guide/standards/map/#recipe-simai-composition-recipe); Prüfungen und Arbeit mit KI – [Wie Framework sich prüft](/de/guide/standards/framework-checks/) und [Arbeit mit KI](/de/guide/standards/ai/#mit-ki-arbeiten).

## Kapitelübersicht

- [Einführung in die Layouts](/de/guide/layouts/introduction/)
- [Erstellung eines Prototyps](/de/guide/layouts/building/)
- [Inhalt und Daten](/de/guide/layouts/content-and-data/)
- [Seiteneditor](/de/guide/layouts/editor/)
- [Hilfsthemen](/de/guide/layouts/reference/)
- [Beispiele von Layoutvorlagen](/de/guide/layouts/examples/)
