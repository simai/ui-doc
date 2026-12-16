---
title: "Website-Suche"
description: "Suche per Schaltfläche oder Tastenkürzel öffnen, Treffer nach Gruppen filtern, Vorschauen anzeigen und Schnellaktionen ausführen."
---

# Website-Suche

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

Die Website-Suche öffnen Sie über eine Schaltfläche im Kopfbereich, mit `Strg/Cmd+K` oder mit `/`. Über einem leicht abgedunkelten Hintergrund erscheinen ein großes abgerundetes Suchfeld und eine Ergebniskarte. Auf Smartphones füllt die Suche den Bildschirm. Suchfeld und Zurück-Pfeil stehen oben. Die Website liefert Ergebnisse aus einem statischen JSON-Index, über eine Funktion oder über eine angebundene Suchquelle.

## Beispiel

:::example {id="smart-components/search/overview" label="Suchschaltfläche"}
:::

## Markup

Setzen Sie den Auslöser in `<sf-search>` und stellen Sie über `index` oder `provider` die Ergebnisse bereit:

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Suchen" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Kindelemente ohne `slot` dienen als Auslöser (Slot `trigger`). Die Seite rendert die Schaltfläche selbst. So sieht der Kopfbereich vor und nach dem Laden der Komponente gleich aus.
- Für Schaltflächen an anderer Stelle setzen Sie `for` auf die ID der Schaltfläche oder auf mehrere durch Leerzeichen getrennte IDs.
- `index` gibt die URL des statischen Index an. `provider` ist eine Funktion, die Suchanfragen beantwortet (siehe [Daten](#daten)).

Ein Auslöser außerhalb der Komponente:

```html
<sf-button-icon id="search-button" icon="search" aria-label="Suchen"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Varianten

### Schaltfläche in Feldoptik

Eine [Schaltfläche](/de/smart/actions/buttons/) mit dem Farbschema `on-surface-variant`, Text am Anfang (`text-position="start"`) und Tastenkürzel am Ende (`shortcut="mod+k"`) sieht wie ein Suchfeld aus.

:::example {id="smart-components/search/field" label="Suchschaltfläche in Feldoptik"}
:::

### Symbol auf schmalen Bildschirmen

Eine Symbolschaltfläche spart Platz in der mobilen Kopfzeile. Mit `keys="false"` blenden Sie Tastaturhinweise in der Fußzeile aus, mit `popular="false"` beliebte Suchanfragen.

:::example {id="smart-components/search/icon" label="Suchsymbol"}
:::

### Nur Ergebnisse

Standardmäßig sind alle Dialogbereiche aktiv. Auf einer kleinen Website können Sie einzelne ausschalten. Das Beispiel blendet Gruppenfilter (`scopes`), letzte Suchanfragen (`recent`), Schnellaktionen (`actions`) und Ergebnispfade (`path`) aus.

:::example {id="smart-components/search/quiet" label="Dialog nur mit Ergebnissen"}
:::

### Angebundene Suchquelle

Eine angebundene Quelle gibt selbst an, welche Funktionen sie unterstützt. Im Beispiel liefert sie einen Korrekturvorschlag („Meinten Sie …?“) und eine Vorschau. Deren Anzeige hängt von der Breite der Beispielansicht ab. Ändern Sie die Breite mit der Ansichtssteuerung. Die Anbindung ist unter [Eigene Suchquelle](#eigene-suchquelle) beschrieben.

:::example {id="smart-components/search/host" label="Angebundene Suchquelle"}
:::

## Verhalten

### Aufbau des Dialogs

Der Dialog bildet eine abgerundete Fläche mit Schatten über dem gemeinsamen Hintergrund. Oben steht ein rahmenloses Feld mit Trennlinie, darunter folgen Filter und Ergebniszeilen. Tastaturhinweise erscheinen nach dem ersten Druck auf eine Pfeiltaste. Jede Zeile enthält ein 20 px großes Symbol oder bei Personen einen [Avatar](/de/smart/content/avatars/) der Größe 1/2. Typ und Zeit stehen am Ende. Treffer werden in der Textfarbe der Zeile fett und ohne Hintergrund hervorgehoben.

Ein leeres Feld zeigt letzte Suchanfragen, Schaltflächen für beliebte Suchbegriffe und Schnellaktionen. Nach der Eingabe erscheinen Filter und nach Gruppen geordnete Ergebnisse.

| Einstellung | Bereich |
|:---|:---|
| `scopes` | Filter „Alle“ sowie ein Filter mit Trefferzahl je Gruppe. |
| `recent` | Letzte Suchanfragen mit je einer Entfernen-Schaltfläche und einer Aktion zum Leeren. |
| `popular` | Beliebte Suchanfragen bei leerem Feld oder ohne Treffer. |
| `actions` | Befehlsergebnisse mit Tastenkürzeln. |
| `path` | Pfad unter dem Titel des Ergebnisses. |
| `keys` | Hinweise in der Fußzeile: ↑↓ auswählen, ↵ öffnen, Escape leeren oder schließen. |

Während einer Anfrage bleiben die bisherigen Treffer mit geringerem Kontrast sichtbar. Nach einer Sekunde erscheint darüber „Suche läuft …“ mit einem Ladeindikator. Eine schnelle Antwort ersetzt die Treffer sofort. Ohne Treffer zeigt der Dialog „Keine Ergebnisse für ‚…‘“ und beliebte Suchbegriffe. Bei nicht erreichbarer Quelle erscheinen eine Fehlermeldung und die Aktion „Erneut versuchen“. Verweigert die Quelle den Zugriff, erscheint der entsprechende Hinweis.

Öffnen Sie die Suche im Beispiel und geben Sie ein Wort ein: „медленно“ antwortet nach drei Sekunden, „пусто“ findet nichts, „ошибка“ zeigt eine nicht verfügbare Quelle mit „Wiederholen“, „закрыто“ den Zustand „kein Zugriff“. Das Protokoll zeigt jeden Zugriff auf die Quelle und seine Antwort.

:::example {id="smart-components/search/states" label="Warten, leere Antwort und Fehler" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Unter 60 rem, etwa auf einem Smartphone oder in einem schmalen Container, füllt der Dialog die Ansicht. Am Anfang des Suchfelds erscheint die Zurück-Schaltfläche.

### Daten

Geben Sie mit `index` die URL einer JSON-Datei an. Die eingebaute Quelle liest sie einmal. Ein Treffer muss jedes Wort der Suchanfrage in Titel, Pfad oder Text enthalten, unabhängig von Groß- und Kleinschreibung. Zuerst kommen Titel, die mit der Anfrage beginnen, dann Titel, die sie enthalten, und zuletzt weitere Treffer.

```json
{
  "groups": [
    {"id": "pages", "label": "Seiten"},
    {"id": "components", "label": "Komponenten"},
    {"id": "actions", "label": "Aktionen"}
  ],
  "popular": ["Tabelle", "Farbschema", "Schaltfläche"],
  "items": [
    {"group": "pages", "title": "Tabelle mit Rahmen", "path": "Hilfsklassen › Tabellen", "href": "/utilities/table/", "icon": "table", "text": "Rahmen scrollen"},
    {"group": "components", "title": "sf-button", "path": "Smart-Komponente", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "Farbschema wechseln", "path": "Befehl", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

Der Index darf auch direkt ein Array von Datensätzen sein. Die Komponente behandelt `url` wie `href`. Bei einem mehrteiligen `path` verbindet sie die Teile mit ›.

Alternativ weisen Sie der Eigenschaft `provider` eine Funktion zu, die Suchanfragen gewöhnlich asynchron beantwortet. Die Beispiele dieser Seite verwenden diese Variante.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- Beim Öffnen erhält die Funktion eine leere Anfrage. Liefern Sie Schnellaktionen (Datensätze mit `action`) und Vorschläge unter `popular`.
- Nach der letzten Eingabe wartet die Komponente 120 ms bis zum Aufruf. Den vorherigen Aufruf bricht sie über `signal` ab.
- `scope` bezeichnet den ausgewählten Filter und dient der Quelle als Hinweis. Geben Sie alle Gruppen zurück, damit die Trefferzahlen stimmen. Die Komponente filtert lokal.
- Ein Datensatz enthält `id`, `group`, `title`, `path`, `href` oder `action`, `icon` (Name aus Material Symbols), `shortcut` (Tastenkürzel einer Aktion) und `text` (vom statischen Index durchsuchbar, im Dialog ausgeblendet).

### Suche aus einer Datenquelle

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

Mit dem Attribut `data-sf-source` fragt die Suche selbst eine Quelle auf dem Server ab, wenn die Seite keinen eigenen Port angebunden hat: Wörter gehen als Suchanfrage, Einträge werden nach den Rollen der Quelle zu Ergebnissen, `data-sf-scope-field` benennt das Feld der Filtergruppen (wenn die Quelle `aggregate` beherrscht) und `data-sf-more` die Adresse der Seite mit allen Ergebnissen. Letzte Suchanfragen speichert die Quelle in den persönlichen Einstellungen, wenn sie `settings` beherrscht. Häufige Anfragen, Tippfehlerkorrektur, Vorschau und Befehle gibt es bei einer solchen Suche nicht. Mehr dazu unter [Suche aus einer Quelle](/de/guide/smart-components/data/#suche-aus-einer-quelle).

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Eigene Suchquelle

Suchanfragen laufen über `simai.search-port` 1.0.0. Sowohl `index` als auch `provider` sind eingebaute Quellen für diese Schnittstelle. Binden Sie eine serverseitige Suche mit `connectPort` an. Die angebundene Quelle hat Vorrang vor beiden eingebauten Varianten.

Siehe das [Beispiel mit angebundener Suchquelle](#angebundene-suchquelle).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` gibt ein Objekt der Form `{answer, reason?, text?, data?, sequence?}` zurück. `answer` enthält `applied`, `refused` oder `unavailable`. Lesevorgänge (`query.change`, `result.preview`) liefern die Folgenummer `sequence`. Veraltete Antworten verwirft die Komponente. Jede Anfrage erscheint zusammen mit ihrer Antwort in einem Ereignis `sf-search-intent`.

| Anforderung | Auslöser | Erforderliche Funktion |
| --- | --- | --- |
| `query.change` | Eingabe, Filterwechsel, Auswahl einer Anfrage oder Korrektur, Öffnen mit leerem Suchfeld | Keine |
| `result.open` | Auswahl einer Seite. Bei Ablehnung bleibt der Dialog offen und zeigt den Grund. | Keine |
| `action.run` | Auswahl eines Befehls | `actions` |
| `recent.forget`, `recent.clear` | Einen Suchbegriff oder den gesamten Verlauf entfernen | `recent` |
| `result.preview` | Auswahl einer Zeile, wenn genügend Platz für den Vorschaubereich vorhanden ist | `preview` |

Die Quelle meldet ihre unterstützten Funktionen. Die Seiteneinstellungen bestimmen die gewünschte Darstellung. Ein Bereich erscheint, wenn die Quelle die Funktion unterstützt und die Seite sie eingeschaltet hat.

Für Vorschau und Rechtschreibvorschläge gibt es keine Seiteneinstellungen. Die Quelle aktiviert sie mit `preview` und `spelling`. Die Vorschau verbreitert den Dialog und setzt ein mindestens 60 rem breites Browserfenster voraus. Eine vorgeschlagene Korrektur startet erst nach Auswahl eine neue Suche. Bis dahin bleibt die ursprüngliche Anfrage erhalten.

| Quelle | Unterstützte Funktionen | Speicherort des Verlaufs |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | Persönliche Einstellungen |
| `provider` | `scopes`, `recent`, `popular`, `actions` | Persönliche Einstellungen |
| Keine Quelle | Keine. Suchfeld, Ergebnisbereich und Tastatursteuerung bleiben verfügbar. | Keiner |
| Angebundene Quelle | Von der Quelle deklariert | Verwaltet die Quelle. Die Komponente ignoriert `recent-key`. |

### Ergebnis auswählen

Öffnen Sie das markierte Ergebnis mit Eingabe oder klicken Sie direkt auf einen Treffer. Der Dialog schließt, trägt die Anfrage in den Verlauf ein und sendet `sf-search-navigate` mit `{id, href, action, query, group}`. Wird das Ereignis nicht abgebrochen, folgt der Browser `href`. Bei einem Befehl enthält der Treffer `action` ohne `href`, und die Seite führt die Aktion aus. Die Beispiele unterbinden die Navigation und zeigen die Auswahl unter dem Auslöser an.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Tastenkürzel

`shortcut` enthält durch Leerzeichen getrennte Tastenkürzel. `mod` steht auf dem Mac für die Befehlstaste, sonst für Strg. Beide Modifikatoren werden akzeptiert. Eine einzelne druckbare Taste wie `/` wirkt nur außerhalb eines Textfelds. Standard ist `mod+k /`. Ein leerer Wert deaktiviert die Kürzel. Verwenden Sie für mehrere Suchkomponenten auf derselben Seite unterschiedliche Kürzel. In den Beispielen sind sie ausgeschaltet, damit die Suche der Dokumentation erreichbar bleibt.

### Letzte Suchanfragen

Beim Öffnen eines Treffers kommt die Suchanfrage in den Verlauf. Eingebaute Quellen speichern ihn über `SF.Preferences` unter `sf-search/<recent-key>` in den persönlichen Einstellungen. Standard für `recent-key` ist `site`. Im Browser ergibt das den `localStorage`-Schlüssel `sf-pref:sf-search/site`. Verwaltet ein Server die Einstellungen, speichert er auch den Verlauf. Geben Sie jeder Suche einen eigenen Schlüssel. Bei leerem Schlüssel oder gesperrtem Browserspeicher bleibt der Verlauf auf die aktuelle Seite beschränkt.

### Dialog und Ebenenstapel

Die Suche nutzt den Ebenenstapel von SIMAI Framework wie ein [modaler Dialog](/de/smart/overlays/modal/) oder eine [Schublade](/de/smart/overlays/drawer/). Nur die oberste Ebene verarbeitet Escape und Tab. Die Seite lässt sich bei geöffneter Suche nicht scrollen. Innerhalb von `[data-sf-overlay-container]` bleibt der Dialog auf den Container beschränkt. Die übrige Seite lässt sich weiter bedienen. Die Beispiele verwenden einen Container.

Mit `open()`, `close({reason})` und `toggle()` steuern Sie den Dialog per Code. `sf-search-open` und `sf-search-close` sind abbrechbar. `sf-search-opened` und `sf-search-closed` melden den Abschluss. Beim Schließen nennt `detail.reason` einen Grund wie `close`, `escape`, `outside` oder `api`.

### Darstellung

| Variable | Wirkung |
|:---|:---|
| `--sf-search-inline-size` | Dialogbreite (36 rem, mit Vorschau 48 rem). |
| `--sf-search-inset-block-start` | Abstand zum oberen Fensterrand (4 rem). |
| `--sf-search-background-color` | Dialogfläche. |
| `--sf-search-scrim-color` | Farbe des Hintergrunds hinter dem Dialog. Standard ist der gemeinsame Dialoghintergrund. |
| `--sf-search-mark-color` | Hinterlegung der Trefferstellen. Standardmäßig bleiben sie ohne Füllung und erscheinen fett. |
| `--sf-search-radius` | Eckenradius des Dialogs. |
| `--sf-search-list-max-block-size` | Maximale Höhe der Ergebnisliste. |

SIMAI-Websites verwenden die Standardwerte des Frameworks. Diese Variablen dienen dessen Farbschemata und Bereichen.

## Barrierefreiheit

- Die geöffnete Suche ist ein modaler Dialog mit dem zugänglichen Namen aus `label`. Standard ist „Website-Suche“.
- Das Feld ist eine `combobox`. Pfeiltasten ändern den ausgewählten Treffer. Der Fokus bleibt im Feld. Die Treffer bilden eine `listbox` mit Optionen unter Gruppenüberschriften. Eine höfliche Live-Region kündigt die Trefferzahl an.
- Der Auslöser erhält `aria-haspopup="dialog"`, `aria-expanded`, `aria-keyshortcuts` und bei geöffnetem Dialog `aria-controls`.
- Die Schaltfläche zum Leeren wirkt wie Escape: Sie leert eine Eingabe und behält den Fokus oder schließt den Dialog bei leerem Feld. Auch ein Klick auf den Hintergrund schließt den Dialog.

| Taste | Verhalten |
|:---|:---|
| `Command/Control+K`, `/` | Öffnet den Dialog oder markiert bei bereits geöffnetem Dialog den Feldinhalt. |
| `↓` `↑` | Verschiebt die Auswahl. |
| `Enter` | Öffnet den markierten Treffer oder übernimmt einen gewählten Suchbegriff aus dem Verlauf. |
| `Escape` | Leert das Feld oder schließt den leeren Dialog und stellt den Fokus wieder her. |
| `Tab` | Wechselt zwischen den Schaltflächen im Dialog. |

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `index` | Zeichenfolge | leer | — | URL des statischen JSON-Index (Array von Datensätzen oder `{groups, items, popular}`). Die eingebaute Quelle liest ihn einmal, sucht unabhängig von Groß- und Kleinschreibung und deklariert `scopes`, `recent`, `popular`, `actions`. Ein Provider oder eine angebundene Quelle hat Vorrang. |
| `for` | Zeichenfolge | leer | — | Durch Leerzeichen getrennte IDs externer Auslöser. Alternativ verwenden Sie den Slot `trigger`. |
| `shortcut` | Zeichenfolge | `mod+k /` | — | Durch Leerzeichen getrennte Kürzel. `mod` akzeptiert die Befehlstaste oder Strg. Eine einzelne druckbare Taste wie `/` gilt außerhalb von Textfeldern. Leer sind die Kürzel ausgeschaltet. |
| `label` | Zeichenfolge | — | — | Zugänglicher Dialogname. Standard ist „Website-Suche“ in der Seitensprache. |
| `placeholder` | Zeichenfolge | — | — | Platzhalter im Suchfeld. Standard ist „Website durchsuchen“ in der Seitensprache. |
| `scopes` | boolesch | ja | — | Zeigt eine `sf-tag-group` mit Einzelauswahl und den Filtern „Alle“ sowie je einer Gruppe mit Trefferzahl. Ein Tabstopp, Bedienung mit Links und Rechts, Häkchen bei Auswahl. Erfordert `scopes`. |
| `recent` | boolesch | ja | — | Zeigt bei leerem Feld bis zu fünf letzte Suchanfragen und drei zuletzt geöffnete Seiten mit Entfernen-Schaltflächen. Leeren entfernt beide Listen (`recent.forget`, `recent.clear`). Erfordert `recent`. |
| `recent-key` | Zeichenfolge | `site` | — | Schlüssel für den Verlauf eingebauter Quellen in den persönlichen Einstellungen (`sf-search/<recent-key>`, im `localStorage` unter `sf-pref:sf-search/<recent-key>`). Pro Suche einen eigenen Schlüssel verwenden. Ein leerer Wert beschränkt den Verlauf auf die aktuelle Seite. Angebundene Quellen verwalten ihren Verlauf selbst. |
| `popular` | boolesch | ja | — | Zeigt unter `popular` gelieferte Vorschläge als Schaltflächen bei leerem Feld oder ohne Treffer. Erfordert `popular`. |
| `actions` | boolesch | ja | — | Zeigt Ergebnisse des Typs `action` mit Tastenkürzeln. Erfordert `actions`. |
| `path` | boolesch | ja | — | Zeigt den gelieferten Pfad unter dem Ergebnistitel. Keine besondere Quellfunktion erforderlich. |
| `keys` | boolesch | ja | — | Nach dem ersten Druck auf ↑ oder ↓ erscheinen bis zu drei Hinweise für Auswahl, Eingabe und Escape. In schmalen Ansichten entfällt der dritte, auf Touchscreens entfallen alle. Keine besondere Quellfunktion erforderlich. |
| `provider` | Objekt | `null` | — | Nur als Eigenschaft. Die asynchrone Funktion `(query, {scope, signal})` liefert `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`. Leere Anfragen liefern Schnellaktionen und Vorschläge. Der integrierte Adapter für `simai.search-port` unterstützt `scopes`, `recent`, `popular`, `actions`. Eine über `connect-port` angebundene Quelle hat Vorrang. |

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
| `open()` | Objekt | Öffnet den Dialog mit leerem Feld, sofern die Seite `sf-search-open` nicht abbricht. |
| `close(args: object)` | Objekt | Schließt den offenen Dialog, sofern die Seite `sf-search-close` nicht abbricht. |
| `toggle()` | Objekt | Öffnet den geschlossenen oder schließt den offenen Dialog. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-search-open` | Leeres Objekt | Abbrechbare Aufforderung zum Öffnen. |
| `sf-search-opened` | Leeres Objekt | Der Dialog wurde geöffnet und das Suchfeld hat den Fokus. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Der Dialog wird geschlossen. Grund: Schließen- oder Zurück-Schaltfläche (`close`), Escape bei leerem Feld (`escape`), Klick auf den Hintergrund (`outside`), API-Aufruf oder Ergebnisauswahl (`api`). |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Der Dialog wurde geschlossen, mit Angabe des Grundes. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | Ein Ergebnis wurde per Eingabe oder Klick gewählt. Der Dialog ist geschlossen und die Anfrage gespeichert. Brechen Sie das Ereignis ab, wenn die Anwendung selbst navigieren oder eine Aktion ausführen soll. Sonst folgt der Browser `href`. Aktionen enthalten `action` ohne `href`. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | Meldet jede Anfrage und Antwort von `simai.search-port`, einschließlich `applied`, `refused`, `unavailable` und vom Dialog bereitgestellter Antworten. Beobachter können den Austausch verfolgen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-search>`, Vertrag `smart.search`, Version `1.14.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Der Dialog setzt seinen zugänglichen Namen selbst. Strg/Cmd+K oder / außerhalb eines Textfeldes öffnet ihn. Pfeiltasten wählen einen Treffer, Eingabe öffnet ihn. Escape leert das Feld oder schließt den leeren Dialog und stellt den Fokus wieder her. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## Siehe auch

- [Website-Kopfzeile](/de/smart/composite/site-header/) mit Suchauslöser im Slot `tools`.
- [Schaltflächen](/de/smart/actions/buttons/) für einen Auslöser mit angezeigtem Tastenkürzel.
- Rezept: [Website-Kopfzeile](/de/recipes/navigate/site-header/).
