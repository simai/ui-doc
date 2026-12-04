---
title: "Zeilenauswahl und Sammelaktionen"
description: "Eine Aktion auf mehrere ausgewählte Zeilen anwenden. Die Auswahlleiste ersetzt die Werkzeugleiste, je Zeile bleiben bis zu drei Kurzbefehle sichtbar und vor schwer rückgängig zu machenden Aktionen erscheint eine Rückfrage."
---

# Zeilenauswahl und Sammelaktionen

In Listen, Tabellen oder einem Posteingang können Nutzer mehrere Zeilen auswählen und gemeinsam veröffentlichen, aus der Veröffentlichung nehmen oder löschen. Sobald mindestens eine Zeile ausgewählt ist, zeigt die Leiste oberhalb der Liste „N ausgewählt“ und die verfügbaren Sammelaktionen. Je Zeile sind bis zu drei häufig verwendete Aktionen als Symbole sichtbar. Weitere Aktionen stehen unter „⋯“. Vor einem Eingriff, der sich nur schwer rückgängig machen lässt, erscheint eine Rückfrage mit einer gefüllten roten Schaltfläche. Danach folgt etwa die Meldung „3 Meldungen gelöscht“ mit „Rückgängig“.

## Beispiel

Wählen Sie zwei oder drei Meldungen aus. Oberhalb der Tabelle erscheint „N ausgewählt“. „Veröffentlichung zurückziehen“ lässt sich ohne Rückfrage rückgängig machen. „Löschen“ fragt nach und bietet anschließend „Rückgängig“ an.

