---
title: "Handlungsbedarf"
description: "Zeigt Probleme, die einen Eingriff erfordern. Jeder Eintrag hat einen Status, eine Beschreibung und eine Aktion."
---

# Handlungsbedarf

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Die Liste fasst auf einer Übersichtsseite Probleme zusammen, die jemand bearbeiten muss. Beispiele sind Serverzustand, Website-Prüfungen, Import- oder Migrationsfehler, fehlende Updatevoraussetzungen, Speicherintegrität und Formularfehler. Die Überschrift nennt die Anzahl. Darunter folgen Status, Titel, eine Zeile mit Details und eine Aktion pro Problem. Die schwerwiegendsten Probleme stehen oben. Ohne Probleme bleibt standardmäßig auch der Platz für die Liste frei.

Für einen dringenden Zustand auf allen Seiten verwenden Sie eine [Hinweisleiste](/de/smart/feedback/alert-bar/). Für eine einzelne Meldung im Seitenfluss verwenden Sie einen [Hinweis](/de/smart/feedback/alert/).

## Beispiel

:::example {id="smart-components/list-attention/overview" label="Serverzustand" preview=sandbox log_console=true log_open=false}
:::

## Markup

Übergeben Sie die Probleme als serverseitig ausgegebenen JSON-Block oder über die Eigenschaft `items`. Platzieren Sie die Komponente direkt auf der Seite. Eine zusätzliche umgebende Karte würde auch bei leerer Liste Platz belegen.

