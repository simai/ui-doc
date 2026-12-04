---
title: "E-Mails"
description: "Bausteine für E-Mail-Editoren: E-Mail-Liste, Blockbibliothek, Struktur, Arbeitsfläche und Eigenschaften."
---

# E-Mails

Das Paket `mail` liefert Bausteine für einen E-Mail-Editor. Die Anwendung kann
daraus eine Oberfläche zusammensetzen, mit einer
[E-Mail-Liste](/de/sets/mail/mail-letters/) und Blockbibliothek, der Struktur der
E-Mail, einer mittigen Arbeitsfläche mit der fertigen E-Mail sowie den
Eigenschaften des ausgewählten Blocks. Die Komponenten zeigen die Daten der
Anwendung und melden die Auswahl per Ereignis. Die Anwendung speichert die
Daten und nimmt Änderungen vor.

## Einbinden

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Seiten

- [E-Mail-Liste](/de/sets/mail/mail-letters/) — E-Mails im Editor, mit Titelsuche, Sortierung und Zeilenaktionen zum Öffnen, Kopieren, Umbenennen und Löschen.
- [E-Mail-Blockbibliothek](/de/sets/mail/mail-library/) — gruppierte Blöcke zum Einfügen, mit Kategorien, Suche und Varianten für Kopf und Fuß.
- [E-Mail-Struktur](/de/sets/mail/mail-structure/) — Einstellungen, Blockzeilen in Dokumentreihenfolge und Einfügeaktion. Die Anwendung ändert das Dokument.
- [E-Mail-Arbeitsfläche](/de/sets/mail/mail-canvas/) — Vorschau in einem Frame ohne Skriptausführung, mit Breitenwahl, Notizen und Blockauswahl.
- [E-Mail-Eigenschaften](/de/sets/mail/mail-inspector/) — Kopfleiste mit Aktionen, Pfad, Registerkarten, Abschnitten und Feldern aus Anwendungsdaten.

## Paketausgabe

Die Angaben stammen aus dem Ausgabeverzeichnis `@simai-studio/sets` und den Paketmetadaten.

- Version: **1.0.2**, Ausgabe `mail-2cc3c5454ba2` vom 27.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.69.0`)
- Komponenten: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm-Paket: `@simai-studio/mail`, auf der Seite — `data-sf-sets="mail"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
