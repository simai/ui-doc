---
title: "Hinweisleiste"
description: "Zeigt dringende Fehler, Warnungen und Informationen in einer Leiste über der Kopfzeile."
---

# Hinweisleiste

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Die Hinweisleiste erstreckt sich über die gesamte Breite oberhalb der Kopfzeile einer Website oder Verwaltungsoberfläche. Sie zeigt an, dass eine Reaktion nötig ist: Ein Datenträger ist fast voll, eine Sicherung ist fehlgeschlagen, eine Website antwortet nicht oder ein Update steht bereit. Alle Meldungen teilen sich eine Leiste. Die schwerwiegendste steht an erster Stelle und bestimmt die Farbe.

Für Neuigkeiten ohne Handlungsbedarf eignet sich eine [Kurzmeldung](/de/smart/feedback/toast/). Für eine Meldung im Seitenfluss verwenden Sie einen [Hinweis](/de/smart/feedback/alert/).

## Beispiel

:::example {id="smart-components/alert-bar/overview" label="Meldungen" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Markup

Platzieren Sie eine einzige Leiste über der Kopfzeile. Übergeben Sie die Meldungen als serverseitig ausgegebenen JSON-Block oder über die Eigenschaft `items`.

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "Der Datenträger ist zu 98 % belegt.",
       "source": "Server", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Speicher freigeben", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "Die letzte Sicherung von shop.example ist fehlgeschlagen.",
       "action": {"label": "Sicherungen öffnen", "href": "/backups/"},
       "acknowledge": {"label": "Gelesen"}}
    ]}
  </script>
