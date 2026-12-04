---
title: "Funktionsprinzip und Arbeitsfläche"
description: "Wie Dokumentmodell, Arbeitsfläche und Komponenten des Editors zusammenspielen."
---

# Funktionsprinzip und Arbeitsfläche

Hier erfahren Sie, wie der Seiteneditor mit Zeichenfläche und Overlay zusammenarbeitet.

## Prinzip: Absichten, nicht Korrektur

Der visuelle Editor von Seiten speichert keine Kopie der Seite und ändert den HTML-Code nicht. Die Seite wird durch ein Document beschrieben. Der Editor zeigt, dass man wählen, verschieben, einfügen oder korrigieren kann, und wandelt jede Handlung des Benutzers in ein **Absichtsereignis** – ein Ereignis mit klaren Daten – um.

Der Zyklus ist immer ein:

1. Die Person handelt auf dem Leinwand.
2. Der Redakteur sendet ein Ereignis-Intention.
3. Die Anwendung wendet es auf eine Kopie des Dokuments an;
4. Die Anwendung überprüft das Ergebnis `SF.Composition.validate()` und speichert es mit der erwarteten Revisionsnummer;
5. Die Anwendung zeichnet die Seite erneut.

Wenn der Document inkorrekt ist oder der Server abgelehnt hat, bleibt die Seite unverändert, und der Benutzer sieht eine klare Nachricht.

Der Editor besteht aus smarten Komponenten: des Overlays des Canvas- `<sf-editor-overlay>` ([Handbuch](/de/smart/editor/composition-overlay/)), des Drag- und Drop-Moduls `<sf-sortable>` ([Handbuch](/de/smart/editor/sortable/)), des Texteditors `<sf-editor-inline>` ([Handbuch](/de/smart/editor/inline-editor/)) und von festgehaltenen Panolen `<sf-drawer docked>` ([Handbuch](/de/smart/overlays/drawer/)). Der Quellcode wird nur auf der Editor-Seite geladen, weshalb normale Website-Seiten keinen zusätzlichen JavaScript erhalten, und der veröffentlichte HTML-Code ist unabhängig davon, ob der Editor geöffnet oder geschlossen ist.

Ein Editor ist erforderlich, wenn ein Benutzer in der Website-Verwaltungssoftware eine Seite erstellt, um Abschnitte umzusetzen, Blöcke aus der Bibliothek hinzuzufügen, Überschriften und Absätze zu bearbeiten. Wenn eine Seite vollständig aus Recipe und Einstellungen ohne manuelle Anpassung erstellt wird, ist ein Editor nicht erforderlich.

## Leinwand und Overlay

`<sf-editor-overlay for="canvas">` zeichnet über dem bereits gezeichneten Dokument Rahmen für die Maus- und Auswahlinteraktion, eine Aktionspalette für den ausgewählten Block sowie einen Einfügepunkt – an der Schnittstelle der Blöcke unter dem Mauszeiger. Die Blöcke werden entweder über die Handhabung auf der Leiste oder per Tastatur verschoben, danach werden sie bei Änderungen des Dokuments glatt an ihre neuen Positionen angepasst. Die Knoten auf dem Canvas werden nach `data-sf-composition-id` erkannt. Der Canvas selbst bleibt unverändert.

Die Anwendung meldet den Overlay-Dokument, die Signatur der Knoten und die Liste der Aktionen, während der Overlay die Auswahl, Aktion, Einfügung und Verschiebung durch Ereignisse `sf-editor-overlay-select`, `-apply`, `-insert` und `-move` meldet.

Der Overlay besitzt eine Strukturbaum-Struktur zur Arbeit mit der Tastatur: Pfeiltasten navigieren durch die Knoten, Enter führt zu Aktionen, Escape entfernt die Auswahl. Das Overlay wird vor dem Canvas platziert und befindet sich in derselben Scrollbereich: Der Baum kommt im Tab-Verhalten an erster Stelle, während Rahmen und Leiste gemeinsam mit dem Inhalt verschoben werden.

## Beispiel

Im Beispiel ist die Bibliothek von Blöcken – eine Liste `sf-sortable` im Kopiiermodus, über dem Canvas steht `sf-editor-overlay`, und ein Doppelklick aktiviert den inline-Editor. Jede Änderung erfolgt zunächst durch `SF.Composition.validate()`; falls das Dokument ungültig wird, bleibt die Seite unverändert.

:::internal_preview {size="tall" title="Funktionsbeispiel"}
[Demonstration öffnen](/de/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.de.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.de.js" lang="javascript" title="index.js"}
:::
