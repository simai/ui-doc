---
title: "Was ist ein Standard?"
description: "Definition, Geltungsbereich und einheitliches Format eines Framework-Standards."
---

# Was ist ein Standard?

Dieses Kapitel erklärt, welche Anforderungen ein Framework-Standard festlegt und wie alle Standards aufgebaut sind.

## Was ist ein Standard?

Ein **Standard** legt verbindliche Anforderungen fest. Er beschreibt, welche Eigenschaften erfüllt sein müssen. Anhand derselben Anforderungen können Komponenten, Anwendungen und Prüfverfahren die Einhaltung eindeutig feststellen.

### Bestandteile eines Standards

Der Standard enthält ausschließlich Anforderungen, die unabhängig von der Umsetzung sind: „Zwei Instanzen auf einer Seite teilen die Identifikatoren nicht“, „Änderungen tragen eine Revision“, „das alte Name verschwindet im Kalender“.

Im Standard sind Namen von Ereignissen, CSS-Klassen, Spaltenbreiten und andere Details eines bestimmten Komponenten nicht enthalten – es handelt sich um die Dokumentation der Komponente.

Regel der Größe: Der Standard Framework enthält zwischen 15 und 20 Anforderungen, und die Prüfung des Frameworks achtet auf diese Grenze. Falls die Anzahl der Anforderungen übersteigt, wurden Details zur Umsetzung in den Standard aufgenommen.

### Abgrenzung zu anderer Dokumentation

1. Der veröffentlichte Standard bleibt unverändert. Die veröffentlichten Bytes werden nicht korrigiert. Eine Korrektur erfolgt in einer neuen Version, während die alte Version weiterhin verfügbar bleibt.
2. **Der Standard wird anhand des Hash-Werts festgelegt.** Der, der auf den Standard aufbaut, nennt nicht die Adresse, sondern die Version und den sha256 der genauen Bytes.
3. **Der Standard besteht aus zwei Formaten.** Eine Seite für Benutzer in der Dokumentation und ein Konvert für Programme – ein JSON-Datei im Format `standard-contract`. Die Dokumentationsseite veröffentlicht die Konverter unter der URL `/ai/standards/<id>/<Version>/standard.json`. Quelle der Wahrheit sind die Quellcodes des Frameworks (`contracts/standards/`); bei Uneinigkeit gelten die Bytes der Quellcodes.

### Wer die Einhaltung nachweist

Ein Standard selbst stellt keine Übereinstimmung sicher. Die Übereinstimmung wird durch konkrete Komponenten und Anwendungen nachgewiesen – entweder durch Prüfungen oder durch expliziten Ausbau jedes Anforderung.

### Siehe auch

