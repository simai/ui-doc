---
title: "Modaler Dialog"
description: "Eine abgegrenzte Aufgabe über der Seite anzeigen und beim Schließen den Fokus zurückgeben."
profile: reference
---

# Modaler Dialog

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

Ein modaler Dialog dient einer abgegrenzten Aufgabe, etwa einer Bestätigung, einem kurzen Formular oder einer Detailansicht. Solange er offen ist, bleibt der Fokus im Dialog und die Seite dahinter ist gesperrt. Beim Schließen kehrt der Fokus zum vorherigen Element zurück. Die Anwendung liefert Daten und Aktionen. Für einen längeren eigenständigen Ablauf eignet sich eine eigene Seite.

Der [klassenbasierte modale Dialog](/de/components/overlays-media/modal/) bietet dieselbe Komponente über ein Skript, das sie aus Parametern ohne `<sf-modal>` erzeugt.

## Beispiel

:::example {id="components/modal/smart-overview" label="Ergebnis"}
:::

## Markup

Geben Sie dem Dialog eine `modal-id`, eine Überschrift und Inhalte in den Slots. Eine Schaltfläche kann ihn ohne eigenen JavaScript-Code öffnen.

```html
<button type="button" data-sf-modal-open="confirm">Löschen</button>
<sf-modal modal-id="confirm" heading="Projekt löschen?" size="question">
  <p slot="content">Dieses Projekt wird endgültig gelöscht.</p>
  <button slot="footer" type="button" data-sf-modal-close>Abbrechen</button>
</sf-modal>
```

Setzen Sie am Auslöser `data-sf-modal-open` auf die `modal-id`. Innerhalb des Dialogs schließen Schaltflächen mit `data-sf-modal-close` genau diese Instanz. Befüllen Sie `header`, `content` und `footer`. `heading` liefert den Standardtitel. Die Aktionen beginnen am Zeilenanfang: zuerst die Primäraktion, danach weitere Aktionen und zuletzt das dezente „Abbrechen“. Eine getrennte Aktion wie Drucken oder Löschen erhält `data-apart` und steht am anderen Ende. Auf Smartphones teilen sich die Aktionen die Breite gleichmäßig, die Primäraktion steht zuerst. `--sf-modal-footer-gap` steuert den Abstand (Standard `--sf-space-1/3`). Eine Hilfsklasse in `footer-class` kann die Anordnung überschreiben.

## Varianten

### Position

