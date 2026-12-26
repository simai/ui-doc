---
title: "Inhaltseditor"
description: "sf-editor aus dem Paket editor ersetzt den früheren sf-editor-content aus pro."
---

# Inhaltseditor

`<sf-editor-content>` ist der frühere SIMAI-Editor für Seiten mit
fortlaufendem Text aus dem Paket `pro`. Seit der Entscheidung vom 3. November 2026 ersetzt ihn der
[Seiteneditor](/de/sets/editor/editor/)
`<sf-editor>` aus dem Paket [`editor`](/de/sets/editor/). Der gemeinsame
Blockeditor bearbeitet Layout und Text. Er öffnet auch die Composition
Documents des früheren Editors mit dem Profil `structured-content`.
Zum Umsteigen genügt es, den Tag zu ändern:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // Dasselbe Dokument mit Profil structured-content
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Nach jeder Änderung sendet der Editor `change` mit dem neuen Dokument.
Die Anwendung speichert es.

`<sf-editor-content>` bleibt im Paket `pro` bis zum 1. März 2027 für
Projekte verfügbar, die eine Paketausgabe festgelegt haben (siehe
[Pro](/de/pro/)). Diese Website verwendet das Paket `pro` nicht und zeigt
deshalb kein interaktives Beispiel der früheren Komponente.

## Siehe auch

- [Seiteneditor](/de/sets/editor/editor/) — `<sf-editor>` mit Beispiel und Referenz.
- [Eigene Blöcke](/de/sets/editor/blocks/) — Blöcke der Anwendung im Editorkatalog.
