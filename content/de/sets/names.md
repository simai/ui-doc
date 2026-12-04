---
title: "Komponentennamen"
description: "Alle Pakete verwenden das Präfix sf-. Auf das Präfix folgt die Komponentenfamilie. Ein gemeinsames Verzeichnis ordnet jede Familie genau einem Paket zu."
---

# Komponentennamen

Komponenten aller Pakete verwenden wie SIMAI Framework das Präfix `sf-`.
Damit sich ihre Namen unterscheiden, folgt auf dieses gemeinsame Präfix die
Komponentenfamilie. Jede Familie ist genau einem Verantwortlichen zugeordnet.

## Aufbau eines Namens

Ein Komponentenname folgt dem Muster `sf-<Familie>-<Teil>-<Variante>`.
Teil und Variante sind optional. Die Familie ist das erste Wort nach `sf-`.

| Komponente | Familie | Gehört zu |
|:---|:---|:---|
| `sf-effect` | `effect` | Paket `effects` |
| `sf-chat-composer` | `chat` | Paket `chat` |
| `sf-chat-window` | `chat` | Paket `chat` |
| `sf-view-table` | `view` | Paket `view` |
| `sf-button` | `button` | SIMAI Framework |

Am Tag erkennen Sie, aus welchem Paket die Komponente stammt und welchen
Eintrag Sie in `data-sf-sets` auf der Seite ergänzen müssen.

## Gemeinsames Namensverzeichnis

- Alle Familien stehen in einem gemeinsamen Namensverzeichnis von SIMAI Framework.
  Eine Familie gehört entweder SIMAI Framework oder genau einem Paket.
- Ein Paket kann mehrere Familien belegen. Die veröffentlichten Pakete belegen
  derzeit jeweils eine: `admin`, `chart`, `chat`, `editor`, `effect` und `view`.
- Eine Komponente für eine bereits zugeordnete Familie können Sie ohne Änderung
  des Verzeichnisses ergänzen. Neue Familien werden zuerst eingetragen.
- Die Veröffentlichungsprüfung weist ein Paket zurück, wenn seine Familie
  bereits einem anderen Paket oder SIMAI Framework gehört.

Sie können beliebige Pakete auf derselben Seite laden. Das Verzeichnis
verhindert, dass zwei Pakete denselben Komponentennamen deklarieren.

## Frühere Namen

Nach einer Umbenennung bleibt der frühere Komponentenname vorübergehend gültig.
Wie bei Komponenten von SIMAI Framework nennt ein Konsolenhinweis den neuen
Namen. Siehe [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).
Das Paket legt fest, bis wann der frühere Name gilt. Die Umbenennungen vom
November 2026 stehen unter [Aktualisieren](/de/guide/connection/updating/).
