---
title: "Studio"
description: "Bausteine, Daten und Regeln in Studio bearbeiten. Die Ansichten zeigen Slots und Schnittstellen und ermöglichen das Öffnen, Umbenennen und Speichern einer Komposition."
---

# Studio

Das Studio ist der visuelle Editor für Kompositionen. Es zeigt dasselbe Modell wie das Manifest, verwendet dafür aber lesbare Bezeichnungen. Diese Referenz erklärt, wo Sie die Begriffe aus dem Standard in der Oberfläche des Studios wiederfinden.

## Drei Grundgedanken

Für den Menschen reduziert sich die Modellierung auf drei Ideen:

| Idee | Was steht hinter ihr? |
| :--- | :--- |
| **Details** | Teile der Komposition nach Rollen und der Interface der selbst Assembly |
| **Daten** | Build-Schlüssel; Regel-Schlüssel nennt die Studio-Variable |
| **Regeln** | „Wenn / Nur wenn / Ausführen“ |

## Ansichten und Editor

- **Screens:** „Meine Zusammenstellungen“ und Zusammenstellungseditor.
- **Editor:**
  - links – das Detailbaum;
  - in der Mitte – die Register `Art | Schema | Regeln`;
  - rechts – der Prüfer der ausgewählten Teile: ihre Einstellungen, Werte, Ereignisse und Aktionen;
  - Unten befindet sich eine Prüfzone mit Protokoll und Knopf „Zurücksetzen“, der auf einer Kopie der Demo-Daten funktioniert.

## Fenster

- **Regelungsfenster** – „Wenn / Nur wenn / Ausführen“: Der Anlass, die Bedingung und die Schritte werden aus Listen ausgewählt, die die Studio anhand der Detailsinterfaces erstellt.
- **Schnittstellensicht** – Einstellungen, Werte, Ereignisse und Aktionen der Build-Instanz.

## Öffentliche Schnittstelle einer Komposition

- Das Bauevent wird durch den Schritt „Außenmitteilen“ oder die Kurzform „Außenmitteilen…“ auf dem Bauteilereignis erzeugt.
- Die Aktion der Komposition tritt innerhalb auf als Anlass „Von außen wurde verlangt: …“.
- Auf der Zeichnung: Assembly – Rahmen: Aktionen und Einstellungen links, Werte und Ereignisse rechts. Der Rahmen außen wird zu einem einzelnen Bauteil zusammengefasst.
- Regel auf der Schema – ein Paar von Punkten und ein Leiter: Ausgang an der Komponente, deren Ereignis das Regel hört, und Eingang an der Komponente, die der erste Schritt fordert.

## Slots im Strukturbaum

| Was | Wie sieht es aus? |
| :--- | :--- |
| Normaler Slot | Punktförmiger Knoten „Ort für die Seiteninhalte“ ohne Punkte |
| Fach `accepts` | Container mit dem Namen der Schnittstelle; seine Details haben Punkte, wie jede andere Detail. |
| Ausfall | rot, mit Ursache |
| Slot mit `accepts` auf der Schema | eine Eingabepunkt an der Kante des Rahmens |

## Beschriftungen und Auswahl

- Die Beschriftungen von Teilen, Einstellungen, Ereignissen und Schlüsseln der Studio werden aus Wortdateien entnommen.
- Der Schrittparameter von Studio wird aus dem übertragbaren Feld des Ereignisses mit dem gleichen Glossarwort gefüllt und als „zugeordnet“ markiert.
- Die von der Person selbst eingegebenen Namen werden in die Datei des Satzwerks geschrieben.
- Die Verbindungen, die die Schrauben miteinander verbinden, sind in grau mit der Markierung „selbst“ dargestellt.

## Öffnen, bearbeiten und speichern

Die Studio öffnet den Manifest, seine Datei mit Wörtern und Layouts und speichert sie im gespeicherten Format des Standards – siehe [Komponentenverzeichnis und Manifest](/de/guide/smart-components/folder/#gespeicherte-darstellung-des-manifests). Alles, was der Benutzer nicht verändert hat, bleibt byte für byte: die Felder `x-` (die Positionen der Details auf dem Leinwand liegen in `x-studio`), `$comment`, die Reihenfolge der Regeln, `id`, `version` und `family`, die Rollennamen sowie die Markierung „eigen“ an den Schuppen. Die Bausteinschreibungen werden in die Datei mit Wörtern der Baustelle übertragen, nicht in das Manifest.

## Umbenennen

- Umbenennung eines Schnittstellenmitglieds – Einstellungen (des entsprechenden Schlüssels mit Eigentümer `parent`), Werte, Ereignisse, Aktionen oder Parameter – ändert den Schnittstellenverlauf und die Studio erhöht die höchste Ziffer auf `version`.
- Jedes andere Umbenennen der Schnittstelle ändert nichts.
- Der neue Name wird jeder Verbindung, jedem Schritt, jedem Lesen, jedem Grund `data.<Schlüssel>`, Datei der Wörter und Auslegung erreicht. Der Regelcode (`id`) wird gespeichert.

Der KI verwalten den Manifest so vorsichtig wie eine Schraube: mit einer Patch-Datei, nicht mit einem neuen Datei – siehe [für KI](/de/guide/smart-components/ai/#manifest-mit-einem-patch-ändern).

## Erweiterte Einstellungen

Seltene Funktionen liegen hinter der Schaltfläche „Weitere“:

- Manuelle Hinzufügung von Punkten;
- Schießern;
- Optimistische Schlüssel.

## Siehe auch

- [Sammelungen](/de/guide/smart-components/assemblies/) – Details, Daten und Verbindungen.
- [Regeln](/de/guide/smart-components/rules/) – das, was hinter den Regeln liegt.
- [Sprache](/de/guide/smart-components/language/) — Dateien von Wörtern, aus denen die Studio Signaturn entnimmt.
