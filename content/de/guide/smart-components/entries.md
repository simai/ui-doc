---
title: "Datensätze als Zeilen und Knoten"
description: "Datensätze als Zeilen oder Baumknoten darstellen. Schlüssel, Auswahl, Zustand und Aktionen bleiben dem jeweiligen Datensatz zugeordnet."
---

# Datensätze als Zeilen und Knoten

Tabellen, Listen, Bäume und Nachrichtenverläufe zeigen **Datensätze** als Zeilen, Elemente, Knoten oder Nachrichten. Hier erfahren Sie, wie Schlüssel und Zustände einem Datensatz zugeordnet werden, wie Auswahl und Aktionen funktionieren und wie die Komponente mit großen Datenmengen umgeht.

## Datensatzschlüssel

Die Aufzeichnung enthält `id` (Typ `id`) und die Schlüssel der Aufzeichnung aus dem Wörterbuch:

| Schlüssel | Das Wort | Was bedeutet das? |
| :--- | :--- | :--- |
| `revision` | Version | Version für Vergleich und Ersatz; jedes Änderung trägt sie mit; die Abschnitte der Aufzeichnung teilen die Version der Aufzeichnung; eine wachsende Aufzeichnung erhöht ihre Version mit jeder Teil. |
| `client-key` | Schlüssel der Aufzeichnung | Konstanter Schlüssel eines Änderungsprozesses; Wiederholung mit dem gleichen Schlüssel — dieselbe Änderung; dies erledigt die Quelle |
| `growing` | es wird geschrieben | Die andere Seite schreibt diese Aufzeichnung ebenfalls (der Datenstrom zwischen `begun` und dem Ende); die Liste bleibt `ready`, die Aufzeichnung wird ab `aria-busy` gezeichnet. |
| `write` | Absendung | `pending`, `failed` oder `done` — eigenes Änderung der Aufzeichnung; die Liste bleibt dabei `ready` |
| `allowed` | erlaubte Aktionen | Welche Aktionen bietet diese Eintrag an? |
| `writable` | Man kann es ändern. | Welche Felder kann dieser Mensch in dieser Eintragung ändern? |
| `level` | Ebeneniveau | Ebene im Baum, 0 |
| `siblings`, `place` | insgesamt auf Ebene, Position auf Ebene | für das Baumstruktur |
| `address` | Adresse | eigener Adresse der Eintrag: Link kopieren, vollständig öffnen |
| `trail` | Pfad | Codes vom Wurzelknoten |
| `cursor` | Fortsetzung | nächste Seite der Ebene oder der Liste |

Für Bäume gibt es noch `parent`, `position`, `has-children`, `expanded`, `icon` und `icon-expanded`, für Streifen – `deleted` und `files`.

Die Felder der Aufzeichnung werden im kebab-case geschrieben. Die Quelle übersetzt die Felder des Hosts (`__tree.*`, `href`, `path`) in diese Namen und übermittelt diese nicht weiter, und `__x`; `address` ersetzt `href` und `url`.

## Eigener Zustand eines Datensatzes

Ein Komponente, die Einträge wiederholt, kann `entry-state` – Felder – deklarieren, die es für jeden Eintrag anhand seines Codes speichert:

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- Der Datensatz besitzt keine Busleitungen und Regeln.
- Es erlebt einen neuen `items` für den gleichen Code und wird für den Code, der gegangen ist, gelöscht.
- Das Muster liest es als `row.@current`.

## Auswahl

Die Komponente wird `"selection": "none" | "one" | "many"` deklariert.

| Modus | Werte |
| :--- | :--- |
| `one` | `selected` — ein Code, aktuelle Eintrag |
| `many` | `selected` und `selection` — Liste der Codes in der Reihenfolge der Aufzeichnungen |

- Beide Werte können außerhalb geschrieben werden.
- Die Auswahl wird nach Codes gespeichert, getrennt von den Einträgen. Ein neuer `items` speichert die übrigen Codes, entfernt die übrigen und benachrichtigt `change` einmal.
- Der Wert kann `"max"` deklarieren; darüber hinaus leitet der Komponente ein Fehlverhalten und meldet es.
- Auswahl über Bereich und Rahmen – Verhalten, nicht Interface.

## Aktionen für Datensätze