:::example {id="recipes/bulk-actions/overview" label="Meldungen" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

Die Tabelle ist die Komponente [Datenansicht](/de/sets/view/table/) aus dem Pro-Paket. Die Seite erstellt die Auswahlleiste anhand des Auswahlereignisses.

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Dieselbe Aktion gilt für viele Datensätze, etwa veröffentlichen, verschieben oder löschen. | Kontrollkästchen je Zeile und die Leiste „N ausgewählt“ verwenden. |
| Die Nutzer wählen aus vielen Datensätzen über Suche oder Filter. | Zusätzlich „Alle auswählen“ im Tabellenkopf anbieten. |
| Es gibt eine bis drei häufige Zeilenaktionen. | Häufige Aktionen als Symbole in der Zeile, weitere unter „⋯“ anzeigen. |
| Eine Aktion betrifft immer alle Datensätze, etwa „Papierkorb leeren“. | Eine Schaltfläche oberhalb der Liste genügt. |
| Die Auswahl beantwortet eine Formularfrage, etwa nach dem Empfänger. | Ein Auswahlfeld verwenden. |
| Die Aktion betrifft nur die eigene Ansicht oder den eigenen Filter und lässt sich rückgängig machen. | Ohne Rückfrage ausführen und „Rückgängig“ anbieten. Siehe [Löschen](/de/recipes/remove/delete/). |

## Zustände

:::example {id="recipes/bulk-actions/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Zeigen Sie eine Liste. Die Auswahl erfolgt per Kontrollkästchen oder langem Drücken. Oberhalb der Liste steht „N ausgewählt“, die Aktionen folgen darunter. Die Rückfrage erscheint als Dialog. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/bulk-actions/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Tabellen im Adminbereich verwenden kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Kontrollkästchen, Symbole und Auswahlleiste um eine Stufe.

:::example {id="recipes/bulk-actions/density" label="Dichte" preview=sandbox}
:::

## Texte

| Stelle | Geeignet | Ungünstig |
|:---|:---|:---|
| Auswahlleiste | „3 ausgewählt“ · „Auswahl aufheben“ | „3 Elemente wurden markiert“ |
| Rückfrage | „3 Meldungen löschen?“ | „Sind Sie sicher?“ |
| Folge | „Sie verschwinden von der Website und aus der Suche. Sie können sie 30 Tage lang aus dem Papierkorb wiederherstellen.“ | „Diese Aktion ist unwiderruflich!“ |
| Schaltfläche | „3 Meldungen löschen“ / „Abbrechen“ | „Ja“ / „Nein“ |
| Danach | „3 Meldungen gelöscht“ · „Rückgängig“ | „Vorgang erfolgreich ausgeführt“ |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Kontrollkästchen je Zeile und „Alle auswählen“ im Tabellenkopf | [Datenansicht](/de/sets/view/table/) | Integrierte Auswahl, Ereignis `sf-view-table-select` mit `ids` |
| Leiste „N ausgewählt“ anstelle der Werkzeugleiste | Seite | Auf `sf-view-table-select` reagieren. Anzahl, „Auswahl aufheben“ und Aktionen mit Abstand 8 anzeigen. |
| Sammelaktionen mit Umrandung | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="outline" scheme="on-surface"`, für „Löschen“ zusätzlich `status="danger"` |
| Bis zu drei Symbole je Zeile, weitere unter „⋯“ | [Datenansicht](/de/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Rückfrage mit gefüllter Schaltfläche „Löschen“ und Fokus auf „Abbrechen“ | [Dialog](/de/smart/overlays/modal/) und [Bestätigung](/de/smart/actions/confirm/) | `sf-modal size="question" initial-focus="safe"` enthält `sf-confirm status="danger" destructive appearance="window"`. |
| Danach „N gelöscht“ mit „Rückgängig“ melden | [`SF.notify`](/de/guide/functions/actions/notify/) | `action: {label: 'Rückgängig'}` |

## Barrierefreiheit

- Die Tabelle bildet einen Tab-Stopp. Mit ↑ und ↓ wechseln Nutzer die Zeile, mit der Leertaste wählen sie sie aus und mit Umschalt+F10 oder der Menütaste öffnen sie das Zeilenmenü.
- Das Kontrollkästchen nennt den Eintrag, etwa „Herbstaktion auswählen“.
- Der Screenreader meldet Änderungen der Anzahl, etwa „3 ausgewählt“.
- Im Dialog liegt der Fokus auf „Abbrechen“. Eingabe- und Leertaste lösen deshalb zunächst kein Löschen aus. Esc bricht ab. Nach der Antwort kehrt der Fokus zur Schaltfläche zurück, die den Dialog geöffnet hat.

## Umsetzung

- **Sammelaktionen mit Umrandung.** Eine einzige Hauptaktion auf dem Bildschirm ist gefüllt. „Löschen“ steht als letzte Aktion mit einer Umrandung in der Warnfarbe.
- **Die Rückfrage nennt die betroffenen Einträge.** Verwenden Sie „3 Meldungen löschen?“ und die Schaltfläche „3 Meldungen löschen“. So bleibt sichtbar, was beim Bestätigen passiert.
- **Nach der Aktion die Auswahl aufheben.** Die Leiste „N ausgewählt“ verschwindet und die Werkzeugleiste kehrt zurück.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Zeilenauswahl und Sammelaktionen“, Release ui-1ed6b6c9a040.
Regeln:
1. Pro-Tabelle sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". bulkActions weglassen; die Seite erstellt die Auswahlleiste.
2. Bei sf-view-table-select (detail.ids): Wenn ids.length > 0, Werkzeugleiste oberhalb der Liste ausblenden. „N ausgewählt“, „Auswahl aufheben“ (ghost on-surface) und Aktionen mit Abstand 8 anzeigen. Standardaktionen outline on-surface, „Löschen“ zuletzt mit outline status="danger".
3. Umkehrbare Aktionen wie das Zurückziehen der Veröffentlichung direkt ausführen, dann SF.notify mit „Rückgängig“.
4. Löschen: sf-modal size="question" initial-focus="safe" mit sf-confirm status="danger" destructive appearance="window". question „N Meldungen löschen?“, consequence erläutert, was verschwindet und wiederherstellbar ist, accept-text „N Meldungen löschen“.
5. Danach SF.notify({status: 'neutral', icon: 'delete', title: 'N Meldungen gelöscht', action: {label: 'Rückgängig'}}) und Auswahl mit clearSelection aufheben. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Auswahl aufheben"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Veröffentlichen"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Löschen"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `${ids.length} ausgewählt`;
  });
</script>
```

## Einsatzorte

- Datensatzlisten im Larena-Adminbereich, etwa für Meldungen, Produkte und Seiten.
- Tabellen in SIMAI Pro.
- E-Mail-Listen, um Nachrichten zu archivieren, als gelesen zu markieren oder zu löschen.

## Hinweise

Die Seite erstellt die Leiste „N ausgewählt“, wie im Beispiel. Eigene Sammelaktionen bleiben in der Tabelle unkonfiguriert, da die Tabelle sie als drei gefüllte Schaltflächen darstellt.

## Siehe auch

- [Werkzeugleiste über einer Liste](/de/recipes/find/list-toolbar/)
- [Löschen](/de/recipes/remove/delete/)
- [Die passende Meldung wählen](/de/recipes/notify/which-message/)
- [Datenansicht](/de/sets/view/table/), [Bestätigung](/de/smart/actions/confirm/)
