---
title: "Chat"
description: "Chatfenster, Nachrichten, Eingabefeld, Gesprächspartnerwahl und Gesprächsliste auf Basis von SIMAI Framework und view."
---

# Chat

Mit dem Paket `chat` lassen sich Gespräche in eine Seite einbetten.
`<sf-chat-window>` kombiniert die Gesprächsliste, das geöffnete Gespräch, das
Eingabefeld, die Wahl des Gesprächspartners und „Meine Dateien“. Die einzelnen
Komponenten lassen sich auch in eine eigene Oberfläche einbauen. Die
Nachrichten zeigt der [Feed von SIMAI Framework](/de/smart/content/list-feed/).

## Einbinden

Das Paket verwendet `view`. Geben Sie deshalb beide Pakete an:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Seiten

- [Chatfenster](/de/sets/chat/chat-window/) — vollständiger Chat über eine Host-Schnittstelle, mit Gesprächsliste, geöffnetem Gespräch, Eingabe, Gesprächspartnerwahl und „Meine Dateien“.
- [Gesprächsliste](/de/sets/chat/chat-threads/) — neueste Gespräche zuerst, nach Tagen gruppiert, mit geöffnetem Gespräch, Umbenennung, Archiv und Nachladen.
- [Chat-Eingabefeld](/de/sets/chat/chat-composer/) — Eingabe von Fragen und Anhängen mit Senden per Enter, Zeichenzähler, Upload-Fortschritt und Meldungen zu abgelehnten Dateien.
- [Chatnachricht](/de/sets/chat/chat-message/) — formatierte Assistentenantwort mit Quellen und Bewertung, Nutzerfrage mit Anhängen oder Nachricht zwischen Personen.
- [Gesprächspartnerwahl](/de/sets/chat/chat-interlocutor/) — Schaltfläche mit dem aktuellen Namen und einem Menü zur Auswahl einer anderen Person.

## Paketausgabe

Die Angaben stammen aus dem Ausgabeverzeichnis `@simai-studio/sets` und den Paketmetadaten.

- Version: **1.2.0**, Ausgabe `chat-1b76c55e12c8` vom 01.12.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.58.0`)
- Komponenten: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm-Paket: `@simai-studio/chat`, auf der Seite — `data-sf-sets="chat"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- Benötigtes Paket: `view` `>=1.3.0 <2.0.0`
