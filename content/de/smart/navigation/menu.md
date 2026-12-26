---
title: "Menü"
description: "Navigation aus Daten oder Links aufbauen, als Spalte mit aufklappbaren Zweigen oder als Zeile mit ausklappenden Panels."
---

# Menü

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

Ein Menü führt durch eine Website, einen Bereich oder ein Benutzerkonto. Es zeigt verschachtelte Bereiche, kennzeichnet die aktuelle Seite und lässt Zweige auf- und zuklappen. Übergeben Sie Daten oder verschachtelte Links. Typische Einsatzorte sind Kopfzeile, Seitenleiste und Inhaltsverzeichnis. Aktionen für ein Objekt gehören in ein [Kontextmenü](/de/smart/navigation/context-menu/). Für Verwaltungsanwendungen gibt es das [Administrationsmenü](/de/sets/admin/admin-menu/).

Statisches HTML ohne JavaScript finden Sie unter [Klassenbasierte Menüs](/de/components/navigation/menu/).

## Beispiel

:::example {id="smart-components/menu/overview" label="Website-Navigation mit Markierung des aktuellen Bereichs und Mehr-Menü"}
:::

Das Menü markiert die aktuelle Seite. Ein Link öffnet üblicherweise eine neue Seite, die ihren eigenen Eintrag kennzeichnet. In den Beispielen wird die Navigation abgebrochen und die Markierung ausdrücklich versetzt (siehe [Navigation und Ereignisse](#navigation-und-ereignisse)).

## Markup

Übergeben Sie `items` als Eigenschaft mit einem Array oder als JSON-Attribut. Die Objekte haben die Form `{id, label, href, icon, badge, current, disabled, open, children}`. Ein Zweig enthält verschachtelte `children`. Das Menü übernimmt `label` als `aria-label` für sein `<nav>`.

```html
<sf-menu label="Bereiche" items='[{"id":"about","label":"Über uns","href":"/about/"}]'></sf-menu>
```

Ohne `items` liest die Komponente verschachteltes Markup aus `<ul><li><a>`. Die Links in `<sf-menu>` funktionieren auch ohne Skripte. Die Komponente ergänzt Zweigsteuerung und Tastaturbedienung. Kennzeichnen Sie den Link zur aktuellen Seite mit `aria-current="page"`.

:::example {id="smart-components/menu/markup" label="Menü aus Links mit Kontakt als aktueller Seite"}
:::

## Varianten

### Zeile

Bei `orientation="horizontal"` stehen die obersten Einträge in einer Zeile. Zweige öffnen Panels darunter, weitere Ebenen seitlich daneben. Reicht der Platz nicht, öffnet eine Menüschaltfläche dieselben Links in einer Spalte. Für `collapse` sind `auto`, `always`, `narrow` oder `none` möglich. Bei `overflow="more"` wandern hintere Einträge in einen Mehr-Zweig. Mit der Maus öffnet ein Zweig beim Verweilen (`open-on="hover"`, Standard) oder nur per Klick (`open-on="click"`). Bei Touch- und Tastaturbedienung öffnen die Pfeilschaltflächen die Zweige.

Auf Smartphones verschiebt die [Website-Kopfzeile](/de/smart/composite/site-header/) (`sf-header-site`) die Navigation in ein ausfahrendes Panel, in dem das Menü als Baum erscheint (siehe [Smartphone](#smartphone)). In den Beispielen gilt `collapse="md"` an der Kopfzeile und `collapse="none"` am Menü. Damit übernimmt die Kopfzeile den Wechsel. Ein dauerhaft horizontales Menü auf schmalen Bildschirmen wird nicht unterstützt.

Panels der zweiten Ebene erscheinen unter dem Bereich, die dritte und vierte Ebene daneben. Am Fensterrand wechseln sie die Öffnungsrichtung. Eine 2 px starke Linie in Primärfarbe am Anfangsrand des Panels und eine halbfette Beschriftung markieren den aktuellen Pfad. Der Pfeil › kennzeichnet Untereinträge. Das Beispiel öffnet die Panels anfangs mit `open(id)`.

:::example {id="smart-components/menu/horizontal" label="Katalog unter der Leiste mit seitlichen Unterpanels"}
:::

### Megamenü

`region` am obersten Menüeintrag • [Attributreferenz](#attribute)

Ein großer Bereich kann ein Megamenü über die Breite der Kopfzeile öffnen. Ein Eintrag mit `region: "name"` zeigt das im Menü eingebettete `<template slot="region-name">`. Ohne Template entstehen Spalten aus den Unterbereichen mit Überschriften und Links. Unterbereiche ohne Kinder stehen in einer Zeile am unteren Rand. Öffnen Sie das Megamenü mit dem Pfeil oder verweilen Sie mit dem Zeiger eine halbe Sekunde auf dem Eintrag.

:::example {id="smart-components/menu/mega" label="Katalog als Megamenü mit Bereichsspalten"}
:::

### Seitenleiste

`bordered`, `search` • [Attributreferenz](#attribute)

Bei `appearance="navigation"` ohne horizontale Ausrichtung entsteht eine Seitenleiste mit bis zu vier Ebenen. Jede Ebene ist eine Stufe eingerückt. Der Pfad zur aktuellen Seite ist geöffnet, der aktuelle Eintrag hervorgehoben. `bordered` ergänzt einen Rahmen. Enthält ein eingeklappter Zweig die aktuelle Seite, erhält er am Rand eine 2 px starke Primärlinie. Mit `search` ergänzen Sie oberhalb der Spalte ein Suchfeld.

:::example {id="smart-components/menu/column" label="Seitenleiste mit Suche und vier Ebenen"}
:::

### Einfache Verwaltungsnavigation

Für eine einfache Verwaltung oder ein Benutzerkonto genügt dieselbe Spalte mit zwei Ebenen, Symbolen auf der obersten Ebene und kompakter Dichte (`data-sf-density="compact"` auf dem umgebenden Element). Die Beschriftungen beider Ebenen sind bündig. Gruppenüberschriften verwenden dieselbe Schriftgröße in einer dezenteren Farbe.

:::example {id="smart-components/menu/admin" label="Kompakte Verwaltungsnavigation mit zwei Ebenen und Symbolen auf der obersten Ebene"}
:::

### Smartphone

Auf Smartphones ersetzt die [Website-Kopfzeile](/de/smart/composite/site-header/) (`sf-header-site`) die Zeile durch ein ausfahrendes Panel. Das Menü wird zu einem Spaltenbaum mit geöffnetem Pfad zur aktuellen Seite. Öffnen Sie im Beispiel das Menü.

Die Zeilen des Panels sind für Touchbedienung 44 px hoch. Zweige auf dem Pfad zur aktuellen Seite öffnen sich automatisch.

:::example {id="smart-components/menu/phone" label="Mobile Kopfzeile mit ausfahrendem Menü"}
:::

### Dokumentationsbaum

Mit `appearance="documentation-tree"` erhalten Sie einen rahmenlosen Baum mit eingerückten Ebenen wie in einem Inhaltsverzeichnis.

:::example {id="smart-components/menu/documentation-tree" label="Dokumentationsbaum"}
:::

### Symbolleiste

Mit `appearance="rail"` erscheinen nur die Symbole der obersten Ebene. Ihre Namen bleiben als zugängliche Linknamen erhalten. Die Zweige lassen sich nicht aufklappen.

:::example {id="smart-components/menu/rail" label="Symbolleiste"}
:::

### Navigation in der Kopfzeile

Die vorherigen Beispiele verwenden `appearance="navigation"` für die Websitebereiche. In Ruhe haben die Einträge weder Rahmen noch Füllung. Beim Überfahren erhalten sie einen dezenten Hintergrund, die aktuelle Seite eine Primärfüllung und eine halbfette Beschriftung. Höhe, Abstände, Schrift und Rundung entsprechen normalen Menüzeilen mit dem gemeinsamen Fokusring. Wie `default` unterstützt diese Darstellung je nach `orientation` Zeile oder Spalte und verwendet dieselbe Steuerung für Zweige, Panels, Menüschaltfläche und Tastatur.

In der Zeile kennzeichnen eine halbfette Beschriftung und eine 2 px starke Linie am unteren Kopfzeilenrand den Bereich mit der aktuellen Seite (`indicator="line"`, Standard). Für Kopfzeilen ohne untere Trennlinie, etwa über einem Foto, verwenden Sie `indicator="fill"`. Der geöffnete Bereich erhält einen grauen Hintergrund.

:::example {id="smart-components/menu/navigation" label="Bereichsmarkierung als Linie oder Fläche"}
:::

| Zustand | Hintergrund |
|:---|:---|
| Ruhezustand | transparent |
| Zeiger über dem Eintrag | `--sf-surface-state-hover` (4 %) |
| Gedrückt | `--sf-surface-state-active` (12 %) |
| Offener Zweig in einer Zeile | `--sf-surface-state-select` (8 %) |
| Aktuelle Seite | `--sf-primary-container-active` (Primärfarbe mit 20 % im hellen und 32 % im dunklen Design) |

Die aktuelle Seite behält ihre Füllung beim Überfahren. Bei erzwungenen Systemfarben erhält sie einen Rahmen. Der Zeilenabstand beträgt `--sf-space-1/4` und lässt sich mit `--sf-menu-gap` ändern.

### Bereiche gruppieren

`group`, `collapsible` und `open` in `items` • [Attributreferenz](#attribute)

Fassen Sie Websitebereiche, Datensatzbereiche oder Einstellungen unter Überschriften zusammen. Ein oberster Eintrag mit `group: true` liefert eine Überschrift und die Einträge in `items` oder `children`. Diese sind ohne Einrückung an den anderen obersten Zeilen ausgerichtet. Die Überschrift beginnt bündig mit ihren Beschriftungen, mit gleicher Höhe und Schrift, jedoch dezenterer Farbe.

Gruppen sind anfangs offen, sofern sie nicht `open: false` setzen. Bei `collapsible: true` ist die Überschrift eine Schaltfläche. Eingabe und Leertaste schalten sie um und melden `sf-menu-toggle` mit der Gruppen-ID. Gruppen ohne `collapsible` bleiben geöffnet. Eine Gruppe mit der aktuellen Seite öffnet sich automatisch. Verwenden Sie im Markup `data-group` und gegebenenfalls `data-collapsible` am `<li>`.

In horizontalen Menüs (`orientation="horizontal"`) oder einer Symbolleiste erscheinen die Einträge anstelle der Gruppe ohne ihre Überschrift.

:::example {id="smart-components/menu/groups" label="Zwei Gruppen" preview=sandbox log_console=true log_open=false}
:::

### Statuspunkt und Zähler

`status` und `count` in `items` • [Attributreferenz](#attribute)

`status` ergänzt am Zeilenende einen farbigen Punkt: `success`, `warning`, `error`, `info` oder `neutral`. Screenreader kündigen mit dem Namen den entsprechenden Zustand an („OK“, „Warnung“, „Fehler“, „neue Aktivität“ oder „keine Daten“). `count` oder ein numerisches `badge` ergänzt einen Zähler hinter der Beschriftung. Werte über 99 erscheinen als `99+`, 0 wird ausgeblendet. Sind Punkt und Zähler vorhanden, steht der Punkt zuerst.

:::example {id="smart-components/menu/status" label="Fünf Statuspunkte"}
:::

## Zustände

### Aktueller Eintrag

Setzen Sie `current` auf die ID der aktuellen Seite, damit ihr Link `aria-current="page"` erhält. Mit `current-from-location` wird die aktuelle Seite anhand der URL ermittelt.

Übergeordnete Einträge auf dem aktuellen Pfad sind in mittlerer Schriftstärke gesetzt. In der Menüzeile erhält der oberste Bereich eine 2 px starke Primärlinie unten an der Kopfzeile (`indicator="line"`, Standard) oder eine Füllung (`indicator="fill"` bei rahmenloser Kopfzeile). In einer umrahmten Spalte oder einem Zeilenpanel liegt die Linie am Rand neben den betroffenen Einträgen. Mit `search` ergänzen Sie ein Suchfeld über einer Spalte.

:::example {id="smart-components/menu/state-current" label="Notebooks als aktueller Eintrag"}
:::

Die Markierung zeigt die aktuelle Seite. Normalerweise lädt ein Link eine neue Seite, die ihren Eintrag kennzeichnet. Die Beispiele verhindern diesen Wechsel und versetzen die Markierung explizit (siehe [Navigation und Ereignisse](#navigation-und-ereignisse)).

### Deaktivierter Eintrag

Mit `disabled: true` deaktivieren Sie einen Eintrag.

:::example {id="smart-components/menu/state-disabled" label="Deaktivierter Eintrag"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-fields`

Mit dem Attribut `data-sf-source` liest das Menü seine Einträge selbst aus einer Quelle auf dem Server. Solange sie unterwegs sind, steht an der Stelle des Menüs eine Zeile mit Spinner „Menü wird geladen“ und `aria-busy`; bei einem zu einer Schaltfläche eingeklappten Menü steht diese Zeile im Bereich der Schaltfläche. Schlägt das Lesen fehl, erscheint „Menü konnte nicht geladen werden“ mit „Wiederholen“, „Kein Zugriff“ oder der Satz des Servers. Ohne Quelle schalten die Einstellung `loading` und die Methode `loadFailed()` dasselbe ein. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

```html
<sf-menu label="Bereiche" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### Navigation und Ereignisse

Vor dem Folgen eines Links meldet das Menü `sf-menu-navigate` mit `id`, `href` und `item`. Brechen Sie das Ereignis ab, um die Navigation selbst zu übernehmen. Klicks mit Modifikatortaste sowie Mittelklicks lösen es nicht aus. `sf-menu-toggle` meldet das Öffnen und Schließen eines Zweigs.

:::example {id="smart-components/menu/navigate" label="Markierung beim Aktivieren versetzen" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Zweige steuern

Mit `open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` und `closeAll()` steuern Sie die Zweige. Öffnen, Schließen und Umschalten akzeptieren auch ein Objekt, etwa `open({id})`. Bei Änderung erhalten Sie `{outcome: 'applied'}`, sonst `{outcome: 'refused', reason}`. Gründe sind `unknown` für einen unbekannten Zweig, `compact` für eine nicht ausklappbare Symbolleiste, `disabled` für einen deaktivierten Eintrag, `already` bei unverändertem Zustand und `fixed` für eine feste Gruppe ohne `collapsible`.

## Barrierefreiheit

- Die Komponente rendert einen mit `label` benannten `<nav>`-Bereich mit nativen Links. Zweigschaltflächen verwenden `aria-expanded` und `aria-controls`. Ein Zweig mit eigener Seite hat einen Link und daneben eine eigene Schaltfläche.
- Tab bewegt den Fokus der Reihe nach über Links und Schaltflächen. Eingabe und Leertaste öffnen oder schließen einen Zweig. Escape schließt das tiefste offene Panel und gibt den Fokus an den Auslöser zurück. Spalten haben keine ausklappenden Panels. Escape lässt ihre Gruppen offen und bleibt für die Seite verfügbar.
- Die Komponente folgt dem WAI-ARIA-Muster für Seitennavigation und verwendet keine Anwendungsrolle `menu`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `loading` | boolesch | nein | — | Erstes Lesen unterwegs: statt eines leeren Menüs eine Zeile, Spinner und „Menü wird geladen“ (sf-empty-state processing inline, `loading-text`), mit `aria-busy`. Beendet wird sie durch `items` und `load-failed`; die sf.data-Quelle (`data-sf-source`) setzt sie selbst. Ist das Menü zu einer Schaltfläche eingeklappt, steht die Zeile in dem Bereich, den die Schaltfläche öffnet. |
| `orientation` | Zeichenfolge | `vertical` | `vertical`, `horizontal` | `vertical` ist eine Spalte mit örtlich aufklappenden Zweigen. `horizontal` zeigt die erste Ebene in einer Zeile und Zweigpanels darunter bzw. seitlich daneben. Das Framework positioniert sie. |
| `appearance` | Zeichenfolge | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` zeigt das Website-Menü als Navigation mit rahmenlosen Zeilen. Die aktuelle Seite hat in der Spalte eine Hintergrundfläche und in der Kopfzeile eine 2 px starke Linie. `documentation-tree` zeigt einen rahmenlosen Baum mit Einzug auf jeder Ebene. `rail` ist bis zum 1. Januar 2027 ein veralteter Name für `first-level="rail"`. Die erste Ebene zeigt Symbole mit Namen als Tooltip, die Zweige öffnen in schwebenden Bereichen. `SF.deprecations` protokolliert dies als `value-menu-appearance-rail-to-first-level`. `navigation` zeigt die Abschnitte der Kopfzeile abhängig von `orientation` horizontal oder vertikal, ohne Rahmen und ohne Hintergrund in Ruhe, mit Zustandsfläche bei Zeigerkontakt und Markierung für die aktuelle Seite. `framed` hält die alte Standardansicht mit 1 px Rahmen um jede Zeile und ohne Markierung der aktuellen Seite bis zum 1. Januar 2027 verfügbar. Die erzeugte Klasse `sf-menu--framed` wird als `class-c238-menu-default-navigation` protokolliert. Der alte Wert `compact` bleibt bis zum 1. Januar 2027 ein Alias für `rail` und wird als `value-menu-appearance-compact-to-rail` protokolliert. `compact` bezeichnet jetzt nur die Dichte. |
| `first-level` | Zeichenfolge | `expanded` | `expanded`, `overlay`, `rail` | Steuert die erste Ebene auf dem Desktop. `expanded` zeigt Namen und Symbole im normalen Seitenfluss. `overlay` zeigt eine Symbolleiste. Bleibt der Zeiger 300 ms darauf oder gelangt der Tastaturfokus hinein, klappt die erste Ebene über dem Inhalt in der obersten Ebene auf. Sie schließt 150 ms nach Verlassen der Fläche. `rail` zeigt nur Symbole mit Namen und Zählern als Tooltip. Die zweite Ebene öffnet in schwebenden Bereichen. Auf Tablets von md bis xl wechselt `expanded` mit `adapt="auto"` zu `overlay` (R10). Auf Smartphones öffnet ein vertikales Menü als Schublade über die Schaltfläche „Menü“, außer bei `collapse="none"` (R11). Auf Touchscreens verhält sich `overlay` wie `rail` (R14). `data-first-level` nennt die tatsächliche Darstellung (`expanded`, `overlay`, `rail` oder `drawer`), `data-resolved` führt die angewendeten Regeln auf. |
| `panels` | Zeichenfolge | `one` | `one`, `two` | `one` zeigt die erste und die zweite Ebene in einem Bereich. `two` ist für das Administrationsmenü `sf-admin-menu` vorgesehen. In `sf-menu` wird es als `one` dargestellt (R1). |
| `branches` | Zeichenfolge | `inline` | `inline`, `flyout`, `drill` | Steuert in einem Menü mit einem Bereich, wie sich die zweite Ebene und weitere Ebenen öffnen. `inline` öffnet den Zweig an Ort und Stelle wie ein Akkordeon. `flyout` öffnet einen seitlichen Bereich neben dem Wurzeleintrag und gilt nur für die schmale Symbolleiste (R7). Für `expanded` und `overlay` wird es zu `inline` (R8). `drill` wechselt in den Zweig, die Zeile „Zurück“ führt wieder hinaus. Auf Smartphones wird `flyout` zu `drill` (R12). Horizontale Menüs ignorieren das Attribut (R6). |
| `side` | Zeichenfolge | `start` | `start`, `end` | Logischer Seitenrand für das vertikale Menü. Er kehrt sich bei Schreibrichtung von rechts nach links um. Überlagerungen und schwebende Bereiche öffnen sich davon weg. Die Schublade auf dem Smartphone fährt von diesem Rand aus ein. `data-side` gibt den Wert an. Horizontale Menüs ignorieren ihn (R6). |
| `adapt` | Zeichenfolge | `auto` | `auto`, `none` | `auto` stellt `expanded` auf Tablets von md bis xl als `overlay` dar und lässt so mehr Platz für den Inhalt (R10). `none` behält die konfigurierte Ansicht bis zum Smartphone-Layout bei. Die Smartphone-Regel (R11) gilt in beiden Fällen. |
| `remember` | Zeichenfolge | leer | — | Name, unter dem der Zustand für Cmd/Ctrl+B und die Schaltfläche zum Anheften gespeichert wird. Der Schlüssel in SF.Preferences lautet `sf-menu/<remember>`, der Wert `{v: 1, collapsed, from}`. Er wird vor der ersten Darstellung gelesen. Das Menü verwirft ihn, wenn `from` nicht mit dem konfigurierten `first-level` übereinstimmt. Bei leerem Namen funktioniert das Tastenkürzel ohne Speicherung. |
| `current-from-location` | boolesch | false | — | Ohne explizites current wird der Link zu `location.pathname` aktuell. Ein abschließender Schrägstrich und index.html sind unerheblich. Ein Abschnittslink ist aktuell, wenn sein Fragment mit `location.hash` übereinstimmt. Änderungen im Browserverlauf werden verfolgt. |
| `collapse` | Zeichenfolge | `auto` | `auto`, `always`, `narrow`, `none` | `auto` passt die Zeile bei Platzmangel an und stellt sie bei genügend Platz wieder her. `always` zeigt die Menüschaltfläche unabhängig von der Ausrichtung. Bei `narrow` erscheint sie unter md als Auswahl mit Text und Symbol des aktuellen Eintrags. `none` verhindert das Einklappen. |
| `overflow` | Zeichenfolge | `collapse` | `more`, `collapse`, `none` | Bei `more` wandern hintere Bereiche in einen Mehr-Zweig. Der Bereich der aktuellen Seite bleibt sichtbar, solange neben dem Zweig Platz ist. Passt nichts daneben, lautet der Auslöser „Menü“. `collapse` (Standard) verwendet bei `collapse="auto"` ab md das Mehr-Menü und darunter die Menüschaltfläche. Bei `none` bleibt die Zeile vollständig. `sf-menu-overflow` meldet die ausgelagerten Einträge. |
| `more-label` | Zeichenfolge | — | — | Beschriftung des Mehr-Zweigs, standardmäßig in der Seitensprache. |
| `keep-current` | boolesch | true | — | Behält den Bereich der aktuellen Seite neben dem Mehr-Menü, solange dafür Platz ist. Dazu tauscht er mit dem letzten sichtbaren Bereich. Bei `false` wandert er der Reihe nach ins Mehr-Menü, das den enthaltenen aktuellen Bereich durch Markierung und Namen ankündigt. |
| `open-on` | Zeichenfolge | `hover` | `click`, `hover` | Bei `hover` öffnet ein Zweig nach 300 ms Verweildauer, eine Region nach 500 ms. Er schließt 500 ms nach Verlassen von Zweig und Panel (WCAG 1.4.13). Bei `click` öffnet nur die Betätigung. Touch, Stift und Tastatur verwenden immer die Pfeilschaltfläche. Bei einem Bereich mit Zielseite bleibt der Name ein Link. |
| `indicator` | Zeichenfolge | `line` | `line`, `fill` | `line` markiert den aktiven obersten Bereich durch eine 2 px starke Primärlinie am unteren Rand der Kopfzeile und halbfette Schrift. `fill` verwendet eine Hintergrundfläche und eignet sich für Kopfzeilen ohne untere Trennlinie. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name für das `<nav>`. Ohne Angabe dient das aria-label des Hosts oder eines eingebetteten nav als Name. |
| `toggle-label` | Zeichenfolge | — | — | Name der Schaltfläche des eingeklappten Menüs. Standard: „Menü“ in der Seitensprache. |
| `sticky` | boolesch | false | — | Hält das Menü beim Scrollen im sichtbaren Bereich. |
| `bordered` | boolesch | false | — | Rahmen um die Spalte in outline-variant mit Flächenradius und Innenabstand space-1/4. Ein eingeklappter Zweig mit der aktuellen Seite erhält am Anfangsrand eine 2 px starke Primärlinie zusätzlich zur mittleren Schriftstärke. Ohne Rahmen bleibt nur die Schriftmarkierung (R065 a). In einer Zeile hat das Attribut keine Wirkung, ihre Panels verwenden immer die Linie (R084). |
| `search` | boolesch | false | — | Ein Suchfeld filtert während der Eingabe Zeilentexte und Gruppenüberschriften ohne Berücksichtigung der Großschreibung. Varianten von e werden gleichbehandelt. Treffer behalten ihre geöffneten Vorfahren. Kinder eines Treffers bleiben eingeklappt, passende Überschriften behalten ihre Gruppe. Treffertext wird über `::highlight(sf-menu-match)` und `--sf-mark` markiert. Pfeil abwärts führt vom Feld in die Ergebnisse, die Pfeile wechseln zwischen Treffern. Pfeil aufwärts vom ersten Treffer kehrt zur Suche zurück. Escape leert das Feld oder bringt den Fokus von den Ergebnissen zurück. Eine Live-Region meldet die Anzahl bzw. fehlende Treffer. Bei vorgegebener Höhe bleibt das Feld stehen, die Zeilen scrollen. Keine Wirkung bei horizontaler Ausrichtung. |
| `search-placeholder` | Zeichenfolge | — | — | Platzhalter und Name des Suchfelds. Standard ist der Suchbegriff der Seitensprache. |
| `current` | Zeichenfolge | leer | — | ID der aktuellen Seite. Bei `current-from-location` kann die URL die Auswahl bestimmen. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `items` | Liste von Objekten | `[]` | for example `[{"id":"about","label":"Über uns","href":"/about/"},{"id":"catalog","label":"Katalog","children":[{"id":"solutions","label":"Lösungen","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Kontakt","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Website","group":true,"items":[{"id":"address","label":"Adresse","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Code","href":"#code","icon":"code"}]},{"id":"data","label":"Daten","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tabellen","href":"#tables","count":12}]}]` | Menüeinträge als Array in der Eigenschaft oder JSON im Attribut: `{id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}`. Gruppen der obersten Ebene verwenden `{group: true, label, collapsible?, open?, items}`. Ohne Daten liest die Komponente eingebettete `<ul><li><a>`-Strukturen mit `data-group`, `data-collapsible` und `data-status` am li. |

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
| `open(args: object\|string)` | Objekt | Öffnet den Zweig mit dieser ID und schließt in einer Zeile nicht übergeordnete Panels. Jeder geänderte Zweig meldet `sf-menu-toggle` mit Quelle method. Ablehnungsgründe: `unknown`, `compact`, `disabled`, `already` oder `fixed` bei einer festen oder in der Zeile nicht dargestellten Gruppe. |
| `close(args: object\|string)` | Objekt | Schließt den Zweig und in der Zeilenansicht seine Unterpanels. Ablehnungsgründe: `unknown`, `compact`, `disabled`, `already` oder `fixed` bei einer festen oder in der Zeile nicht dargestellten Gruppe. |
| `toggle(args: object\|string)` | Objekt | Wechselt zwischen offenem und geschlossenem Zustand. Ablehnungsgründe: `unknown`, `compact`, `disabled`, `already` oder `fixed` bei einer festen oder in der Zeile nicht dargestellten Gruppe. |
| `closeAll()` | Objekt | Schließt offene Zeilenpanels und das Panel der Menüschaltfläche. Gruppen einer Spalte behalten ihren Zustand. Liefert bei Änderung applied, sonst refused mit already. |
| `isOpen(id: string)` | boolesch | Gibt an, ob der Zweig mit dieser ID geöffnet ist. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: statt eines leeren Menüs eine Fehlerzeile wie bei sf-search (sf-empty-state inline). `error`: Quelle nicht verfügbar, „Menü konnte nicht geladen werden“ und „Wiederholen“, das `retry` sendet; `no-access`: kein Zugriff; `refused`: Satz des Hosts (`text`), nichts zu klicken. Die nächsten `items` entfernen den Fehler. Die sf.data-Quelle (`data-sf-source`) ruft die Methode selbst auf. |
| `toggleCollapsed()` | Objekt | Führt dieselbe Aktion aus wie Cmd/Ctrl+B. Wechselt zwischen `expanded` und `rail` oder heftet ein aufgeklapptes `overlay` im Seitenfluss an und löst es wieder. Speichert den Zustand unter `remember`. Gibt `applied` zurück oder lehnt die Aktion mit `drawer` für die Smartphone-Schublade, `row` für ein horizontales Menü oder `fixed` für den Dokumentationsbaum ab. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | Ein Menülink soll im selben Browsertab geöffnet werden. Zum eigenen Routing kann die Seite den Wechsel abbrechen. Aktionen für ein anderes Fenster oder einen anderen Tab lösen das Ereignis nicht aus. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | Ein Zweig hat sich geöffnet oder geschlossen. Enthält `id` und `item` des Zweigs (`null` für den Bereich der Schaltfläche eines eingeklappten Menüs), `open` und `source`. `user` steht für Betätigung, Tastatureingabe, einen ruhenden oder wegbewegten Zeiger und den Fokuswechsel aus dem Menü. `method` steht für `open`, `close`, `toggle` und `closeAll`. Das Ereignis wird pro geändertem Zweig einmal ausgelöst. `layer` benennt, was geöffnet wurde: `overlay` oder `drawer` mit `id` und `item` gleich `null`, `flyout` mit der ID des Wurzeleintrags, `panel` für einen horizontalen Menübereich oder einen per Schaltfläche geöffneten Bereich und `inline` für einen Zweig im vertikalen Menü oder den Wechsel per `drill`. |
| `sf-menu-retry` | leeres Objekt | „Wiederholen“ im Fehler (`load-failed error`; Wörterbuch §5, `retry`): Die Komponente zeigt die Ladeanzeige, und der Host wiederholt dieselbe Anfrage (die sf.data-Quelle tut das selbst). Ein Abbrechen des Ereignisses lässt den Fehler stehen. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | Die sichtbaren obersten Bereiche haben sich geändert. hidden enthält die IDs im Mehr-Zweig in Reihenfolge, bei genügend Platz eine leere Liste. fits ist false, wenn neben dem Mehr-Menü kein Bereich mehr Platz hat. Der Container kann dann einklappen, etwa eine sf-header-site mit collapse auto. |
| `sf-menu-search` | `{ query: string, count: number }` | Der Suchtext hat sich geändert. query enthält die getrimmte Eingabe, nach Löschen eine leere Zeichenfolge. count zählt passende Einträge und Gruppenüberschriften. |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | Die tatsächliche Menüdarstellung hat sich geändert. Enthält `firstLevel`, `branches`, `panels`, `side`, `collapsed` und `resolved`, die IDs der Regeln, die die Konfiguration verändert haben. `source` lautet `user` für Cmd/Ctrl+B oder die Schaltfläche zum Anheften, `adapt` bei Änderung der Breitenstufe oder der Eingabemethode und `method` für `toggleCollapsed()`. Das Ereignis wird bei der ersten Darstellung noch nicht ausgelöst. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-menu>`, Vertrag `smart.menu`, Version `1.18.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Navigationsbereich. Geben Sie möglichst eine Beschriftung oder ein `aria-label` an. Unterstützt Tab, Eingabe, Leertaste und Escape. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## Siehe auch

- [Klassenbasierte Menüs](/de/components/navigation/menu/) verwenden statisches Markup.
- [Kontextmenü](/de/smart/navigation/context-menu/) bietet Aktionen für das gewählte Objekt.
- Rezepte: [Administrationsoberfläche](/de/recipes/navigate/admin-frame/), [Erste Darstellung](/de/recipes/progress/first-paint/), [Website-Kopfzeile](/de/recipes/navigate/site-header/)
