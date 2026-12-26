---
title: "Veröffentlichung und Rollback"
description: "Einen geprüften Stand veröffentlichen und bei Bedarf zum vorherigen Stand zurückkehren."
---

# Veröffentlichung und Rollback

Das Produkt ist für die Veröffentlichung verantwortlich. Die Regeln des Frameworks stellen sicher, dass Besucher jederzeit eine vollständig veröffentlichte Fassung sehen.

**Ablaufsicht.** Das Produkt erstellt die ganze Seite und speichert die fertigen Document-, HTML-Dateien sowie die Liste der Abhängigkeiten. Dieser unveränderbare Paket wird als **Ablaufsicht** bezeichnet. Eine separate kurze Aufzeichnung zeigt an, welche Ablaufsicht derzeit aktiv ist.

| Was | Enthält |
| :--- | :--- |
| Ausschnitt der Eingänge | Einstellungen und Inhalt, mit denen die Build-Prozess beginnt |
| Ausschnitt des Ergebnisses | Vorhandene Dokumente, HTML-Dateien und Abhängigkeiten |
| aktive Aufzeichnung | Link auf ein fertiges Ergebnis zum Anzeigen |

Veröffentlichungsregeln:

- **Wechsel.** Vor dem Wechsel prüft das Produkt, ob die aktive Aufnahme seit dem Beginn der Zusammenstellung nicht geändert wurde. Falls ein anderer Prozess bereits eine neueren Version veröffentlicht hat, wird der Wechsel abgebrochen und keine Neuversion wird überschrieben. Das alte Aufgabe, das letztendlich abgeschlossen wurde, kann eine neue Version nicht überschreiben.
- **Rückgängigmachung ist eine neue Wechselwirkung**, nicht ein Zurücksetzen auf eine frühere Version: Das Produkt aktiviert den alten, vollständigen Screenshot unter einem **neuen** Versionsnummer. Daher kann ein veralteter Anfrage die Seite nicht in ein noch älteres Zustands zurückbringen.
- **Baumontfehler erzeugt keinen aktiven Screenshot:** Der Benutzer sieht weiterhin die alte Seite, solange die Berechtigungen zum Anzeigen dieser Seite gelten. Wenn der Zugriff widerrufen wird, wird der alte Screenshot nicht angezeigt.
- **Integritäts-Einheit – eine Seite.** Die Warteschlange kann Seiten der Website schrittweise aktualisieren; die Atomarität der gesamten Website ist nicht erforderlich.

## Beispiel für Wechsel und Rollback

Artikel mit kurzer Überschrift veröffentlicht. Aktive Aufzeichnung weist die Revision `7` auf und verweist auf einen Screenshot der kurzen Überschrift:

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

Dies ist eine Produktaufzeichnung, kein Framework-Format: Name `schema` wählt das Produkt.

1. Das Produkt erstellt einen neuen Screenshot mit erweitertem Header.
2. Vor dem Wechsel prüft er, ob die aktuelle Revision immer noch `7` ist. Wenn ein anderer Prozess bereits eine Revision `8` veröffentlicht hat, wird der Wechsel abgebrochen und nichts wird neu geschrieben.
3. Nach erfolgreichem Wechsel ist die aktive Prüfung — `8`.
4. Der Rollback wählt den vorherigen, geprüften Snapshot, stellt jedoch eine Revision `9` ein. Der alte Anfrage mit der Revision `7` oder `8` bringt die Seite nicht in ein veraltetes Zustands zurück.

Cache wird nach dem Abdruck des aktiven Schemas gelesen. Änderungen an der Abhängigkeit führen zu einer neuen Build, nicht zu einer Korrektur des gespeicherten Ergebnisses.

## Ablauf in der Praxis

Zwei typische Methoden, dies durchzuführen:

- Die Anwendung mit der Datenbank speichert mehrere vorbereitete Sichten und eine separate Eintragung für den aktiven Zustand; bei Lesen, Wechseln und Rückschritt überprüft sie die Berechtigungen erneut.
- Statischer Website: die Rolle des aktiven Sniptes wird der gesamten Sammlung übergeben; die Website wird in einem temporären Katalog kompiliert und ersetzt den alten Inhalt komplett nur nach vollständiger Prüfung.
