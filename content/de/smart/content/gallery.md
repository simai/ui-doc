---
title: "Galerie"
description: "Zeigt Bilder in einem Raster oder mit Miniaturansichten und öffnet das ausgewählte Bild im Vollbild."
---

# Galerie

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

Die Galerie zeigt Bilder auf der Seite. Wählen Sie ein Bild aus, um es im Vollbild zu öffnen. Für eine scrollbare Reihe verwenden Sie den [Inhaltsslider](/de/smart/content/slider/), für ein Formular oder andere frei wählbare Inhalte einen [Modaldialog](/de/smart/overlays/modal/).

## Beispiel

:::example {id="components/gallery/overview" label="Projektgalerie" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Markup

Jedes relevante Kind mit `slot="slide"` ist ein Galerieelement. Mit `heading` benennen Sie die Galerie:

```html
<sf-gallery heading="Projekt">
  <img slot="slide" src="/photos/1.jpg" alt="Fassade">
  <img slot="slide" src="/photos/2.jpg" alt="Eingangshalle">
</sf-gallery>
```

Leerzeichen und Kommentare zwischen Elementen zählen nicht. Fassen Sie Bild, Beschriftung und Link einer zusammengesetzten Karte in einem Wurzelelement wie `figure` zusammen. Die Galerie verbindet keine benachbarten Elemente zu einer Karte.

Beschriftung und Alternativtext gehören zum Inhalt. Die Komponente erzeugt sie nicht aus dem Dateinamen. Geben Sie deshalb für jedes Bild einen eigenen Alternativtext in `alt` an.

## Varianten

### Ohne Modaldialog

`lightbox`, `inline` • [Referenz](#attribute)

`lightbox="false"` lässt die Galerie im Seitenfluss und deaktiviert den Modaldialog. Verwenden Sie das, wenn keine Vergrößerung nötig ist oder die Bilder bereits viel Platz einnehmen. Bei `inline="false"` erscheint die Galerie nicht auf der Seite, wenn die Vollbildansicht aktiv ist. In diesem Fall lässt sie sich nur per Skript im Dialog öffnen.

:::example {id="components/gallery/inline" label="Ohne Vollbildansicht"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-fields`

Mit dem Attribut `data-sf-source` liest die Galerie Fotos selbst aus einer Quelle auf dem Server: Zum Bild wird das Feld der Rolle `image` (ohne Rollen das erste Feld vom Typ `file`). Solange die erste Portion unterwegs ist, erscheint eine Zeile mit Spinner „Fotos werden geladen“. Schlägt das Lesen fehl, erscheint „Fotos konnten nicht geladen werden“ mit „Wiederholen“, „Kein Zugriff“ oder der Satz des Servers. Mit `inline="false"` zeichnet die Galerie nichts auf der Seite, daher sind weder Laden noch Fehler zu sehen. Ohne Quelle schalten die Einstellung `loading` und die Methode `loadFailed()` dasselbe ein. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Galerie aus Links

Ein vorhandenes Miniaturraster kann aus Links bestehen. Markieren Sie alle Links mit demselben `data-sf-gallery`. Ein Klick öffnet die Gruppe im Modaldialog ab dem gewählten Bild. Die Bildquelle stammt aus `data-sf-src`, `href` oder dem eingebetteten Bild. Für die Beschriftung werden `data-caption`, `title` oder das `alt` des Bildes verwendet.

:::example {id="components/gallery/delegated" label="Raster aus Links"}
:::

Der Link kann den Dialog über `data-sf-gallery-title` benennen. `data-sf-gallery-loop` steuert den Übergang zwischen letztem und erstem Bild.

### Slider und Modaldialog

`layout` bestimmt die Anordnung auf der Seite: `grid`, `thumbnails` oder `masonry`. `heading` bestimmt den Dialogtitel und `loop` schaltet den Übergang zwischen erstem und letztem Bild ein.

### Aktuelle Position und Ereignisse

Die Position beginnt bei eins. `current` legt das erste angezeigte Element fest. `goTo(n)`, `next()` und `prev()` wechseln das Element. `open(n)` öffnet den Dialog an der gewählten Position. `close()` schließt und `toggle()` wechselt zwischen offen und geschlossen. Ein Klick auf ein Element in der Galerie öffnet den Dialog an dieser Position.

Der Wechsel löst `change` aus, das Öffnen und Schließen `sf-gallery-opened` und `sf-gallery-closed`. Alle drei Ereignisse steigen auf. `event.detail` enthält `current` und `total`. `change` enthält außerdem `previous` und `from`. Letzteres bezeichnet mit `inline`, `lightbox` oder `api`, wo der Wechsel ausgelöst wurde.

:::example {id="components/gallery/counter" label="Bildzähler" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Die aktuelle Position mit Zählung ab eins lesen Sie aus `gallery.current`. Das Ereignis `change` liefert Position und Anzahl in `event.detail.current` und `event.detail.total`. Die veralteten Methoden `getInlineSlider()`, `getLightboxSlider()` und `getModal()` geben `null` zurück.

### Dateiansicht ohne Galerie

Die Galerie liefert eine Vollbildansicht. Das Skript `SF.Gallery` ist auch auf Seiten ohne `<sf-gallery>` verfügbar und kann eine Liste von Bildern, Videos oder PDFs öffnen. Das Objekt ist verfügbar, sobald die Galerie geladen ist:

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Grundriss', caption: '2. Obergeschoss'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Vertrag.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

Im Beispiel öffnet der Dateilink die Ansicht bei der gewählten Datei. Nach dem Schließen kehrt der Fokus zum Link zurück.

:::example {id="components/gallery/viewer" label="Dateiliste anzeigen" preview=sandbox}
:::

`SF.Gallery.view(items, options)` öffnet die Dateiansicht oder ersetzt deren Elemente, wenn sie bereits geöffnet ist. Es liefert `{close(), goTo(n), next(), prev(), current, total, open}`. `SF.Gallery.close()` schließt die Ansicht. `SF.Gallery.current` und `SF.Gallery.open` liefern ihren Zustand. Ein Element ist eine Adresse oder ein Objekt `{src, type, alt, caption, name, meta, download, open}`. `type` ist `image`, `video` oder `pdf` und wird standardmäßig aus der Adresse ermittelt. Videos und PDFs zeigt der Browser mit seinen eigenen Steuerelementen an. Optionen sind `start` für den Startindex ab eins, `opener` für das Ziel der Fokusrückgabe, `label` als Name der Ansicht, `counter` als `slash` („3 / 12“) oder `words` („3 von 12“) sowie `loop`, `zoom`, `onChange` und `onClose`. Dieselbe Ansicht öffnet die [Dateivorschau](/de/smart/content/file-preview/).

## Barrierefreiheit

- Geben Sie `heading` an. Der Wert wird zur Überschrift und zum zugänglichen Namen des Dialogs. Standardmäßig lautet er „Galerie“.
- Zum Öffnen des Dialogs erhält jedes interaktive Element der Galerie eine Schaltflächenrolle und einen `Tab`-Stopp. Eingabe oder Leertaste öffnet die entsprechende Position. Der zugängliche Name stammt aus dem Inhalt. Geben Sie Bildern einen aussagekräftigen Alternativtext in `alt` und Karten eine Beschriftung.
- Der Fokus bleibt im Modaldialog. `Escape` schließt den Dialog. Zum Blättern stehen Pfeilschaltflächen mit eigenen zugänglichen Namen bereit.
- Bei einer Galerie aus Links markieren Sie die Links und nicht die Bilder. Die Links sind per Tastatur erreichbar.
- Bei reduzierter Bewegung in den Systemeinstellungen wechselt die Galerie ohne Animation.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `layout` | Zeichenfolge | `grid` | `grid`, `thumbnails`, `masonry` | Anordnung der Bilder (C150 (1), (11)). `grid` ist standardmäßig ein Kachelraster. `thumbnails` zeigt das Hauptbild vollständig in einem Rahmen und darunter Miniaturansichten mit der Position „3 / 12“, etwa für ein Produkt. `masonry` verwendet Rasterspalten mit Zwischenraum und mindestens zwei Spalten. Bilder behalten ihre Form, ohne Beschnitt; `ratio` gilt hier nicht. Jede Kachel kommt der Reihe nach in die kürzeste Spalte. Lese- und Tab-Reihenfolge laufen so von links nach rechts und nach unten. Wo verfügbar, setzt der Browser `display: grid-lanes` ein. Andernfalls arbeitet das Skript mit Breite und Höhe der Bilder. Geben Sie beides an, damit die Kacheln vor dem Laden nicht quadratisch angezeigt werden. Für eine scrollbare Reihe verwenden Sie `sf-slider` (C143). |
| `loading` | boolesch | nein | — | Erstes Lesen unterwegs: statt einer leeren Galerie sf-empty-state processing inline, Spinner und „Fotos werden geladen“ (`loading-text`), mit `aria-busy`. Beendet wird es durch Bilder im Slot `slide` und `load-failed`; die sf.data-Quelle (`data-sf-source`) setzt es selbst. Mit `inline false` zeichnet die Galerie nichts auf der Seite, daher sind weder Laden noch Fehler zu sehen. |
| `tile-size` | Zeichenfolge | `m` | `s`, `m`, `l` | Mindestgröße einer Kachel (C150 (2)): `s` 6rem (96 px), `m` 10rem (160 px, Standard) und `l` 15rem (240 px). Es passen so viele Spalten wie bei dieser Mindestgröße möglich, mindestens aber drei (`s`), zwei (`m`) oder eine (`l`, bei `masonry` zwei). Das Raster bleibt damit auch mobil erhalten. Der Abstand ist `--sf-space-1/3` (8 px, kompakt 4 px, C150 (3)). |
| `ratio` | Zeichenfolge | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | Seitenverhältnis aller Kacheln (C150 (4)), standardmäßig `1/1`. Bei `1/1`, `4/3` und `16/9` füllt das Bild die Kachel um seinen Fokuspunkt. Das Bildfeld schreibt `object-position` aus `{x, y}` (C94 (3)). `auto` erhält das Originalformat ohne Beschnitt. Bei `layout="thumbnails"` gilt das Verhältnis für den Hauptrahmen, standardmäßig 4/3. Das Hauptbild bleibt vollständig sichtbar. |
| `caption` | Zeichenfolge | `viewer` | `viewer`, `under` | Ort der Bildunterschrift (C150 (5)). `viewer` zeigt sie nur in der Ansicht unter dem Bild. `under` ergänzt sie in kleiner, dezenter Schrift und ganzen Zeilen unter jeder Kachel, etwa für Nachrichten und Portfolios. Die Beschriftung stammt aus `figcaption` im `figure`, sonst aus `data-caption` oder `title` des Kindes. |
| `selection` | Zeichenfolge | `none` | `none`, `many` | Bildauswahl, etwa für Mediatheken (C150 (9)). `many` zeigt ein Kontrollkästchen an der Anfangsecke beim Überfahren oder Fokussieren, nach der ersten Auswahl an allen Kacheln. Danach wählt ein Klick die Kachel, mit Umschalttaste einen Bereich. Über dem Raster erscheint „N ausgewählt“ mit Aktionen der Seite aus dem Slot `actions` und „Auswahl aufheben“. Mobil wählen Sie durch langes Drücken. Escape hebt die Auswahl auf. Der Zustand steht in `selected` und wird über `select` gemeldet. |
| `heading` | Zeichenfolge | — | — | Zugänglicher Name des Rasters, der Miniaturansichten und der Bildansicht. Falls leer, verwendet die Komponente etwa „Galerie“ auf russischen und „Gallery“ auf englischen Seiten. |
| `inline` | Ja/Nein | ja | — | Zeigt bei `true` (Standard) Bilder auf der Seite. Bei `false` erscheinen sie nur in der Ansicht, die `open()` öffnet. |
| `lightbox` | Ja/Nein | ja | — | Bei `true` (Standard, C150 (7)) öffnet ein Klick auf das Bild die Vollbildansicht. Bei `false` bleiben die Kacheln reine Bilder. |
| `loop` | Ja/Nein | nein | — | Nach dem letzten Bild folgt beim Blättern oder bei `next()` und `prev()` wieder das erste. |
| `open` | Ja/Nein | nein | — | Öffnet beim Setzen die Vollbildansicht am aktuellen Bild und schließt sie beim Entfernen. |
| `current` | ganze Zahl | `1` | ab 1 | Bildnummer mit Zählung ab eins, die `thumbnails` zeigt und bei der sich die Ansicht öffnet. Beim Blättern aktualisiert die Galerie den Wert im Bereich von eins bis zur Anzahl der Bilder. |
| `selected` | Liste | `[]` | — | Bei `selection="many"` die ausgewählten Bildnummern ab eins in ihrer Reihenfolge. Die Seite kann zur Auswahl eine Liste oder Zahlen mit Komma oder Leerzeichen im Attribut schreiben. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `open(args?: object\|number)` | Objekt | Wechselt bei übergebener Nummer ab eins zum Bild, setzt `open` und öffnet die Vollbildansicht. Liefert das Ergebnis. |
| `close()` | Objekt | Schließt die Ansicht und entfernt `open`. Der Fokus kehrt zur Kachel des zuletzt angezeigten Bildes zurück. Liefert das Ergebnis. |
| `toggle(args?: object\|number)` | Objekt | Ruft bei geöffneter Ansicht `close()` auf, sonst `open(index)`. Liefert das Ergebnis. |
| `goTo(args: object\|number)` | Objekt | Wechselt zur Bildnummer ab eins, begrenzt durch die Bildanzahl. Aktualisiert `current`, folgt in der offenen Ansicht und löst bei einem Wechsel `change` aus. Liefert das Ergebnis. |
| `next()` | Objekt | `goTo(current + 1)`. Ohne `loop` stoppt die Navigation am letzten Bild. Liefert das Ergebnis. |
| `prev()` | Objekt | `goTo(current - 1)`. Ohne `loop` stoppt die Navigation am ersten Bild. Liefert das Ergebnis. |
| `clearSelection()` | Objekt | Hebt bei `selection="many"` die Auswahl auf und löst `select` aus. Liefert das Ergebnis. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: statt einer leeren Galerie ein Fehler wie bei sf-list (sf-empty-state). `error`: Quelle nicht verfügbar, „Fotos konnten nicht geladen werden“ und „Wiederholen“, das `retry` sendet; `no-access`: kein Zugriff; `refused`: Satz des Hosts (`text`), nichts zu klicken. Bilder im Slot `slide` entfernen den Fehler. Die sf.data-Quelle (`data-sf-source`) ruft die Methode selbst auf. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | leeres Objekt | „Wiederholen“ im Fehler (`load-failed error`; Wörterbuch §5, `retry`): Die Komponente zeigt die Ladeanzeige, und der Host wiederholt dieselbe Anfrage (die sf.data-Quelle tut das selbst). Ein Abbrechen des Ereignisses lässt den Fehler stehen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-gallery>`, Vertrag `smart.gallery`, Version `1.6.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Beim Laden des Codes erscheint ein blockförmiger Platzhalter (der Server setzt `data-sf-skeleton="block"`). Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Liste gelesen. Empfohlen ist eine Beschriftung oder `aria-label`. Tastatur: `Tab`, Eingabe, Leertaste, `←`, `→`, Pos1, Ende und Escape. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## Siehe auch

- [Inhaltsslider](/de/smart/content/slider/) – Scrollbare Folge von Elementen ohne Modaldialog.
- [Modaldialog](/de/smart/overlays/modal/) – Dialog für frei wählbare Inhalte.
