---
title: "Sammelaktionen"
description: "Zeigt für ausgewählte Datensätze die Anzahl, mögliche Sammelaktionen, deren Fortschritt und Ergebnis an."
---

# Sammelaktionen

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Sobald in einer Liste Einträge ausgewählt sind, erscheint die Leiste für Sammelaktionen. Sie zeigt die Anzahl, bis zu drei Aktionsschaltflächen, ein Menü für weitere Aktionen und eine Schaltfläche zum Aufheben der Auswahl. Tabellen, Karten, Galerien, Bäume und einfache Listen können dieselbe Leiste verwenden. Die Liste verwaltet die Auswahl und führt Aktionen aus. Die Leiste zeigt den Stand und meldet die angeforderte Aktion.

## Beispiel

Wählen Sie einige Bestellungen und eine Aktion aus. „Archivieren“ lässt sich über die Meldung rückgängig machen. Bei „Löschen“ im Menü für weitere Aktionen fragt die Leiste zuerst nach. Die Implementierung steht im Reiter JavaScript.

:::example {id="smart-components/bulk-actions/overview" label="Bestellungen auswählen und bearbeiten" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Markup

Platzieren Sie die Leiste nach der Liste und übergeben Sie die Anzahl ausgewählter Einträge:

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` ist die aktuelle Auswahlgröße. Bei `0` bleibt die Leiste unsichtbar. Die Liste aktualisiert den Wert bei jeder Auswahländerung.
- `page-count` gibt die Anzahl auf dem Bildschirm an, `total` die Anzahl aller Treffer des Filters. Bei vollständig ausgewählter Seite mit weiteren Treffern bietet die Leiste „Alle 240 auswählen“ an.
- `count-text` ersetzt die Standardanzeige, etwa durch „3 ausgewählt · 48 mit untergeordneten Einträgen“.
- `actions` definiert die verfügbaren Aktionen. Setzen Sie die Eigenschaft im Skript oder verwenden Sie einen Einstellungsblock mit `<script type="application/json" data-sf-settings>`:

```js
bar.actions = [
  {id: 'publish', text: 'Veröffentlichen', icon: 'public', 'done-text': 'Veröffentlicht'},
  {id: 'archive', text: 'Archivieren', icon: 'archive', undo: true},
  {id: 'delete', text: 'Löschen', icon: 'delete', status: 'danger'},
];
```

| Feld der Aktion | Bedeutung |
|:---|:---|
| `id`, `text`, `icon` | Kennung für Ereignisse, Beschriftung und Symbol. Auf Mobilgeräten bleibt nur das Symbol sichtbar. Aktionen ohne Symbol erscheinen im Menü. |
| `status: 'danger'` | Gefährliche Aktion. Sie erscheint rot an letzter Stelle im Menü. Die Leiste fragt nach der Bestätigung und weist darauf hin, dass das Ergebnis nicht rückgängig gemacht werden kann. |
| `confirm` | `true` für den Standarddialog oder ein Objekt mit `question`, `accept-text` und `consequence` für eine eigene Frage. `false` unterdrückt die Bestätigung auch bei gefährlichen Aktionen. |
| `undo: true` | Führt die Aktion sofort aus und bietet in einer Meldung „Rückgängig“ an. |
| `done-text` | Beschriftung für das Ergebnis, etwa „Gelöscht: 5“. Standardmäßig wird die Anzahl der erledigten Datensätze angezeigt. |
| `long` | `true` führt die Aktion im Hintergrund aus. `false` hält sie unabhängig von der Auswahlgröße in der Leiste. |
| `min`, `max`, `reason` | Begrenzt die Aktion auf eine Mindest- oder Höchstzahl ausgewählter Einträge. Ein Tooltip nennt den Grund für eine Sperre. |
| `disabled` | Deaktiviert die Aktion, lässt sie aber für die Tastatur erreichbar. |
| `priority` | Niedrigere Zahlen haben Vorrang bei der Auswahl sichtbarer Schaltflächen. `pin` steht immer zuerst. Gefährliche Aktionen bleiben im Menü. |

## Varianten

### Platzierung

`place` • Standardwert `dock` • [Attributreferenz](#attribute)

| Wert | Einsatz |
|:---|:---|
| `dock` | Breite der Liste. Die Leiste steht darunter und bleibt beim Scrollen am unteren Fensterrand. |
| `top` | Ersetzt die Werkzeugleiste über der Liste im Hauptcontainer. |
| `float` | Schwebt mittig am unteren Fensterrand. Für Galerien oder Karten ohne eigene Zeile unter der Liste. |
| `inline` | Normale Zeile im Seitenfluss. |

Die Liste platziert das Element bei `dock` oder `inline` hinter sich, bei `top` vor sich.

:::example {id="smart-components/bulk-actions/place" label="Über oder unter der Liste und im Seitenfluss"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Mit `size` setzen Sie die Größenstufe für Schaltflächen und Zähler auf `1/2`, `1` oder `2`. Standardmäßig gilt die Stufe des nächsten übergeordneten Elements mit Größenangabe, meist der Liste. Zur Schaltflächenhöhe kommen oben und unten je 4 px hinzu.

:::example {id="smart-components/bulk-actions/sizes" label="Drei Größenstufen"}
:::

## Zustände

### Alle gefilterten Datensätze auswählen

`all-selected` • [Attributreferenz](#attribute)

Sind alle Einträge der Seite ausgewählt (`count` entspricht `page-count`) und ist `total` größer, bietet die Leiste „Alle 240 auswählen“ an. Bei Platzmangel auf dem Mobilgerät wandert die Option ins Menü. Nach der Gesamtauswahl steht dort „Alle 240 ausgewählt“. Die Leiste setzt `all-selected`; die nächste Aktion erhält `scope: 'all'`. „Nur diese Seite (12)“ oder eine andere Auswahländerung stellt die Seitenauswahl wieder her. Aktionen mit mehr als 100 Datensätzen laufen im Hintergrund. Die Leiste meldet den Start kurz und eine Kurzmeldung zeigt das Ergebnis.

:::example {id="smart-components/bulk-actions/all" label="Alle 240 auswählen" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Fortschritt und Ergebnis

`progress()`, `result()` • [Methodenreferenz](#methoden)

Bei kurzen Vorgängen zeigt `progress({done, total})` etwa „4 von 12 werden verarbeitet“ an. Bis zum Abschluss sind die Aktionen gesperrt. Melden Sie das Ergebnis mit `result({id, ok, failed})`. Bei Erfolg zeigt der Zähler vier Sekunden lang das Ergebnis, etwa „Gelöscht: 5“. Bei Teilerfolg nennt die Leiste Erfolg und Fehler. „Details“ listet die betroffenen Einträge mit Gründen auf. Ein erneuter Versuch sendet die Aktion für die fehlgeschlagenen Datensätze, die ausgewählt bleiben.

:::example {id="smart-components/bulk-actions/result" label="Veröffentlichung mit zwei fehlgeschlagenen Seiten" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Verhalten

### Aktionsereignis

Wird eine Aktion gewählt und bei Bedarf bestätigt, meldet `sf-bulk-actions-action` die Daten `{id, scope, count, long}`. `scope` ist `selection` für die Auswahl und `all` für alle Treffer des Filters. `long: true` kennzeichnet einen Hintergrundvorgang. Die Liste führt die Aktion aus und ruft `result()` auf:

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Mit `preventDefault()` weisen Sie die Aktion zurück. Die Leiste zeigt dann keine Meldung zum Rückgängigmachen.

### Ergebnis anzeigen

- **Kurze Aktionen** zeigen ihr Ergebnis anstelle der Auswahlgröße in der Leiste.
- **Lange Aktionen** mit mehr als 100 Datensätzen oder `long: true` laufen im Hintergrund. Eine Kurzmeldung zeigt das Ergebnis. Fehler bleiben mit einem Link zu Details sichtbar, bis sie geschlossen werden. Verwenden Sie für den laufenden Vorgang den [Aufgabenfortschritt](/de/smart/feedback/progress-run/). `progress()` nimmt keine Vorgänge mit mehr als 100 Einträgen an.
- **Umkehrbare Aktionen** melden den Erfolg einmal mit „Rückgängig“. Die Aktivierung löst `sf-bulk-actions-undo` aus, damit die Liste die Datensätze wiederherstellen kann.
- **Fehler** gelangen über `SF.notify` als `sf-notification` mit `source: 'sf-bulk-actions'` ins Benachrichtigungszentrum der Anwendung.

### Auswahl aufheben

Das Kreuz und Escape lösen `sf-bulk-actions-clear` mit `reason: button` bzw. `escape` aus, ein Methodenaufruf mit `api`. Die Liste leert die Auswahl und setzt `count="0"`. Escape wirkt bei Fokus in Liste oder Leiste, sofern er nicht in einem Menü, einem Dialog oder einem Eingabefeld liegt. Aus JavaScript verwenden Sie `clear()`.

### Darstellung

Öffentliche Variablen: `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap` und `--sf-bulk-actions-radius`.

## Barrierefreiheit

- Die Leiste ist eine benannte Region (`role="region"`) für Aktionen auf der Auswahl. Mit `label` geben Sie ihr einen eigenen Namen.
- Tab durchläuft Gesamtauswahl, Aktionsschaltflächen, Menü und die Schaltfläche zum Aufheben der Auswahl. Eingabe oder Leertaste aktiviert die Schaltflächen.
- Das Auswählen einer Zeile behält den Fokus bei. Nach der Bestätigung erhält der Auslöser den Fokus zurück, nach dem Menü die Menüschaltfläche.
- Sobald die Auswahl stabil ist, wird ihr Stand vorgelesen, etwa „3 ausgewählt“, „Alle 240 ausgewählt“ oder „Auswahl aufgehoben“. Fortschritt und Ergebnis werden ebenfalls angekündigt.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `count` | Ganzzahl | `0` | ab 0 | Größe der Auswahl. 0 blendet die Leiste aus und behält die Live-Region für die Ansage bei. Die Anwendung aktualisiert den Wert bei jeder Auswahländerung. |
| `page-count` | Ganzzahl | `0` | ab 0 | Anzahl sichtbarer Datensätze. Sind alle ausgewählt und gibt es weitere Treffer, erscheint die Option zur Gesamtauswahl. 0 bedeutet unbekannt und blendet die Option aus. |
| `total` | Zahl | — | ab 0 | Gesamtzahl der Treffer. Ohne Wert oder bei 0 entfällt die Option zur Gesamtauswahl, etwa bei einer cursorbasierten Liste. |
| `all-selected` | boolesch | nein | — | Alle Datensätze, die zum Filter passen, sind ausgewählt. Der Zähler zeigt „Alle 240 ausgewählt“, die Option wechselt zu „Nur diese Seite (12)“ und die Aktion verwendet `scope: all`. Im Layout `row` hebt „Auswahl aufheben“ die gesamte Auswahl auf. Die Leiste aktiviert den Zustand bei „Alle N auswählen“ und deaktiviert ihn bei „Nur diese Seite“, beim Aufheben der Auswahl oder sobald `count` nicht mehr mit `page-count` übereinstimmt. |
| `count-text` | Zeichenfolge | leer | — | Eigener Auswahltext, etwa „3 ausgewählt · 48 einschließlich untergeordneter Einträge“. Ohne Angabe gilt der Standardtext. |
| `place` | Zeichenfolge | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` nimmt den gesamten unteren Rand der Liste ein und bleibt beim Scrollen unten. `top` ersetzt die Werkzeugleiste im Hauptcontainer. `float` liegt mittig am unteren Fensterrand. `inline` bildet eine Zeile im normalen Seitenfluss. `row` bildet eine eigene Zeile unter der Ansichtszeile, mit gleicher Höhe und eigener Hintergrundfläche. Die Schließen-Schaltfläche steht am Anfang, die Aktionen folgen direkt auf den Zähler. Die Auswahloption bleibt stets sichtbar. Beim Scrollen bleibt die Leiste unter dem fixierten Anwendungskopf sichtbar, das Ergebnis erscheint als Benachrichtigung. Setze das Element für `dock` und `inline` hinter die Liste, für `top` davor und für `row` unter die Ansichtszeile des Listenkopfs oder direkt vor die Liste. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größenstufe für Aktionen und Zähler, zuzüglich `space-1/4` ober- und unterhalb. Daraus ergeben sich z. B. 42 px bei `1/2` und 50 px bei `1`. Standard ist die nächste übergeordnete Größenangabe, sonst `1`. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name der Region. Standard ist die lokale Bezeichnung für Aktionen auf der Auswahl. |
| `actions` | Liste | `[]` | — | Aktionen für ausgewählte Datensätze. Bis zu drei beschriftete Schaltflächen mit Rahmen, auf Mobilgeräten eine Symbolschaltfläche. Weitere Aktionen stehen im gemeinsamen Seitenmenü (`SF.menu.open`). Gefährliche Aktionen stehen immer zuletzt. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `progress(args: object)` | Objekt | Meldet den Fortschritt eines kurzen Vorgangs. Über dem Balken steht „4 von 12 werden verarbeitet“ oder eigener Text mit Zähler. Bis `done` den Wert `total` erreicht oder `result()` aufgerufen wird, bleiben die Aktionen gesperrt. Bei mehr als 100 Einträgen erfolgt die Ablehnung mit `reason: long`. Verwenden Sie dann einen Hintergrundvorgang mit `sf-progress-run` und Ergebnismeldung. Fehlendes `total` ergibt `reason: invalid`. |
| `result(args: object)` | Objekt | Meldet das Ergebnis. Fehler haben das Format `[{id, text, reason}]`. Bei schnellem Erfolg ersetzt das Ergebnis den Zähler für vier Sekunden. Teilerfolge zeigen die Anzahl und bieten Details im Dialog sowie einen erneuten Versuch an. Fehlgeschlagene Datensätze bleiben ausgewählt. Eine neue Auswahl beendet die Ergebnisanzeige. Lange Aktionen melden das Ergebnis separat, Fehler bleiben mit Details offen. Jeder Fehler gelangt über `SF.notify` und `sf-notification` mit `source: sf-bulk-actions` ins Benachrichtigungszentrum. Eine schnelle Aktion meldet Fehler nicht zusätzlich als Kurzmeldung. Umkehrbare Aktionen haben ihren Erfolg bereits in der Rückgängig-Meldung angezeigt. |
| `clear()` | Objekt | Löst wie die Schaltfläche zum Aufheben der Auswahl `clear` aus, mit `{reason: api}`. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | Eine Aktion wurde ausgewählt und ggf. bestätigt. Führen Sie sie für die Auswahl oder alle gefilterten Treffer aus und melden Sie das Ergebnis mit `result()`. Ein Abbruch weist die Aktion zurück und unterdrückt die Meldung zum Rückgängigmachen. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | „Rückgängig“ wurde in einer Meldung aktiviert. Stellen Sie die Datensätze wieder her. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | „Alle N auswählen“ setzt `all-selected` und erweitert die Auswahl auf alle gefilterten Datensätze. |
| `sf-bulk-actions-select-page` | `{ count: number }` | „Nur diese Seite“ schränkt die Auswahl auf die sichtbaren Einträge ein und entfernt `all-selected`. |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | Das Kreuz, Escape oder `clear()` wurde aktiviert. Leeren Sie die Auswahl und setzen Sie `count` auf 0. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-bulk-actions>`, Vertrag `smart.bulk-actions` in Version `1.4.1` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Region. Geben Sie eine Beschriftung oder ein `aria-label` an. Tab durchläuft Gesamtauswahl, Aktionen, Menü und Aufheben der Auswahl. Eingabe oder Leertaste aktiviert eine Schaltfläche. Escape hebt die Auswahl auf, wenn der Fokus in der Liste oder Leiste außerhalb eines Menüs, Dialogs oder Eingabefelds liegt. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## Siehe auch

- [Liste](/de/smart/content/list/) für auswählbare Zeilen.
- [Seitennavigation](/de/smart/navigation/pagination/) für die von der Auswahl betroffenen Seiten.
- [Bestätigung](/de/smart/actions/confirm/) für eine Frage an Ort und Stelle.
- [Aufgabenfortschritt](/de/smart/feedback/progress-run/) für längere Hintergrundvorgänge.
