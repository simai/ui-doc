---
title: "Vorlagen, Einfügungen und Varianten"
description: "Ein Recipe baut Seiten aus wiederverwendbaren Vorlagen und Fragmenten auf und wählt anhand von Einstellungen die passenden Varianten."
---

# Vorlagen, Einfügungen und Varianten

Ein Recipe setzt eine Seite aus wiederverwendbaren Vorlagen und Fragmenten zusammen und wählt anhand der Einstellungen die passende Variante. Dieses Kapitel erklärt die Recipe-Begriffe, Einfügepunkte, Variantenwahl und Verweise.

## Recipe-Glossar

Rezept (`simai.composition.recipe`) enthält fünf Begriffe.

| Begriff | Bedeutung |
| :--- | :--- |
| **Vorlage** (Vorlage) | allgemeine Form der Seite oder Abschnitt mit Parametern und benannten Einsetzstellen |
| **Fragment** (Fragment) | wiederholend verwendetes Element **ohne** Parameter und Positionsangaben |
| **Ort der Einbindung** (insertSlot) | Punkt innerhalb des Templates, an den der Aufrufende Inhalt übermittelt wird |
| **Auswahl** (select) | Auswahl einer Zweig basierend auf dem Wert der Einstellung |
| **Eingabe** (Eingabe) | außerhalb angegebener Wert: Parameter, Website-Einstellung oder Inhalt |

Wenn die wiederholbare Teilung Parameter oder geschachtelte Elemente übernehmen muss, handelt es sich um einen Vorlage, wie sie in der Bibliothek auch immer benannt wird. Ein Verweis auf einen Fragment mit Parametern ist ein Fehler. Jeder Quellart hat genau eine überprüfbare Form.

## Einträge eines Recipe

Jede Eintrag im Rezeptbaum ist genau eine der drei Möglichkeiten, immer in Kombination mit `id`:

- `node` — normaler Knoten zukünftigen Dokuments;
- `ref` — Link zu dem Vorlage- oder Fragmentteil;
- `select` — Auswahl eines Zweiges.

Innerhalb des Slot-Elements eines Knotens ist eine weitere Eintragung erlaubt – `insertSlot`, der Platz für die Vorlage-Template (vgl. [Wörterbuch Recipe](#recipe-glossar)). Der Knoten kann nicht als Recipe fungieren.

Die Werte innerhalb des Knotens sind ebenfalls in einer Schicht eingeschlossen: `literal` (fertiges JSON, ohne Einsetzung innerhalb), `input` (angegebener Eingang Recipe) oder `parameter` (Parameter des nächsten Aufrufs des Templates). Keine Typumwandlungen, keine Auswertung von Ausdrücken.

## Beispiel: Artikel mit zwei Kopfvarianten

Der Artikel-Vorlage werden die Einzugsstellen `header` und `main` deklariert. Das Recipe übermittelt in `header` eine Auswahl zwischen kurzer und erweiterten Überschrift und in `main` den Artikelinhalt:

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

Beim `headerMode = expanded` Dokument sieht es so aus: Seite → Abschnitt mit dem Header „Erweiterte Überschrift“ und der Zeile „Zusätzliche Zeile der Überschrift“ → Absatz mit dem Artikeltext. Bei `compact` gibt es keine Zeile. Achten Sie darauf: Im Dokument gibt es **kein Kommando „Wählen Sie die Variante“** – die Auswahl wurde bereits getroffen.

Das vollständige Recipe, die Quellen und die erwarteten Ergebnisse beider Varianten stehen in einer [prüfbaren JSON-Datei](/de/demos/guide/composition-recipe/header-switch.json). Das ausführbare Beispiel finden Sie unter [Artikel mit zwei Kopfvarianten](/de/guide/layouts/introduction/recipe-document-html/#beispiel-artikel-mit-zwei-kopfvarianten).

## Regeln für Einfügungen

- Der übergebene Slot **ersetzt** das Standardinhalt aus dem Template.
- Der fehlende Slot **verwendet** das Standardinhalts.
- Der leere Array `[]` **leert** den Speicherplatz absichtlich.
- Übergebener, aber nirgends genutzter Slot – Fehler: Andernfalls wären die Daten des Autors verloren gegangen.
- Die Slot-Beschränkungen werden nach der Auswertung überprüft und dann noch einmal anhand des Endtyp-Manifests.

## Regeln für die Variantenauswahl

- Der Wert der Auswahl ist eine Zeichenkette aus einem vorab festgelegten Satz. Es gibt keine Bedingungen in JavaScript im Recipe.
- Wenn der Eingang nicht übergeben wird, wird der Standardwert verwendet; anschließend wird die explizite Abzweigung `missingCase` betrachtet.
- Unbekannte Wert, Zugriffsverweigerung oder Quellfehler – ein Fehler, kein leiser Übergang zu einem Standardzweig.
- **Die Syntax wird an allen Zweigen überprüft, während die Quelle nur beim ausgewählten Variante gelesen wird:** Das Framework lädt die Quelle nur des aktiven Variante. Deshalb führt eine Änderung einer nicht genutzten Überschrift nicht zur Neugenerierung der Seite.

## Feste und fortlaufende Verweise

Der Link zu dem Vorlage- oder Fragment-Element nennt den Besitzer, den Namen und die Politik:

- `pinned` (empfohlene Wahl) – genaue Überprüfung im Feld `revision`; Ungleichheit führt zu `revision_mismatch`;
- `follow-published` — Folgen der veröffentlichten Revisionsnummer über den Zeiger `pointer`. Dies ist eine klare Wahl und wird in der Liste der Abhängigkeiten durch eine separate Eintragung aufgenommen.

Das Feld `policy` ist obligatorisch: Die Referenz ohne es wird abgelehnt.

Eine Link, die direkt oder indirekt selbst erreicht, liefert `reference_cycle` mit der vollständigen Aufrufkette.

## Stabile Kennungen

Jeder Node Document erhält eine Identifikator, berechnet aus dem Build-Pfad: `n-` und dem SHA-256 des Recipe-Identifikators sowie der Schritt-Kette (Node, Link, Selection, Slot, Insert). Folgerungen:

- Permutation von Nachbarn **erhält** Identifikatoren;
- Der Knotenverschiebung an einen anderen Ort **verändert** die Identifikator;
- Revisions des Quellmaterials im Identifikator enthalten – das Update des Templates schädigt keine Links zu Knoten.

## Recipe als Inhalt einer Website

Ein Recipe kann als Inhalt einer normalen Dokumentationsseite fungieren. Der Docara Markdown-Datei der Seite enthält lediglich den Header und den Pfad zur JSON-Beschreibung:

```markdown
---
title: Produktkatalog
composition_recipe: composition/catalog/descriptor.json
---
```

Beim Aufbau von Docara erhält man HTML über den Kompositionsmodul aus der integrierten Lieferung des Frameworks und fügt anschließend eine normale Dokumentationsschicht hinzu: Menü, Thema, Suchfunktion und Navigation. Quelltexte des Frameworks sind hierfür nicht erforderlich.

## Siehe auch

- [Ablauf des Builds](/de/guide/layouts/introduction/document-flow/) – von den Eingaben bis zur Ausgabe.
- [Eingänge und Datenquellen](/de/guide/layouts/content-and-data/data-sources/) – Eingänge Recipe.
- [Aufnahmen und Caching](/de/guide/layouts/content-and-data/snapshots-and-cache/) – Liste der Abhängigkeiten.
- [Diagnose](/de/guide/layouts/reference/diagnostics/) — Diagnose.
