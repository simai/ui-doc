---
title: "Seitenpanel"
description: "Panels von einer Bildschirmkante öffnen: modal, nichtmodal, als angedockte Spalte oder von unten."
profile: reference
---

# Seitenpanel

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

Ein Seitenpanel öffnet sich vom Bildschirmrand. Es kann als modale Fläche mit abgedunkeltem Hintergrund (Standard), als nichtmodales Panel (`modal="false"`), als angedockte Spalte (`docked`) oder als von unten einfahrende Fläche (`placement="bottom"`) erscheinen. Typische Inhalte sind Filter, Details eines Datensatzes, Formularhilfen, eine Blockbibliothek oder Eigenschaften im Seiteneditor. Die Einstellung `modal` lässt sich mit den übrigen Einstellungen kombinieren.

Die früheren Positionen `inline-start`, `inline-end` und `bottom` von `sf-modal` sind bis 2027-01-01 verfügbar und werden in `SF.deprecations.list()` gemeldet. Für neue Seitenpanels und von unten einfahrende Flächen verwenden Sie `sf-drawer`.

## Beispiel

:::example {id="smart-components/drawer/overview" label="Nichtmodales Seitenpanel" preview=sandbox}
:::

## Markup

Geben Sie dem Panel eine ID, eine Überschrift und einen Modus. Eine Schaltfläche kann es ohne eigenen JavaScript-Code öffnen.

```html
<button type="button" data-drawer="toggle" aria-controls="help">Hinweis</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Hinweis">
  <p>Der Name erscheint im Browsertab.</p>
</sf-drawer>
```

Setzen Sie am Auslöser `data-drawer="toggle"` (oder `open` bzw. `close`) und in `aria-controls` die ID des Panels. Mit `open` am Element `<sf-drawer>` erscheint es sofort. Der Kopf enthält eine Schließen-Schaltfläche. Mit `show-close="false"` blenden Sie sie aus, mit `close-placement="outside"` setzen Sie sie außerhalb der Kante. `close-label` ändert ihren Namen. `close-on-esc` und `close-on-overlay` steuern das Schließen per Escape oder Hintergrundklick.

Standardmäßig dunkelt das Panel die Seite ab, hält den Fokus fest, sperrt das Scrollen und stellt beim Schließen den Fokus am Auslöser wieder her. Beim Öffnen erhält zuerst ein Element mit `autofocus` den Fokus, danach das erste Feld, sonst das Panel selbst mit seiner Überschrift als Namen. Bei schreibgeschützten Details, einem Wert mit Kopierschaltfläche oder einer Linkliste erhält die erste Schaltfläche also nicht automatisch den Fokus. `modal="false"` entfernt Hintergrund, Scrollsperre und Fokusbegrenzung. Bei einem modalen Panel blendet `overlay="false"` nur den Hintergrund aus.

Zum Schließen verwendet das Panel die [Schließen-Schaltfläche](/de/smart/actions/close/) `sf-button-close`.

`heading` liefert einen sichtbaren Titel. Mit `label` vergeben Sie einen zugänglichen Namen ohne sichtbaren Titel.

## Varianten

### Seite