- [Formular des Standards: Standardvertrag](#format-eines-standards-standard-contract) – die Form, in der jeder Standard festgehalten ist.
- [Karte der Standards](/de/guide/standards/map/) – Karte der Standards des Framework.
- [Lebenszyklus von Änderungen und Kompatibilität ](/de/guide/connection/change-lifecycle/) – wie alte Namen aus dem Framework verschwinden.

## Format eines Standards: Standard Contract

**Standardvertrag** (`standard-contract`) – einheitliche Form, in der alle Standards des Frameworks festgehalten sind. Eine Form ermöglicht einer Prüfung das Lesen jedes Standards und eine eindeutige Prüfung seiner Felder, Anforderungen und Referenzen.

Das Formular wird von und führt den Projekt „AI First“ und der Framework speichert eine festgehaltene Kopie ihrer Struktur (`contracts/standards/standard-contract-1.0.schema.json`) und protokolliert, aus welcher Revision und mit welchem Hash die Kopie abgerufen wurde. Daher ist die Prüfung der Standards des Frameworks unabhängig vom externen Repository. Die Dokumentationsseite veröffentlicht dieselbe Struktur: [`/ai/standards/standard-contract/1.0.0/standard.schema.json`](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Vertragskopf

Standard ist eine Datei-Konvertierung. Pflichtfelder:

| Feld | Was enthält |
| :--- | :--- |
| `format`, `formatVersion` | Der Formenname ist immer `standard-contract` und seine Version |
| `id` | Identifikator, beispielsweise `simai.composite-component` |
| `version` | Vollversion des Standards: `<ältere>.<jüngere>.<Beeinflussung>` |
| `title` | Name |
| `appliesTo` | Zu welchen Anwendungsbereichen gehören: `simai.framework.component`, `simai.framework.composite-component` und dergleichen. |
| `requirements` | Liste der Anforderungen |

Pflichtfelder:

- `extends`, `uses`, `references` — Verbindungen zu anderen Verträgen ([Verbindungen zwischen Standards](#beziehungen-zwischen-standards));
- `specification` — Link zur Schema der eigenen Form;
- `extensions` — Informationen zum Inhaber und zum Verlag.

Die Datei liegt unbedingt im Pfad, der mit ihrem Identifikator und seiner Version übereinstimmt: `contracts/standards/<id>/<version>/standard.json`.

### Anforderungen und ihre Verbindlichkeit

Jedem Anforderungsitem ist eine Identifikationsnummer, ein Level, ein Text und eine Prüfungsart zugeordnet. Beispiel für eine Anforderung:

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

Anforderungsebenen:

| Stufe | Auf Russisch | Was bedeutet |
| :--- | :--- | :--- |
| `must` | pflichtgemäß | Ein Verstoß macht den Komponente nicht entsprechend. |
| `should` | es sollte | Es kann abgesteckt werden, aber der Grund muss in die Dokumentation des Komponenten aufgenommen werden. |
| `may` | Ja, es ist möglich. | Erlaubnis, nicht Pflicht |

Prüfmethoden:

- `manual` — die Übereinstimmung zeigt den Autor: Er nennt, wie die Anforderung erfüllt wurde;
- `equals` — Maschinenprüfung: die Eigenschaft `property` muss den Wert `value` haben. Dies wird nur eine obligatorische Anforderung darstellen.

Das Feld `guidance` weist darauf hin, wo das Anforderungsprofil im Code enthalten ist, beispielsweise „Framework: gehalten in tests/change-lifecycle.contract.test.mjs“.

### Beziehungen zwischen Standards

| Verbindung | Bedeutung | Verpflichtungen |
| :--- | :--- | :--- |
| `extends` | Vererbung | Alle Anforderungen des Elternobjekts gelten auch im Nachfolger; sie können nicht abgebrochen oder wiederholt werden. |
| `uses` | Abhängigkeit von einem anderen Vertrag (Schema, Politik, Grammatik) | Anforderungen werden nicht vererbt, aber Bytes werden festgelegt. |
| `references` | Hilfsmittelmaterial | Keine. |

Regeln für Verweise:

- Der Link in `extends` muss den Pfad und den sha256 enthalten.
- In `uses` und `references` ist der Pfad nicht erforderlich, aber wenn er angegeben ist, muss ein Hash direkt daneben stehen: Eine lokale Datei ohne Hash wird nicht akzeptiert.

### Einen Stand per Hash festlegen

Hauptregel der Form: **Der Benutzer bindet den Standard an einer lokalen Kopie mit Pfad und SHA256.** Ein Link nur zum Adresse lässt den normativen Kontext unvollständig: Später können an derselben Adresse andere Bytes liegen.

Das Framework ergänzt diese Regel mit drei eigenen:

1. Der aktuelle Standard bezieht sich ausschließlich auf gefrohene Kopien. Die Baseline liegen in `contracts/standards/pinned/`, nicht in den Arbeitsdateien. Andernfalls würde eine Änderung der Arbeitsstruktur die veröffentlichte Norm ungültig machen.
2. **Die festgehaltene Version stimmt mit der Version überein, die der Datei selbst angegeben wird.** Schemata enthalten `x-simai-version`, Lock-Dateien `version`. Die Prüfung lehnt das Fixieren ab, bei dem eine Versionsnummer zwei verschiedene Dateien bedeuten würde.
3. Die Geschichte speichert die ausgegebenen Bytes. Das ersetzte Ausgabe bleibt in `contracts/standards/history/<id>/<version>/standard.json`, weshalb der Abonnent, der es angekündigt hat, weiterhin korrekt ist.

Folgerung: Die Standardsversion ändert sich dann, wenn der Text der Anforderungen nicht geändert wurde, sondern nur die festgelegten Byte-Referenzen geändert wurden.

### Prüfung des Vertragsformats

Die Prüfung `tests/standards.contract.test.mjs` erfolgt im Besitzer-Gate ([Besitzer-Gate](/de/guide/standards/framework-checks/#prüfungen-im-verantwortlichen-repository)). Es liest jeden Umschlag und überprüft:

- Übereinstimmung der festgehaltenen Schema-Kopie und Abwesenheit von überflüssigen Feldern;
- der Datei liegt an ihrem Identifikator und Version;
- Einzigartigkeit von Anforderungsidentifikatoren und Gültigkeit von Ebenen;
- ein Rahmen mit 15–20 Anforderungen;
- Hash jedes angebundenen Datei-Objekts – erneuert durch Byte-Verarbeitung;
- Das Nachfolgeverfahren wird ausschließlich auf Arten angewendet, die mit dem Elternteil übereinstimmen, und wiederholt nicht die ererbten Anforderungen.
- der lebende Standard festigt ausschließlich Dateien aus `pinned/`, während die Geschichte veröffentlichte Versionen speichert;
- Das Herkunftsdatum der Kopie der Schema ist festgelegt.

### Siehe auch

- [Was ist ein Standard](#was-ist-ein-standard) – was ist ein Standard?
- [Karte der Standards](/de/guide/standards/map/) – welche Standards sind in dieser Form aufgeführt.
- [Besitzer-Gate ](/de/guide/standards/framework-checks/#prüfungen-im-verantwortlichen-repository) – das Besitzer-Gate, in das die Formprüfung einfließt.
