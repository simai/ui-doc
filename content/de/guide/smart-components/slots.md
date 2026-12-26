---
title: "Slots"
description: "Inhalte in die Slots einer Smart-Komponente einfügen. Einfache Slots, Ersatz einer Einstellung, akzeptierte Schnittstellen und Slots für einzelne Datensätze."
---

# Slots

Ein Slot ist eine Stelle in einer Komponente, an der die Seite eigene Inhalte einsetzen kann, etwa Text, Schaltflächen, einen ganzen Block oder einen Baustein mit einer bestimmten Schnittstelle. Sowohl Bausteine als auch Kompositionen können Slots anbieten. Die eingesetzten Inhalte gehören weiterhin der Seite.

## Deklaration

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Datensatz bearbeiten">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Abbrechen</button>
  </div>
</sf-modal>
```

| Feld | Was bedeutet das? |
| :--- | :--- |
| `default` | Hier erscheint Inhalt ohne das Attribut `slot`. |
| `replaces` | Inhalt des Slots gewinnt die Texte der angegebenen Einstellung |
| `accepts` | Der Slot nimmt eine Teile mit Schnittstelle auf – siehe unten |
| `each` | Der Slot wird für jede Aufnahme wiederholt – siehe unten |
| `bind` | Verbindungen der eingeblendeten Bauteil, wie der Rolle |

## Einfacher Slot

- Komponente **legt** den Inhalt an die Stelle und kopiert ihn niemals und versammelt ihn nicht aus HTML-Zeichenketten. Daraus folgt, dass Seitenhandler, Zustand und die eigene Identität der Knoten erhalten bleiben.
- Ereignisse aus dem Inhalt eines Slots gehören zur einbettenden Seite. Sie erreichen die Regeln der Komponente nicht.
- Das normale Verhalten verlangt, dass die Zusammenstellung ausschließlich über ihre öffentlichen Aktionen `data-sf-action="<id des Hosts>.<Aktion>"` erfolgt, und nicht über ihre Regeln.

## Slot für einen Baustein

> **Unterstützung zur Laufzeit.** Der Standard beschreibt diese Slots bereits. Die Laufzeit für Kompositionen bindet Bausteine in Slots mit `accepts` oder `each` derzeit noch nicht ein. Die Ablehnungen `needs-template` und `unknown-slot` treten daher noch nicht auf.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Was bezeichnet `accepts`?** Interface `<Name>@<die ältere Version>`: eine gemeinsame Eigenschaft oder einen Ordner der Schnittstelle derselben Form.
- **Passender Inhalt.** Das Manifest des Inhalts muss die Schnittstelle unter `"implements"` mit derselben Hauptversion aufführen. Außerdem müssen alle Einstellungen, Ereignisse und übertragbaren Felder der Schnittstelle mit den jeweils erwarteten Typen deklariert sein.
- **Namensbezeichnungen von Ereignissen** definieren den Schnittstelle: `sf-<Interface>-<Verb>`, unabhängig von der Markierung des Inhalts.
- **Prüfungsdauer.** Nachdem das Inhaltselement definiert ist. Die Assembly wartet bis zum Maximum – standardmäßig 1,5 Sekunden.
- **Verbindungen.** Der Slot mit `accepts` hat `bind`, wie die Rolle. Die Detail ist auf der Rolle `<Slot>`, und die Regeln hören `<Slot>.<Ereignis>`.
- **Der gleiche Interface bei der Rolle.** Die Assembly-Rolle kann ein Interface genauso nennen – `"accepts": "<Name>@<die ältere Version>"`. Per Slot oder über diese Rolle wird der Komponente aus dem Partnerpaket in die SIMAI-Assembly eingefügt – siehe [Partnerpakete und Projekte](/de/guide/smart-components/packages/).

## Ablehnung

Die Störungen werden im Standard für Slots mit `accepts` und `each` beschrieben; die Ausführungsumgebung liefert sie derzeit noch nicht.

Inkompatible Inhalte sowie Inhalte für einen Slot, den der Komponente nicht deklariert wurde, werden abgelehnt:

- es wird nicht an die Stelle gestellt und nicht verbunden;
- bleibt im Host verborgen mit dem Attribut `data-sf-refused="<Ursache>"`;
- Der Journal protokolliert Slot, Tag und Ursache.

| Ursache | Was ist nicht korrekt? |
| :--- | :--- |
| `no-interface` | Im Manifest ist `implements` nicht enthalten. |
| `other-interface` | Ein anderer Schnittstelle wurde umgesetzt. |
| `major-mismatch` | keine richtige aktuelle Version |
| `missing-setting` | Keine Schnittstellenkonfiguration vorhanden |
| `missing-event` | Kein Ereignis der Schnittstelle |
| `carries-mismatch` | übertragbares Feld eines anderen Typs |
| `not-defined` | Element wurde innerhalb der festgelegten Zeit nicht ermittelt |
| `needs-template` | Jemals für jede Aufnahme wurde nicht `<template>` zugewiesen. |
| `unknown-slot` | Die Komponente wurde dieser Slot nicht deklariert. |

## Ein Slot pro Datensatz

> **Unterstützung zur Laufzeit.** Der Standard beschreibt diese Slots bereits. Die Laufzeit für Kompositionen bindet Bausteine in Slots mit `accepts` oder `each` derzeit noch nicht ein. Die Ablehnungen `needs-template` und `unknown-slot` treten daher noch nicht auf.

Ein DOM-Knoten kann nicht gleichzeitig in mehreren Zeilen stehen. Ein Slot, der für jeden Datensatz wiederholt wird, erzeugt deshalb für jede Zeile eine Instanz seiner Vorlage.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

Die Tags `sf-record-list` und `sf-row-tools` – Beispiel, sie sind im Lieferumfang nicht enthalten.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- Der Slot mit `"each": "<Schlüssel der Liste>"` nimmt ein `<template>` auf; den Rest wird er abgelehnt mit dem Grund `needs-template`.
- Die Assembly erstellt für jede Eintrag ein Template und verknüpft jeden Abdruck mit dem `bind` Slot: `"settings.record-id": "entry.id"`.
- Abdrücke sind der Aufzeichnungsnummer zugeordnet und werden bei der Neuprogrammierung gespeichert.
- Seitenhandler bei Ausdrucken werden nicht übernommen; nur der deklarierte Interface wird verknüpft.
- Die Teile im Abdruck befinden sich in der Rolle `<Slot>[<Code zur Aufzeichnung>]`.
- Slot mit `each` ohne `accepts` – einfach wiederholbares Inhalt.

## Siehe auch

- [Sammelungen](/de/guide/smart-components/assemblies/) – Rollen und Verbindungen, anhand derer ein Slot verknüpft wird.
- [Studio](/de/guide/smart-components/studio/) – so sieht ein Slot in der Detailstruktur aus.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfung der Slots.
