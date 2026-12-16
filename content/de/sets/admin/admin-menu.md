---
title: "Administrationsmenü"
description: "Navigationsleiste und Bereichsspalte mit Suche, Favoriten, Benachrichtigungen und Profil über die Navigationsschnittstelle der Anwendung."
---

# Administrationsmenü

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

Das Administrationsmenü bietet eine Bereichsleiste und eine Spalte für den geöffneten Bereich. Es umfasst Suche, Favoriten, Benachrichtigungen und Profil. Die Anwendung entscheidet, welche Inhalte und Aktionen verfügbar sind. Das Menü fordert die Informationen an und zeigt sie an. Verwenden Sie es in Administrationsoberflächen und anderen Anwendungen mit Seitennavigation. Die [Seitenkopfleiste](/de/smart/composite/page-header/) zeigt den Titel, die Anzahl der Datensätze und die Seitenaktionen.

**Komponente aus dem Paket `admin`.** Sie gehört zum Komponentenpaket
[`admin`](/de/sets/admin/) aus dem Repository `simai/ui-admin` und steht
unter der [Pro-Lizenz](/de/sets/licence/). Die vollständige
Paketdokumentation zu Administrationsrahmen, Benachrichtigungen und
Menü steht auf [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/).

## Beispiel

Wählen Sie einen Bereich in der Leiste. Öffnen Sie die Suche über das
Lupensymbol oder mit `Cmd+K` bzw. `Ctrl+K`, markieren Sie eine Zeile
als Favorit, wechseln Sie den Server oben über das quadratische
Bedienelement und öffnen Sie unten das Profil. Das Protokoll unter
dem Beispiel zeigt die Anfragen des Menüs an die Anwendung.

