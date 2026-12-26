---
title: "Seiteneditor"
description: "Der gemeinsame Editor sf-editor für Seitenblöcke in SIMAI Framework."
---

# Seiteneditor

Das Paket `editor` enthält den Seitenblock-Editor `<sf-editor>`. Layout und
Text gehören zum selben Dokument. Ein Klick in den Text öffnet die Eingabe,
ein Klick daneben wählt den Block. Die Anwendung speichert das Dokument.
Der Editor kann auch Dokumente öffnen, die der frühere
[Inhaltseditor](/de/pro/editor/editor-content/) als fortlaufenden Text gespeichert hat.

## Einbinden

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## Seiten

- [Seiteneditor](/de/sets/editor/editor/) — Layout und Text in einem Dokument bearbeiten und zwischen Verschachtelungsebenen wechseln.
- [Eigene Blöcke](/de/sets/editor/blocks/) — Vorlage und Generator für einen eigenen Katalogblock vorbereiten und das Ergebnis prüfen.

## Paketausgabe

Die Angaben stammen aus dem Ausgabeverzeichnis `@simai-studio/sets` und den Paketmetadaten.

- Version: **1.6.3**, Ausgabe `editor-bf638d73f3ea` vom 28.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.43.0`)
- Komponenten: `sf-editor` 1.6.3
- npm-Paket: `@simai-studio/editor`, auf der Seite — `data-sf-sets="editor"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