```html
<sf-list-attention label="Serverzustand">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.example antwortet nicht",
       "text": "Seit 12 Minuten, Statuscode 502", "action": {"label": "Neu starten", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "Das Zertifikat läuft in 6 Tagen ab",
       "action": {"label": "Verlängern", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Felder eines Problems:

| Feld | | Bedeutung |
|:---|:---|:---|
| `id` | erforderlich | Kennung in der Anwendung. Sie wird mit den Ereignissen übergeben. |
| `title` | erforderlich | Kurzbeschreibung des Problems. |
| `status` | | Mögliche Werte: `error`, `warning`, `info` oder `success`. Der ältere Wert `danger` entspricht `error`, andere Werte entsprechen `info`. |
| `text` | | Eine Zeile mit Details unter dem Titel. |
| `action` | | `{label, href}` erzeugt einen Link. `{label, event}` erzeugt eine Schaltfläche, die ein Ereignis auslöst. |

Einträge ohne `id` oder `title` entfallen. Die Komponente sortiert, zählt und rendert die Probleme. Die Anwendung führt die Prüfungen und Aktionen aus und setzt die vollständige Liste neu, sobald ein Problem auftritt oder behoben ist.

## Varianten

### Überschrift

`label`, `heading-level` • Standardtitel „Handlungsbedarf“, Ebene `3` • [Attributreferenz](#attribute)

`label` benennt die Liste. Daneben steht die Anzahl der Probleme. Ohne Angabe verwendet die Komponente den Namen aus ihrem Sprachpaket („Needs attention“ im englischen Paket). `heading-level` legt die Überschriftenebene von `2` bis `6` fest.

:::example {id="smart-components/list-attention/heading" label="Standardtitel und eigene Überschrift" preview=sandbox}
:::

### Dichte

`data-sf-density` am Container • [Dichte](/de/guide/size-and-type/density/)

Die Liste übernimmt die Dichte ihrer Umgebung. Für die Hauptspalte eignet sich die normale Dichte. In einer Seitenleiste oder kompakten Übersicht setzen Sie `data-sf-density="compact"` am Container. Text, Symbole, Aktionsschaltflächen und Zeilen werden gemeinsam mit benachbarten Komponenten kleiner.

:::example {id="smart-components/list-attention/sizes" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Zustände

### Keine Probleme

`empty`, `empty-text` • Standardwert `none` • [Attributreferenz](#attribute)

Bei `empty="none"` bleibt die leere Liste unsichtbar. Mit `empty="line"` erscheint eine unaufdringliche Zeile mit Häkchen und „Alles in Ordnung“ oder dem Text aus `empty-text`.

:::example {id="smart-components/list-attention/empty" label="Keine Probleme" preview=sandbox}
:::

## Verhalten

### Reihenfolge

Fehler stehen vor Warnungen, Informationen und Erfolgsmeldungen. Ohne Zeitangabe bleibt innerhalb einer Stufe die Reihenfolge der Anwendung erhalten. Am Element nennt `data-status` den höchsten angezeigten Schweregrad. `data-empty` zeigt an, ob die Liste leer ist.

Ist die Spalte schmaler als 360 px, steht die Aktion unter dem Text.

### Aktionen und Ereignisse

Ein Aktionslink löst `sf-list-attention-navigate` mit `{id, status, href}` aus. Ein Router kann das Ereignis abbrechen und die Navigation übernehmen. Andernfalls folgt der Browser `href`. Klicks mit Zusatztaste oder mittlerer Maustaste behalten ihr übliches Browserverhalten.

Eine Aktionsschaltfläche löst `sf-list-attention-apply` mit `{action, scope, ids, id, status}` aus. `action` entspricht dem Feld `event` der Aktion, `scope` ist `entry` und `ids` enthält `[id]`. Die Anwendung führt die Aktion aus und setzt die Liste neu. Das erste Beispiel fängt beide Links ab und protokolliert sie. „Neu starten“ entfernt das Problem aus der Liste.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Barrierefreiheit

- Die Überschrift benennt die Region. Die Probleme bilden eine Liste.
- Vor jedem Titel steht der Status in Worten, etwa „Fehler“. So ist der Zustand auch ohne Symbol erkennbar.
- Tab durchläuft die Aktionen der Reihe nach. Eingabe öffnet Links. Eingabe oder Leertaste aktiviert Schaltflächen.
- Die Liste übernimmt den Fokus nicht und kündigt neue Probleme nicht automatisch an. Bei Bedarf gibt die Anwendung eine eigene Ansage aus.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | — | — | Überschrift und zugänglicher Name. Ohne Angabe gilt der lokalisierte Standardtitel. Daneben steht eine Zusammenfassung je Schweregrad. |
| `heading-level` | Ganzzahl | `3` | 2 bis 6 | Ebene der Überschrift. |
| `frame` | Zeichenfolge | `card` | `card`, `none` | `card` zeigt eine Karte mit dünnem Rahmen, abgerundeten Ecken sowie Kopf- und Fußbereich. `none` richtet die Zeilen ohne Rahmen am Seitentext aus. |
| `triage` | boolesch | nein | — | Fügt jeder Zeile ein Menü zum Zurückstellen um einen Tag oder eine Woche und bei Berechtigung zum dauerhaften Ausblenden hinzu. Die Wahl löst `snooze {id, until}` oder `dismiss {id}` aus. In der anschließenden Meldung kann `undo` den Vorgang rückgängig machen. Ein Eintrag mit `help` erhält auch ohne `triage` ein Menü mit dem Hilfelink. |
| `dismissible` | boolesch | nein | — | Die Anwendung gewährt die Berechtigung zum dauerhaften Ausblenden. `dismissible: false` entzieht sie für einen Eintrag. `dismissible: true` am Eintrag allein gewährt sie nicht. |
| `checked-at` | Zeichenfolge | leer | — | Zeitpunkt der letzten Prüfung als ISO-Datum mit Uhrzeit oder in Millisekunden. Die Fußzeile zeigt den Zeitpunkt und eine Schaltfläche zum erneuten Prüfen (`recheck`). Bei leerer Liste kann die Statuszeile das Ergebnis mit dem Zeitpunkt verbinden. |
| `limit` | Ganzzahl | `5` | ab 0 | Höchstens so viele Zeilen sind zunächst sichtbar. Die übrigen erscheinen über einen Link (`more-href`) oder lassen sich an Ort und Stelle aufklappen. Bei `0` und im Gruppenmodus erscheinen alle Zeilen. |
| `more-href` | Zeichenfolge | leer | — | Ziel der Verknüpfung zu allen Problemen. Die Aktivierung löst zuerst die abbrechbare Anfrage `all {href}` aus. |
| `group` | Zeichenfolge | `none` | `none`, `severity` | `severity` gruppiert die Prüfungen nach Schweregrad. Die Gruppen für Fehler, Warnungen und Empfehlungen sind zunächst geöffnet, die bestandenen Prüfungen eingeklappt. Eine eigene Spalte zeigt die Zahl betroffener Objekte. Der Prüfzeitpunkt steht in der Kopfzeile. |
| `empty` | Zeichenfolge | `line` | `none`, `line` | Anzeige bei leerer Liste: kein Inhalt oder eine Statuszeile mit Häkchen. |
| `empty-text` | Zeichenfolge | — | — | Eigener Text für die Statuszeile bei leerer Liste. |
| `items` | Liste | `[]` | — | Jedes Problem benötigt `id` und `title`. Weitere Felder sind `status`, `text`, `object: {label, href?}` für das betroffene Objekt, `since` für den Beginn (ISO-Zeitpunkt oder Millisekunden), `source` für die Herkunft, `affected` für die Zahl betroffener Objekte, `help` für den Hilfelink, `dismissible` und `action: {label, href}` oder `{label, event}`. Übergabe per Eigenschaft oder JSON-Block. Die Anwendung ersetzt die ganze Liste. Die Reihenfolge ist `error`, `warning`, `info`, `success`. Innerhalb einer Stufe stehen die ältesten Einträge mit `since` vor den übrigen in Anwendungsreihenfolge. Ein unbekannter Status gilt als `info`; unvollständige Einträge entfallen. |
| `passed` | Liste | `[]` | — | Bestandene Prüfungen als Zeichenfolgen oder `{id?, title, text?}`. Im Gruppenmodus erscheinen sie nach den Problemen in einer eingeklappten Gruppe. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | Aktivierung des Aktionslinks (`action`), Objektlinks (`object`) oder Hilfelinks (`help`). Die Anwendung kann die Navigation abbrechen und selbst ausführen. Andernfalls folgt der Browser `href`. Zusatztasten und mittlere Maustaste behalten das übliche Verhalten. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | Aktionsschaltfläche ohne `href` aktiviert. `action` entspricht dem Feld `event`, `ids` enthält die Problemkennung. Die Anwendung führt die Aktion aus und setzt die Liste neu. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | Das Menü hat eine Erinnerung um einen Tag oder eine Woche verschoben. `until` ist der entsprechende ISO-Zeitpunkt. Bei Abbruch bleibt der Eintrag sichtbar. Sonst verschwindet er sofort, und eine Meldung bietet das Rückgängigmachen an. Die Anwendung speichert die Frist. |
| `sf-list-attention-dismiss` | `{ id: string }` | Die berechtigte Person hat weitere Erinnerungen an dieses Problem abgewählt. Bei Abbruch bleibt alles sichtbar, andernfalls verschwindet der Eintrag mit einer Möglichkeit zum Rückgängigmachen. Die Anwendung speichert die Auswahl. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | Die Aktion in der Meldung hat das Zurückstellen (`snooze`) oder Ausblenden (`dismiss`) rückgängig gemacht. Der Eintrag erscheint erneut, die Anwendung löscht die gespeicherte Entscheidung. |
| `sf-list-attention-recheck` | leeres Objekt | Erneute Prüfung über die Schaltfläche bei `checked-at`. Die Anwendung führt die Prüfungen aus und aktualisiert `items` und `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | Die Verknüpfung zu allen Problemen wurde aktiviert. Mit `more-href` kann ein Router die Navigation übernehmen. Ohne Link erscheinen alle Zeilen an Ort und Stelle, sofern die Anfrage nicht abgebrochen wird. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list-attention>`, Vertrag `smart.list-attention` in Version `1.4.5` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Region. Tab durchläuft für jeden Eintrag den Objektlink, die Aktion und das Menü. Es folgen die Schaltflächen zum erneuten Prüfen und für alle Probleme. Eingabe öffnet Links. Eingabe oder Leertaste aktiviert Schaltflächen. Im Menü ändern die Pfeiltasten die Auswahl, Eingabe bestätigt sie und Escape schließt das Menü und setzt den Fokus zurück. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## Siehe auch

- [Hinweisleiste](/de/smart/feedback/alert-bar/) für dringende Meldungen über der Kopfzeile.
- [Hinweis](/de/smart/feedback/alert/) für eine einzelne Meldung im Seitenfluss.
- [Leerzustand](/de/smart/feedback/empty-state/) für fehlende Daten.
- Rezept: [Übersicht mit Kacheln](/de/recipes/notify/dashboard/).