Verwenden Sie `placement="inline-start"` oder `inline-end`, damit die Seite der Schreibrichtung folgt und sich bei Rechts-nach-links-Text spiegelt. Mit `placement="bottom"` erscheint eine [Fläche am unteren Rand](#fläche-am-unteren-rand).

:::example {id="smart-components/drawer/placement" label="Öffnungsrichtung" preview=sandbox}
:::

### Größe

Drei Breiten und Vollbild stehen zur Auswahl. `size="1/2"`, `"1"` (Standard) und `"2"` entsprechen 44, 52 und 64 Zeichen der Breitenskala (`--sf-measure-44/52/64`), bei 16 px Schriftgröße also 352, 416 und 512 px. Die Breiten skalieren mit dem Text. `full` füllt die Breite ohne Eckrundung. Jede Stufe bezeichnet die Außenbreite. Auf dem Desktop hat der Inhalt beidseitig 20 px Innenabstand. Verwenden Sie für anpassbare Breiten einen [Größengriff](/de/smart/overlays/resizer/) zwischen `1/2` und `2`. Eine `width` außerhalb der Skala wird bis 2027-01-01 unterstützt und einmal in der Konsole sowie in `SF.deprecations.list()` gemeldet.

Enthält das Panel eine Nebenspalte für Datensatzbereiche oder ein Inhaltsverzeichnis, geben Sie deren Breite in `aside-width` an. Sie wird zur Panelbreite addiert, damit die Felder ihre volle Größenstufe behalten. Größe `1` mit `aside-width="240px"` ergibt 416 + 240 px. Das Panel bleibt innerhalb der Ansicht. Auf Smartphones erhöht die Spalte die Breite nicht.

Unter 44 rem füllen seitliche Panels den Bildschirm ohne Rand und Rundungen. Eine Wischbewegung zur zugehörigen Kante schließt das Panel. Es folgt dem Finger und schließt nach einer Bewegung um ein Viertel seiner Breite oder nach einem schnellen Wischen. Felder, Schaltflächen und selbstständig horizontal scrollbare Inhalte behalten ihre üblichen Gesten.

Das Beispiel verwendet eine 1280 px breite Desktopansicht und scrollt innerhalb der Beispielspalte horizontal. Unter 44 rem würden alle vier Panels den Bildschirm füllen.

:::example {id="smart-components/drawer/sizes" label="Größen" preview=sandbox viewport=desktop}
:::

### Angedocktes Panel

Mit `docked` wird das Panel zu einer Spalte mit `role="region"` neben der Seite, ohne Hintergrund, Scrollsperre und Fokusbegrenzung. Setzen Sie `data-sf-drawer-dock-host` am Seitencontainer. SIMAI Framework ergänzt auf jeder Seite einen Innenabstand entsprechend der Gesamtbreite der dort geöffneten angedockten Panels. Panels können auf beiden Seiten gleichzeitig stehen.

:::example {id="smart-components/drawer/docked" label="Angedockte Panels" preview=sandbox}
:::

Die Breite von `data-sf-drawer-dock-host` bestimmt, ob das Panel Platz reserviert. Ab dem Umbruchpunkt verschiebt es den Inhalt, darunter überlagert es ihn. Die Komponente beobachtet Breitenänderungen des Hosts. Ohne Host gilt die Breite der Browseransicht. Der Beispielhost ist schmaler als der Umbruchpunkt. Öffnen Sie die responsive Vorschau in Desktopbreite, um die Verschiebung zu sehen.

### Fläche am unteren Rand

Mit `placement="bottom"` öffnet sich die gemeinsame untere Fläche. Sie fährt nach oben ein, hat gerundete obere Ecken und bei jeder Bildschirmgröße einen 24 × 4 großen Griff. Sie ist zentriert und bis zu 44 rem breit. Mobile Menüs, Einstellungen, Formulare und Dialoge verwenden dieselbe Darstellung und lassen sich nach unten wegwischen.

- Mit `snap="auto|half|full"` wählen Sie die Ruhehöhe: Inhaltshöhe bis zum verfügbaren Platz unter der Kopfzeile, halbe oder volle verfügbare Höhe.
- Der Griff ist eine Schaltfläche der Größe 1/2. Ein Klick oder Eingabe wechselt zwischen halber und voller Höhe. Pfeil nach oben oder unten durchläuft `auto`, `half` und `full`. Jede Änderung sendet `sf-drawer-snapped`. Per Code setzen Sie die Höhe mit `setSnap()`.
- Wischen Sie am Griff oder Kopf nach unten, um die Fläche zu schließen oder von `full` auf `half` zu wechseln. Wischen nach oben öffnet die volle Höhe. Die Fläche folgt dem Finger.
- Eine modale Fläche hält den Fokus und stellt ihn beim Schließen wieder her. Escape schließt nur die oberste Ebene.
- Die Fläche berücksichtigt den sicheren Abstand am unteren Bildschirmrand. Bei reduzierter Bewegung erscheint sie ohne Animation.

Die untere Fläche liegt immer über der Seite. `docked` hat hier keine Wirkung.

:::example {id="smart-components/drawer/sheet" label="Fläche am unteren Rand" preview=sandbox}
:::

## Verhalten

### Umbruchpunkt für angedockte Panels

Standard sind 48 rem. Mit `dock-breakpoint` überschreiben Sie den Wert für ein Panel, mit `--sf-drawer-dock-breakpoint` am Wurzelelement, Host oder einem Vorfahren für mehrere. Das Attribut hat Vorrang. Erlaubt sind `rem`, `em` und `px`. Jedes Panel wertet seinen eigenen Umbruchpunkt aus. In einem Leselayout kann ein höherer Wert die Lesespalte schützen, indem die Panels früher über dem Text erscheinen. Beispiel: `--sf-drawer-dock-breakpoint: 64rem` für die Seite und `dock-breakpoint="80rem"` für ein einzelnes Panel.

Eine angedockte Spalte verwendet den Seitenhintergrund (`--sf-surface-page`) und einen Trennrand ohne Schatten. Bei zu wenig Platz erscheint sie als erhöhte Fläche mit Schatten. Das Wurzelelement meldet die Darstellung über `data-sf-drawer-column="true"` oder `"false"`. Mit `--sf-drawer-background` können Sie den Hintergrund beider Varianten anpassen.

Die geöffneten Breiten stehen in `--sf-drawer-dock-inline-start` und `--sf-drawer-dock-inline-end`. Die Höhe der Kopfzeile über angedockten Panels setzen Sie mit `--sf-drawer-dock-block-start`.

### Panels unter der Anwendungskopfzeile

Standardmäßig beginnt das Panel am oberen Fensterrand und verdeckt die Kopfzeile mit Zurück-Schaltfläche, Seitentitel und Aktionen. Setzen Sie `--sf-drawer-block-start` auf die Kopfzeilenhöhe, damit alle Panels, unteren Flächen und modalen Hintergründe erst darunter beginnen und die Kopfzeile bedienbar bleibt. Mit `block-start` versetzen Sie ein einzelnes Panel. Beim Andocken hat `--sf-drawer-dock-block-start` Vorrang, ersatzweise gilt `--sf-drawer-block-start`.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Struktur">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Vorschau">…</sf-drawer>
```

### Externer Umschalter

Steuert etwa eine mobile Fußnavigation oder eine Schaltfläche im Kopf das Öffnen und Schließen, setzen Sie `controlled`. Solange ein sichtbarer externer Auslöser mit `aria-controls` auf die Panel-ID verweist, blendet das Panel seine Schließen-Schaltfläche aus. Verschwindet der Auslöser in einem anderen Layout, kehrt sie zurück. Escape schließt weiterhin. `show-close="false"` blendet die Schaltfläche immer aus.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Struktur</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Struktur">…</sf-drawer>
```

Derselbe Umschalter kann ein angedocktes Panel ausblenden und den Platz der Seite zurückgeben. Sein `aria-expanded` ist bei sichtbarem Panel `true`, sonst `false`. Ohne `controlled` behält das angedockte Panel die Schließen-Schaltfläche.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Chats</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Chats">…</sf-drawer>
```

### Fußzeile

Setzen Sie Aktionen in `slot="footer"`. Beim Scrollen des Inhalts bleibt die Fußzeile unten. Wie in anderen Dialogen und Panels stehen die Schaltflächen am Zeilenanfang, Primäraktion zuerst, danach „Abbrechen“, mit Abstand 8 (kompakt 4). Filter verwenden „Anwenden (N)“ und anschließend „Zurücksetzen“. Eine Datensatzaktion mit `data-apart` steht am anderen Ende. Auf Smartphones teilen sich die Schaltflächen die Breite gleichmäßig. Die Trennlinie oberhalb der Fußzeile erscheint erst, wenn Inhalt darunter reicht. Die Linie unter der Kopfzeile erscheint, wenn Inhalt darunter scrollt.

```html
<sf-drawer id="filters" heading="Filter" size="1/2">
  …Felder…
  <div slot="footer">
    <sf-button text="Anwenden (3)"></sf-button>
    <sf-button text="Zurücksetzen" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filter mit Fußzeile" preview=sandbox}
:::

### Kopfzeile und Überschriften im Panel

`heading` verwendet die Größe eines Dialogtitels: fett, 20 auf dem Desktop und 16 auf Smartphones, unabhängig von der Anzeigedichte.

Inhaltsüberschriften sind eine Stufe kleiner als der Paneltitel. Auf dem Desktop sind die beiden Größen 20 und 16, auf Tablets und Smartphones 16 und 14. In Hauptbereich und Fußzeile wird `h1` in der Größe von `h5`, `h2` bis `h4` in der von `h6` dargestellt. Screenreader behalten die ausgezeichneten Überschriftenebenen bei. Abstände und Reihenfolge gliedern die Bereiche. Explizite Größen der Seite bleiben erhalten.

Neben Titel und Schließen-Schaltfläche kann der Kopf eine Aktion in `slot="header-action"` enthalten, etwa „Bearbeiten“ bei einem Datensatz. Geben Sie dieser Aktion und den Schaltflächen in `edge` die Größe `1/3`, damit sie zur Schließen-Schaltfläche passen. Eine Standardschaltfläche wäre höher. Weitere Aktionen gehören in die Fußzeile. Auf Touchscreens sind die Trefferflächen für Schließen, Zurück und die Kopfaktion 44 px groß.

### Schaltflächen an der Kante

Schaltflächen in `edge`, etwa „Vollansicht öffnen“ und „Link kopieren“, bilden mit der Schließen-Schaltfläche (`close-placement="outside"`) eine Spalte außerhalb des Panels. Wie bei Bedienelementen über einem Foto verwenden sie in beiden Farbschemata einen dunklen Kreis mit weißem Symbol. Nur bei genügend Platz stehen sie außen. Im Vollbild (Smartphone oder `size="full"`) oder bei zu wenig Platz rücken sie als gewöhnliche Symbolschaltflächen in die Kopfzeile, die Schließen-Schaltfläche zuletzt.

```html
<sf-drawer id="record" heading="Bestellung 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Bearbeiten"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Vollansicht öffnen"></sf-button-icon>
  …
</sf-drawer>
```

### Weiteres Panel aus einem Panel öffnen

Ein weiteres Panel von derselben Kante ersetzt den Inhalt am selben Platz. In der Kopfzeile erscheint ein Zurück-Pfeil. Zurück und Escape stellen den vorigen Inhalt wieder her. Schließen-Schaltfläche, Hintergrundklick und Wischgeste schließen das gesamte Panel. Beide Ansichten teilen sich einen Hintergrund. Für eine eigene Ebene verwenden Sie die gegenüberliegende Kante oder einen [modalen Dialog](/de/smart/overlays/modal/).

Das Beispiel zeigt Bestelldetails mit Kopfaktion und Schaltflächen an der Kante. Ein Klick auf den Firmennamen öffnet den Kundendatensatz im selben Panel.

:::example {id="smart-components/drawer/record" label="Datensatz mit Kantenaktionen und verschachteltem Panel" preview=sandbox}
:::

### Schließen am Auslöser ausrichten

Die Schließen-Schaltfläche richtet sich am Auslöser aus, wenn dieser mit `aria-controls` oder `data-drawer` auf das Panel verweist, auf derselben Bildschirmseite und am äußeren Zeilenrand steht, etwa als Menütaste in einer Kopfzeile. Bei `inline-start` kommt Schließen vor dem Titel. In RTL spiegelt sich die Anordnung. Liegt der Auslöser gegenüber oder öffnet das Panel etwa per `open()` oder aus einer Listenzeile, bleibt Schließen am Ende der Kopfzeile. Für untere Flächen, verschachtelte und angedockte Panels sowie außenliegende Schaltflächen gilt weiterhin ihre eigene Position.

```html
<header><sf-button-icon icon="menu" aria-label="Bereiche" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Bereiche">…</sf-drawer>
```

### Gemeinsamer Innenabstand

Kopf und Inhalt haben denselben seitlichen Innenabstand, sodass Titel und Inhalt bündig beginnen. `gutter="var(--sf-space-3)"` erhöht beide. Alternativ setzen Sie im Farbschema `--sf-drawer-gutter`. Zusätzlicher Abstand nur am Inhalt verschiebt die Ausrichtung. Klassen setzen Sie mit `overlay-class`, `panel-class`, `header-class`, `body-class` und `close-class`. `panel-style` überschreibt die Panelvariablen.

### Panel innerhalb eines Containers

Standardmäßig rendert das Panel am Ende von `body` über der Seite. Liegt `<sf-drawer>` innerhalb von `data-sf-overlay-container`, bleibt es in dessen Grenzen und nimmt seine Höhe ein. Der Container erhält `contain: layout`. Ein modales Panel darin sperrt das Scrollen der Seite nicht. So können Editorbereiche und Dokumentationsbeispiele eigene Panels enthalten, wie in den Beispielen dieser Seite. Dasselbe Attribut begrenzt einen [modalen Dialog](/de/smart/overlays/modal/#dialog-innerhalb-eines-containers).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Hinweis">…</sf-drawer>
</div>
```

Die Seite legt die Höhe des Containers fest. Das Panel füllt ihn aus.

### Methoden und Ereignisse

Mit `open()`, `close()`, `toggle()`, `getState()` und `setState(state)` steuern Sie eine Instanz. `sf-drawer-open` und `sf-drawer-close` sind abbrechbar. `sf-drawer-opened` und `sf-drawer-closed` melden abgeschlossene Übergänge, `drawer:ready` und `drawer:update` die Darstellung.

Die Ereignisse steigen wie andere `sf-*`-Ereignisse bis zu `document` auf. `event.detail.drawerId` identifiziert die Quelle. `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()` und `onAfterClose()` begrenzen Ereignisse auf eine Instanz. Normale Listener am äußeren Panel empfangen auch Ereignisse verschachtelter Panels. Prüfen Sie dort `event.detail.drawerId`.

Im Beispiel kennzeichnet `unsaved` ungespeicherte Änderungen. Der Handler in `onBeforeClose()` verhindert das Schließen über Schaltfläche, Escape oder Hintergrundklick, bis die Änderungen gespeichert oder verworfen wurden. Das Protokoll zeigt jede Anforderung und ihren Grund.

:::example {id="smart-components/drawer/unsaved" label="Panel mit ungespeicherten Änderungen" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Barrierefreiheit

- Geben Sie dem Panel einen zugänglichen Namen. `heading` liefert sichtbaren Titel und Namen. Mit `label` vergeben Sie einen Namen ohne sichtbaren Titel.
- Das modale Panel hält den Fokus fest, sperrt das Scrollen der Seite und gibt den Fokus beim Schließen an seinen Auslöser zurück.
- Nichtmodale und angedockte Panels lassen die Seite bedienbar. Tab wechselt frei zwischen Panel und Seite. Beim Öffnen bleibt der Fokus am Auslöser und beim Schließen kehrt er an seine vorherige Stelle zurück.
- Escape schließt das oberste Panel, sofern kein Editor oder Ziehvorgang die Taste zuvor verarbeitet hat. Ein geöffnetes `sf-popover` im Panel schließt zuerst. Jeder Tastendruck schließt nur die innerste Ebene, etwa Kalender, Liste oder Tooltip. Das Panel bleibt dabei offen und bewahrt die Eingaben in seinen Feldern.
- Die Schließen-Schaltfläche erhält einen zugänglichen Namen in der Seitensprache.
- Die Position folgt der Schreibrichtung. `prefers-reduced-motion` deaktiviert Animationen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `placement` | Zeichenfolge | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Kante, von der sich das Panel öffnet. inline-start und inline-end folgen der Schreibrichtung. left und right sind physisch, der Standard right bleibt auch bei RTL rechts. bottom öffnet die untere Fläche. |
| `snap` | Zeichenfolge | `auto` | `auto`, `half`, `full` | Ruhehöhe der unteren Fläche: Inhaltshöhe, halber oder voller verfügbarer Platz unter der Kopfzeile. |
| `overlay` | boolesch | ja | — | Zeigt den abgedunkelten Hintergrund eines modalen Panels. Bei nichtmodalen Panels entfällt er. |
| `modal` | boolesch | ja | — | Ein modales Panel verwendet den gemeinsamen Hintergrund, hält den Fokus, sperrt das Scrollen und stellt den Fokus wieder her (Standard nach C157 (1)). false lässt die Seite bedienbar. Ein angedocktes Panel ist bei ausreichendem Platz nichtmodal. |
| `docked` | boolesch | nein | — | Reserviert ab dock-breakpoint Platz als Seitenspalte. Bei geringerer Host- oder Fensterbreite überlagert das Panel die Seite. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2`, `full` | 1/2, 1 (Standard) und 2 entsprechen 44, 52 und 64 Zeichen (--sf-measure-44/52/64), bei 16 px Schriftgröße 352, 416 und 512 px Außenbreite. full füllt die Ansicht. Der Inhalt hat innen --sf-space-2 (20 px je Seite auf dem Desktop, kompakt oder auf Smartphones 16 px). Nutzbreite auf dem Desktop: 312, 376 oder 472 px. Für anpassbare Breite sf-resizer zwischen 1/2 und 2 verwenden. width hat Vorrang. |
| `close-on-esc` | boolesch | ja | — | Escape schließt das oberste schließbare Panel. |
| `close-on-overlay` | boolesch | ja | — | Ein Klick auf den Hintergrund schließt das oberste schließbare Panel. |
| `preserve-scroll-gap` | boolesch | ja | — | Gleicht bei gesperrtem Scrollen den fehlenden Scrollbalken durch Innenabstand am Zeilenende aus. Verhindert Layoutsprünge. false lässt den Abstand unverändert. |
| `show-close` | boolesch | ja | — | Zeigt die Schließen-Schaltfläche, außer wenn ein gesteuertes Panel einen sichtbaren externen Umschalter hat. Verdeckt das Panel seinen Auslöser und fehlt im Inhalt eine andere Möglichkeit zum Schließen, bleibt die Schaltfläche sichtbar (C104). |
| `controlled` | boolesch | nein | — | Nutzt einen externen Umschalter mit passendem aria-controls. Solange er sichtbar und vom Panel unverdeckt ist, entfällt die interne Schließen-Schaltfläche. |
| `close-placement` | Zeichenfolge | `inside` | `inside`, `outside` | Schließen innen im Kopf oder außen an der Kante. Außen nutzt sf-button-close die Darstellung media mit dunklem Kreis, weißem × und weißem Fokusring. Bei Vollbild oder wenig Platz wandern die Kantenaktionen als Symbolschaltflächen in den Kopf, Schließen zuletzt (C14). |
| `heading` | Zeichenfolge | leer | — | Sichtbarer Titel, h4 fett mit 20 auf dem Desktop und 16 auf Smartphones (C157 (7), analog sf-modal C159 (5)). Unabhängig von der Dichte (C44). Zugänglicher Name, falls label fehlt. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name (aria-label). Ohne Wert gilt heading. |
| `close-label` | Zeichenfolge | — | — | Ohne Wert gilt die lokalisierte Schließen-Beschriftung. |
| `width` | Zeichenfolge | leer | — | CSS-Länge, setzt --sf-drawer-width. Ohne Wert gilt size. Außerhalb der Skala bis 2027-01-01 unterstützt, pro Element einmal in der Konsole und SF.deprecations.list() gemeldet. Für anpassbare Breiten sf-resizer zwischen 1/2 und 2 verwenden. |
| `aside-width` | Zeichenfolge | leer | — | Breite einer Nebenspalte für Datensatzbereiche oder Inhaltsverzeichnis. Sie addiert sich zur Panelstufe, ohne die verfügbare Ansicht zu übersteigen. Auf Smartphones bleibt das Panel bildschirmfüllend. Löst keine Warnung für Breiten außerhalb der Skala aus. |
| `stack-offset` | Zeichenfolge | leer | — | Kompatibilitätsattribut. Früher bestimmte es den sichtbaren Versatz darunterliegender Panels. Heute öffnet ein schwebendes Panel ein weiteres an derselben Kante ohne Versatz und mit Zurück-Schaltfläche (C157 (6)). |
| `dock-breakpoint` | Zeichenfolge | leer | — | Mindestbreite des Hosts oder ersatzweise Fensters für die angedockte Spalte. Darunter erscheint das Panel als Überlagerung und wird modal, sofern modal nicht false ist. Zulässig sind rem, em und px. Ohne Wert gilt --sf-drawer-dock-breakpoint, ersatzweise 48 rem. |
| `block-start` | Zeichenfolge | leer | — | Abstand vom oberen Rand, meist Höhe der Anwendungskopfzeile. Für alle Panels --sf-drawer-block-start setzen. |
| `gutter` | Zeichenfolge | leer | — | Gemeinsamer seitlicher Innenabstand für Kopf und Inhalt. Eine Länge wie var(--sf-space-3) hält beide bündig. Standard ist --sf-space-2 (20 px). |
| `z-index` | Zeichenfolge | leer | — | Überschreibt z-index auf der gemeinsamen Ebenenskala. Standard ist var(--sf-drawer-z-index) zuzüglich Stapeltiefe. |
| `overlay-class` | Zeichenfolge | leer | — | Klassen des Hintergrunds. |
| `panel-class` | Zeichenfolge | leer | — | Klassen des Panels. |
| `panel-style` | Zeichenfolge | leer | — | Setzt CSS-Deklarationen direkt am Panel, etwa für Hintergrund, Radius und Schatten. Ein Stil nur am Inhalt ändert die Farbe von Kopf und Innenabständen nicht. |
| `header-class` | Zeichenfolge | leer | — | Klassen der Kopfzeile. |
| `body-class` | Zeichenfolge | leer | — | Klassen des Inhaltsbereichs. |
| `close-class` | Zeichenfolge | leer | — | Klassen der Schließen-Schaltfläche. |
| `unsaved` | boolesch | nein | — | Markiert ungespeicherte Änderungen. sf-drawer-close übermittelt detail.unsaved. Die Seite kann eine Bestätigung anfordern. |
| `dismissible` | boolesch | ja | — | Bei false schließen Escape und Hintergrundklick das Panel nicht. Schließen-Schaltfläche, close() und Seitenaktionen bleiben verfügbar. |
| `open` | boolesch | nein | — | — |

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
| `open()` | Objekt | Öffnet das Panel oder holt es in den Vordergrund. Sendet das abbrechbare sf-drawer-open und dann sf-drawer-opened, sofern options.emit nicht false ist. Gibt das Element zurück. |
| `close(args?: object)` | Objekt | Schließt das Panel. Nur beim obersten Panel kehrt der Fokus zum Auslöser zurück. Sendet das abbrechbare sf-drawer-close und danach sf-drawer-closed, außer bei options.emit gleich false. Beide Ereignisse enthalten options.reason (close, escape, outside, cancelled oder api, Standard api). Gibt das Element zurück. |
| `toggle()` | Objekt | Ruft je nach Zustand close() oder open() auf. Gibt das Element zurück. |
| `setState(state?: object)` | Objekt | Öffnet oder schließt mit open. Weitere Schlüssel werden Elementattribute. Gibt das Element zurück. |
| `getState()` | Objekt | Liefert aktuellen Templatekontext und Öffnungszustand. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | Objekt | Registriert den Handler für `sf-drawer-open` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | Objekt | Registriert den Handler für `sf-drawer-opened` nur an dieser Instanz. Gibt das Element zurück. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | Objekt | Registriert den Handler für `sf-drawer-close` nur an dieser Instanz. Gibt das Element zurück. |
| `onAfterClose(handler: function, options?: object\|boolean)` | Objekt | Registriert den Handler für `sf-drawer-closed` nur an dieser Instanz. Gibt das Element zurück. |
| `setSnap(snap: string)` | Objekt | Setzt die Ruhehöhe einer unteren Fläche (auto, half, full). Änderungen senden sf-drawer-snapped. Gibt das Element zurück. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | Die Portalfläche ist bereit. Das Ereignis steigt auf und überschreitet Shadow-DOM-Grenzen. detail.drawer bezeichnet das auslösende Panel. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | Die Portalfläche wurde aktualisiert. Das Ereignis steigt auf und überschreitet Shadow-DOM-Grenzen. detail.drawer bezeichnet das auslösende Panel. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-drawer>`, Vertrag `smart.drawer`, Version `1.22.2` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Wird in Produkten eingesetzt und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Dialog angekündigt. Vergeben Sie `label` oder `aria-label`. Tastatur: Tab, Umschalt+Tab und Escape. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/drawer` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-drawer` |

## Siehe auch

- [Modaler Dialog](/de/smart/overlays/modal/) für modale Aufgaben.
- [Popover](/de/smart/overlays/popover/) für eine kleine Fläche neben einer Schaltfläche.
- Rezepte auf Englisch: [Administrationsoberfläche](/de/recipes/navigate/admin-frame/) und [Filter im Seitenpanel](/de/recipes/find/filter-drawer/).