</sf-alert-bar>
```

Felder einer Meldung:

| Feld | | Bedeutung |
|:---|:---|:---|
| `id` | erforderlich | Kennung des Zustands in der Anwendung. Alle Ereignisse enthalten sie. |
| `level` | erforderlich | Schweregrad: `error`, `warning` oder `info`. |
| `text` | erforderlich | Beschreibt in einem Satz, was passiert ist. |
| `source` | | Herkunft der Meldung, etwa „Server“ oder „Onlineshop“. |
| `time` | | Beginn des Zustands in ISO 8601. Innerhalb der letzten 24 Stunden erscheint die relative Zeit, etwa „vor 5 Minuten“. Ältere Einträge zeigen Datum und Uhrzeit. |
| `action` | | Ein einzelner Aktionslink mit `{label, href}`. |
| `acknowledge` | | Bestätigungsschaltfläche mit `{label}`. Standardmäßig lässt sich die Meldung als gelesen markieren. |
| `dismissible` | | Mit `false` kann eine Warnung oder Information nicht ausgeblendet werden. |

Bei leerer Liste verschwindet die Leiste. Tritt ein Zustand ein oder endet er, übergibt die Anwendung die vollständige aktualisierte Liste.

## Varianten

### Schweregrad

Das Feld `level` bestimmt Bedeutung und Farbe einer Meldung: `error` für Fehler, `warning` für Warnungen und `info` für Informationen. Die Leiste übernimmt die Farbe der ersten Meldung nach der Sortierung.

:::example {id="smart-components/alert-bar/levels" label="Schweregrade" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Größe

`size` • Standardwert `1/2` • [Attributreferenz](#attribute)

Über der Kopfzeile einer Verwaltungsoberfläche eignet sich die Standardgröße `1/2`. Für eine Website mit größerer Schrift verwenden Sie `1`. Schrift, Symbol, Schaltflächen und Innenabstände skalieren gemeinsam.

:::example {id="smart-components/alert-bar/sizes" label="Größen 1/2 und 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Zustände

### Eingeklappte Leiste

`minimized` • [Attributreferenz](#attribute)

Eine Leiste mit einem Fehler lässt sich auf einen schmalen Streifen mit derselben Farbe und der Anzahl der Meldungen einklappen. Aktivieren Sie den Streifen, um sie wieder zu öffnen. Mit `minimized` beginnt die Leiste eingeklappt, etwa um eine Entscheidung nach einem Seitenwechsel wiederherzustellen. Ein neuer Fehler klappt die Leiste automatisch aus.

:::example {id="smart-components/alert-bar/state-minimized" label="Eingeklappte Leiste" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Verhalten

### Reihenfolge bei mehreren Meldungen

Fehler stehen vor Warnungen und Informationen. Innerhalb jedes Schweregrads stehen neuere Meldungen laut `time` zuerst. Die erste Meldung ist sofort sichtbar. Eine Schaltfläche hinter den Aktionen gibt an, wie viele weitere Meldungen vorliegen. Sie öffnet darunter eine Liste mit eigenen Aktionen, Bestätigungen und Schließen-Schaltflächen je Meldung. Dieselbe Schaltfläche oder Escape schließt die Liste und setzt den Fokus zurück auf die Schaltfläche. Die Leiste hat keine Blätterpfeile.

Ist die Leiste schmaler als 38rem (608 px), stehen Symbol, Text und Schließen-Schaltfläche in der ersten Zeile. Die Aktionen und die Schaltfläche für weitere Meldungen rücken unter den Text. Schaltflächen behalten die Breite ihrer Beschriftung. Zuerst bricht der Meldungstext um, dann rücken die Aktionen in eine eigene Zeile.

### Ausblenden

- Eine **Warnung** lässt sich für einen Tag ausblenden. Das Ereignis `sf-alert-bar-close` enthält `hide: "day"`.
- Eine **Information** lässt sich dauerhaft ausblenden. Das Ereignis enthält `hide: "always"`.
- Bei einem **Fehler** kann die Schaltfläche lediglich die gesamte Leiste einklappen.

Eine ausgeblendete oder bestätigte Meldung verschwindet sofort. Die Anwendung speichert die Entscheidung und lässt die Meldung in der nächsten Liste weg. Die Leiste speichert diese Einstellung selbst nicht.

### Ereignisse

Alle Ereignisse steigen im DOM auf und passieren die Grenzen des Shadow DOM.

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | Der Aktionslink wurde aktiviert. Abbrechbar. Standardmäßig folgt der Browser `href`. Ein Router kann das Ereignis abbrechen und die Navigation übernehmen. |
| `sf-alert-bar-acknowledge` | `{id, level}` | Der Benutzer hat die Meldung bestätigt. Abbrechbar. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | Die Meldung wurde ausgeblendet. `hide` ist `day` oder `always`. `reason` ist `close` für die Schaltfläche oder `api` für `close()`. Abbrechbar. |
| `sf-alert-bar-minimize` | `{minimized}` | Eine Leiste mit einem Fehler wurde eingeklappt (`true`) oder ausgeklappt (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Mit JavaScript ausblenden

`close(id)` blendet eine Meldung wie die Schaltfläche aus, mit `reason: "api"`. Die Methode liefert `{outcome: 'applied'}` oder `{outcome: 'refused', reason}`. Mögliche Gründe sind `missing` bei unbekannter Kennung, `danger` bei Fehlern oder `dismissible: false` sowie `prevented`, wenn die Seite das Ereignis abgebrochen hat.

## Barrierefreiheit

- Die Leiste ist eine Region mit dem Namen aus `label`. Standardmäßig bezeichnet der lokalisierte Name wichtige Hinweise.
- Die Leiste übernimmt den Fokus niemals automatisch. Beim ersten Seitenaufbau erfolgt keine Ansage. Später kündigen Screenreader neue Fehler sofort (`role="alert"`) und andere Meldungen bei nächster Gelegenheit (`role="status"`) an.
- Native Schaltflächen und Links folgen der regulären Tabulatorreihenfolge. Entfällt beim Ausblenden das fokussierte Bedienelement, wechselt der Fokus zum nächsten Element der Leiste.
- Beschreiben Sie den Zustand im Text, damit er auch ohne Farbwahrnehmung verständlich ist.
- Bei `prefers-reduced-motion: reduce` sind Animationen deaktiviert.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1/2` | `1/2`, `1` | Größe von Text, Symbolen, Schaltflächen und Innenabständen. Über der Verwaltungskopfzeile eignet sich `1/2`, auf Seiten mit größerer Schrift `1`. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name der Region. Standardmäßig lokalisiert. |
| `minimized` | boolesch | nein | — | Klappt eine Leiste mit Fehler auf einen schmalen Streifen mit der Meldungsanzahl ein. Ein Klick klappt sie aus. Nur beim höchsten Schweregrad Fehler verfügbar. Die Seite kann den letzten Zustand wiederherstellen. Ein neuer Fehler öffnet die Leiste. |
| `items` | Liste | `[]` | — | Aktuelle Meldungen im Format `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`. Für `level` gelten `error`, `warning` und `info`; der ältere Wert `danger` entspricht `error`. Per Eigenschaft oder serverseitigem JSON-Block setzen. Bei Änderungen die ganze Liste ersetzen. Fehler stehen vor Warnungen und Informationen, innerhalb jeder Stufe entscheidet der neueste ISO-8601-Zeitpunkt. Die erste Meldung bestimmt die Farbe der Leiste. Mit `dismissible: false` bleibt eine Warnung oder Information sichtbar. Eine Fehlerleiste lässt sich nur einklappen. |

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
| `close(args: object\|string)` | Objekt | Blendet die Meldung mit der angegebenen Kennung aus und löst `sf-alert-bar-close` mit `reason: api` aus. Ablehnungsgründe: `missing` bei unbekannter Kennung, `danger` bei Fehlern oder `dismissible: false`, `prevented` bei abgebrochenem Ereignis. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | Der Aktionslink wurde aktiviert. Ein Router kann das Ereignis abbrechen und die Navigation übernehmen. Sonst folgt der Browser `href`. Klicks mit einer Zusatztaste oder der mittleren Maustaste behalten das übliche Browserverhalten. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | Der Benutzer hat eine Meldung bestätigt. Die Anwendung vermerkt sie für alle Betroffenen als gesehen, bis der Zustand erneut eintritt. Ohne Abbruch verschwindet der Eintrag sofort, bis die Anwendung die Liste erneut setzt. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | Der Benutzer hat eine Meldung ausgeblendet (`reason: close`) oder die Seite hat `close(id)` aufgerufen (`reason: api`). Warnungen verschwinden für einen Tag, Informationen auf Dauer. Die Anwendung speichert die Entscheidung und lässt die Meldung bei der nächsten Aktualisierung weg. Der Eintrag verschwindet sofort. Fehler lassen sich ausschließlich einklappen. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | Die Fehlerleiste wurde eingeklappt (`true`) oder ausgeklappt (`false`). Das Ausklappen kann auch ein neuer Fehler auslösen. Das Ereignis folgt der Zustandsänderung. Die Seite kann den Zustand speichern und beim nächsten Seitenaufruf `minimized` setzen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-alert-bar>`, Vertrag `smart.alert-bar` in Version `1.8.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Beim Laden des Codes erscheint ein Blockplatzhalter. Der Server gibt `data-sf-skeleton="block"` aus. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Die Leiste ist eine benannte Region. Mit Tab erreichen Sie Aktionslink, Bestätigung, Zeitangabe mit Tooltip, die Schaltfläche für weitere Meldungen und die Schaltfläche zum Ausblenden oder Einklappen. Bei geöffneter Liste folgen Aktion, Bestätigung und Schließen jeder Zeile. Zeitangaben in Listenzeilen sind einfacher Text. Eingabe aktiviert einen Link, Eingabe oder Leertaste eine Schaltfläche. Escape schließt die Liste von überall innerhalb der Leiste oder Liste und setzt den Fokus zurück auf die Schaltfläche für weitere Meldungen. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert-bar` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert-bar` |

## Siehe auch

- [Hinweis](/de/smart/feedback/alert/) für Meldungen im Seitenfluss.
- [Kurzmeldung](/de/smart/feedback/toast/) für kurze Rückmeldungen über der Oberfläche.
- Rezept: [Systemleiste](/de/recipes/notify/system-bar/).
