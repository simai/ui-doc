---
title: "Seitennavigation"
description: "Lange Listen mit Seitenfeld, Pfeilen, Seitengrößenauswahl oder einer Schaltfläche zum Nachladen durchblättern."
---

# Seitennavigation

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

Eine Seitennavigation gliedert lange Listen, etwa einen Katalog, Suchergebnisse oder eine Verwaltungstabelle. Sie zeigt die aktuelle Position und ermöglicht den Wechsel zwischen den Seiten. Die Anwendung liefert die Anzahl der Einträge und lädt sie als Reaktion auf Ereignisse.

Zum vorherigen oder nächsten Beitrag oder Datensatz wechseln Sie mit [Benachbarte Seiten](/de/smart/navigation/pager/). Statisches Markup finden Sie unter [Klassenbasierte Seitennavigation](/de/components/navigation/pagination/).

## Beispiel

:::example {id="smart-components/pagination/overview" label="Ergebnis" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Markup

Geben Sie Listen- und Seitengröße, Darstellung und Namen des Navigationsbereichs an.

```html
<sf-pagination appearance="numbers" aria-label="Katalogseiten"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total` enthält die Anzahl der Datensätze, `page-size` die Anzahl pro Seite und `current` die aktuelle, ab 1 gezählte Seitenzahl. Die Komponente berechnet die Seitenanzahl und begrenzt `current` auf den gültigen Bereich.

## Varianten

Mit `appearance` wählen Sie die Darstellung. An den Grenzen der Liste bleiben nicht verfügbare Schaltflächen an ihrer Position und werden deaktiviert. So verändert die Zeile beim Blättern ihre Breite nicht.

### Seitenfeld

`appearance` • Standardwert `field` • [Attributreferenz](#attribute)

Mit `appearance="field"` zeigen Sie eine kompakte Navigation für Verwaltungstabellen: „|‹ ‹ [3] von 12 › ›|“. Geben Sie eine Zahl ein und drücken Sie die Eingabetaste. Werte außerhalb des Bereichs werden auf die erste oder letzte Seite begrenzt. Das Feld ist breit genug für die längste mögliche Zahl und behält beim Blättern seine Breite.

:::example {id="smart-components/pagination/field" label="Seitenfeld"}
:::

### Seitenzahlen

`appearance` • Standardwert `field` • [Attributreferenz](#attribute)

Mit `appearance="numbers"` bieten Websites, Kataloge und Suchen eine nummerierte Navigation: „‹ 1 … 4 [5] 6 … 12 ›“. Die Zeile hat bis zu sieben Positionen, auf Smartphones fünf. Die erste und die letzte Seite bleiben sichtbar. Auslassungspunkte kennzeichnen Lücken.

:::example {id="smart-components/pagination/numbers" label="Seitenzahlen"}
:::

### Zurück und weiter

`appearance` • Standardwert `field` • [Attributreferenz](#attribute)

Mit `appearance="arrows"` blättern Besucher bei unbekannter oder geschätzter Seitenanzahl: „‹ Zurück · Seite 3 · Weiter ›“. Ein Seitenfeld und ein Sprung zur letzten Seite entfallen. „Weiter“ ist verfügbar, solange `has-next` eine weitere Seite meldet.

:::example {id="smart-components/pagination/arrows" label="Zurück und weiter"}
:::

### Anfang und Fortsetzung

`appearance` • Standardwert `field` • [Attributreferenz](#attribute)

`appearance="cursor"` eignet sich für Listen, die jeweils nur den nächsten Datenblock kennen (`has-next`). Anfang und Fortsetzung lassen sich aufrufen, Seitenzahlen und ein Sprung ans Ende entfallen.

:::example {id="smart-components/pagination/cursor" label="Anfang und Fortsetzung"}
:::

### Weitere Einträge laden

`appearance` • Standardwert `field` • [Attributreferenz](#attribute)

Mit `appearance="more"` erscheint die Schaltfläche „20 weitere anzeigen“ mit einer Statuszeile wie „40 von 240 angezeigt“ und einem schmalen Fortschrittsbalken. Beim Aktivieren fordert `sf-pagination-load-more` die nächsten Einträge zum Anhängen an. `current` zählt die angezeigten Datenblöcke. Sobald alle Datensätze sichtbar sind, verschwindet die Schaltfläche. Die Statuszeile bleibt. Diese Variante steht immer getrennt von Navigationspfeilen.

:::example {id="smart-components/pagination/more" label="Weitere Einträge laden" log="sf-pagination-load-more" log_open=false}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

`size` ist die Stufe der Größenleiter für Felder, Schaltflächen und Seitenzahlen: `1` (Standard) oder `1/2`. Die Dichte einer Verwaltungsoberfläche legt der Bereich fest, nicht `size` (siehe „Dichte“ unten).

:::example {id="smart-components/pagination/sizes" label="Zwei Größen"}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken Felder, Schaltflächen und Seitenzahlen zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/pagination/density" label="Normal und kompakt" preview=inline}
:::

## Zustände

### Listengrenzen

Auf der ersten Seite sind „Erste“ und „Zurück“ deaktiviert, auf der letzten Seite „Weiter“ und „Letzte“. Die Schaltflächen behalten ihre Position.

:::example {id="smart-components/pagination/ends" label="Erste und letzte Seite"}
:::

### Ladevorgang

`show-more-busy` • [Attributreferenz](#attribute)

Setzen Sie `show-more-busy`, während die Anwendung weitere Einträge lädt. Die Schaltfläche zeigt den laufenden Vorgang an.

:::example {id="smart-components/pagination/show-more-busy" label="Schaltfläche während des Ladens"}
:::

### Unbekannte Anzahl

`count-known`, `has-next`, `can-count` • [Attributreferenz](#attribute)

Wenn die Liste ihre Datensätze nicht bei jeder Anfrage zählt, setzen Sie `count-known="false"`. Mit `has-next` geben Sie an, ob weitere Seiten folgen. Das Seitenfeld lässt die Gesamtzahl („von 12“) weg. Bei `can-count` fordert die Schaltfläche für die letzte Seite zuerst die Anzahl an. `sf-pagination-count` liefert den Grund in `detail.reason`. Währenddessen zeigt die Komponente einen Wartezustand. Sobald die Anzahl vorliegt, setzen Sie `total` und `count-known` und entfernen `counting`.

:::example {id="smart-components/pagination/unknown-count" label="Unbekannte Anzahl"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-for`

Die Paginierung liest eine Quelle selbst (`data-sf-source`) oder folgt einer Liste daneben: `data-sf-for="<id>"` übernimmt die Quelle des Elements mit dieser id, zeigt dessen Seiten, und Seitenwechsel, „Mehr anzeigen“ und Größenänderung lesen dieselbe Quelle. Ihre `page-size` und ihre aktuelle Seite bestimmen das erste Lesen der Liste, eine neue Anfrage setzt sie auf die erste Seite zurück. Solange es keine Seiten gibt, zeichnet die Paginierung keine und setzt `aria-busy`; Fehler und „Wiederholen“ zeigt die Liste, der sie folgt. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

```html
<sf-list id="orders" label="Bestellungen" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### Navigation und Ereignisse

Die Komponente aktualisiert `current` und löst ein aufsteigendes Ereignis aus. Anschließend lädt die Anwendung die Datensätze. `event.detail` enthält ausschließlich Daten und keinen Verweis auf das Element.

| Ereignis | Auslöser | Felder von `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | Eine andere Seite öffnet sich. | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | Die Schaltfläche für weitere Einträge wurde aktiviert. | `direction` (immer `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | Die Komponente fordert die Gesamtzahl an. | `reason`, `current`, `pageSize` |

Verwenden Sie für dieselben Aktionen im Skript `goToPage(n)` und `showMore()`. Der bei `onPageChange(handler)` registrierte Handler erhält die neue Seitenzahl als erstes Argument.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Links und Seitenadresse

`href`, `page-param`, `page-in-title` • [Attributreferenz](#attribute)

Mit `href` geben Sie ein URL-Muster an, etwa `?page={page}`. `{page}` steht für die Seitenzahl und `{page-size}` für die Seitengröße. Seitenzahlen und Pfeile sind dann Links mit `rel="prev"` bzw. `rel="next"`, sodass eine serverseitig gerenderte Liste ohne JavaScript funktioniert. Brechen Sie `sf-pagination-change` ab, um die Daten auf derselben Seite nachzuladen. Mit `page-param` wird die Seitenzahl in der URL gespeichert. Damit funktionieren auch die Vor- und Zurück-Schaltflächen des Browsers. `page-in-title` ergänzt den Dokumenttitel um die Seitenzahl, etwa „Nachrichten — Seite 3“.

```html
<sf-pagination appearance="numbers" aria-label="Nachrichtenseiten"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Fußzeile einer Verwaltungsliste

Datensatzbereich („41–60 von 240“) und Seitengröße („20 pro Seite ▾“) gehören zur Liste. Die Fußzeile der [Datenansicht](/de/sets/view/table/) zeigt sie zusammen mit der Navigation im Modus `field` und Aktionen für die ausgewählten Zeilen.

### Beschriftungen

Die sichtbaren und zugänglichen Namen für die Navigation, etwa „Zurück“, „Weiter“, „Erste“, „Mehr anzeigen“ und „Seite“, folgen der Seitensprache. Einzelne Bezeichnungen lassen sich mit `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label` und den weiteren Attributen der Referenz überschreiben.

## Barrierefreiheit

- Das Wurzelelement ist ein `nav`-Bereich mit dem Standardnamen „Ergebnisseiten“. Benennen Sie bei mehreren Listen jeden Navigationsbereich mit einem eigenen `aria-label`.
- Die Pfeile sind Symbolschaltflächen oder Links mit zugänglichen Namen und Tooltips. Bei `numbers` trägt die aktuelle Seite `aria-current="page"`.
- Das Zahlenfeld ist mit „Seite:“ beschriftet. Die Eingabetaste wechselt zur gewählten Seite. Feld und Pfeile sind mit Tab erreichbar.
- Eine deaktivierte Schaltfläche bleibt sichtbar und stellt ihren Zustand für assistive Technik bereit. Ein deaktivierter Link verliert die URL und erhält `aria-disabled`.
- Im Modus `arrows` ist die Position eine Live-Region. Screenreader kündigen die neue Seite an. Werden Einträge an anderer Stelle nachgeladen, melden Sie das in einer Region mit `role="status"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `appearance` | Zeichenfolge | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | `field`: kompaktes Seitenfeld für Tabellen. `numbers`: bis zu sieben Positionen (unterhalb von sm fünf), mit `href` als Links. `arrows`: bei unbekannter Seitenanzahl. `cursor`: Liste mit Cursor. `more`: Schaltfläche mit Anzahl und Fortschrittsbalken. Nicht verfügbare Schaltflächen bleiben sichtbar. Ohne Attribut gilt bis zum 1. Januar 2027 die frühere Fußzeile mit Bereich, Seitengrößenauswahl, Seitenfeld, separater Zeile zum Nachladen und Fortschrittsbalken. Neue Listen stellen diese Teile selbst zusammen. |
| `middle` | boolesch | true | — | Zeigt die Seitennavigation und die Zusammenfassung der Liste. |
| `main-class` | Zeichenfolge | leer | — | Framework-Hilfsklassen für den Navigationsbereich. |
| `page-label` | Zeichenfolge | — | — | Zugängliches Präfix für nummerierte Seiten. Standard auf Deutsch: „Seite“. |
| `previous-label` | Zeichenfolge | — | — | Zugänglicher Name der vorherigen Seite. Standard: „Vorherige Seite“. |
| `next-label` | Zeichenfolge | — | — | Zugänglicher Name der nächsten Seite. Standard: „Nächste Seite“. |
| `last-label` | Zeichenfolge | — | — | Sichtbare Beschriftung der letzten Seite in der kompatiblen Darstellung. Standard: „Letzte“. |
| `show-more-text` | Zeichenfolge | — | — | Beschriftung der bisherigen Aktion zum Nachladen. Standard: „Mehr anzeigen“. |
| `total` | Ganzzahl | `10` | ab 0 | Gesamtzahl der Einträge, mindestens 0. |
| `page-size` | Ganzzahl | `10` | ab 1 | Positive Anzahl der Einträge pro Seite. |
| `page-size-label` | Zeichenfolge | — | — | Sichtbare und zugängliche Beschriftung der Seitengrößenauswahl. Standard: „Pro Seite:“. |
| `count-known` | boolesch | true | — | Gibt an, ob die Gesamtzahl bekannt ist. Setzt die Anwendung `false`, kann die Anzahl bei Bedarf angefordert werden. |
| `total-exact` | boolesch | true | — | Bei `false` ist die Gesamtzahl eine Schätzung („~N“). Letzte Seite und Seitenanzahl werden nicht als exakt angegeben. Der Zähllink fordert die genaue Anzahl an (Vokabular 1.1.5, `total-exact`, Gate 29). |
| `can-count` | boolesch | false | — | Die Anwendung kann auf Anforderung zählen. Ohne das Attribut wird das Zählen weder angeboten noch angefordert. |
| `counting` | boolesch | false | — | Eine Zählung läuft. Statt der Anzahl erscheint ein Wartezustand. |
| `has-next` | boolesch | false | — | Es gibt eine weitere Seite. Steuert bei unbekannter Gesamtzahl „Weiter“ und das Nachladen. |
| `loading` | boolesch | nein | — | Erste Seite unterwegs: Die Paginierung zeichnet keine Seiten – sie kennt sie nicht, und eine Vermutung („1 2“ aus der Standard-Gesamtzahl) würde eine nicht existierende Seite zeigen – und setzt `aria-busy`. Mit eigener Quelle zeigt sie die Ladeanzeige; folgt sie einem anderen Element, zeigt dieses sie. Jeder Wert hebt den Fehler auf (`load-failed`); die sf.data-Quelle (`data-sf-source` oder `data-sf-for`) setzt ihn selbst und hebt ihn mit der ersten Seite auf. |
| `show-count-label` | Zeichenfolge | — | — | Beschriftung zum Anfordern der Anzahl. Standard: „Anzahl“. |
| `counting-label` | Zeichenfolge | — | — | Zugänglicher Name während der Zählung. Standard: „Wird gezählt“. |
| `first-label` | Zeichenfolge | — | — | Zugänglicher Name und Tooltip für den Sprung zum Anfang. Standard: „Erste“. |
| `page-field-label` | Zeichenfolge | — | — | Beschriftung des Seitenfelds. Standard: „Seite:“. |
| `show-more-busy` | boolesch | false | — | Deaktiviert beim Nachladen die Schaltfläche und zeigt einen Ladeindikator an. |
| `shown-label` | Zeichenfolge | — | — | Status unter der Ladeschaltfläche. `{shown}` bezeichnet die sichtbare Anzahl, `{total}` die Gesamtzahl. Standard: „{shown} von {total} angezeigt“. Nach jedem Laden kündigt eine zurückhaltende Live-Region den neuen Stand an. |
| `load` | Zeichenfolge | `button` | `button`, `auto` | Bei `button` fordert „20 weitere anzeigen“ den nächsten Datenblock an. Bei `auto` löst auch das Scrollen der Schaltfläche in den sichtbaren Bereich die Anforderung aus, etwa in Seitenpanels oder Auswahllisten. Das Laden der Seite allein löst keine Anforderung aus. Die Schaltfläche bleibt für Tastaturbedienung und Browser ohne IntersectionObserver erhalten. Beide Modi melden `sf-pagination-load-more`. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Größenstufe für Felder, Schaltflächen, Beschriftungen und Seitenzahlen: 1 oder kompakt 1/2. |
| `href` | Zeichenfolge | leer | — | URL-Muster mit `{page}` und `{page-size}`, etwa `?page={page}`. Mit Muster sind die Pfeile Links mit `rel="prev"` bzw. `rel="next"`. Auch die im Feld eingegebene Seite öffnet sich über ihre URL. Bricht ein Handler `sf-pagination-change` ab, übernimmt er den Wechsel. Ohne Muster sind die Pfeile Schaltflächen. |
| `page-param` | Zeichenfolge | leer | — | Name des URL-Parameters für die Seitenzahl, etwa `page`. Beim Einfügen und bei Vorwärts-/Rückwärtsnavigation wird die Zahl aus der URL gelesen. Letztere meldet `sf-pagination-change`. Ein regulärer Wechsel erzeugt einen Verlaufseintrag. Seite 1 verwendet die URL ohne Parameter. Ohne Angabe wird die URL nicht geändert. |
| `page-in-title` | boolesch | false | — | Ergänzt den Dokumenttitel um die Seitennummer, etwa „Nachrichten — Seite 3“. Seite 1 und das Entfernen der Komponente stellen den ursprünglichen Titel wieder her. Nur bei einer Seitennavigation pro Dokument setzen. |
| `current` | Ganzzahl | `1` | ab 1 | Aktuelle Seite ab 1 (Vokabular 1.1.5, `page`). |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name des Navigationsbereichs. Standard auf Deutsch: „Ergebnisseiten“. |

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
| `goToPage(args: object\|number)` | Objekt | Wechselt zur als Ganzzahl gelesenen Seite. Bei bekannter Anzahl wird sie auf 1 bis `pageCount` begrenzt, sonst nur auf mindestens 1. Meldet `sf-pagination-change` bei tatsächlichem Wechsel. Bei bekannter Gesamtzahl 0 geschieht nichts. |
| `showMore()` | Objekt | Meldet `sf-pagination-load-more` mit den aktuellen Seitendaten und dem angegebenen Eintrag. Führt selbst weder eine Datenanfrage noch eine Zustandsänderung aus. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: Die Paginierung zeichnet keine Seiten und beendet das Laden. Mit eigener Quelle zeigt sie den Fehler und, wenn die Quelle nicht verfügbar ist, „Wiederholen“. Das Element, dem sie folgt, zeigt seinen eigenen Fehler und sein eigenes „Wiederholen“. Entfernt wird der Fehler durch eine vom Host geschriebene Seite (es ändern sich `total`, `has-next`, `count-known`, `current` oder `page-size`) oder durch die Einstellung `loading`. Die sf.data-Quelle (`data-sf-source` oder `data-sf-for`) ruft die Methode selbst auf. |
| `getTopSection()` | Objekt oder null | Liefert den oberen Bereich (`.sf-pagination-top`) oder `null`, wenn er fehlt. |
| `getMainSection()` | Objekt oder null | Liefert den mittleren Bereich (`.sf-pagination-main`) oder `null`, wenn er fehlt. |
| `getBottomSection()` | Objekt oder null | Liefert den unteren Bereich (`.sf-pagination-bottom`) oder `null`, wenn er fehlt. |
| `setPageSize(size: number\|string)` | Objekt | Setzt eine positive Seitengröße, begrenzt die aktuelle Seite auf den neuen Bereich und meldet `sf-pagination-size-change`. Ignoriert nicht positive, nicht numerische und unveränderte Werte. |
| `setAction(action: string)` | Objekt | Wählt eine Sammelaktion anhand ihres Werts. Ein leerer Wert löscht die Auswahl. Bei Änderung wird `sf-pagination-action-change` gemeldet. |
| `setActionForAll(value: boolean)` | Objekt | Legt fest, ob eine Sammelaktion für alle gefilterten Datensätze gilt. Meldet `sf-pagination-action-for-all-change`. Aktivieren fordert bei unbekannter Anzahl zusätzlich `sf-pagination-count` mit dem Grund `action-for-all` an. |
| `setState(nextState: object)` | Objekt | Schreibt Schlüssel als kebab-case-Attribute. `false`, `null`, `undefined` und eine leere Zeichenfolge entfernen das Attribut, `true` setzt es leer. Andere Werte werden in Zeichenfolgen umgewandelt. |
| `onPageChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-pagination-change` mit `(current, detail, event)`. Ignoriert Werte, die keine Funktionen sind. |
| `onShowMore(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-pagination-load-more` mit `(detail, event)`. Ignoriert Werte, die keine Funktionen sind. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-pagination-retry` | leeres Objekt | „Wiederholen“ im Fehler der eigenen Quelle der Paginierung (`load-failed error`; Wörterbuch §5, `retry`): Die Paginierung zeigt die Ladeanzeige, und der Host wiederholt dieselbe Anfrage (die sf.data-Quelle tut das selbst). Ein Abbrechen des Ereignisses lässt den Fehler stehen. Eine Paginierung, die einem anderen Element folgt (`data-sf-for`), überlässt Fehler und „Wiederholen“ diesem Element und sendet nichts. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-pagination>`, Vertrag `smart.pagination`, Version `1.11.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Navigationsbereich. Vergeben Sie eine Beschriftung oder ein `aria-label`. Mit Tab navigieren Sie zwischen den Bedienelementen. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## Siehe auch

- [Klassenbasierte Seitennavigation](/de/components/navigation/pagination/) bietet dieselbe Anordnung als statisches Markup.
- [Auswahlliste](/de/smart/navigation/dropdown/) verwendet dasselbe Auswahlverhalten wie das Feld für die Seitengröße.
- Rezept: [Listenfußzeile](/de/recipes/find/list-bottom/)