:::example {id="smart-components/admin-menu/overview" label="Menü mit Navigationsschnittstelle" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

Die Beispielanwendung antwortet mit Daten im Seitenspeicher. Eine
produktive Anwendung ruft die Antworten vom Server ab.

## Verwendung

### Paket einbinden

Das Element wird geladen, wenn die Seite `admin` am Kernskript angibt:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Für eine feste Version hängen Sie sie an den Namen:
`data-sf-sets="admin@1.2.2"`. Einen eigenen Speicherort geben Sie in
`SF_BOOT_CONFIG.packages.admin` vor dem Kernskript an. Siehe
[Ein Komponentenpaket einbinden](/de/sets/connect/).

### Navigationsschnittstelle

Die Schnittstelle ist ein Objekt mit `port`, `version`, `capabilities`
und einer Methode `raise(intent, payload)`, die die Antwort der Anwendung
liefert. Das Menü unterstützt `simai.admin-navigation-port` in den
Versionen `1.0.0` bis `1.2.0`. Übergeben Sie sie mit `connectPort(port)`.
Andere Schnittstellen werden abgelehnt. Bis eine Schnittstelle verbunden
ist, zeigt das Menü einen Navigationsplatzhalter.

`capabilities` zählt die Funktionen der Anwendung auf. Das Menü zeigt
nur die Bedienelemente für unterstützte Funktionen.

| Funktion | Bedienelemente | Anfragen |
|:---|:---|:---|
| — | Menü und Navigation über Zeilen | `navigation.load`, `item.open` |
| `site-switch` | Website-Auswahl, wenn mehrere Websites verfügbar sind | `site.switch`, `sites.search` |
| `search` | Suchdialog [`sf-search`](/de/smart/composite/search/) über `Cmd+K` oder `Ctrl+K`. Sucht Bereiche, Datensätze und Befehle. Gruppen der Anwendung dienen als Filter. Zeigt letzte Abfragen und Tastenkürzel über [`sf-kbd`](/de/components/content/kbd/). | `search.query`, `search.choose` |
| `favourites` | Stern an den Zeilen und Favoritenbereich | `favourite.toggle` |
| `menu-profiles` | Menüprofile und Einstellmodus | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | Glocke mit Anzahl ungelesener Benachrichtigungen | `notifications.load`, `notifications.read` |
| `preferences` | Persönliches Design und Sprache. Das Design erscheint als Zeile der [`sf-settings`](/de/smart/navigation/settings/) im Profilmenü. | `preference.theme`, `preference.language` |
| `sign-out` | Abmelden im Profilmenü | `session.sign-out` |

Eine Antwort ist ein Objekt mit `answer`: `applied`, `refused` oder
`unavailable`. Eine Ausnahme in `raise` behandelt das Menü wie
`unavailable`. Die Antwort `applied` auf `navigation.load` enthält
das vollständige Menü: `revision`, `current`, `items`, `favourites`,
`profiles`, `rights` und `person`. Für ein geöffnetes Objekt liefert
sie außerdem dessen Menü in `context`. Eine Zeile in `items` hat
`{key, kind, level, label, icon, href, children}`. Die möglichen Werte
für `kind` sind `root`, `section`, `page`, `divider`, `heading` und
`link`. `level="install"` kennzeichnet gemeinsame Zeilen aller Websites.
Zeilenzähler nennen nur ungelesene oder ausstehende Einträge. Die Anzahl
der Datensätze steht in der [Seitenkopfleiste](/de/smart/composite/page-header/).

Bei der Auswahl einer Menüzeile sendet das Menü `item.open`. Nach
`applied` meldet es `sf-admin-menu-navigate` mit `{key, href}`. Die
Anwendung kann darauf mit ihrem eigenen Router navigieren. Wenn die
Seite etwa wegen ungespeicherter Änderungen geöffnet bleiben muss, bricht
sie das Ereignis per `preventDefault` ab. Aktuelle Zeile, Bildschirm
und Fokus bleiben erhalten. Jede Anfrage hat außerdem ein Ereignis nach
ihrem Verb, beispielsweise `sf-admin-menu-open`, `-toggle`, `-save`
oder `-query`. Die Seite kann so die Aktion beobachten. Die Antwort
kommt ausschließlich von der Schnittstelle.

Ändern sich Favoriten oder Bereiche außerhalb des Menüs, etwa über einen
Stern in der Seitenkopfleiste, rufen Sie `refresh()` auf. Daraufhin
fragt das Menü erneut `navigation.load` ab.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Objektmenü

Für ein geöffnetes Objekt wie einen Server oder eine Website liefert
die Anwendung ein Menü im Feld `context`. Es erscheint in der zweiten
Spalte anstelle des Bereichsmenüs.

:::example {id="smart-components/admin-menu/object" label="Menü des geöffneten Servers"}
:::

### Erste Antwort in der Seite

Der Server kann die erste Antwort auf `navigation.load` in den
eingebetteten Einstellungen `data-sf-settings` als `first-answer`
ausgeben. Das Menü zeigt die Bereiche sofort ohne Ladeplatzhalter.
Die Schnittstelle kann anschließend antworten. Das Beispiel läuft
ohne verbundene Schnittstelle.

:::example {id="smart-components/admin-menu/first-answer" label="Menü aus der ersten Antwort"}
:::

Vor der Antwort belegt der Platzhalter auf einem breiten Bildschirm
so viele Spalten wie in `expected-columns` angegeben. `1` gilt
für Seiten ohne geöffneten Bereich, `2` für Seiten mit geöffnetem
Bereich. Die passende Einstellung vermeidet einen Breitenwechsel.

### Bereichsspalte

Die Bereichsspalte lässt sich ein- und ausblenden, auch per `Ctrl/Cmd+B`.
Die Einstellung wird in der
[persönlichen Ansicht](/de/guide/smart-components/view-preferences/)
unter `sf-admin-menu/main` gespeichert. Die Seite kann `showColumn()`,
`hideColumn()` und `toggleColumn()` aufrufen.
`sf-admin-menu-column-change` mit `{open}` meldet, ob die Spalte
geöffnet oder geschlossen wurde.

Auf schmalen Bildschirmen ist das Menü eingeklappt, bis die Seite
`open` setzt. Dafür kann die Seite eine eigene Schaltfläche anbieten.

## Barrierefreiheit

- Das Menü ist ein Bereich mit der Rolle `navigation`. Geben Sie ihm über `aria-label` einen Namen in der Seitensprache, etwa „Administrationsbereiche“. Der Standardwert ist englisch.
- Links und Schaltflächen folgen der üblichen `Tab`-Reihenfolge. `Enter` und `Space` öffnen Zeilen oder Bereiche.
- Kontextmenüs fokussieren beim Öffnen den ersten verfügbaren Eintrag. `Escape` führt zur auslösenden Schaltfläche zurück.
- `Cmd+K` oder `Ctrl+K` (`search-shortcut`) öffnet die Suche über der Seite. `Escape` schließt nacheinander Suche, Website-Auswahl und Profilmenü.
- „Fertig“, `Escape` und „Einstellungen beenden“ schließen den Einstellmodus und geben den Fokus an seine Schaltfläche zurück.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente in
`admin-5e9efe2d552a` für Framework `ui-22467e65a6a9`. Er wird mit der
Paketausgabe aktualisiert. Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-admin-menu>` |
| Zweck | Navigation der Administration über die Schnittstelle der Anwendung: Symbolleiste, Bereichsspalte, Suche, Favoriten, Benachrichtigungen und Einstellmodus. |
| Vertrag | `smart.admin-menu`, Version `1.18.0` |
| Paket | `admin` (`SF_BOOT_CONFIG.packages.admin`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Platzhalter vor dem Laden | Der Server setzt `data-sf-skeleton="menu"`. Beim Laden der Daten rendert die Komponente keinen eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `search-shortcut` — `string`, Standard `mod+k`. Tastenkürzel zum Öffnen der Suche an beliebiger Stelle der Seite. Leer deaktiviert das Tastenkürzel.
- `current` — `string`, standardmäßig leer. Schlüssel der Zeile, zu der die Seite gehört. Ist er leer, wird die Zeile aus der aktuellen Adresse ermittelt.
- `expected-columns` — `integer`, Standard `2`, Werte von 1 bis 2. Anzahl der Spalten des Platzhalters auf breiten Bildschirmen, bis die Anwendung antwortet. `1` ohne geöffneten Bereich (etwa auf dem Dashboard), `2` bei geöffnetem Bereich. Eine passende Einstellung verhindert, dass sich die Breite nach der Antwort ändert. Sie legt keine Obergrenze fest.
- `open` — `boolean`, Standard `false`. Die Seite setzt den Wert, wenn sie das Menü mit einer eigenen Schaltfläche öffnet. Auf dem Telefon bleibt das Menü bei `false` verborgen (`data-open`). Ohne Wert zeigt das Menü außerhalb von `sf-admin-shell` eine eigene Schaltfläche „Menü“ und ein ausfahrendes Panel. Innerhalb von `sf-admin-shell` öffnet die Schaltfläche in der oberen Leiste das Menü.
- `first-level` — `string`, Standard `overlay`. Werte: `expanded`, `overlay`, `rail`. Auf dem Desktop zeigt `overlay` eine Symbolleiste. Bleibt der Zeiger 300 ms darüber oder wechselt der Fokus in die Leiste, klappt die erste Ebene über dem Inhalt aus. Sie schließt sich 150 ms, nachdem der Zeiger sie verlassen hat. `expanded` zeigt Namen und Symbole im Layoutfluss. `rail` zeigt nur Symbole, mit Namen und Zähler im Tooltip. Die Einstellung „Menüansicht“ im Profil hat Vorrang und wird pro Benutzer in `SF.Preferences` unter `sf-admin-menu/main` als `firstLevel` gespeichert. Mit `adapt="auto"` erscheint `expanded` auf Tablets als `overlay` (R10). Auf Telefonen öffnet sich immer ein ausfahrendes Panel (R11). Bei Touch-Eingabe verhält sich `overlay` wie `rail` (R14). Der aufgelöste Wert erscheint in `data-first-level` (`expanded`, `overlay`, `rail` oder `drawer`) und `data-resolved`.
- `panels` — `string`, Standard `two`. Werte: `one`, `two`. `two` zeigt die erste Ebene neben der Bereichsspalte. `one` zeigt beide Ebenen in einem Panel. `branches` legt fest, wie sich die Haupteinträge öffnen. Die Schaltfläche zum Ausblenden der Spalte wird zur Stecknadel, die zwischen ausgeklapptem und eingeklapptem Panel wechselt. Die Benutzereinstellung wird in `sf-admin-menu/main` als `collapsed` gespeichert. Der Wert erscheint in `data-panels`.
- `branches` — `string`, Standard `inline`. Werte: `inline`, `flyout`, `drill`. Gilt für ein einzelnes Panel. `inline` öffnet Haupteinträge an Ort und Stelle. `flyout` öffnet ein Panel neben dem Eintrag, wenn das Menü eine Symbolleiste zeigt (R7). `expanded` und `overlay` öffnen den Eintrag an Ort und Stelle (R8). `drill` wechselt in den Haupteintrag und bietet eine Zeile „Zurück“. Auf Telefonen wechselt `flyout` zu `drill` (R12). Bei zwei Panels hat das Attribut keine Wirkung. Der Wert erscheint in `data-branches`.
- `side` — `string`, Standard `start`. Werte: `start`, `end`. Gibt die logische Seitenkante des Menüs an und wird bei Leserichtung von rechts nach links gespiegelt. Überlagerungen und aufklappende Panels öffnen sich von dieser Kante in die Seite hinein. Das Panel auf dem Telefon fährt von dieser Kante ein. Mit `side="end"` setzt `sf-admin-shell` das Menü ans Ende der Zeile. Der Wert erscheint in `data-side`.
- `adapt` — `string`, Standard `auto`. Werte: `auto`, `none`. Mit `auto` zeigt das Menü auf Tablets von 44rem bis 72rem `expanded` als `overlay` an, damit dem Inhalt mehr Platz bleibt (R10). Mit `none` bleibt die gewählte Ansicht bis zur Telefonbreite erhalten. Beide Modi verwenden auf Telefonen ein ausfahrendes Panel.
- `aria-label` — `string`, Standard `Admin menu`, mindestens ein Zeichen.
- `first-answer` — `object`. Erste Antwort der Anwendung auf `navigation.load` als JSON in `data-sf-settings`. Das Menü zeigt sie sofort ohne Platzhalter. Die Schnittstelle kann anschließend antworten.

### Eigenschaften im Layoutdokument

Der Knoten `smart.admin-menu` in einem
[Layoutdokument](/de/guide/layouts/building/smart-component/)
(`simai.composition.document.v1`) akzeptiert:

- Eigenschaften: `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `first-level`, `panels`, `branches`, `side`, `adapt` und `aria-label`.

Werte und Typen entsprechen den gleichnamigen Attributen. Schreiben Sie
Zeichenfolgen als Zeichenfolgen, etwa `"size": "1"`. Eine Zahl wie `1`
wird mit `schema_enum` oder `schema_type` abgelehnt. Boolesche Werte
sind `true` und `false`.

### Methoden

- `refresh()` — gibt `object` zurück. Liest das Menü erneut aus der Anwendung, etwa nach einer Änderung über den Stern in der Seitenkopfleiste. Vor dem Verbinden der Schnittstelle bleibt der Aufruf ohne Wirkung.
- `toggle(args: object)` — gibt `object` zurück. Fügt eine Zeile zu den Favoriten hinzu oder entfernt sie (`favourite.toggle`). Ohne Schnittstelle wird die Aktion abgelehnt.
- `showColumn()` — gibt `object` zurück. Blendet die Spalte mit dem Objektmenü oder dem Bereich der Seite wieder ein. Ohne Inhalt öffnet sich keine Spalte. Geeignet für eine Schaltfläche „Spalte anzeigen“.
- `hideColumn()` — gibt `object` zurück. Blendet die Bereichsspalte aus. Die Symbolleiste bleibt sichtbar und die Spalte gibt ihren Platz frei.
- `toggleColumn()` — gibt `object` zurück. Schaltet die Bereichsspalte wie `Ctrl/Cmd+B` um.
- `setHostPort(host: object)` — gibt `object` zurück. Verbindet die Anwendung über `simai.admin-navigation-port`. Anschließend rendert das Menü die Navigation aus der Antwort.
- `connectPort(port: object)` — gibt `object` zurück. Basisaktion `connect-port {port}` von SIMAI Framework. Übergibt die Navigationsschnittstelle, die als `sfPort` gespeichert wird. Bei einer fremden Schnittstelle folgt `refused other-port`, bei einer nicht unterstützten Version `port-unsupported`. `setHostPort` verhält sich gleich.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-admin-menu-query` — `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Anfrage mit `kind` gleich `site` oder `search`.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. Zurücksetzen einer Ansicht, `kind: view`.
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. Die Anwendung hat `item.open` angenommen. Die Seite kann über ihren Router zur Zielzeile navigieren. Ist die Seite wegen ungespeicherter Änderungen noch nicht bereit, ruft sie `preventDefault` auf. Zeile, Bildschirm und Fokus bleiben erhalten, die Objektschnittstelle öffnet den Link nicht. Später kann die Seite selbst navigieren und die Zeile mit `current` setzen. Ohne Abbruch wird die Zeile sofort aktuell.
- `sf-admin-menu-refresh` — `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. Die Anwendung wurde um `navigation.load` oder `notifications.load` gebeten.
- `sf-admin-menu-open` — `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. `item.open`, `site.switch`, `view.profile` oder `search.choose` wurde angefordert.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. Fordert `favourite.toggle` mit `kind: "favourite"` an. Beim Öffnen oder Schließen einer Ansichtsebene meldet das Ereignis `kind: "layer"`, die Ebene (`layer`), den Zustand (`open`), die Ursache (`source`) und die `id` des Haupteintrags bei aufklappenden oder eingebetteten Zweigen. Für Überlagerungen und ausfahrende Panels ist `id` gleich `null`.
- `sf-admin-menu-save` — `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Eine Einstellung oder eine Ansicht (`view.save`) soll gespeichert werden.
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`. `view.create` wurde angefordert.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`. `view.rename` wurde angefordert.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. `view.delete` wurde angefordert.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. `notifications.read` wurde angefordert. `ids` enthält Schlüssel der gelesenen Einträge, leer bedeutet alle. `payload` enthält `{keys, all}` der Schnittstelle.
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`. `session.sign-out` wurde angefordert.
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`. Die Person oder Seite hat die Bereichsspalte ein- oder ausgeblendet. `open` bezeichnet den neuen Zustand. Gespeichert in `SF.Preferences` unter `sf-admin-menu/main` und `second`.
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. Das dargestellte Layout des Menüs hat sich geändert. `resolved` enthält die IDs der Regeln, die konfigurierte Werte verändert haben. `source` ist `user` bei „Menüansicht“ im Profil, Cmd/Strg+B oder der Stecknadel. Der Wert ist `adapt` bei einer Änderung der Breitenstufe oder Eingabemethode und `method`, wenn die Seite das ausfahrende Panel über `open` ändert. Beim ersten Rendern wird das Ereignis nicht ausgelöst.
- `sf-host-port-request` — `detail`: `{ component: object, context: object }`. Beim Verbinden fordert das Menü die Schnittstelle der Seite an. Liefert sie `simai.admin-navigation-port`, erscheint das Menü, sonst bleibt der Platzhalter bis zur Verbindung bestehen. Der frühere Weg über `connectPort({port})` bleibt beschrieben. Das Ereignis wird bis zum 1. Dezember 2026 ausgegeben.

### Barrierefreiheit

- Rolle: Navigation (`navigation`).
- Barrierefreier Name: erforderlich.
- Tasten: `Tab`, `Enter`, `Space`, `Escape`.
- Fokus: Kontextmenüs setzen den Fokus nach dem Rendern auf den ersten verfügbaren Eintrag. Escape bringt ihn an die öffnende Schaltfläche zurück. Tab und Umschalt+Tab schließen das Menü und setzen von dort aus fort. Fokus außerhalb des Menüs bleibt unverändert. „Fertig“, Escape und „Einstellungen beenden“ schließen den Einstellmodus und geben den Fokus an seine Schaltfläche zurück.

### Minimales Markup

```html
<sf-admin-menu aria-label="Administrationsmenü" expected-columns="2"></sf-admin-menu>
```

### Quelle

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## Siehe auch

- [Seitenkopfleiste](/de/smart/composite/page-header/) — Kopfleiste neben dem Menü.
- [Datensatzkarte](/de/sets/view/properties/) — Ansicht und Bearbeitung eines Datensatzes aus `view`.
- [Administration](/de/sets/admin/) — Paket `admin`, Inhalte, Ausgabe und Einbinden.
- [Dokumentation zu `admin`](https://admin.simai.io/) — Administrationsrahmen, Benachrichtigungen und Menü.
- [Admin Menu](/de/components/internal/admin-menu/) — Klassen von SIMAI Framework, auf denen das Menü aufbaut.