`position` • Standard: `center` • [Attributreferenz](#attribute)

Platzieren Sie den Dialog mittig (`center`) oder oben (`top`). Für Flächen, die von einer Kante hereingleiten, einschließlich einer von unten geöffneten Fläche, verwenden Sie eine [Schublade](/de/smart/overlays/drawer/).

:::example {id="components/modal/smart-positions" label="Mitte und oberer Rand"}
:::

### Größe

`size` • Standard: `form` • [Attributreferenz](#attribute)

Wählen Sie `question` für eine einzelne Frage, `form` für ein kurzes Formular mit bis zu fünf bis sieben Feldern, `wide` für eine Tabelle, einen Vergleich oder längeren Text und `full` für eine bildschirmfüllende Aufgabe. Eine explizite `width` hat Vorrang. Auf Smartphones erscheinen zentrierte Dialoge bis zur Größe `form` als Fläche von unten in voller Breite. Ein breiter Dialog oder ein Formular mit mehr als drei Feldern füllt den Bildschirm.

:::example {id="components/modal/smart-sizes" label="Frage, Formular und breiter Dialog"}
:::

### Hintergrund

`overlay-preset="default"` dunkelt den Hintergrund einheitlich ab. Mit `focus` wird er zusätzlich weichgezeichnet. Verwenden Sie `fullscreen` für eine abgeschlossene Aufgabe, die den gesamten sichtbaren Bereich braucht.

:::example {id="components/modal/smart-overlay" label="Hintergrund"}
:::

### Dialog im Seitenfluss

Mit `display="inline"` bleibt der Dialog im normalen Seitenfluss und erzeugt keine eigene Ebene. Die Seite bleibt bedienbar. Der Fokus wird weder eingeschlossen noch beim Schließen zurückgesetzt.

Ein eingebetteter Dialog erscheint sofort ohne `open`. `close()` entfernt ihn aus dem Seitenfluss, `open()` zeigt ihn an derselben Stelle wieder. `toggle()` schaltet zwischen den Zuständen um. Auch die eigene Schließen-Schaltfläche blendet ihn aus, sofern sie sichtbar ist. Im Beispiel fehlt `open`.

:::example {id="components/modal/smart-inline" label="Dialog im Seitenfluss"}
:::

## Zustände

### Minimiert

Mit `minimizable` erscheint eine Schaltfläche zum Minimieren. Die Instanz bleibt geöffnet, ihre interaktive Ebene wird ausgeblendet. Stellen Sie eine externe Schaltfläche mit `data-sf-modal-show` zum Wiederherstellen bereit, da der Dialoginhalt im minimierten Zustand nicht erreichbar ist.

:::example {id="components/modal/smart-minimized" label="Dialog minimieren"}
:::

## Verhalten

### Schließen

Standardmäßig schließen Escape, ein Klick auf den Hintergrund oder die Schließen-Schaltfläche den Dialog. Erfordert er eine Entscheidung, setzen Sie `dismissible="false"` und bieten eindeutige Aktionen im Dialog an. Von mehreren geöffneten Dialogen verarbeitet nur der oberste Escape und Tab und sperrt die Seite.

### Inhaltsquelle

Standardmäßig verwendet `mode="inline"` die Slots. `mode="ajax"` nimmt in `src` eine URL oder den Selektor eines Seitenelements entgegen. Ein Selektor löst keine Netzwerkanfrage aus. `mode="iframe"` erzeugt ein separates Dokument. Beim Laden erscheint ein [Ladeindikator](/de/smart/feedback/spinner/) der Größe 3 über dem lokalisierten Text „Wird geladen …“. Der Ladebereich hat `role="status"` und dieselbe Beschriftung als `aria-label` für Screenreader. Das gilt auch, wenn der Dialog während `preload` geöffnet wird.

Bei Fehlern zeigt der Dialog die Meldung der Anfrage. Fehlt sie, meldet er, dass der Inhalt oder die eingebettete Seite nicht geladen werden konnte. Diese Meldungen folgen der [Seitensprache](/de/guide/size-and-type/language/). Weitere Sprachen registrieren Sie mit `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Lokaler Inhalt"}
:::

Auch Markup ohne `slot` in `<sf-modal>` wird wie bei `sf-drawer` hinter dem Inhalt von `content` eingefügt. Beispielsweise zeigt `<sf-modal modal-id="about" heading="Über uns"><p>…</p></sf-modal>` den Absatz im Dialog.

Bei externen Quellen bestimmt die Anwendung Berechtigungen, CSP, Fehlerbehandlung und vertrauenswürdige Inhalte. Ein eingebettetes Dokument belegt einen Tabstopp. Der Dialog liest keine fremden Ursprünge aus und behält seine eigene Schließen-Schaltfläche.

### Slots werden als Kopien gerendert

Beim Anbinden übernimmt `<sf-modal>` die zugewiesenen und freien Inhalte aus seinem Markup und rendert Kopien. Ein normaler Dialog setzt sie in einen eigenen Container mit `[data-sf-modal-portal]` am Ende von `body`, ein eingebetteter Dialog ins Element selbst. Erneutes Rendern kann die Kopien ersetzen. Eine vor dem Rendern gespeicherte Referenz zeigt deshalb auf einen abgetrennten Knoten. Ein dort mit `addEventListener` registrierter Handler empfängt die Ereignisse im sichtbaren Dialog nicht.

Nutzen Sie Ereignisdelegation: Lauschen Sie auf `submit` oder `click` an `document` und prüfen Sie `event.target`. Benötigen Sie das gerenderte Element selbst, suchen Sie es nach `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Formular im Dialog"}
:::

Auch bei der Feldprüfung können Sie `focusout` und `submit` an `document` abfangen und das Feld aus dem Ereignis ermitteln. `SF.Input.setState` aktualisiert die sichtbare Kopie. Ein Aufruf von `close()` im Handler gibt den Fokus an den Auslöser zurück.

### Formularprüfung im Dialog

:::example {id="smart-components/modal/validation" label="Formular prüfen"}
:::

### Dialogfläche anpassen

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` und `height` steuern unabhängige Eigenschaften. Formatieren Sie die Teile mit `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` und `footer-class`. Verwenden Sie für die Maße die Token von SIMAI Framework. Die Fläche erhält den Radius großer Blöcke (`--sf-radius--surface`), Schließen und Minimieren sind kompakte Symbolschaltflächen mit eigenem Radius.

### Dialog innerhalb eines Containers

Standardmäßig wird ein Dialog am Ende von `body` gerendert und überdeckt die Browseransicht. Liegt `<sf-modal>` in einem Element mit `data-sf-overlay-container`, bleiben Fläche und Hintergrund auf dessen Grenzen beschränkt. Der Container erhält `contain: layout`. Die Seite bleibt scrollbar. So kann eine Editorregion oder ein Beispiel einen eigenen Dialog enthalten. Die Beispiele für Formular, Inhaltsquelle und Feldprüfung verwenden dies. Dasselbe Attribut begrenzt eine [Schublade](/de/smart/overlays/drawer/#panel-innerhalb-eines-containers).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Beispiel">…</sf-modal>
</div>
```

Die Höhe des Containers bestimmen Sie auf der Seite. Der Dialog richtet sich nach seinen Grenzen.

### Methoden und Ereignisse

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` und `reloadContent()` steuern dieselbe Instanz. `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` und `sf-modal-expand` sind abbrechbar. Die zugehörigen Ereignisse `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` und `sf-modal-expanded` folgen erst nach angenommenem und abgeschlossenem Übergang. `sf-modal-content-upload` und `sf-modal-content-uploaded` melden das Laden von Inhalten.

Die Ereignisse steigen wie bei `sf-drawer` bis zu `document` auf. `event.detail.modalId` identifiziert die Quelle. `modal:ready` und `modal:update` melden den Renderzustand. Hilfsmethoden wie `onBeforeOpen()` und `onAfterOpen()` sowie an `SF.create` übergebene Handler empfangen nur Ereignisse dieser Instanz. Ein normaler Listener an einem äußeren Dialog empfängt auch die Ereignisse verschachtelter Dialoge. Prüfen Sie dort `event.detail.modalId`. Als zweites Argument sind die Optionen von `addEventListener` möglich. Beispiel: `modal.onAfterClose(handler, {once: true})` läuft einmal beim nächsten Schließen dieses Dialogs.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'Projekt löschen?',
  html: '<p slot="content">Dieses Projekt und seine Dateien werden endgültig gelöscht.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Barrierefreiheit

- Geben Sie dem Dialog mit sichtbarer `heading` oder `aria-label` einen zugänglichen Namen. Sonst verwendet er die allgemeine Bezeichnung der Seitensprache, etwa „Dialog“.
- Der geöffnete Dialog hat die Rolle `dialog` und `aria-modal="true"`. Der Fokus wechselt zur Dialogfläche, Tab und Umschalt+Tab bleiben im Dialog. Die übrige Seite ist gesperrt. Schaltfläche, Escape und `close()` stellen den Fokus nach dem Schließen am Auslöser wieder her. Tab erreicht das erste Formularfeld.
- Escape schließt den obersten Dialog, sofern `dismissible` oder `close-on-esc` nicht auf `false` steht. Ein darin geöffnetes `sf-popover` schließt zuerst. Jeder Tastendruck schließt nur die innerste Ebene, etwa Kalender, Liste oder Tooltip. Bieten Sie bei `dismissible="false"` sichtbare Aktionen zum Abschließen der Aufgabe an.
- Die Schaltflächen zum Schließen und Minimieren erhalten Namen in der Seitensprache.
- Ein eingebetteter Dialog (`display="inline"`) hat die Rolle `region` und hält den Fokus nicht fest.
- SIMAI Framework setzt am Auslöser mit `data-sf-modal-open` kein `aria-haspopup`, `aria-expanded` oder `aria-controls`. Ergänzen Sie die benötigten Attribute selbst, etwa `aria-haspopup="dialog"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `modal-id` | Zeichenfolge | leer | — | Dialog-ID für Schaltflächen mit data-sf-modal-close und data-sf-modal-hide. Standard ist die Element-ID, ersatzweise ein Name anhand der Position auf der Seite. |
| `heading` | Zeichenfolge | — | — | Titel der Standardkopfzeile. Leer gilt die Standardbezeichnung der Seitensprache. |
| `text` | Zeichenfolge | leer | — | Einfacher Text, falls kein Inhalt bereitgestellt wurde. |
| `autoload` | boolesch | nein | — | Öffnet einmal unmittelbar nach dem Rendern ohne Animation. |
| `minimizable` | boolesch | nein | — | Zeigt außer im Inline-Modus die Minimieren-Schaltfläche. minimize() und minimized blenden die offene Instanz aus. |
| `hide-modifier` | Zeichenfolge | leer | — | Klassen der Minimieren-Schaltfläche. |
| `overlay` | boolesch | ja | — | Zeigt den Hintergrund hinter dem Dialog. Eingebettete Dialoge haben keinen Hintergrund. |
| `show-header` | boolesch | ja | — | Zeigt die Kopfzeile mit Titel oder header-Slot und Schaltflächen. |
| `show-close` | boolesch | ja | — | Zeigt die Schließen-Schaltfläche, wenn der Dialog geschlossen werden darf. |
| `show-footer` | boolesch | ja | — | Rendert den footer-Slot. |
| `close-on-esc` | boolesch | ja | — | Escape darf den obersten schließbaren Dialog schließen. |
| `close-on-overlay` | boolesch | ja | — | Ein Klick auf den Hintergrund schließt den obersten schließbaren Dialog ohne Formularfelder (C159 (6)). |
| `initial-focus` | Zeichenfolge | `auto` | `auto`, `safe`, `first`, `panel` | Anfangsfokus (C25, C39). auto wählt zuerst [autofocus], bei destruktiver Aktion oder sf-confirm im Fragedialog danach das sichere Abbrechen, anschließend das erste Formularfeld (C159 (9)) oder die Dialogfläche. safe bevorzugt eine sichere Aktion, first das erste Inhaltselement ohne × der Kopfzeile, panel die Dialogfläche. |
| `preserve-scroll-gap` | boolesch | ja | — | Passt bei gesperrter Seite den Innenabstand am Zeilenende um die Breite der Scrollleiste an und verhindert Layoutsprünge. false lässt den Innenabstand unverändert. |
| `position` | Zeichenfolge | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | center oder top positionieren den Dialog. Seitenleisten (inline-start, inline-end, left, right) und von unten geöffnete Flächen gehören zu sf-drawer (C157 (1)). Die bisherigen Positionen funktionieren bis 2027-01-01 und stehen in SF.deprecations. Seitenleisten verwenden Größe 1 (24 rem). Die Standardfläche unten ist maximal 44 rem breit, hat einen Ziehgriff und schließt bei einer Wischbewegung nach unten. |
| `size` | Zeichenfolge | `form` | `form`, `question`, `wide`, `full`, `auto` | Benannte Breite (C159 (1), C39 für Fragen). form: 36 rem (kompakt 32 rem) für bis zu fünf bis sieben Felder. question: 28 rem (kompakt 26 rem), Rahmen, Titel, Inhalt und Fußaktionen am Anfang, × in der Ecke. wide: 48 rem (kompakt 44 rem) für Text, Tabellen und Vergleiche. full füllt das Fenster. auto ist der frühere Standardname. Unter sm (32 rem) erscheinen zentrierte Dialoge als untere Fläche in voller Breite, mit einer Abstandsstufe oben und gleich breiten Aktionen. Ein breiter Dialog oder ein Formular mit mehr als drei Feldern nutzt das Vollbild. |
| `mode` | Zeichenfolge | `inline` | `inline`, `ajax`, `iframe` | inline verwendet Slots, ajax lädt HTML oder einen Seitenselektor, iframe zeigt src in einem Frame. |
| `display` | Zeichenfolge | `modal` | `modal`, `inline` | modal öffnet über der Seite, inline zeigt ohne open einen Bereich im Seitenfluss. |
| `src` | Zeichenfolge | leer | — | Bei ajax die abzurufende URL oder #id eines Seitenelements, bei iframe die Frame-URL. |
| `preload` | boolesch | ja | — | Lädt src vor dem Öffnen. Mit false erst beim ersten Öffnen. |
| `fullscreen` | boolesch | nein | — | Füllt die Browseransicht. |
| `width` | Zeichenfolge | leer | — | Breite als CSS-Länge. Setzt --sf-modal-width. |
| `height` | Zeichenfolge | leer | — | Höhe als CSS-Länge. Setzt --sf-modal-height. |
| `backdrop-blur` | Zeichenfolge | leer | — | Weichzeichnet die Seite im Hintergrund. Ohne Wert oder mit true gilt blur-type. Alternativ none, small, medium oder large. |
| `blur-type` | Zeichenfolge | `medium` | `none`, `small`, `medium`, `large` | Stärke für backdrop-blur. |
| `overlay-preset` | Zeichenfolge | `default` | `default`, `focus` | Standard ist ein gemeinsamer schwarzer Hintergrund mit 64 % Deckkraft. focus zeichnet den Hintergrund zusätzlich leicht weich. |
| `overlay-class` | Zeichenfolge | leer | — | Hintergrundklassen, die zuletzt angewendet werden und die Standardgestaltung überschreiben. |
| `close-class` | Zeichenfolge | leer | — | Klassen der Schließen-Schaltfläche. |
| `surface-class` | Zeichenfolge | leer | — | Klassen der Dialogfläche. |
| `surface-padding` | Zeichenfolge | leer | — | Innenabstand der Fläche als CSS-Länge, setzt --sf-modal-surface-padding. |
| `panel-class` | Zeichenfolge | leer | — | Klassen des Containers um die Fläche. |
| `header-class` | Zeichenfolge | leer | — | Klassen der Kopfzeile. |
| `body-class` | Zeichenfolge | leer | — | Klassen des scrollbaren Hauptbereichs. |
| `content-class` | Zeichenfolge | leer | — | Klassen der Hülle um den Slot-Inhalt. |
| `footer-class` | Zeichenfolge | leer | — | Klassen der Fußzeile. Die Schaltflächen stehen mit kleinem Abstand am Ende. Eigene Klassen haben Vorrang. |
| `unsaved` | boolesch | nein | — | Kennzeichnet ungespeicherte Änderungen. Eingaben setzen das Flag ebenfalls. sf-modal-close liefert es in detail.unsaved. Lässt der Handler das Schließen zu, fragt ein Dialog mit Feldern vor Escape, ×, Abbrechen oder einem Klick außerhalb nach (C159 (6)). Die erste rote Aktion „Nicht speichern“ schließt. „Weiter bearbeiten“ ist dezent, erhält zunächst den Fokus und hält den Dialog offen. Primäraktion, angenommene Antwort und close() per Skript umgehen die Rückfrage. |
| `dismissible` | boolesch | ja | — | Mit false schließen weder Escape, Hintergrund noch Schließen-Schaltfläche. Verwenden Sie close() oder eigene Aktionen. |
| `open` | boolesch | nein | — | — |
| `minimized` | boolesch | nein | — | — |
| `aria-label` | Zeichenfolge | leer | — | — |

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
| `open(args?: object\|boolean)` | Objekt | Öffnet den Dialog oder holt ihn in den Vordergrund. Sendet zunächst das abbrechbare sf-modal-open und nach dem Rendern sf-modal-opened. Lädt bei gesetztem src externe Inhalte. options.animate oder ein boolesches Argument steuert die Animation. Gibt das Element zurück. |
| `close(args?: object)` | Objekt | Schließt nach dem abbrechbaren sf-modal-close mit Animation, stellt den Fokus wieder her und sendet sf-modal-closed. Beide Ereignisse enthalten options.reason (close, escape, outside, cancelled oder api, Standard api). Gibt das Element zurück. |
| `minimize()` | Objekt | Minimiert den Dialog. |
| `expand()` | Objekt | Stellt den Dialog wieder her. |
| `toggle()` | Objekt | Ruft je nach Zustand close() oder open() auf und gibt das Element zurück. |
| `reloadContent()` | Objekt | Verwirft externe Inhalte und lädt src erneut, auch bei geschlossenem Dialog und deaktiviertem preload. Gibt das Element zurück. |
| `confirm(args?: object)` | Objekt | Führt die Bestätigungsaktion aus. |
| `getSlotHtml(name: string)` | Zeichenfolge | Liefert das erfasste HTML des benannten Slots zur Prüfung. Beim Rendern platziert der Dialog die Seitenknoten. |
| `hide()` | Objekt | Minimiert die offene Ebene nach dem abbrechbaren sf-modal-minimize und sendet sf-modal-minimized. Im Inline-Modus ohne Wirkung. Gibt das Element zurück. |
| `show()` | Objekt | Stellt den minimierten Dialog nach dem abbrechbaren sf-modal-expand wieder her und sendet sf-modal-expanded. Gibt das Element zurück. |
| `setSrc(src: string)` | Objekt | Setzt src, bricht die aktuelle Anfrage ab, leert externe Inhalte und lädt die neue Quelle, wenn Laden zulässig ist. Gibt das Element zurück. |
| `getModalRoot()` | Objekt oder null | Liefert das gerenderte Element .sf-modal oder vor dem Rendern null. |
| `onKeyDown(event: KeyboardEvent)` | leer | Interner keydown-Handler am Dokument. Escape schließt bei erlaubtem close-on-esc den obersten offenen Dialog, Tab bleibt darin. Nicht direkt aus der Anwendung aufrufen. |
| `resetRemoteContent()` | leer | Verwirft externes HTML, Fehler- und Ladezustand und bricht eine laufende Anfrage ab. |
| `clearPortal()` | leer | Entfernt den gerenderten Inhalt und einen vorhandenen Portalwurzelknoten. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-open` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-opened` nur an dieser Instanz. Gibt das Element zurück. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-close` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterClose(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-closed` nur an dieser Instanz. Gibt das Element zurück. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-minimize` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterHide(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-minimized` nur an dieser Instanz. Gibt das Element zurück. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-expand` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterShow(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-modal-expanded` nur an dieser Instanz. Gibt das Element zurück. |
| `onModalReady(handler: function, options?: object\|boolean)` | Objekt | Ruft bei bereits gerendertem Dialog den Handler sofort mit modal:ready auf, andernfalls registriert er ihn für dieses Ereignis der Instanz. Gibt das Element zurück. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für modal:update nur an dieser Instanz. Gibt das Element zurück. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Nach der ersten Darstellung. Steigt mit composed: true auf. detail.modal bezeichnet die auslösende Instanz. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Nach weiteren Darstellungen. Steigt mit composed: true auf. detail.modal bezeichnet die auslösende Instanz. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-modal>`, Vertrag `smart.modal`, Version `1.11.4` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Dialog angekündigt. Vergeben Sie eine Überschrift oder `aria-label`. Tab und Umschalt+Tab bleiben im Dialog. Escape schließt die oberste Ebene und stellt den Fokus wieder her. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## Siehe auch

- [Schublade](/de/smart/overlays/drawer/) für modale und nichtmodale Seitenleisten, angedockte Flächen und von unten geöffnete Bereiche.
- [Popover](/de/smart/overlays/popover/) für eine kleine Fläche neben einer Schaltfläche.
- [Klassenbasierter modaler Dialog](/de/components/overlays-media/modal/) für dieselbe Funktion ohne `<sf-modal>`.
- Rezepte auf Englisch: [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/), [Dialog mit Formular](/de/recipes/edit/dialog-form/) und [Löschen](/de/recipes/remove/delete/).
