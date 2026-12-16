---
title: "Diagnose"
description: "Diagnosen enthalten einen Code, den Pfad zum fehlerhaften Wert und eine Meldung. Beim Aufbau eines Recipe kommt die Verweiskette der Vorlagen hinzu."
---

# Diagnose

Jede Fehlermeldung enthält einen **Fehlercode**, den **Pfad** zum betroffenen Wert und eine verständliche Beschreibung. Bei einem Recipe-Build kommt die **Verweiskette** der beteiligten Vorlagen hinzu.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Fehler bei der Prüfung des Dokuments hat die Form `{code, path, message}`; der Pfad wurde vom Dokumentroot abgeleitet:

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

Der Code ist stabil für die automatische Verarbeitung, der Pfad ermöglicht es dem Editor, das Feld zu markieren.

Regeln für die Arbeit mit der Diagnose:

- Zeigen Sie die Diagnose neben dem ursprünglichen JSON;
- Verhindern Sie die Publikation bei jeder Fehler;
- ersetzen Sie keine Details durch ein einziges „Dokument ist falsch“: dem Entwickler und dem KI muss der genaue Korrekturweg bereitgestellt werden.

Fehlergruppen:

- **Bauanleitung Recipe:** ungültiger JSON, unbekanntes Feld oder Parameter, kein Eingang oder Quelle, Zyklus von Verweisen, Inkonsistenz der Revision, Herkunft oder Prüfsumme, Zugriffsverweigerung, Fehler der Quelle, Überschreitung des Limits;
- **Dokumentprüfung:** unbekannter Typ, Slot oder Variante, wiederholter Identifikator, gefährliche Referenz, verbotenes Feld, Überschreitung des Limits;
- **Zeichnung:** Kein Renderer für den Typ (`renderer_unavailable`).

Keine dieser Fehler erzeugt einen teilweise fertigen Document: Wenn der Artikel-Vorlage selbst eine Verbindung zu sich selbst verweist, liefert die Zusammenstellung `reference_cycle` mit dem Pfad zur Verbindung und der ganzen Aufrufkette, und wenn das Produkt den Zugriff auf den Text verweigert, liefert es `access_denied`.

Vollständige Liste der Codes – im Normensatz ([Wo die Spezifikation erhalten wird](/de/guide/layouts/reference/specification/)).
