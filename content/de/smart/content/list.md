---
title: "Liste"
description: "Zeigt interaktive Zeilen mit Gruppen, offener Zeile, Aktionen, Umbenennen und seitenweisem Nachladen."
---

# Liste

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Die Liste eignet sich für Unterhaltungen, E-Mails, Vorlagen, Dateien, Mitglieder und Versionen, mit denen Sie arbeiten. Jede Zeile basiert auf Daten und zeigt einen Titel und bei Bedarf eine dezente zweite Zeile. Die Liste markiert die offene Zeile, bündelt Zeilenaktionen in einem Menü, unterstützt Umbenennen vor Ort und fordert weitere Seiten an. Die Anwendung lädt und sortiert die Daten. Die Liste verwendet ihre Reihenfolge und meldet Anfragen als Ereignisse.

Als Zeile dient der [Listeneintrag](/de/smart/content/list-item/) (`sf-list-item`). Für eine Spalte, deren neuester Eintrag unten steht, verwenden Sie den [Feed](/de/smart/content/list-feed/).

## Beispiel

:::example {id="smart-components/list/overview" label="E-Mails" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Markup

Das Tag benötigt einen zugänglichen Namen. Die Zeilen gibt ein Skript vor:

```html
<sf-list label="E-Mails" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Kopieren', icon: 'content_copy'},
  {id: 'delete', text: 'Löschen', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

Eine Zeile ist ein Datenobjekt `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`. `text` ist der Titel, `supporting` die zweite Zeile, `date` das Bezugsdatum für Tagesgruppen und `group` der Gruppenschlüssel. Über `actions` lässt sich die gemeinsame Aktionsliste auf die genannten `id`-Werte einschränken oder mit `false` ausblenden.

Der Slot `empty` ersetzt den leeren Zustand vollständig.

## Varianten

### Nach Tagen gruppieren

`group-by` • Standardwert `none` • [Referenz](#attribute)

`group-by="day"` gruppiert nach dem Kalendertag aus `date` in der Zeitzone der lesenden Person. Überschriften lauten „Heute“, „Gestern“, Wochentag oder Datum. Die Gruppen werden um Mitternacht neu gerendert.

:::example {id="smart-components/list/group-day" label="Unterhaltungen nach Tagen"}
:::

### Nach Schlüsseln gruppieren

`group-by`, `groups`, `heading-level` • [Referenz](#attribute)

`group-by="key"` ordnet Zeilen nach `group` in der Reihenfolge von `groups` (`[{key, text}]`). Ein nicht aufgeführter Schlüssel kommt zuletzt und dient selbst als Überschrift. `heading-level` bestimmt die Überschriftenebene für Gruppen, standardmäßig `3`.

:::example {id="smart-components/list/group-key" label="Dateien nach Gruppen"}
:::

### Gruppenüberschrift

`sf-group-heading` • CSS-Klassen ohne Skript

Liste, Zeitleiste, Benachrichtigungsleiste und Gesprächsfeed rendern Gruppenüberschriften innerhalb ihrer Listen. Für eigenes Markup genügen diese Klassen:

- `sf-group-heading` zeigt den Gruppentitel halbfett in der Zeilengröße. Daneben kann das dezente Datum `sf-group-heading-date` stehen. Über jeder außer der ersten Überschrift steht ein Abstand.
- `sf-group-heading--size-1/2` und `sf-group-heading--size-2` passen den Titel an andere Listenstufen an. Das Datum liegt eine Stufe darunter.
- `sf-group-heading--sticky` hält die Überschrift beim Scrollen sichtbar.
- `sf-group-heading--divider` trennt Tage in einem Gespräch. Der Titel steht zwischen zwei feinen Linien und das Markup trägt `role="separator"`.

Geben Sie der Überschrift `role="heading"` und die passende Ebene in `aria-level`.

:::example {id="smart-components/list/group-heading" label="Gruppenüberschrift mit CSS-Klassen"}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt `1/2`, `1` (Standard) oder `2` wie bei `sf-list-item`. Die Schaltfläche „⋯“ und das Eingabefeld zum Umbenennen übernehmen diese Stufe.

:::example {id="smart-components/list/sizes" label="Größenstufen 1/2, 1 und 2"}
:::

## Zustände

### Laden

`loading` • [Referenz](#attribute)

Mit `loading` lädt die erste Seite. Platzhalter zeigen die Zeilenform, solange der Text fehlt.

:::example {id="smart-components/list/state-loading" label="Liste beim Laden"}
:::

### Leer

`empty-text` • [Referenz](#attribute)

Ohne Zeilen zeigt die Liste den [leeren Zustand](/de/smart/feedback/empty-state/). `empty-text` bestimmt die Überschrift, standardmäßig „Hier gibt es noch keine Einträge“.

:::example {id="smart-components/list/state-empty" label="Noch keine E-Mails"}
:::

### Ladefehler

`loadFailed()` • `sf-list-retry` • [Referenz](#methoden)

Ist die erste Seite nicht angekommen, zeigt die Liste keinen Leerzustand, sondern einen Fehler: „Liste konnte nicht geladen werden“ mit der Schaltfläche „Wiederholen“ (`kind: 'error'`), „Kein Zugriff“ ohne Wiederholung (`no-access`) oder den Satz des Hosts (`refused`). „Wiederholen“ zeigt erneut die Ladeanzeige und sendet `sf-list-retry`; das nächste `setItems` entfernt den Fehler.

:::example {id="smart-components/list/state-failed" label="Fehler mit Wiederholung und kein Zugriff"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-fields`

Mit dem Attribut `data-sf-source` liest die Liste selbst eine Quelle auf dem Server: Sie zeigt Laden, Zeilen, Leerzustand oder einen Fehler mit „Wiederholen“ und wiederholt das Lesen selbst. Welches Feld eines Eintrags zu Name, Adresse und Bild wird, bestimmen die Rollen der Quelle, `data-sf-fields` überschreibt sie. `sf-pagination` mit `data-sf-for` daneben blättert durch dieselbe Quelle. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

Der Server kann die erste Antwort direkt in die Liste schreiben, als Insel `data-sf-data`: Dann zeigt die Liste die Zeilen sofort und sendet keine erste Anfrage.

```html
<sf-list label="Briefe" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Rechnung für Dezember", "from": "Buchhaltung"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Offene Zeile

Klick oder Eingabe auf einer Zeile löst `sf-list-open` mit `{id, trigger}` aus. `trigger` lautet `pointer` oder `keyboard`. Die Anwendung bestimmt die offene Zeile, indem sie deren `id` in `selected` setzt. Diese Zeile erhält `aria-current` und eine Hervorhebung.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Öffnen Sie eine E-Mail per Klick oder mit Pfeiltasten und Eingabe. Das Protokoll zeigt `sf-list-open` und die Liste hebt den Eintrag hervor.

:::example {id="smart-components/list/open" label="Offene E-Mail" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Zeilenaktionen

`actions` listet die Zeilenaktionen eines gemeinsamen Menüs als `[{id, text, icon?, destructive?}]` auf. Mit `renamable` steht „Umbenennen“ zuerst. Eine Aktion löst `sf-list-apply` mit `{action, scope: 'entry', ids}` aus. `detach(id)` entfernt anschließend die Zeile und setzt den Fokus auf eine benachbarte.

Öffnen Sie „⋯“ an der Zeile oder drücken Sie `Umschalt+F10`. Wählen Sie „Löschen“, um die Zeile zu entfernen.

:::example {id="smart-components/list/actions" label="Dateiaktionen" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Umbenennen

Mit `renamable` öffnen `F2` oder „Umbenennen“ ein Feld in der Zeile. Eingabe speichert, Escape bricht ab. Der neue Name erscheint sofort und `sf-list-rename` meldet `{id, text}`. Das Abbrechen des Ereignisses stellt den alten Namen wieder her. Schlägt das Speichern fehl, geben Sie den alten Namen über `upsert()` zurück.

Wählen Sie einen Ordner und drücken Sie `F2`. Ein leerer Name wird abgelehnt und der bisherige wiederhergestellt.

:::example {id="smart-components/list/rename" label="Ordner umbenennen" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Nächste Seite

Setzen Sie hinter die Liste [Paginierung](/de/smart/navigation/pagination/#weitere-einträge-laden) als `sf-pagination` mit `appearance="more"`. Sie zeigt „Mehr anzeigen“ und „X von Y angezeigt“. `load="button"` lädt per Schaltfläche, `load="auto"` beim Scrollen. `sf-pagination-load-more` fordert weitere Daten an. Übergeben Sie die Daten mit `appendItems({items})` und setzen Sie das neue `current` der Paginierung.

:::example {id="smart-components/list/more" label="Versionen" log="sf-pagination-load-more" log_open=false}
:::

### Methoden

Jede Methode liefert `{outcome: 'applied'}` oder `{outcome: 'refused', reason}`.

| Methode | Wirkung |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Legt die gesamte Liste fest, einschließlich weiterer Seiten, und beendet die Seitenanfrage. |
| `appendItems({items, options: {hasMore}})` | Hängt die nächste Seite an die sichtbaren Zeilen an. |
| `upsert({item})` | Fügt eine Zeile am Anfang ein oder aktualisiert sie an Ort und Stelle. |
| `detach(id)` | Entfernt eine Zeile. |
| `rename(id)` | Startet das Umbenennen wie `F2`. Ablehnungsgründe: `not-renamable`, `unknown`, `disabled`. |
| `openMenu(id)` | Öffnet Zeilenaktionen wie „⋯“ oder `Umschalt+F10`. Ablehnungsgründe: `no-actions`, `unknown`. |

## Barrierefreiheit

- Die Liste hat einen `Tab`-Stopp: die zuletzt fokussierte, sonst die offene oder erste Zeile. Pfeiltasten, Pos1 und Ende wechseln auch über Gruppengrenzen. Eingabe öffnet eine Zeile.
- `Umschalt+F10` und die Kontextmenütaste öffnen Zeilenaktionen. „⋯“ ist kein zusätzlicher Tabstopp. Mit der Maus öffnen Sie es per Klick.
- `F2` öffnet und fokussiert das Feld zum Umbenennen. Nach Eingabe oder Escape kehrt der Fokus zur Zeile zurück.
- Ohne Gruppen benennt `label` die Liste. Auf Englisch lautet der Standardname „List“. Mit Gruppen benennt `label` den Rahmen als Gruppe, und jede Teilliste trägt den Namen ihrer Überschrift.
- Die offene Zeile hat zusätzlich zur Farbe `aria-current`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `selected` | Zeichenfolge | leer | — | `id` der offenen Zeile. Sie erhält `aria-current` und eine Hervorhebung. Nach einer Öffnungsanfrage mit `{id}` setzt die Anwendung den Wert. |
| `group-by` | Zeichenfolge | `none` | `none`, `day`, `key` | `none` zeigt eine Liste. `day` gruppiert nach dem Kalendertag der Zeile in der lokalen Zeitzone. `key` gruppiert in der Reihenfolge von `groups`. |
| `selection` | Zeichenfolge | `none` | `none`, `many` | `many` ergänzt Kontrollkästchen am Zeilenanfang, zunächst beim Überfahren und bei Fokus, nach der ersten Auswahl an allen Zeilen. Dann wählt ein Klick die Zeile, während Eingabe sie weiter öffnet. Umschalttaste wählt einen Bereich, Leertaste die fokussierte Zeile. Mobil erfolgt die Auswahl durch langes Drücken, das Zeilenmenü bleibt unter „⋯“. Am Ende erscheint `sf-bulk-actions` mit `selection-actions`. „×“ und Escape heben die Auswahl auf. Sie ist über `value-chosen` und `select` verfügbar. |
| `renamable` | Ja/Nein | nein | — | Erlaubt das Umbenennen mit F2 oder „Umbenennen“. `rename` liefert `{id, text}`. |
| `loading` | Ja/Nein | nein | — | Beim Laden der ersten Seite erscheinen drei Platzhalterzeilen in der Listengröße. Ihre Höhe entspricht der späteren Zeile. Bis zur ersten Ausgabe wird Platz für eine Beschriftung gehalten, danach folgt die Form der vorher sichtbaren Zeilen mit führendem Symbol oder Avatar. Pulsierende Balken des Kerns ersetzen den Text (C130, C136, C148 (1)). |
| `leading` | Zeichenfolge | `auto` | `auto`, `none`, `icon`, `avatar` | Platz am Anfang der Ladeplatzhalter. `auto` folgt bereits sichtbaren Zeilen und lässt den Platz bei der ersten Anzeige frei. `icon` reserviert ein Quadrat in Zeilenhöhe mit der Rundung eines Steuerelements. `avatar` verwendet einen `sf-avatar` der Listenstufe, bei zweizeiliger Beschriftung in der Höhe des Steuerelements, sonst in Zeilenhöhe. Er ist rund oder folgt der quadratischen Form zuvor gezeigter Zeilen. `none` reserviert nichts. Diese Einstellung gilt nur für Platzhalter. Fertige Zeilen folgen ihren Daten (C130, C148 (1)). |
| `lines` | Zeichenfolge | `auto` | `auto`, `1`, `2` | Zeilenanzahl im Ladeplatzhalter. `auto` folgt früheren Zeilen und verwendet zunächst eine Beschriftungszeile. `1` reserviert eine Zeile und einen zeilenhohen Avatar. `2` reserviert die zusätzliche Textzeile und einen Avatar in Höhe eines Steuerelements. Der Platzhalter beginnt unabhängig von `leading` auf der Höhe der späteren Zeile und hält den Titel an seiner Position. Fertige Zeilen richten sich nach ihren Daten (C130). |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größe wie bei `sf-list-item`. „⋯“ und das Feld zum Umbenennen verwenden dieselbe Stufe. |
| `no-wrap` | Ja/Nein | nein | — | Der vollständige Text steht im `title` der Zeile. Titel und zweite Textzeile sind mit und ohne dieses Attribut einzeilig und enden bei Bedarf mit Auslassungspunkten (C148 (5)). Screenreader lesen den vollständigen Text. Die Einstellung bleibt für bestehende Listen verfügbar. |
| `divided` | Ja/Nein | nein | — | Eingerückte Trennlinie ab dem Text bis unter „⋯“, außer an der letzten Zeile einer Gruppe (`divided` in `sf-list-item`, C148 (4)). Ohne Linien trennen die Überschriften die Gruppen (C40). |
| `time-format` | Zeichenfolge | `none` | `none`, `auto`, `relative`, `exact` | `sf-time` (C40) rendert die Zeit aus dem Datum am Zeilenende ohne eigenen Tooltip und Tabstopp. Bei zweizeiligen Einträgen steht sie auf der Titelzeile über Zähler und Symbol (C148 (2)). Sie verwendet dezente Beschriftungsschrift und den Hauptfarbton für ungelesene Zeilen. `none` blendet die Zeit aus. `auto` zeigt unter einem Tageskopf die Uhrzeit („11:20“) und sonst die automatische Darstellung aus `sf-time`, auch in Schlüssel- und fixierten Gruppen. `relative` zeigt immer relative Zeit. `exact` zeigt unter dem Tageskopf die Uhrzeit und andernfalls Datum und Uhrzeit. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name. Ohne Angabe verwendet die Liste die Standardübersetzung. |
| `heading-level` | ganze Zahl | `3` | 2 bis 6 | Ebene der Gruppenüberschriften. |
| `sticky-headings` | Ja/Nein | nein | — | Gruppenüberschriften bleiben beim Scrollen mit deckendem Hintergrund sichtbar. |
| `rows-window` | Zeichenfolge | `auto` | `auto`, `off` | Bei `auto` bleiben bis zur Grenze von 1.000 Einträgen alle Zeilen und Überschriften gruppierter Listen im Dokument. Ab 100 Zeilen nutzt die Liste `content-visibility`, ohne Suche und Drucken zu verhindern. Ab 1.000 oder `rows-window-from` rendert sie die sichtbaren Einträge sowie zwei Platzhalter für den Rest. Bei `off` bleiben alle Zeilen im Dokument. |
| `rows-window-from` | Zahl | `1000` | — | Positive ganze Zahl, ab der `rows-window="auto"` nur sichtbare Einträge rendert. Standard ist 1.000. |
| `accept-files` | Ja/Nein | nein | — | Akzeptiert auf die Liste gezogene Dateien, etwa für einen Ordner, Chat oder Anhang. Die gemeinsame Ablagefläche zeigt „Loslassen, um in ‚{label}‘ hochzuladen“. Ablegen fordert `attach` an. Standardmäßig ausgeschaltet. |
| `empty-text` | Zeichenfolge | — | — | Titel des leeren Zustands (`sf-empty-state` mit `no-data`). Der Slot `empty` ersetzt ihn vollständig. |
| `items` | Liste von Objekten | `[]` | — | Zeilen in Anwendungsreihenfolge: `{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`. |
| `groups` | Liste | `[]` | — | Bei `group-by="key"` die Gruppen in der Reihenfolge `[{key, text}]`. Ein nicht aufgeführter Schlüssel steht zuletzt und ist selbst die Überschrift. |
| `actions` | Liste | `[]` | — | Zeilenaktionen `[{id, text, icon?, destructive?}]` im gemeinsamen Menü nach „Umbenennen“. `apply` meldet `{action, scope: entry, ids}`. |
| `selection-actions` | Liste | `[]` | — | Bei `selection="many"` Aktionen `[{id, text, icon?, status?, confirm?, undo?}]` in `sf-bulk-actions`. Bis zu drei Schaltflächen sind direkt sichtbar, die übrigen unter „⋯“. Eine gefährliche Aktion steht zuletzt und erfordert Bestätigung. `apply` meldet `{action, scope: selection, ids}`. |
| `chosen` | Liste | `[]` | — | Bei `selection="many"` IDs der ausgewählten Zeilen in Listenreihenfolge. Die Seite kann sie als Liste setzen. Aus der Liste entfernte Zeilen verschwinden aus der Auswahl. `selected` bezeichnet dagegen nur eine offene Zeile. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `setItems(args: object)` | Objekt | Ersetzt die Liste mitsamt der Angabe zu weiteren Seiten und beendet die Seitenanfrage. |
| `appendItems(args: object)` | Objekt | Hängt die nächste Seite an und beendet die Seitenanfrage. |
| `upsert(args: object)` | Objekt | Fügt eine neue Zeile am Anfang ein oder aktualisiert eine Zeile an Ort und Stelle. |
| `detach(args: object\|string)` | Objekt | Entfernt eine Zeile und setzt den Fokus auf eine benachbarte Zeile. |
| `rename(args: object\|string)` | Objekt | Startet das Umbenennen wie F2. |
| `openMenu(args: object\|string)` | Objekt | Öffnet Zeilenaktionen wie „⋯“ oder Umschalt+F10. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: statt des Leerzustands ein Fehler wie bei sf-search (sf-empty-state). `error`: Quelle nicht verfügbar, „Wiederholen“ sendet `retry`; `no-access`: kein Zugriff; `refused`: Satz des Hosts (`text`), nichts zu klicken. Das nächste `set-items` entfernt den Fehler. Die sf.data-Quelle (`data-sf-source`) ruft die Methode selbst auf. |
| `clearSelection()` | Objekt | Hebt alle Auswahlen bei `selection="many"` auf und löst `select` aus. Ohne Auswahl wird `empty` als Ablehnungsgrund gemeldet. |
| `toggleChosen(args: object)` | Objekt | Wählt eine Zeile aus oder ab. `range` markiert wie die Umschalttaste einen Bereich ab der zuletzt aktivierten Zeile. Die Methode verweigert die Aktion ohne `selection="many"` sowie bei unbekannten oder deaktivierten Zeilen. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | Klick oder Eingabe fordert das Öffnen an. Die Anwendung öffnet die Zeile und aktualisiert `selected`. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | Eine Zeilenaktion wurde gewählt (`scope: entry`) oder bei Mehrfachauswahl eine Aktion für die ausgewählten Zeilen (`scope: selection`). |
| `sf-list-rename` | `{ id: any, text: string }` | Eine Zeile wurde an Ort und Stelle umbenannt. Der neue Name erscheint sofort. Das Abbrechen des Ereignisses stellt den vorherigen Namen wieder her. |
| `sf-list-retry` | leeres Objekt | „Wiederholen“ im Fehler (`load-failed error`; Wörterbuch §5, `retry`): Die Komponente zeigt die Ladeanzeige, und der Host wiederholt dieselbe Anfrage (die sf.data-Quelle tut das selbst). Ein Abbrechen des Ereignisses lässt den Fehler stehen. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Dateien wurden auf eine Liste mit `accept-files` gezogen und sollen angehängt werden. `skipped` enthält übersprungene Ordner. Der Upload bleibt der Anwendung überlassen. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | Die Mehrfachauswahl hat sich geändert. Das Ereignis liefert die IDs, die Anzahl der ausgewählten Zeilen und die Gesamtzahl der Zeilen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list>`, Vertrag `smart.list`, Version `1.27.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert nur mit einer über einen Port verbundenen Anwendung und kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Beim Laden des Codes zeigt der Server einen Blockplatzhalter mit `data-sf-skeleton="block"`. Beim Laden der Daten zeigt die Komponente ihren eigenen Platzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Liste gelesen. Die Komponente vergibt den Namen. Tastatur: `Tab`, `↑`, `↓`, Pos1, Ende, Eingabe, F2, Umschalt+F10 und Kontextmenütaste. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## Siehe auch

- [Listeneintrag](/de/smart/content/list-item/) – Zeile, aus der die Liste aufgebaut wird.
- [Feed](/de/smart/content/list-feed/) – Leseliste mit neuestem Eintrag unten.
- [Leerer Zustand](/de/smart/feedback/empty-state/) – Anzeige für eine leere Liste.
- Rezepte: [„Erste Schritte“](/de/recipes/progress/onboarding-checklist/), [„Erste Seitendarstellung“](/de/recipes/progress/first-paint/), [„Leerer Bereich und erste Aktion“](/de/recipes/progress/empty-state/), [„Liste von Datensätzen“](/de/recipes/find/resource-list/), [„Liste der E-Mails und Unterhaltungen“](/de/recipes/find/mail-chat-list/), [„Benachrichtigungsliste“](/de/recipes/notify/notifications/), [„Löschen“](/de/recipes/remove/delete/).
