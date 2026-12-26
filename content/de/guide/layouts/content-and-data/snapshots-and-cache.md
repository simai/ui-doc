---
title: "Momentaufnahmen und Cache"
description: "Eingaben für einen Build festschreiben, verwendete Abhängigkeiten protokollieren und Cache-Schlüssel bestimmen."
---

# Momentaufnahmen und Cache

Der Build arbeitet mit einem Snapshot seiner Eingaben. Aus der zugehörigen Liste der Abhängigkeiten kann das Produkt den Cache aufbauen. Dieses Kapitel beschreibt beide Formate.

## Momentaufnahme der Eingaben

Vor der Zusammenstellung überprüft das Produkt Berechtigungen und übermittelt einen **Snapshot der Eingaben** (`simai.composition.inputs`). Jedes Wert im Snapshot kommt in einer Hülle an: Typ, der Wert selbst, sein Fingerprint und die Quelle (Website-Bereich, Inhaber, Name, Revision).

Das Framework überprüft die Art, die Struktur, den Bereich, die Herkunft und den neu berechneten Abdruck. Der Abdruck bestätigt lediglich, dass der Wert während der Reise nicht geändert wurde; **dass die Quelle authentisch ist und der Zugriff erlaubt ist, bestätigt das Produkt**.

Regeln für den Screenshot:

- Der Screenshot wird auf die gesamte Zusammenstellung aufgenommen: eine Seite mischt keinen alten Vorlage mit neuem Inhalt;
- Ein Eingang wird einmal gelesen; wiederholte Abfragen verwenden den gleichen Wert;
- **Zugriffsverweigerung – Fehler (`access_denied`), nicht fehlendes Wert**. Der Standardwert verdeckt keine Verweigerung oder Schäden an der Quelle.

Der Website-Bereich (`scope`) erhält das Framework vom vertrauenswürdigen Produktkontext und nicht aus dem Recipe.

## Abhängigkeitsverzeichnis und Cache

Das Build-Ergebnis umfasst nicht nur das Dokument, sondern auch die **Liste der Abhängigkeiten** (`simai.composition.dependencies`), also die Liste der Abhängigkeiten für den Cache. Darin finden sich nur die Komponenten, die tatsächlich im Ergebnis enthalten sind:

- gelesene Muster und Fragmente mit Überprüfung und Abdruck;
- Verwendete Eingänge und die Art ihres Erhalts: übermittelt oder standardmäßig übernommen;
- Abdruck des fertigen Dokuments;
- Ausführungsabdrücke: Vertrag, Typensammlung und Renderer.

Im Fall einer kurzen Überschrift hängt das Ergebnis von dem Artikelvorlage, dem Fragment `header.compact`, der Einstellung `headerMode` und dem Artikeltext ab. Das Fragment `header.expanded` ist der Liste nicht enthalten – eine Änderung desselben betrifft die Seite nicht. Ein erneutes Aufrufen eines Eingangs innerhalb der Zusammenstellung verwendet das bereits gelesene Wert.

Stückliste für die kurze Überschrift:

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

Die vollständige Liste mit Fingerabdrücken finden Sie unter den erwarteten Ergebnissen der [prüfbaren JSON-Datei](/de/demos/guide/composition-recipe/header-switch.json).

Wenn ein Eingang fehlte und standardmäßig verwendet wurde, nennt die Liste den **fehlenden Quell**: so erkennt das Produkt, wann dieser Quell erscheint.

Der Cacheschlüssel eines Produkts berücksichtigt das Document-Abdruck sowie die Ausführungsabdrücke. Das Framework gibt die Abhängigkeiten bekannt; die Entscheidung über die Speicherung, die Lebensdauer und die Aktivierung des Caches liegt beim Produkt.
