---
title: "So funktioniert der Loader"
description: "Das Framework ist umfangreich. Eine einzelne Seite benötigt meist nur einen kleinen Teil davon."
---

# So funktioniert der Loader

Der Loader erkennt Framework-Klassen und -Tags im Markup und lädt die benötigten Module. Dieser Abschnitt erklärt Laderegeln, Abhängigkeiten, Cache, Ereignisse und Komponentenpakete.

## Grundprinzip

Jede Seite nutzt nur einen Teil des Frameworks. Der Loader untersucht das fertige Markup, erkennt die vorhandenen Framework-Klassen und -Tags und lädt die zugehörigen Module: CSS und, sofern vorhanden, JavaScript.

Für Seitenautoren gilt daher: **Verwenden Sie die Framework-Klassen und -Tags im Markup. Das Laden der Dateien übernimmt der Loader.** Er berücksichtigt auch später eingefügtes Markup (siehe [Änderungen an der Seite beobachten](#änderungen-an-der-seite-beobachten)).

## Laderegeln

Jedes Modul besitzt im Quellcode eine Datei `rule.js`. Ihre Regel beschreibt, an welchem Markup der Loader den Bedarf für das Modul erkennt. Der Build fasst die Regeln im Register `SF.RuleLoader` zusammen (in der Distribution: `distr/rule/`). Komponentenpakete liefern eigene Regeldateien mit (siehe [Komponentenpakete](#komponentenpakete)).

Es gibt drei Arten von Regeln.

**Hilfsklasse.** Ein regulärer Ausdruck prüft den Klassennamen. Der Regelschlüssel enthält Modulname und Haltepunkt:

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

Der Ausdruck ist hier gekürzt. Die Klasse `gap-2` trifft zu, also lädt der Loader das Modul `gap/default`.

**Reguläre Komponente.** Ein Objekt enthält den Ausdruck und die Angabe, welche Dateien geladen werden:

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Smart-Komponente.** Ein Objekt enthält Tags und Abhängigkeiten:

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

Regeln für Smart-Komponenten tragen das Präfix `cl-`, die Ordner in der Distribution dagegen nicht: `cl-input-date` → `smart/input-date/`. Dies ist ein interner Name. Verwenden Sie in Markup und Projektcode ausschließlich das Tag `<sf-input-date>`.

`distr/rule/rule.json` enthält die vollständigen Release-Regeln mit Namen, Tags, Art und Abhängigkeiten. Der Kern enthält dieselben Regeln in `distr/core/js/core-rules.js`.

## Module für Hilfsklassen und Haltepunkte

Hilfsklassen sind nach Aufgaben in Module gegliedert (`gap`, `display`, `font-size` …). Jedes Modul hat getrennte Dateien für die Haltepunkte `default`, `sm`, `md`, `lg`, `xl` und `xxl`. Einige Module haben zusätzlich Dateien für Zustände wie `hover`, `focus`, `focus-visible` und `active`. Die Klasse `gap-2` lädt nur `utility/gap/default/`. Bei der bedingten Klasse `md:` kommt `utility/gap/md/` hinzu. Die Syntax erläutert [Bedingungen](/de/guide/utilities/conditions/).

Manche Module besitzen ein zusätzliches Paar (`width-ext`, `background-size-ext`). Es enthält seltener verwendete Werte und wird erst geladen, wenn einer dieser Werte auf der Seite vorkommt.

Der Loader bildet die Dateiadresse aus Modulname und Typ:

| Merkmal | Adresse |
| :--- | :--- |
| Hilfsklasse `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Komponente `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` und `…/js/buttons.min.js` |
| Smart `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Smart-Komponente `cl-catalog` aus Paket `shop` | `<base>/catalog/js/catalog.min.js`, wobei `<base>` das Paketverzeichnis ist (siehe [Komponentenpakete](#komponentenpakete)) |

Die Tabelle zeigt die standardmäßig geladenen minifizierten Dateien. Im Debugmodus verwendet der Loader dieselben Adressen ohne `.min` (siehe [Minifizierte Dateien](#minifizierte-dateien)).

Eine Smart-Komponente lädt standardmäßig kein eigenes CSS. Ihr Aussehen erhält sie über Klassen der regulären Komponente, die als Abhängigkeit geladen wird.

## Abhängigkeiten

Das Feld `relation` enthält die für den Betrieb erforderlichen Module. Für `<sf-input-date>` sind das die reguläre Kalenderkomponente, das Smart-Eingabefeld, Schaltflächen, Symbolschaltflächen und Symbole. Der Loader lädt die Abhängigkeiten zuerst und wartet auf ihre Bereitschaft. Sie müssen auf der Seite nur ein Tag angeben.

Jede Abhängigkeit wird pro Seite nur einmal geladen, auch wenn mehrere Komponenten sie benötigen.

**Verzögerte Abhängigkeit.** Einige Funktionen erscheinen erst später oder gar nicht, etwa ein Filtereditor, eine Datumsauswahl oder ein Zelleneditor für einen bestimmten Datentyp. Eine solche Abhängigkeit kennzeichnet die Regel mit `lazy: true`. Beispiel aus der Regel `sf-table` des Pakets `pro`:

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

Weder die Komponente noch die erste Darstellung warten auf eine verzögerte Abhängigkeit. Nach `sf-loader-ready` lädt der Loader solche Module in kleinen Gruppen, sobald der Browser frei ist. Bei ausdrücklicher Anforderung über `SF.Loader.ensurePlugin('cl-input-date')` oder sobald das Element im Markup erscheint, lädt er es sofort. Code, der ein solches Element erstellt und gleich verwendet, wartet zuerst auf `customElements.whenDefined('sf-input-date')`.

## Beim Öffnen der Seite

1. **Kern.** `core.js` setzt auf `<html>` die Theme-Klasse anhand des Cookies `sf-theme` oder der Systemeinstellung, ergänzt ein fehlendes Attribut `dir` und verbirgt `body`, bis die Darstellung bereit ist. So blitzt ungestaltetes Markup nicht kurz auf.
2. **Regeln und Loader.** Der Kern lädt das Regelregister und den Loader nach.
3. **Cache.** Wurde die Seite schon einmal geöffnet und sind `cacheVersion` und `pluginListVersion` gesetzt, startet der Loader sofort die Module aus der gespeicherten Liste, noch vor der Markup-Auswertung (siehe [Cache und Versionen in URLs](#cache-und-versionen-in-urls)).
4. **Markup auswerten.** Nach dem Laden des Dokuments durchsucht der Loader das DOM nach Smart-Tags, Symbolen, Attributen und Klassen und gleicht sie mit den Regeln ab. `script`, `style`, `head`, `meta`, `link` und Elemente mit `data-sf-observer="ignore"` überspringt er einschließlich ihres Inhalts. Inline-SVG wird ausgewertet: Klassen auf `<svg>`, `<g>` und Formen wie `svg-*`, `fill-*` und `stroke-*` lösen die zugehörigen Module aus.
5. **Module laden.** Erkannte Module und ihre Abhängigkeiten werden parallel geladen. Layoutmodule für Container, Flex, Grid, Abstände und Größen haben Vorrang. Sobald das erste Smart-Element in der Warteschlange steht, fordert der Kern die [gemeinsame Basis der Smart-Komponenten](#gemeinsame-basis-der-smart-komponenten) an.
6. **Bereitschaft melden.** Sobald die erste Gruppe von Modulen und gegebenenfalls die gemeinsame Basis bereit sind, sendet der Loader `sf-loader-ready`. Anschließend wird `body` sichtbar.
7. **Verzögerte Abhängigkeiten.** Nach `sf-loader-ready` lädt der Loader weitere Abhängigkeiten nach (siehe [Abhängigkeiten](#abhängigkeiten)).

Dauert der Ladevorgang länger als 300 ms, erscheint eine Ladeanzeige. Mit `SF_BOOT_CONFIG = {preloader: {enabled: false}}` können Sie sie ausschalten.

## Änderungen an der Seite beobachten

Nach dem ersten Durchlauf verfolgt der Loader über `MutationObserver` neue Knoten sowie geänderte Klassen und Attribute. Er sammelt die Änderungen rund 100 ms lang und wertet sie gemeinsam aus. Das Einfügen eines größeren Fragments löst so nur eine Prüfung aus.

Über AJAX geladenes, von einem clientseitigen Template erzeugtes oder per Skript eingefügtes Markup erhält seine Module ebenso wie das ursprüngliche Dokument.

Markieren Sie Bereiche, die der Loader überspringen soll, etwa fremde Widgets oder Code-Editoren, mit `data-sf-observer="ignore"`.

Bei Seitenwechseln mit Hotwire Turbo setzt der Loader seinen Zustand zurück und wertet die neue Seite neu aus.

## Cache und Versionen in URLs

Der Loader verwendet drei unterschiedliche Speichermechanismen.

**Modulliste der Seite.** Nach dem Laden speichert der Loader die benötigten Module in `localStorage`. Die Liste und die Angaben zu fehlenden Dateien bleiben über einen Seitenneustart hinweg nur erhalten, wenn beide Kennungen `cacheVersion` und `pluginListVersion` gesetzt sind. Andernfalls leert der Loader den Speicher beim Start. Der Schlüssel leitet sich aus der Seitenadresse ab. Endet sie mit einer Objekt-ID, entfällt dieses letzte Segment, damit Detailseiten desselben Typs eine gemeinsame Liste nutzen. Beim nächsten Aufruf lädt der Loader bekannte Module sofort. Er wertet das tatsächliche Markup weiterhin aus und lädt fehlende Module nach.

**Versionskennung in URLs.** Ist `cacheVersion` oder `pluginListVersion` gesetzt, hängt der Loader an jede Dateiadresse den Parameter `sf_v=<Version>` an. Eine neue Kennung erzeugt neue URLs. Browser und CDN liefern damit keine veralteten Dateien aus. Bei einer Änderung leert der Loader auch seine gespeicherte Liste.

**Werte der Kennungen.** Jede nicht leere Zeichenfolge ist zulässig. Der Loader vergleicht sie unverändert mit dem gespeicherten Wert. Bei einer eigenen Kopie der Distribution setzen Sie beide Kennungen auf die Release-Kennung, etwa `ui-87018fb0417e`. Der Wert ändert sich dann genau mit dem Release (siehe [Globale Einstellungen](/de/guide/connection/project-setup/#globale-einstellungen)).

**Liste fehlender Dateien.** Fehlt das JavaScript eines Moduls, merkt sich der Loader dies und fragt es nicht erneut an. Fehler beim Laden von CSS speichert er nicht. Er entfernt die unvollständige Einbindung und versucht es beim nächsten Seitenaufruf erneut.

Öffnen Sie die Seite mit `?loader_clear=Y`, um die gespeicherte Liste zurückzusetzen. Cache-Einträge tragen ein formatspezifisches Präfix. Einträge in einem anderen Format überspringt der Loader und baut den Cache neu auf.

## Vorgefertigter Ladeplan für den Produktivbuild

Bei der dynamischen Erkennung muss der Loader das Markup auswerten, bevor die Seite erstmals angezeigt wird. Mit einem eigenen Build können Sie die benötigten Module vorab ermitteln und selbst einbinden. Die Distribution `ui` enthält dafür das Planungswerkzeug `scripts/plan-framework-assets.py`. Es liest das fertige HTML und dasselbe Regelregister wie der Loader und liefert den Dateiplan für die erste Darstellung.

Vor dem Start des Kerns gibt das Projekt über `window.SF_PRELOADED` an, welche Module bereits eingebunden sind. Der Loader verhält sich dann wie folgt:

- Er behandelt die aufgeführten Module als geladen.
- Er lässt `body` sichtbar und meldet sofort Bereitschaft.
- Er übernimmt keine Modulliste aus `localStorage`.
- Er erkennt später hinzugefügte Inhalte weiterhin und lädt die nötigen Module nach.

Projekte ohne eigenen Build benötigen keine Anpassung. Ohne `SF_PRELOADED` bleibt die dynamische Erkennung aktiv.

## Minifizierte Dateien

Der Loader lädt minifizierte Moduldateien: `<Name>.min.js` und `<Name>.min.css`. Den Kern können Sie in beiden Formen einbinden: `core/css/core.min.css` und `core/js/core.min.js` sind minifiziert, `core/css/core.css` und `core/js/core.js` lesbar. Ein minifizierter Kern lädt seine Kernmodule ebenfalls minifiziert. Fehlt die minifizierte Version eines Moduls, lädt der Loader einmalig die reguläre Datei.

Für die Fehlersuche können Sie lesbare Module auf drei Arten aktivieren:

- `window.SF_BOOT_CONFIG = {minified: false}` vor `core.js` setzen,
- `?sf-debug` als Parameter an die Seitenadresse anhängen oder
- das Attribut `data-sf-debug` auf `<html>` setzen.

Diese Einstellungen steuern die vom Loader geladenen Module. Für die Bestandteile des Kerns ist die eingebundene Kerndatei maßgeblich: `core.js` lädt lesbare Dateien, `core.min.js` minifizierte. Eine von der Seite bereits in einer der beiden Formen eingebundene Datei lädt der Loader nicht erneut.

Lesbare Moduldateien gibt es nur in der vollständigen Distribution aus dem Repository `ui`. Das npm-Paket `@simai-studio/ui` für das CDN enthält die Module der Hilfsklassen, regulären Komponenten und Smart-Komponenten nur minifiziert, den Kern in beiden Formen (siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket)). Fehlt die lesbare Datei, versucht der Loader einmal die minifizierte Variante. Das gilt für Stylesheets und Skripte. Auch im Debugmodus werden Smart-Komponenten vom CDN daher korrekt registriert, ihre Module bleiben jedoch minifiziert. Verwenden Sie zum Lesen der Moduldateien eine eigene Kopie der Distribution.

## Gemeinsame Basis der Smart-Komponenten

Die Smart-Komponenten einer Seite nutzen eine gemeinsame Basis: `core/js/smart-base.js`, minifiziert `smart-base.min.js`. Sie enthält Lit, die Basisklasse der Smart-Komponenten, Unterstützung für die Seitensprache, Positionierung und Abstände der Bedienelemente. Mit dem ersten Smart-Element in der Warteschlange lädt der Kern die Basis passend zur eigenen Form: neben `core.min.js` die Datei `smart-base.min.js`, neben `core.js` die Datei `smart-base.js`. Ohne Smart-Elemente wird die Basis nicht angefordert.

Die Smart-Module selbst enthalten diese Basis nicht. Sie warten über `SF.runtimeModule(id)` und registrieren ihr Element, sobald sie bereitsteht. Warten Sie deshalb auf `SF.whenDefined(Name)` oder `customElements.whenDefined(Name)`, bevor Sie auf das Element zugreifen. Beim Eintreffen der Basis empfängt `window` das Ereignis `sf-runtime-ready`.

Bei manueller Skripteinbindung ohne Loader setzen Sie `smart-base.js` hinter `core.js`. Ohne Core muss das Skript vor den Modulen der Smart-Komponenten stehen.

## Symbole

Die Schrift Material Symbols enthält weit mehr Zeichen als eine einzelne Seite benötigt. Der Loader erkennt verwendete Symbole (`.sf-icon` und `<sf-icon>`), fordert beim Symboldienst eine Schriftdatei mit genau diesen Zeichen an und wechselt zur neuen Datei, sobald sie geladen ist. Weitere Symbole lösen eine erweiterte Teilmenge aus. Die drei Varianten (`outlined`, `rounded`, `sharp`) werden getrennt behandelt.

Bereits dargestellte Symbole bleiben sichtbar, bis die neue Schrift vollständig geladen ist. Nur ein Symbol mit neu hinzugekommenem Namen wartet. Wechselt beispielsweise eine Theme-Schaltfläche von `light_mode` zu `dark_mode`, bleibt das Symbol so lange verborgen. Dadurch erscheint sein Name nicht kurz als normaler Text.

Bei Ausfall des Dienstes verwendet der Loader die vollständigen Schriftdateien aus der Distribution (`<sfPath>/component/icons/fonts/`) und protokolliert eine Diagnose pro Variante. Er verwendet `@latest` nicht. Das Markup bleibt gleich, eine Pflichtkonfiguration gibt es nicht. Unter `icons` in `SF_BOOT_CONFIG` können Sie Aktivierung, Standardvariante und Dienstadresse anpassen.

Jede Anfrage liefert eine Schriftdatei mit allen bisher erkannten Symbolen. Erscheint ein Symbol erst mit nachgeladenen Daten, muss die Schrift erneut angefordert werden. Deklarieren Sie solche Symbole frühzeitig in `SF_BOOT_CONFIG.icons.preload` als Namen oder Einträge `{icon, weight, filled, grade, opticalSize, type}`. Kennt eine Komponente die Namen erst zur Laufzeit, kann sie dieselben Einträge an `SF.Loader.preloadIcons([...])` übergeben, damit sie bereits in die erste Anfrage eingehen. Während die Schrift lädt, trägt das Wurzelelement `data-sf-icons="subset-pending"` und die Symbole bleiben verborgen. Einzelheiten unter [Symbole](/de/components/content/icons/#javascript).

## Ereignisse des Loaders

| Ereignis | Ziel | Zeitpunkt |
| :--- | :--- | :--- |
| `sf-loader-init` | `window` | Der Loader wurde erstellt. `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers` und `SF.RuleLoader.registerPackage` stehen bereit. Gleichzeitig wird `SF.ready` ausgeführt. Später registrierte Listener verpassen das Ereignis. Warten Sie in diesem Fall auf `SF.ready`. |
| `sf-loader-ready` | `window` | Die erste Modulgruppe ist geladen. Das Ereignis wird nur einmal ausgelöst. Ein nachträglich registrierter Listener empfängt es nicht. |
| `sf-runtime-ready` | `window` | Die gemeinsame Basis der Smart-Komponenten ist geladen, einschließlich der Module, gegen die ihre Skripte gebaut wurden (siehe [Gemeinsame Basis der Smart-Komponenten](#gemeinsame-basis-der-smart-komponenten)). |
| `sf-smart-base-ready` | `window` | Die Basisklasse der Smart-Komponenten ist geladen, `SF.smart` steht bereit. Das Ereignis wird einmal pro Seite gesendet. Verlässlicher ist `await SF.loadSmartBase()`, da das Promise auch nach dem Laden der Basis erfüllt wird. |
| `sf-theme-change` | `window` | Das Theme oder die Theme-Auswahl hat sich geändert. `detail: {theme, preference}`. Das Ereignis wird auch beim Start ausgelöst, sobald der Loader erstmals das Theme auswählt (siehe [Theme-Auswahl auf der Seite](/de/guide/colour/themes/#auswahl-des-farbschemas-für-eine-seite)). |
| `component:ready` | `document` | Eine reguläre Komponente wurde registriert (`detail.name` ist ihr Name im Register, z. B. `Inputs`). Das Objekt `SF.<Name>` ist zu diesem Zeitpunkt bereits gesetzt. |

**Ab wann ist der jeweilige Name `SF.*` verfügbar?** Der Kern lädt in mehreren Schritten. Direkt nach Ausführung von `core.js` steht nur ein Teil der API bereit. Bei zu frühem Zugriff erhalten Sie `undefined` oder `TypeError`.

| API | Verfügbar ab | So warten Sie darauf |
| :--- | :--- | :--- |
| `SF.Composition`, `SF.Position`, `SF.Mask`, `SF.RegionNavigation` ([Navigation über Seitenbereiche](/de/guide/layouts/building/region-navigation/)), `SF.Effects` ([Hintergrundeffekte](/de/guide/layouts/building/background-effects/)), `SF.Preferences` ([Persönliche Ansicht](/de/guide/smart-components/view-preferences/)), `SF.notify` und `SF.notifications` ([Benachrichtigungen](/de/guide/functions/actions/notify/)), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready` sowie das zunächst leere Regelobjekt `SF.RuleLoader` | Direkt nach Ausführung von `core.js` | Kein Warten erforderlich |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Gemeinsam nach dem asynchronen Laden des Loaders | `await SF.ready` (siehe Beispiel unten) |
| `SF.Loader.theme` (`light` oder `dark` für das aktive Seitentheme) und `SF.Loader.themePreference` (`system`, `light` oder `dark` für die Auswahl der Person) | Zusammen mit `SF.Loader`. Werte liegen vor, sobald der Loader beim Start das Theme ausgewählt hat. | Ereignis `sf-theme-change`, erstmals beim Start |
| `SF.smart` (`SfBaseElement`, `html`, `nothing` und Hilfsfunktionen) | Zusammen mit der Basis der Smart-Komponenten: mit dem ersten Smart-Element auf der Seite oder nach `await SF.loadSmartBase()`. Fehlen Smart-Elemente, steht es nicht bereit. | `await SF.loadSmartBase()` nach `sf-loader-init` |
| Objekte der klassenbasierten Komponenten: `SF.Input`, `SF.Toast`, `SF.Tabs` und weitere | Erst wenn der Loader die Komponente anhand ihres Markups geladen hat. Ohne entsprechendes Markup existiert das Objekt nicht. | Nach `sf-loader-init`: `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. Ist die Komponente bereits geladen, wird die Funktion sofort aufgerufen, andernfalls nach der Registrierung, sobald `SF.<Name>` zugewiesen ist. Das erste Argument ist der Name im Komponentenregister (`Inputs`, `Modal`). Dieser kann vom Objektnamen (`SF.Input`) abweichen. |
| Smart-Element auf der Seite | Nach Laden und Registrieren seines Tags | `await SF.createAsync('input-date')` für ein neues Element, bei vorhandenem Markup zuerst `await SF.whenDefined('sf-input-date')`, dann `await element.whenRendered()` (siehe [Auf Bereitschaft warten](/de/guide/smart-components/page/#betriebsbereitschaft-abwarten)) |

Dieses Beispiel wartet auf Loader und Smart-Basis. Es funktioniert sowohl vor als auch nach `sf-loader-init`.

```js
const SF = await window.SF.ready;   // window.SF, Loader bereits verfügbar
await SF.loadSmartBase();           // anschließend verfügbar SF.smart
```

**`SF.ready` signalisiert die Bereitschaft des Loaders.** Es steht in `window.SF` direkt nach Ausführung von `core.js` vor dem nächsten Skript bereit:

- `await SF.ready`, `SF.ready.then(fn)` und `Promise.resolve(SF.ready)` werden mit dem Wert `window.SF` erfüllt, sobald der Loader `sf-loader-init` sendet. Spätere Aufrufe erhalten das bereits erfüllte Promise. Es wird nie abgelehnt.
- Der Funktionsaufruf `SF.ready(fn)` führt `fn` aus, sobald der Loader bereit und das Dokument geparst ist. Sind beide Bedingungen bereits erfüllt, läuft der Aufruf synchron.
- Pro Seite gibt es ein `SF.ready`. Ein zweites `core.js` oder ein Komponentenbuild ersetzt es nicht.
- Ein Skript vor `core.js` kann das Objekt noch nicht lesen. Es stellt seine Funktion in `SF_ON_READY`. Nach `SF.ready` wird sie mit `window.SF` aufgerufen:

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

Beachten Sie dabei:

- `SF.whenDefined()` lädt selbst keine Dateien. Das Promise wird erst erfüllt, wenn das Tag definiert ist, etwa weil das Element bereits im Markup steht oder anderweitig geladen wurde. Verwenden Sie für ein noch nicht vorhandenes Element `SF.createAsync()`. Diese Funktion erstellt das Element, lädt das Modul und wartet auf die Tag-Registrierung.
- Kurznamen in `SF.create()`, `SF.createAsync()` und `SF.whenDefined()` bezeichnen Framework-Elemente: `'button'` steht für `sf-button`. Der vollständige Name eines Paketelements (`shop-catalog`) bleibt erhalten, sofern er in einer Paketregel steht (siehe [Komponentenpakete](#komponentenpakete)).
- **Sie können bereits vor dem Eintreffen der Paketregeln auf ein Paket-Tag warten.** Wird `SF.whenDefined('shop-catalog')` vor der Registrierung der Regeln aufgerufen, wartet die Funktion auf `shop-catalog` und `sf-shop-catalog`. Sobald der erste der beiden Namen definiert ist, wird das Promise erfüllt. Namen ohne Bindestrich bezeichnen immer Framework-Elemente.
- Soll ein Skript gleich nach `core.js` auf `SF.RuleLoader.registerPackage()` zugreifen, wartet es zunächst auf `await SF.ready`.

## Komponentenpakete

Ein **Komponentenpaket** enthält Smart-Komponenten in einem eigenen Verzeichnis, liefert eigene Laderegeln mit und nutzt denselben Loader wie das Framework. Die Paketkomponenten gehören weder zur Distribution `ui` noch zu deren Laderegeln. Ein Produkt deklariert sein Paket unter eigenem Namen (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

Das Produktpaket `pro` enthält siebzehn Elemente, darunter `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, die Gesprächselemente `sf-chat-*` und die Teile des E-Mail-Editors `sf-mail-*` und `sf-content-editor`. Die Distribution `ui` und die Regeln des Kerns enthalten sie nicht. Seiten, die sie verwenden, deklarieren das Paket `pro` (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)). Der fertige Build von `pro` erscheint als Release im Repository `simai/ui-pro` (siehe [Fertiger Build des Pakets `pro`](/de/guide/introduction/structure/#vorgefertigter-release-des-pakets-pro)). Das folgende Beispiel zeigt denselben Ablauf am fiktiven Paket `shop`.

Bis zum 1. Januar 2027 behandelt der Loader die Deklaration unter dem früheren Namen `packages.larena` als Paket `pro` und erfasst sie in `SF.deprecations` (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

Das Paket entspricht dem Standard `simai.component-package` (siehe [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package)) und wird mit `sf-build` gebaut (siehe [Paket bauen: `sf-build`](/de/guide/introduction/structure/#ein-paket-bauen-sf-build)). Paketdeklaration und Regeldatei bilden den Erweiterungspunkt des Loaders. Das Paket fügt eigene Komponenten hinzu, ohne Framework-Dateien oder -Code zu ändern (siehe [Prinzipien](/de/guide/introduction/principles/), Prinzip 8). Der Standard in Version 1.1.1 prüft Paketmanifeste mit demselben Schema 2.5.0 wie Framework-Komponenten. Version 1.0.0 schrieb noch das Schema 2.2.0 vor. Die Anforderungen sind gleich geblieben.

**Paket deklarieren.** Vor der Einbindung von `core.js` gibt die Seite unter `window.SF_BOOT_CONFIG.packages` die Verzeichnisse der Pakete an. Das folgende Beispiel verwendet eigene Kopien des Frameworks und des Pakets `shop`:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Beachten Sie dabei:

- Binden Sie die Regeldatei nicht als Skript ein. Der Loader lädt `<base>/rule.js` selbst vor der ersten Markup-Auswertung.
- Ein Paket-Tag wie `<shop-catalog>` verwenden Sie wie jedes andere Smart-Tag. Seine Dateien lädt der Loader aus dem Paketverzeichnis.
- Paketkomponenten erben von `SfBaseElement`. Wie Framework-Komponenten verwenden sie die Seitensprache und werden bei `SF.language.use()` neu dargestellt.

**Präfix für Paketelemente.** Paketelemente verwenden das Präfix ihres Anbieters (`shop-catalog`). Das Framework-Präfix `sf-` ist für Framework-Elemente vorgesehen (siehe [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package)). Der Loader lädt jedes in einer Paketregel aufgeführte Tag. Für Tags ohne Präfix `sf-` kommen nur Paketregeln infrage. Eine gesonderte Präfixeinstellung gibt es nicht. Das Tag steht in der Regel selbst. `SF.create('shop-catalog')` erhält den vollständigen Namen, während der Kurzname `SF.create('button')` das Framework-Element `sf-button` bezeichnet. Wird eine Komponente aus dem Framework in ein Paket verschoben, behält sie ihren Namen mit `sf-`. So heißen die Elemente des Pakets `pro` weiterhin `sf-table`, `sf-data-view`, `sf-property-view` und `sf-admin-menu`.

Felder der Deklaration:

| Feld | Bedeutung |
| :--- | :--- |
| Name (Schlüssel in `packages`) | Kleinbuchstaben des lateinischen Alphabets, Ziffern und Bindestriche. Der Name beginnt mit einem Buchstaben. Unter diesem Namen werden die Paketregeln gespeichert. |
| `base` | Verzeichnis mit den Komponentenordnern, aufgebaut wie `distr/smart/`: `<base>/<Ordner>/js/<Ordner>.js` und `<base>/<Ordner>/css/<Ordner>.css` |
| `rule` | URL der Regeldatei. Optional, Standardwert: `<base>/rule.js` |

**Regeldatei.** Ein reguläres Skript mit einem einzigen Aufruf von `SF.RuleLoader.registerPackage`:

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Die Paketregel hat dieselbe Form wie eine Regel für eine Smart-Komponente des Frameworks (siehe [Laderegeln](#laderegeln)). Der Loader kennzeichnet sie mit dem Paketnamen und lädt die Komponente aus dem Paketverzeichnis. Jede Abhängigkeit wird aus ihrer jeweiligen Quelle aufgelöst. Benötigt eine Paketregel `cl-icons`, kommen die Symbole aus `distr/smart/` in der Framework-Distribution.

`registerPackage` akzeptiert als zweites Argument optional den Paketordner: `{rules, base}`. Ist der Ordner sowohl dort als auch in der Seitendeklaration angegeben, hat die Seitendeklaration Vorrang. So lässt sich der tatsächliche Speicherort bei der Bereitstellung festlegen.

`registerPackage` kann auch nach dem Start der Seite aufgerufen werden. Der Loader prüft das Markup erneut und lädt die Elemente, die schon vor Eintreffen der Regel auf der Seite standen.

**Wenn ein Paket nicht geladen wird.** Der Loader sucht Paketelemente nicht unter den Smart-Komponenten des Frameworks. Er meldet einmal pro Regel in der Konsole das betroffene Tag und die Ursache:

- Die Regel nennt ein auf der Seite nicht deklariertes Paket.
- Der Paketdeklaration fehlt ein Verzeichnis `base`.
- Die Regeldatei konnte nicht geladen werden oder hat nichts registriert.

**Fehlende Dateien.** Der Loader speichert fehlende Paketdateien zusammen mit dem Paketnamen (`shop::cl-catalog`). Eine Antwort `404` aus dem Paketordner verdeckt deshalb keine gleichnamige Framework-Datei und umgekehrt (siehe [Cache und Versionen in URLs](#cache-und-versionen-in-urls)).

**Sprache.** Paketkomponenten verwenden dieselbe Seitensprache wie Framework-Komponenten. `SF.language.use()` wechselt sie für beide (siehe [Oberflächensprache](/de/guide/size-and-type/language/)).

**Paketreferenz.** Ein Framework-Release kann eine maschinenlesbare Referenz `distr/core/contracts/packages/<Name>.package.json` enthalten. Sie nennt die Paketelemente, Regeln und Ordner sowie die jeweiligen Framework-Abhängigkeiten. Die Komponentendateien selbst sind getrennt. Bei der Erstellung des Paketnachweises werden die Regeln mit der vorhandenen Referenz verglichen. Bei Abweichungen wird kein Nachweis ausgestellt (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

Für die Einbindung gelten folgende Regeln:

- Erforderlich: Deklarieren Sie das Paket vor `core.js` in `SF_BOOT_CONFIG.packages`.
- Erforderlich: Verwenden Sie den Paketbuild, dessen Nachweis den Framework-Release der Seite nennt (siehe [Versionen: Release festschreiben](/de/guide/connection/versions/)).
- Empfohlen: Liefern Sie jeden Paketbuild unter einem eigenen Pfad mit dem Quellcommit des Pakets aus, etwa `/assets/pro/<Paketcommit>/smart`. Alle Beispiele der Dokumentation folgen diesem Muster. Paketdateien erhalten dieselbe Versionskennung wie Kerndateien (siehe [Cache und Versionen in URLs](#cache-und-versionen-in-urls)). Der neue Pfad stellt neue URLs sicher.
- Legen Sie Paketdateien nicht in `distr/smart/` ab. Der Loader sucht sie dort nicht.
