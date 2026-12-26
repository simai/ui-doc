---
title: "Registerkarten"
description: "Zwischen zusammengehörigen Inhaltsbereichen an derselben Stelle einer Seite wechseln."
profile: reference
---

# Registerkarten

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

Registerkarten zeigen jeweils einen von mehreren gleichrangigen Inhaltsbereichen an derselben Stelle. Übergeben Sie die Einträge als Kurzschreibweise, Kindelemente oder strukturierte Daten. Die Gruppe lässt sich mit Tastatur und Screenreader bedienen.

Die zugrunde liegenden Klassen und statisches HTML ohne JavaScript finden Sie unter [Klassenbasierte Registerkarten](/de/components/navigation/tabs/).

## Beispiel

:::example {id="components/tabs/smart-overview" label="Ergebnis" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Markup

Geben Sie der Gruppe einen Namen, Einträge und Inhaltsbereiche.

```html
<sf-tabs aria-label="Projektressourcen" items="Übersicht|Team">
  <p slot="panel-0">Projektübersicht.</p>
  <p slot="panel-1">Teammitglieder und ihre Rollen.</p>
</sf-tabs>
```

Übergeben Sie `items` als Zeichenfolge mit `|` als Trenner oder rufen Sie `setData()` auf. Die Slots `panel-0`, `panel-1` usw. ordnen Inhalte zu. Die Nummer entspricht dem Index in der deklarierten Liste, auch nach dem Umsortieren oder Ausblenden. Die Komponente setzt `role`, `aria-selected` und `aria-controls`, verwaltet einen gemeinsamen Tabstopp und die Pfeiltasten. Mit `active-index` legen Sie den ursprünglichen Index der ersten aktiven Registerkarte unabhängig von ihrer sichtbaren Position fest.

Nach `::` stehen zusätzliche Felder, durch Kommas getrennt. Verwenden Sie für Symbole `icon-start` und `icon-end`.

```html
<sf-tabs items="Übersicht::icon-start=home|Einstellungen::icon-start=settings"></sf-tabs>
```

Die Kurzschreibweise in `items` unterstützt Symbole und `disabled`. Für `key`, `count`, `href` und `pinned` verwenden Sie `setItems()`. Siehe [Symbol, Zähler und Link](#symbol-zähler-und-link).

Vor dem Rendern der Registerleiste sind die Slot-Inhalte gewöhnliche Seitenelemente. Beim ersten Laden deckt die Ladeansicht die Seite ab (siehe [Platzbedarf vor dem Laden](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes)). Für später eingefügte Gruppen können Sie die Inhalte mit `sf-tabs:not(:defined) > [slot] { display: none; }` in `@layer project` ausblenden, bis das Element definiert ist. Das Manifest deklariert einen Ladeplatzhalter vom Typ `block`. Setzen Sie serverseitig `data-sf-skeleton="block"` auf `<sf-tabs>`, um Platz für die Leiste zu reservieren. `--sf-skeleton-block-size` regelt seine Höhe. Standard ist die Höhe eines Steuerelements der Größe 1.

## Varianten

### Darstellung

`type` • standardmäßig unterstrichen • [Attributreferenz](#attribute)

Zur Auswahl stehen zwei Darstellungen.

- **Unterstrichen** ist der Standard ohne `type`. Die Beschriftungen verwenden die Textfarbe. Unter der ausgewählten Beschriftung liegt eine 2 px starke Linie in der Primärfarbe. Für die halbfette Schrift ist bereits Platz reserviert, sodass benachbarte Einträge nicht springen. Die Bedienflächen schließen direkt aneinander an.
- **Abgerundete Flächen** (`type="pills"`) hinterlegen die ausgewählte Registerkarte mit einer hellen Designfarbe. Andere Beschriftungen haben weder Füllung noch Rahmen.

:::example {id="components/tabs/smart-appearance" label="Unterstrichene und abgerundete Registerkarten"}
:::

### Größe

`size`, `type` • [Attributreferenz](#attribute)

Die Größenstufen sind `1/2`, `1` (Standard) und `2`. Bei `type="underline"` hat die unterstrichene Beschriftung keine seitlichen Innenabstände. Die Abstände zwischen den Einträgen betragen 20, 24 bzw. 32 px. Die gesamte Höhe von 32, 40 bzw. 48 px ist anklickbar, die Linie ist 2, 2 bzw. 3 px stark.

:::example {id="smart-components/tabs/sizes" label="Größe"}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken die Registerkarten zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/tabs/density" label="Normal und kompakt" preview=inline}
:::

### Ausrichtung

`type` • [Attributreferenz](#attribute)

Bei `type="vertical"` stehen die Registerkarten wie ein Menü untereinander. Die Beschriftungen beginnen am logischen Zeilenanfang. Der aktive Eintrag erhält die Hintergrundfarbe eines aktiven Menüeintrags. Zur Navigation dienen Pfeil auf und ab. Auf Smartphones wird daraus eine Leiste mit einem Mehr-Menü.

:::example {id="smart-components/tabs/vertical" label="Vertikale Registerkarten"}
:::

### Nur Symbole

`variant`, `items` • [Attributreferenz](#attribute)

Mit `variant="icons"` zeigt die kompakte Leiste nur Symbole. Der Text in `items` bleibt der zugängliche Name der jeweiligen Registerkarte.

:::example {id="smart-components/tabs/icons" label="Einträge nur mit Symbol"}
:::

## Zustände

### Ausgewählt

`active-index` • Standardwert `0` • [Attributreferenz](#attribute)

Mit `active-index` wählen Sie den nullbasierten Index des anfänglich geöffneten Eintrags in der deklarierten Liste.

:::example {id="smart-components/tabs/active" label="Zweite Registerkarte ausgewählt"}
:::

### Deaktiviert

Ergänzen Sie in der Kurzschreibweise eines Eintrags `disabled`, um seine Auswahl zu sperren.

:::example {id="smart-components/tabs/disabled" label="Deaktivierte Registerkarte"}
:::

## Verhalten

### Tastatur

Die Pfeiltasten entlang der Gruppenachse wechseln zwischen den Registerkarten und überspringen deaktivierte Einträge. Bei einer vertikalen Gruppe verwenden Sie Pfeil auf und ab. Weitere Tasten sind unter „Barrierefreiheit“ beschrieben.

:::example {id="components/tabs/smart-keyboard" label="Ergebnis"}
:::

### Umschalter mit zwei Optionen

Registerkarten sind passend, wenn die Auswahl jeweils einen eigenen Inhalt zeigt. Für zwei oder drei Optionen ohne zugehörige Panels verwenden Sie `<sf-segmented appearance="track">`.

```html
<sf-segmented appearance="track" aria-label="Ansicht" value="edit"
  items='[{"value":"edit","label":"Editor"},{"value":"code","label":"Code"}]'></sf-segmented>
```

Diese `radiogroup` hat einen Tabstopp und unterstützt Pfeiltasten, Pos1 und Ende. Ihre Leiste ist so hoch wie ein `sf-button` derselben Größe und passt damit zu benachbarten Schaltflächen. Abgerundete Registerkarten haben eine andere Höhenskala. Siehe [Segmentierte Auswahl](/de/smart/actions/segmented/).

### Platzmangel in der Registerleiste

Bei `overflow="more"` (Standard) wandern ganze Einträge, die nicht in die Leiste passen, in das Menü „Mehr (n)“ am Ende. Mit `overflow="scroll"` wird die Leiste scrollbar, mit `overflow="wrap"` mehrzeilig. Die Auswahl im Mehr-Menü aktiviert den Eintrag. Aktive und angeheftete Registerkarten bleiben immer sichtbar, auch nebeneinander auf schmalen Bildschirmen. Andere geben ihren Platz frei. Die Vorwärtspfeiltaste führt vom letzten sichtbaren Eintrag zum Mehr-Menü und dann zum ersten Eintrag, die Rückwärtspfeiltaste vom Mehr-Menü zum letzten Eintrag.

### Symbol, Zähler und Link

Ein an `setItems` übergebener Eintrag kann ein `icon`, einen Zähler (`count`) hinter dem Namen und ein `href` enthalten. Symbolnamen finden Sie in der [Symbolliste](/de/components/content/icons/).

Haben alle Einträge ein `href`, entsteht ein `<nav>` mit gleich gestalteten gewöhnlichen Links und ohne Panels. Das eignet sich etwa für Datensatzbereiche mit eigener URL. Der aktuelle Link trägt `aria-current="page"`. Mit Cmd- oder Strg-Klick öffnet sich das Ziel in einem neuen Browsertab. Verwenden Sie für Einstellungen einen dauerhaften `key`. Ohne Angabe gilt der Index.

```js
tabs.setItems([
  {key: 'all', label: 'Alle', count: 128},
  {key: 'mine', label: 'Meine', count: 7, icon: 'person'},
  {key: 'archive', label: 'Archiv'},
]);
```

:::example {id="smart-components/tabs/links" label="Linkleiste"}
:::

### Registerkarte in der URL

`hash` • [Attributreferenz](#attribute)

Mit `hash` fügt die Auswahl `#<key>` als neuen Verlaufseintrag zur URL hinzu. Zurück stellt den vorherigen Eintrag wieder her. Ein direkter Link und das Neuladen der Seite öffnen den passenden Eintrag. Auch ein Link auf ein Element innerhalb eines Panels öffnet die zugehörige Registerkarte.

### Haftende Leiste und verzögert geladene Panels

`sticky`, `lazy` • [Attributreferenz](#attribute)

Mit `sticky` bleibt die Registerleiste beim Scrollen in langen Datensatzansichten oder Einstellungsformularen sichtbar. Der Abstand zum oberen Rand steht in `--sf-tabs-sticky-top`. Mit `lazy` rendert die Komponente jeden Bereich erst beim ersten Öffnen und behält seinen Zustand anschließend bei.

:::example {id="smart-components/tabs/sticky" label="Registerkarten-URL und haftende Leiste" preview=sandbox}
:::

### Registerkarten konfigurieren

Mit `configurable` öffnet das Zahnrad „Registerkarten konfigurieren“ ein sortierbares Menü. Die Reihenfolge lässt sich mit Maus, Touch oder Tastatur ändern. Kontrollkästchen steuern die Sichtbarkeit. Angeheftete Einträge (`pinned: true`) haben eine Stecknadel anstelle von Kontrollkästchen oder Ziehgriff. Sie stehen in deklarierter Reihenfolge vorn, auch nach `setSettings()` mit einer anders gespeicherten Anordnung. Keine andere Registerkarte kann davor stehen. Auch `order` in `sf-tabs-settings-change` beginnt mit den angehefteten Schlüsseln. Angeheftete Einträge bleiben außerhalb des Mehr-Menüs. Änderungen gelten sofort. Die Fußzeile enthält nur die Aktion zum Zurücksetzen.

:::example {id="smart-components/tabs/configurable" label="Mehr-Menü"}
:::

Die Komponente meldet `sf-tabs-settings-change` mit `{order, hidden}` sowie `sf-tabs-settings-reset`. Die Anwendung speichert die Einstellungen und stellt sie mit `setSettings({order, hidden})` wieder her.

- Unbekannte Schlüssel werden ignoriert.
- Ein Eintrag ohne gespeicherte Position ist an seiner deklarierten Stelle sichtbar.
- Ausgeblendete Einträge bleiben aus dem Mehr-Menü und lassen sich in den Einstellungen wieder einblenden. Ein per Link oder Skript geöffneter versteckter Eintrag erscheint an seiner Position, solange er aktiv ist.
- Nach dem Zurücksetzen gilt die deklarierte Reihenfolge. Die Anwendung kann `setSettings({order: [], hidden: []})` setzen oder den Standard beibehalten.
- `reason` ist `order` nach einer Umsortierung und `visibility` nach einer Sichtbarkeitsänderung.
- Bei `sf-tabs-settings-change` ist die Änderung bereits sichtbar. Speichern Sie sie, ohne erneut `setSettings()` aufzurufen.

Soll schon die erste Darstellung die persönliche Reihenfolge zeigen, rufen Sie nach `customElements.whenDefined('sf-tabs')` die Methoden `setItems()` und `setSettings()` unmittelbar nacheinander in derselben Aufgabe auf. Für eine [persönliche Ansicht](/de/guide/smart-components/view-preferences/) speichern Sie `{v: 1, order, hidden}` mit `SF.Preferences.write('sf-tabs/<key>', …)`. Lesen Sie die Daten mit `SF.Preferences.read()` zurück.

### Verschachtelte Registerkarten

Jede Gruppe `<sf-tabs>` verwaltet nur ihre direkten Einträge. Verschachtelte Gruppen steuern Auswahl, Fokus und Inhalte eigenständig.

:::example {id="components/tabs/smart-nested" label="Ergebnis"}
:::

### Daten und eigene Darstellung

`setData({data})` erwartet unter `data` die Arrays `tabs` und `panels`. Für eigene Tabinhalte können Sie die Beschreibung einer Smart-Komponente übergeben. Nur die äußere Registerkarte trägt den zugänglichen Namen und verarbeitet den Fokus. Die innere Darstellung ist dekorativ.

:::example {id="components/tabs/smart-data" label="Ergebnis"}
:::

### Registerkarten per Skript wechseln

`goTo(index)` öffnet anhand des ursprünglichen nullbasierten Index, auch nach einer Umsortierung. Deaktivierte Einträge lassen sich nicht aktivieren. Die Methode liefert `{outcome: 'applied'}` oder `{outcome: 'refused', reason}`, ohne ein Ereignis zu senden. Eine Auswahl durch den Benutzer meldet `sf-tabs-change` mit `detail.previous`, `detail.current`, `detail.item` und `detail.items`. Beide Indizes beziehen sich auf die deklarierte Reihenfolge. `item` enthält unter anderem `key`, `label` und `count`. Bei `onTabChange(handler)` erhält der Handler den neuen Index als erstes Argument.

Im Beispiel ruft die Schaltfläche `goTo(2)` auf und zeigt das Ergebnis. Ein Klick auf eine Registerkarte ruft den Handler von `onTabChange` auf.

:::example {id="components/tabs/smart-go-to" label="Registerkarte per Skript auswählen" preview=sandbox log="sf-tabs-change" log_open=true}
:::

Wenn Sie die Auswahl als URL-Parameter statt als Fragment speichern möchten, schreiben Sie den `key` in die URL und lesen ihn beim Öffnen wieder aus. Verwenden Sie für Pfeiltasten `replaceState`, damit nicht jeder Tastendruck einen Verlaufseintrag anlegt. Für Klicks eignet sich `pushState`.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

Kennt der Server die URL, setzen Sie dort schon `active-index`, damit die erste Darstellung die richtige Registerkarte öffnet.

## Barrierefreiheit

- Benennen Sie jede `<sf-tabs>`-Gruppe mit `aria-label` oder `aria-labelledby`.
- Die Registerkarten teilen sich einen Tabstopp. Pfeiltasten entlang der Gruppenachse wechseln zyklisch zwischen sichtbaren und aktivierten Einträgen, fokussieren und öffnen sie. Nach der letzten Registerkarte erreicht der Vorwärtspfeil das Mehr-Menü, sofern vorhanden. Mehr-Menü und Zahnrad sind eigene Tabstopps. Bei Schreibrichtung von rechts nach links sind die horizontalen Pfeile vertauscht. Pos1 und Ende öffnen den ersten oder letzten verfügbaren Eintrag.
- Geben Sie auch bei `variant="icons"` in `items` eine Beschriftung als zugänglichen Namen an.
- `count` gehört zum zugänglichen Namen. Bei „Datenträger“ mit dem Zähler 3 kündigt der Screenreader „Datenträger 3“ an.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `type` | Zeichenfolge | leer | `underline`, `pills`, `full`, `vertical` | Der Standard und `underline` zeigen unter dem ausgewählten Namen eine 2 px starke Primärlinie mit Textfarbe on-surface. `pills` verwendet primary-container als Hintergrund. `vertical` richtet die Namen in einer Spalte am Zeilenanfang aus und verwendet die Auswahlfarbe des Menüs. Auf Smartphones wird daraus eine Leiste mit Mehr-Menü. Die ältere Darstellung `full` entspricht underline mit fit always und wird bis zum 1. Januar 2027 in `SF.deprecations` gemeldet (Journaleintrag `value-tabs-full-to-underline`). |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | — |
| `variant` | Zeichenfolge | `buttons` | — | — |
| `top-position` | Zeichenfolge | `start` | — | — |
| `active-index` | Ganzzahl | `0` | ab 0 | — |
| `top-class` | Zeichenfolge | leer | — | — |
| `panel-class` | Zeichenfolge | leer | — | — |
| `overflow` | Zeichenfolge | `more` | `scroll`, `wrap`, `more` | Verschiebt ganze Einträge ins Menü „Mehr (n)“, ermöglicht horizontales Scrollen oder bricht auf mehrere Zeilen um. Der aktive Eintrag bleibt bei more sichtbar. |
| `fit` | Zeichenfolge | `auto` | `auto`, `always`, `never` | Verteilt freien Platz gleichmäßig, wenn alles passt. Jeder Eintrag behält mindestens seine intrinsische Breite. `auto` gilt für zwei bis vier Einträge unter 44rem Leistenbreite (Containerstufe h1). Überzählige Einträge wandern weiterhin ins Mehr-Menü. Nur bei horizontalen Registerkarten. |
| `fold` | Zeichenfolge | `auto` | `auto`, `never` | Vertikale Registerkarten wechseln bei `auto` unter 44rem Containerbreite in eine Leiste mit Mehr-Menü. Mit `never` bleibt die Spalte bei jeder Breite erhalten. |
| `configurable` | boolesch | false | — | Ergänzt ein Zahnrad mit sortierbarer Liste, Sichtbarkeitskästchen für nicht angeheftete Einträge und Rücksetzfunktion. Die Anwendung speichert über `sf-tabs-settings-change` und `sf-tabs-settings-reset` und stellt die Auswahl mit `setSettings({order, hidden})` wieder her. |
| `lazy` | boolesch | false | — | Rendert ein Panel beim ersten Aufruf und erhält danach seinen Zustand. Vorher bleibt das verborgene leere Panel als Ziel von `aria-controls` vorhanden. Das erste Änderungsereignis folgt auf das Rendern. Bereits von der Seite bereitgestellte `<div role="tabpanel">`-Bereiche bleiben erhalten. |
| `hash` | boolesch | false | — | Ergänzt die ID als Fragment und neuen Verlaufseintrag. Pfad und Suchparameter bleiben erhalten. Öffnen, Zurück, Vorwärts sowie Links auf Einträge oder deren Nachfahren aktivieren die passende Registerkarte. Geben Sie jedem Eintrag eine ID. Nur für eine Gruppe pro Seite aktivieren. Bei Linkleisten ohne Wirkung. |
| `sticky` | boolesch | false | — | Registerleiste bleibt beim Scrollen der Panels auf dem Seitenhintergrund stehen (`position: sticky`, Abstand `--sf-tabs-sticky-top`, Standard 0). |
| `selected` | Zeichenfolge | leer | — | ID des ausgewählten Eintrags: dessen Schlüssel oder ersatzweise Position. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `items` | Array | `[]` | — | Einträge für `setItems` unterstützen `key` (dauerhafte ID, sonst Index), `icon`, `count`, `href` und `pinned`. Haben alle ein `href`, entsteht eine Linknavigation mit `aria-current="page"`, normalen Tabstopps und Eingabe statt einer Registerleiste mit Pfeiltastennavigation. Bei einem einzelnen Link unter Registerkarten folgt nur dieser Eintrag seiner URL. Angeheftete Einträge können nicht ausgeblendet werden. Deaktivierte Einträge können den Fokus behalten, melden `aria-disabled` und sind nicht auswählbar. `hint` ergänzt Tooltip und zugängliche Beschreibung, etwa den Sperrgrund. `errors` ergänzt einen Fehlerzähler, z. B. „Zugriff, 2 Fehler“. Setzen Sie Zahlen je ID mit `setErrors({id: n})`. Das Attribut akzeptiert `label::flags\|label` oder ein JSON-Array. Bei senkrechtem Strich oder doppeltem Doppelpunkt im Namen verwenden Sie JSON. |
| `settings` | Objekt | — | — | — |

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
| `setData(args: object)` | Objekt | Führt die übergebenen Daten mit den aktuellen zusammen und rendert neu. Eine Funktion erhält die aktuellen Daten und liefert die nächsten. `tabs` oder `items` werden zu Einträgen, `panels` oder `content` zu Inhaltsbereichen. Andere Eingaben als Objekte werden ignoriert. |
| `setPanels(args: object)` | Objekt | Ersetzt die Panels und rendert neu. Einer übergebenen Funktion werden die aktuellen Panels übergeben. |
| `goTo(args: object\|number)` | Objekt | Aktiviert den Eintrag an seinem deklarierten Index. Bei ungültigem Index erfolgt die Ablehnung mit `out-of-range`, bei deaktiviertem oder bereits aktivem Eintrag ebenfalls eine Ablehnung. Die programmatische Auswahl löst kein `sf-tabs-change` aus. |
| `goToError()` | Objekt | Öffnet die erste sichtbare Registerkarte mit Fehlern in der angezeigten Reihenfolge und fokussiert das erste ungültige Feld im Panel (`[aria-invalid=true]`, `[invalid]` oder `:invalid`). Ohne Fehler: `no-errors`. Kein Änderungsereignis. |
| `getData()` | Objekt | Liefert die mit `setData` gesetzten Daten in der Form `{tabs, panels, ...}`, ohne Daten `{tabs: [], panels: []}`. |
| `setItems(items: array\|function, reason?: string)` | Objekt | Ersetzt die Registerkarten und rendert neu. Eine Funktion erhält die aktuellen Einträge. |
| `setState(nextState: object)` | Objekt | Schreibt jeden Schlüssel als kebab-case-Attribut. `items` wird als mit senkrechten Strichen getrennte Liste der Beschriftungen und Flags serialisiert. `false`, `null`, `undefined` und ein leerer Wert entfernen das Attribut. `true` setzt es leer. |
| `onTabChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-tabs-change` mit `(current, detail, event)`. Werte, die keine Funktionen sind, werden ignoriert. |
| `setSettings(settings: object)` | Objekt | Übernimmt die gespeicherte Anordnung `{order: [keys], hidden: [keys]}`. Unbekannte Schlüssel entfallen. Neue Einträge erscheinen sichtbar an ihrer deklarierten Position. Angeheftete Einträge bleiben sichtbar. Ein aktiver ausgeblendeter Eintrag erscheint an seiner regulären Position. |
| `setErrors(errors: object)` | Objekt | Setzt Fehlerzahlen je Eintrags-ID, etwa `{profile: 0, access: 2}`. Die Zahl erscheint neben dem Namen und wird mit ihm angekündigt. Für nicht übergebene IDs gelten die bisherigen Fehlerwerte. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | Nach einer Umsortierung oder Sichtbarkeitsänderung in den Einstellungen gilt die Änderung sofort. Die Anwendung speichert sie und stellt sie mit `setSettings` wieder her. |
| `sf-tabs-settings-reset` | leeres Objekt | Die deklarierte Reihenfolge wurde angefordert. Sie bleibt sichtbar, bis die Anwendung `setSettings` aufruft. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tabs>`, Vertrag `smart.tabs`, Version `1.7.3` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Registerkartengruppe. Benennen Sie sie mit einer Beschriftung oder `aria-label`. Unterstützt Tab, Pfeiltasten, Pos1, Ende, Eingabe und Leertaste. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## Siehe auch

- [Klassenbasierte Registerkarten](/de/components/navigation/tabs/) verwenden statisches Markup.
- [Segmentierte Auswahl](/de/smart/actions/segmented/) schaltet zwischen zwei oder drei Optionen ohne Panels um.
- [Auswahlliste](/de/smart/navigation/dropdown/) bietet bei vielen Optionen eine aufklappbare Liste.
- Rezept: [Formular speichern und Fehler behandeln](/de/recipes/edit/save-and-errors/)
