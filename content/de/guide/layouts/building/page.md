---
title: "Seite"
description: "`layout.page` ist der Wurzeltyp eines Oberflächendokuments."
---

# Seite

`layout.page` ist der Wurzeltyp eines Oberflächendokuments. Jedes Dokument hat genau eine Wurzel. Verwenden Sie eine Seite für eine vollständige Ansicht oder für Inhalte mit eigener Veröffentlichungsadresse. Ein Teil, der in eine bestehende Seite eingefügt wird, ist ein Abschnitt oder ein [Block](/de/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

Das Feld `profile` mit dem Wert `ui-layout` zeigt an, dass der Dokument interfacet beschreibt. Der Array `default` speichert die Elemente in der Reihenfolge, in der sie angezeigt werden. Die eingebaute Seite wird durch den Tag `<main>` ausgegeben; falls auf der Projektseite `<main>` bereits eine vorhanden ist, wird die Sektion als Wurzel des Dokuments verwendet.

Auf der integrierten Seite gibt es nur den Slot `default`. Wenn der Autor des Templates Recipe Stellen wie `header` und `main` angegeben hat, werden sie beim Aufbau zu normalen Kindern `default` in der entsprechenden Reihenfolge.