| Was | Wie |
| :--- | :--- |
| Aktion einer Zeile | `apply {action, scope: entry, ids: [id]}`; `revisions` füllt den Komponente, der die Einträge hält |
| Permutation | `move {ids, parent, before, revisions}`; `before` — Code oder `null` für Ende |
| Aktion auf den ausgewählten Einträgen | `apply {action, scope: selection, ids, revisions}` |
| Aktion auf allen Einträgen unter dem Filter | `apply {action, scope: filter}`; es handelt sich um eine bestätigte, nicht um eine ungefähre Zahl |

Die Aktion wird der Aufzeichnung zugewiesen, nur wenn sie von `allowed` genannt wird.

## Datensatz in einer Zelle

Änderung eines Felds einer Aufzeichnung direkt in der Zelle – Ereignis mit `"waits": true`:

1. `write` Einträge wird flächenbezogen: `{"published": "pending"}`;
2. Die Änderung trägt `revision` und `client-key`.;
3. Die Ausgangsbedingung tritt über die Aktion `settle {id, answer, record}` ein;
4. Bei jeder Antwort außer `applied` zeigt die Zelle den Wert des Hosts und das Feld wird mit `failed` markiert.

> **Kein Runtime-Verhalten.** Dies ist eine Beschreibung des Standards: die Aktion `settle` und die Ereignisse mit `"waits": true` werden bislang von keinem gelieferten Komponente deklariert. Heute führt die Zellbearbeitung zur Tabelle `sf-view-table`: ein aktivierter Kontrollkästchen in der Zelle sendet das Ereignis `sf-view-table-cell-set` mit `{id, key, value, revision}`, während das Datenvorlage es an den Port weiterleitet (vgl. [Tabelle](/de/sets/view/table/)).

## Große Datenmengen

- Die Liste kann `"entries": {"key": "id", "changes": "revision"}` oder `"changes": "content"` deklarieren. Dann trägt die Verbindung die Kosten `{upsert, remove, order}` nach Code anstelle der gesamten Liste.
  - „Gleichwertigkeit wird nicht wiederholt“ vergleicht `id` mit `revision` (Standardmäßig `changes: revision`) oder dem Feld des Datensatzes (`changes: content`).
  - Der Host, dessen Eintrag wächst (Antwortfluss), erhöht seine Version mit jeder Änderung; sonst gibt der Liste `content` an, dass Änderungen an dem Eintrag, dessen Version nicht gesteigert wurde, nicht durchgeführt werden.
- Komponente, die **mehr als 300 Einträge** enthält, muss `"window": true` anmelden. Andere können dies tun.
  - Er zeichnet nur die sichtbaren Einträge mit Reserve und gibt `window {first, last}` bekannt.
  - Die statische Markierung zeichnet nur die erste Seite.
- Die Änderung eines Eintrags aktualisiert nur diesen und **an Ort und Stelle**: der Element wird aktualisiert, nicht ersetzt, weshalb der Fokus und die Auswahl innerhalb des Eintrags erhalten bleiben. Die Banda, die bei jeder Antwortteil den Nachrichtenknoten durch einen neuen Knoten ersetzt, verliert den Fokus bei `body` – so etwas ist nicht erlaubt.
- Zelle, die nur den Wert anzeigt – Klassierung. Der Smart-Element wird in die Zelle eingefügt, solange diese bearbeitet wird.

Teuer ist das Zeichnen, nicht die Schiene: Der Durchlauf mit 200 verbundenen Teilen dauert weniger als 1 ms, während die vollständige Ersetzung einer Liste mit 10.000 Einträgen gegenüber der Ausführung durch Code 38 ms gegenüber 32 ms beträgt.

Die unteren Grenzen sind Zahlen des Qualitätsprofils der aktuellen Version des Standards, siehe [Prüfungen](/de/guide/smart-components/quality/#qualitätsprofil).

| Fall eines Prozessors mit vierfacher Verzögerung | Grenzwert |
| :--- | :--- |
| Erste Darstellung, 100 Einträge | ≤ 1 s |
| Erste Darstellung, 1.000 Einträge | ≤ 1,5 s |
| Eine Eintrag wurde geändert | ≤ 50 ms bei jeder Anzahl |
| Anzahl der DOM- Knoten zur Aufzeichnung | ≤ 30 |
| Beispiel mit 10.000 Einträgen | ≤ 2× Beispiele pro 1.000 |
| Bewegung der Reifen mit 200 verbundenen Teilen | ≤ 5 ms |

## Siehe auch

- [Daten vom Server](/de/guide/smart-components/data/) – Versionen, Konflikte und `client-key`.
- [Regeln](/de/guide/smart-components/rules/) — Ereignis, das wartet.
- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – Wiederholung `each` von `key`.
