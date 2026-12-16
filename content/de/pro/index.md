---
title: "Pro"
description: "Das frühere Paket pro bleibt für Projekte mit fester Paketausgabe bis zum 1. März 2027 verfügbar. Aktuelle Komponenten werden über einzelne Pakete bezogen."
---

# Pro

> Das frühere Paket `pro` bündelt die Komponenten von SIMAI Pro für SIMAI
> Framework. Projekte, die bereits eine Paketausgabe festgelegt haben, können
> diese bis zum 1. März 2027 verwenden. Neue Seiten laden
> [Komponentenpakete](/de/sets/). Die interaktiven Beispiele dieser Website
> verwenden die aktuellen Komponentenpakete.

## Wo die Komponenten aus pro heute liegen

| Komponente in `pro` | Aktuelle Komponente |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | Paket [Datenansichten](/de/sets/view/) (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | Paket [Chat](/de/sets/chat/) (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | Paket [E-Mails](/de/sets/mail/) (`mail`) |
| `sf-editor-content` | [Seiteneditor](/de/sets/editor/editor/) `sf-editor` aus `editor`, der auch Dokumente des früheren [Inhaltseditors](/de/pro/editor/editor-content/) öffnet |
| `sf-message-log` | [Feed](/de/smart/content/list-feed/) `sf-list-feed` von SIMAI Framework. Siehe [Nachrichtenfeed](/de/pro/chat/message-log/) |

Laden Sie pro Seite entweder `pro` oder die entsprechenden Komponentenpakete.
Werden beide Varianten zusammen geladen, meldet der Loader den Konflikt
in der Konsole. Unter [Ein Komponentenpaket einbinden](/de/sets/connect/)
finden Sie die Anleitung für den Umstieg.

## Chat

Der frühere Name des Nachrichtenfeeds. Die Chat-Komponenten liegen im Paket
[Chat](/de/sets/chat/).

- [Nachrichtenfeed](/de/pro/chat/message-log/)

## Seiteneditor

Der frühere Inhaltseditor. Der gemeinsame Blockeditor `<sf-editor>` liegt
im Paket [Seiteneditor](/de/sets/editor/).

- [Inhaltseditor](/de/pro/editor/editor-content/)

## Lizenz

SIMAI Framework steht unter Apache-2.0. Pro-Komponenten können Kleinunternehmen
unter PolyForm Small Business 1.0.0 und nichtkommerzielle Projekte unter
PolyForm Noncommercial 1.0.0 kostenlos nutzen. Für andere Einsätze bietet
SIMAI auf Anfrage eine kommerzielle Lizenz an. In Larena gilt die
Larena-Lizenz. Für Pro-Pakete gelten dieselben Bedingungen. Siehe
[Lizenz der Komponentenpakete](/de/sets/licence/).

## Einbinden in Projekte mit festgelegter Ausgabe

Das Repository `simai/ui-pro` erstellt das Paket für eine bestimmte
Framework-Ausgabe und veröffentlicht es mit Prüfsumme. Projekte, die
eine Ausgabe des Pakets festgelegt haben, deklarieren sie vor dem
Laden des Kerns:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<Paket-Commit>/smart'}}};
</script>
```

Siehe [Smart-Komponenten einbinden](/de/guide/smart-components/page/#einbindung-in-die-seite).
