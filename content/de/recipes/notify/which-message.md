---
title: "Die passende Meldung wählen"
description: "Leiste, Hinweis auf der Seite, Toast, Benachrichtigungszentrale oder Rückfrage. Das Ereignis bestimmt, welcher Ort zur Meldung passt."
---

# Die passende Meldung wählen

Jede Meldung beantwortet zwei Fragen: Was ist passiert, und was soll ich tun? Ihr Ort richtet sich danach, was betroffen ist: das ganze Produkt, der aktuelle Bereich, eine gerade ausgeführte Aktion, ein Ereignis für später oder eine anstehende Entscheidung. Ein Speicherfehler in der produktweiten Leiste wirkt zu dramatisch. Ein voller Datenträger im automatisch verschwindenden Toast wird leicht übersehen.

## Beispiel

Wählen Sie ein Ereignis. Das Beispiel zeigt den passenden Meldungsort. „Datensatz gespeichert“ und „Keine Verbindung“ öffnen einen Toast in der Fensterecke.

:::example {id="recipes/which-message/overview" label="Ereignis" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## Wann einsetzen?

| Ereignis | Stelle | Komponente | Sichtbar bis |
|:---|:---|:---|:---|
| Produktweiter Zustand, der eine Aktion erfordert, etwa Datenträger, Lizenz oder Website-Ausfall | Leiste oberhalb der Kopfzeile | [Systemleiste](/de/smart/feedback/alert-bar/) | Die Ursache behoben ist. Eine Fehlermeldung lässt sich bis dahin nur einklappen. |
| Zustand einer Seite oder eines Bereichs, etwa Schreibschutz, leere Filterergebnisse oder fehlender Teilzugriff | Anfang der Seite oder des Bereichs | [Benachrichtigung](/de/smart/feedback/alert/) | Die Ursache entfällt. |
| Ergebnis einer Aktion, etwa gespeichert, gesendet oder wegen fehlender Verbindung fehlgeschlagen | Gestapelt in der Fensterecke | [`SF.notify`](/de/guide/functions/actions/notify/) → [Toast](/de/smart/feedback/toast/) | Erfolg blendet sich automatisch aus. Fehler bleiben bis zum Schließen sichtbar. |
| Feldfehler nach „Speichern“ | Übersicht über dem Formular und Text am Feld | [Benachrichtigung](/de/smart/feedback/alert/), [Feld](/de/smart/forms/inputs/) | Die Fehler korrigiert sind. |
| Verlauf: Was ist passiert und wer hat etwas geändert? | Menü im Adminbereich | Larena-Benachrichtigungszentrale | Der Eintrag bleibt gespeichert. |
| Entscheidung erforderlich, etwa löschen, überschreiben oder ohne Speichern verlassen | An der Schaltfläche oder in einem Dialog | [Bestätigung](/de/smart/actions/confirm/) | Eine Antwort vorliegt. |

Für ähnliche Fälle gilt:

- Eine Rückmeldung zum Speichern gehört zur Aktion. In einer produktweiten Leiste würde „Gespeichert“ mehr Aufmerksamkeit beanspruchen als nötig.
- Feldfehler gehören an das Feld und bei mehreren Fehlern in die Übersicht. Ein Toast eignet sich, wenn die Anfrage den Server nicht erreicht oder die Berechtigung fehlt.
- Eigene, wiederherstellbare Einträge direkt löschen und „Rückgängig“ anbieten. Siehe [Löschen](/de/recipes/remove/delete/).
- Ein Einschub im Artikel ist ein Hinweis mit `info`, Umrandung und ohne Aktion.

## Bestandteile

Die Meldungskomponenten haben gemeinsame Regeln:

| Teil | Gemeinsames Verhalten | Einstellung |
|:---|:---|:---|
| Status als Text und Farbe | Dieselben Statusbegriffe in allen Komponenten | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Die Hauptaktion ist neutral getönt, die zweite zurückhaltend. | Ein einheitliches Aktionspaar | `action-text`, `secondary-action-text` |
| Aktionen stehen neben dem Text und auf schmalen Bildschirmen darunter. | Eine gemeinsame Layoutregel | `actions-layout="auto"` oder `"under"` |
| „Mehr erfahren“ ist der Link im Text. | Ein fester Platz | In `supporting-text` |
| Einheitliche Schaltflächenhöhe | Die Leiste ist niedriger. | Automatisch |

## Zustände

Die Zustände dieses Rezepts entsprechen den Meldungen an den jeweiligen Orten.

:::example {id="recipes/which-message/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Die Aktionen stehen unter dem Meldungstext und beginnen auf derselben Höhe wie der Textanfang. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/which-message/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Meldungen übernehmen die Dichte des Adminbereichs. `data-sf-density="compact"` am Wurzelelement verkleinert Schrift, Abstände und Schaltflächen um eine Stufe.

:::example {id="recipes/which-message/density" label="Dichte" preview=sandbox}
:::

## Texte

- **Überschrift**: Das Ereignis nennen, etwa „Datensatz gespeichert“ oder „Datenträger zu 98 % belegt“.
- **Erklärung**: Bedeutung und nächsten Schritt nennen, etwa „Websites können bald keine Dateien mehr speichern“.
- **Schaltfläche**: Ein Handlungsverb verwenden, etwa „Erneut versuchen“, „Rückgängig“ oder „Speicherplatz freigeben“.
- Überschriften kommen ohne Ausrufezeichen und Fehlercodes aus. Wenn der Support den Code benötigt, steht er in der Erklärung.

## Barrierefreiheit

- Der gemeinsame Benachrichtigungsbereich der Seite liest Toasts vor. Fehler meldet er sofort, andere Meldungen ohne Unterbrechung. Die Anzeigezeit pausiert bei Mauszeiger oder Fokus auf der Meldung.
- Die Leiste ist der Bereich „Wichtige Hinweise“. Beim Laden liest der Screenreader sie nicht vor. Neue Meldungen werden angekündigt.
- Ein Hinweis auf der Seite verschiebt den Fokus nicht. Seine Schaltflächen sind regulär per Tab erreichbar.
- Nach einem fehlgeschlagenen Speichern erhält die Fehlerübersicht den Fokus. „Zum ersten Fehler“ setzt ihn auf das erste fehlerhafte Feld.
- In der Rückfrage erhält die sichere Aktion den Fokus. Esc bricht ab. Eingabe löst daher zunächst kein Löschen aus.

## Umsetzung

- **Eine Meldung an einem Ort.** „Gespeichert“ erscheint entweder im Toast oder als Hinweis auf der Seite.
- **Formularfehler direkt am Feld zeigen.** Ein allgemeiner Toast kann verschwinden, bevor Nutzer das betroffene Feld finden.
- **Die Leiste für produktweite Zustände verwenden.** Ergebnisse einzelner Aktionen erscheinen näher an der Aktion.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Die passende Meldung wählen“, Release ui-1ed6b6c9a040.
Regeln:
1. Produktweiter Zustand mit Handlungsbedarf — sf-alert-bar oberhalb der Kopfzeile anzeigen. Sie bleibt, bis die Ursache behoben ist.
2. Zustand einer Seite oder eines Bereichs — sf-alert am Seitenanfang. Der Hinweis verschwindet mit der Ursache.
3. Ergebnis einer Aktion — SF.notify({status, title, text, action}); Erfolg blendet sich automatisch aus, bei Fehlern — duration: 0.
4. Feldfehler im Formular — sf-alert status="error" in der Übersicht oberhalb des Formulars („Nicht gespeichert: N Fehler“, „Zum ersten Fehler“) und invalid + error-message am Feld. SF.notify — nur wenn die Anfrage nicht erfolgreich an den Server gelangt, etwa ohne Verbindung oder ohne Berechtigung.
5. Verlauf in der Benachrichtigungszentrale des Produkts speichern.
6. Entscheidung nötig — sf-confirm; kritische Aktion status="danger" destructive, Fokus auf „Abbrechen“. Eigene, wiederherstellbare Einträge direkt löschen und „Rückgängig“ anbieten.
7. Die Überschrift nennt das Ereignis, die Schaltfläche eine Aktion. Keine Ausrufezeichen und keine Codes in der Überschrift. -->
<sf-alert status="warning" heading="Der Bereich „Katalog“ ist schreibgeschützt"
  supporting-text="Produkte werden in ein anderes Lager verschoben. Änderungen sind voraussichtlich wieder möglich um 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Bereich „Angebote“ löschen?"
  consequence="Dadurch werden 24 Einträge dauerhaft gelöscht." accept-text="Bereich löschen" decline-text="Abbrechen"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'Datensatz gespeichert'});
      else showSummary(await answer.json()); // Fehlerübersicht über dem Formular und Fehler an den Feldern
    } catch {
      SF.notify({status: 'error', title: 'Nicht gespeichert: keine Verbindung', text: 'Ihre Änderungen bleiben im Formular.', duration: 0,
        action: {label: 'Erneut versuchen', onSelect: () => save(record)}});
    }
  }
</script>
```

## Einsatzorte

Im Larena-Adminbereich, im SIMAI Pro-Serverpanel, in E-Mail, im Portal und auf Kunden-Websites.

## Siehe auch

- [Systemleiste](/de/recipes/notify/system-bar/)
- [Speichern und Fehler im Formular](/de/recipes/edit/save-and-errors/)
- [Löschen](/de/recipes/remove/delete/)
- [Benachrichtigungen mit `SF.notify`](/de/guide/functions/actions/notify/)
