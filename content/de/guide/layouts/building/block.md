---
title: "Block"
description: "Ein Block ist eine wiederverwendbare Anordnung für einen bestimmten Zweck. Das Projekt speichert sie als Recipe-Vorlage."
---

# Block

Ein **Block** ist ein wiederverwendbares Layout für eine konkrete Aufgabe, etwa einen Einstiegsbereich, eine Liste von Vorteilen, eine Produktliste oder einen Katalog mit Filtern. Ein Projekt kann dieses Layout als **Recipe-Vorlage** speichern. Parameter decken die Unterschiede zwischen Seiten ab. Einfügepunkte nehmen eigenen Inhalt auf. Siehe [Recipe-Begriffe](/de/guide/layouts/building/recipe-templates-and-variants/#recipe-glossar).

Regeln:

- Block — kein Typ des Frameworks und kein separater Ebene der Layoutstruktur; er besitzt keine eigene Schema und keinen eigenen Manifest.
- Der Block besteht aus gewöhnlichen Knoten: `layout.section`, `layout.columns`, Textknoten, Komponenten und Smart-Komponenteen;
- Der Block enthält eine Verbindung zu den Daten, aber nicht die Daten selbst ([Beziehungen zu Quellen](/de/guide/layouts/content-and-data/data-sources/#bindung-an-eine-datenquelle));
- Im Dokument des Blocks ist nicht sichtbar: Nach der Zusammenstellung bleiben nur die Knoten übrig, aus denen er besteht.

Zum Beispiel sammelt der Produktkatalog des Projekts aus Abschnitten, Spalten für Filter und Produktkarten sowie aus Links zu Produktmengen, speichert dann diese Anordnung als Vorlage Recipe und ruft sie auf den erforderlichen Seiten auf. Wenn einer wiederholbaren Komponente ein eigener Datensatz- und Darstellungsvertrag benötigt wird, handelt es sich um einen eigenen Knotentyp ([eigenen Knotentyp](/de/guide/layouts/reference/custom-type/)), und nicht um einen Block.

Der Block wird eingesetzt, wenn eine Sektion bereits einen eigenen Szenario enthält, eigene Daten hat oder auf verschiedenen Seiten wiederholt wird. Falls nur eine Rahmenstruktur und Abstände benötigt werden, reicht eine Sektion aus.

Den gleichen Beispiel kann man auch ohne Muster halten – mit normaler HTML-Struktur aus Komponenten und Hilfsfunktionen. Ein funktionierender Katalograhmen aus Abschnitten und Spalten – im Beispiel [Katalog von Produkten](/de/guide/layouts/examples/catalog/).
