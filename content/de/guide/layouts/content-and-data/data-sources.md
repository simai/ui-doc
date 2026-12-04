---
title: "Eingaben und Datenquellen"
description: "Wie ein Recipe Einstellungen und Inhalte über deklarierte Eingaben und Verweise auf Datenquellen erhält."
---

# Eingaben und Datenquellen

Hier erfahren Sie, wie ein Recipe Eingaben deklariert und wie ein Document-Knoten seine Bindung an eine Datenquelle speichert.

## Eingaben eines Recipe

Rezept **deklariert** Eingänge, aber adressiert die Datenbank oder API nicht. Ein Eingang kann drei Arten haben:

- `parameter` — einfaches Wert ohne äußeren Quell;
- `setting` — Konfiguration einer Website, eines Abschnitts oder einer Seite;
- `content` — Inhalt.

Jeder Eingang verfügt über einen Wertplan, wobei die Konfiguration und Inhalt das erwartete Ursprungsmerkmal `expectedOrigin` haben: Inhaber, Name und gegebenenfalls Revision.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

Das Standardwert für einen Eingang kann nur ein fertiger Literal sein.

Eingänge sind erforderlich, wenn Texte, Karten oder Einstellungen aus der Datenbank, dem Projekt-API oder der Website-Verwaltungssoftware kommen. Das Projekt überprüft die Berechtigungen und übermittelt dem Framework einen vertrauenswürdigen Wertzustand ([Snapshot der Eingänge](/de/guide/layouts/content-and-data/snapshots-and-cache/#momentaufnahme-der-eingaben)). Token, SQL-Abfragen, geschützte Adressen und fertige Abfragen werden im Recipe nicht aufgenommen.

## Bindung an eine Datenquelle

Der Knoten, dessen Inhalt aus einem externen Quell ausgeht, speichert die **Verknüpfung** (`bindings`). Im Recipe wird die Verknüpfung kurz geschrieben – `{input, target}` – und im fertigen Dokument wird sie in eine vollständige Angabe der Herkunft umgewandelt:

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

Die Bindung informiert dem Produkt darüber, welches Datensatz-Set dem Knoten zugeordnet ist: Eigentümer `owner`, Name des Datensatz-Sets `ref`, Knotenfeld `target` und Revision. Die Bindung selbst lädt die Daten nicht herunter und gewährt keinen Zugriff. `normalize()` fasst alle Bindungen des Dokuments in eine Liste der Abhängigkeiten zusammen.

Das Projekt übermittelt den Wert nur nach Prüfung des Zugriffs. Das Framework überprüft den Bereich, die Quelle, die Revision und den Fingerprint. Ein Zugriffsverbot ist ein Fehler und kein fehlendes Wert, wodurch ein teilweiser Dokument nicht erstellt wird.
