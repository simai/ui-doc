---
title: "Dateidownload"
description: "Dateien zum Herunterladen mit Symbol, Dateiname und Größe in einer anklickbaren Zeile anbieten."
profile: reference
---

# Dateidownload

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

Mit dieser Komponente bieten Sie einen Anhang, einen Bericht oder ein Dokument zum Herunterladen an. Downloadsymbol, Dateiname und Dateigröße bilden zusammen eine anklickbare Zeile.

## Beispiel

:::example {id="components/download-file/overview" label="Link zum Herunterladen"}
:::

## HTML-Struktur

Das Beispiel zeigt die minimale Verschachtelung: `a.sf-download-file` enthält `sf-download-file__body`, darin liegt `sf-download-file__main` mit dem Symbol `sf-download-file__icon` und dem Text `sf-download-file__text`. Der Text enthält den Dateinamen (`sf-download-file__name`) und die Metadaten (`sf-download-file__meta`) mit Dateityp (`sf-download-file__type`) und Größe (`sf-download-file__size`).

- Typ und Größe in `sf-download-file__meta` sind sichtbar, für Screenreader aber mit `aria-hidden="true"` ausgeblendet. Stattdessen liest der Screenreader die Angaben aus `sf-download-file__said` im Dateinamen vor, etwa „, PDF, 2,4 Megabyte“.
- Für eine fertige Datei verwenden Sie einen Link (`<a>`) mit gültigem `href`. Mit `download` geben Sie den Namen der gespeicherten Datei vor.
- Bereitet die Anwendung die Datei erst vor und gibt es noch keine URL, verwenden Sie `<button type="button">`. Das Skript löst ein Ereignis aus, auf das die Anwendung reagiert (siehe „JavaScript“). Ist die URL bekannt, verwenden Sie einen Link.
- Geben Sie die Größe möglichst gleich an. Bleibt `sf-download-file__size` leer, ermittelt das Skript `content-length` mit einer `HEAD`-Anfrage an `href`. Bei einer fremden Domain hängt das von deren CORS-Konfiguration ab.
- Das dekorative Symbol erhält `aria-hidden="true"`.
- Alternativ erzeugt die Klasse `DownloadFile` die Zeile samt aller Bestandteile und Screenreader-Texte (siehe „JavaScript“).

## Varianten

### Größe

Die Größen `1/3`, `1/2`, `1`, `2` und `3` passen Innenabstände, Schrift, Zwischenräume und Symbol aufeinander abgestimmt an. Die Zeile ist jeweils so hoch wie eine Schaltfläche derselben Größe: auf breiten Bildschirmen 28, 32, 40, 48 oder 56 px. Ohne Größenklasse gilt `1`. Wählen Sie die Größe passend zum umgebenden Text, etwa `1/2` in einer kompakten Anhangsliste oder `1` bzw. `2` auf einer Dokumentkarte.

:::example {id="components/download-file/sizes" label="Größen der Downloadzeile"}
:::

### Breite

Die Zeile ist so breit wie ihr Inhalt, höchstens jedoch so breit wie ihr Container. Mit `sf-download-file--full-width` füllt sie den Container aus. Lange Dateinamen brechen an Leerzeichen um. Wenn der Platz nicht ausreicht, rücken Typ und Größe unter den Namen. Auf Mobilgeräten stehen sie immer darunter.

:::example {id="components/download-file/width" label="Breite der Downloadzeile"}
:::

Das Vorbereiten mit Fortschrittsring, eine Fehlermeldung mit „Erneut versuchen“ und eine fertige Datei neben der Schaltfläche zeigt die [Smart-Komponente](/de/smart/actions/download-file/).

## Zustände

Beim Überfahren mit dem Mauszeiger und beim Drücken ändern sich Hintergrund- und Rahmenfarbe automatisch.

### Deaktiviert

Eine deaktivierte Schaltfläche erhält das native Attribut `disabled`. Entfernen Sie bei einem Link `href` und setzen Sie die Klasse `disabled` sowie `aria-disabled="true"`. Die Zeile erscheint grau und reagiert nicht auf Klicks. Das muss bereits vor dem Laden des Skripts funktionieren. Lassen Sie deshalb in einem deaktivierten Link keine gültige URL stehen.

:::example {id="components/download-file/disabled" label="Deaktivierte Downloadzeile"}
:::

### Fokus

Bei der Navigation mit Tab erhält die Zeile über `:focus-visible` einen Fokusring. Im Beispiel stellt die Klasse `focus-visible` den Zustand dar. Das CSS behandelt sie ebenso wie die Pseudoklasse.

:::example {id="components/download-file/state-focus" label="Downloadzeile mit Tastaturfokus"}
:::

## Barrierefreiheit

- Der sichtbare Dateiname bildet den zugänglichen Namen. Falls er nicht ausreicht, ergänzen Sie `aria-label`, etwa „Bericht herunterladen, PDF, 2,4 MB“.
- Link und Schaltfläche behalten ihre native Tastaturbedienung. Eingabe aktiviert einen Link, Eingabe oder Leertaste eine Schaltfläche.
- Ein deaktivierter Link ohne `href` entfällt in der Tab-Reihenfolge. Erklären Sie bei Bedarf daneben, warum die Datei nicht verfügbar ist.
- Wenn die Anwendung die Datei vorbereitet, geben Sie Fortschritt und Ergebnis in einem Statusbereich (`role="status"`) aus.
- Der Text richtet sich nach der Schreibrichtung aus.

## JavaScript

Das Skript initialisiert die beim Laden vorhandenen Elemente mit `.sf-download-file`. Verwenden Sie für später eingefügtes HTML `SF.DownloadFile.bind(element)`. Mit `SF.DownloadFile.unbind(element)` lösen Sie die Bindung wieder. `SF.DownloadFile.initAll(root)` initialisiert alle Zeilen unterhalb von `root` (standardmäßig das gesamte Dokument). Bei Aktivierung löst die Zeile das aufsteigende Ereignis `sf-download-file:click` aus. In `detail` stehen folgende Felder:

| Feld | Wert |
|:---|:---|
| `href` | Datei-URL oder leere Zeichenfolge |
| `fileName` | Zuerst das Attribut `download`, dann `data-file-name`, andernfalls der sichtbare Dateiname |
| `download` | Ob das Attribut `download` oder `data-download="true"` gesetzt ist |

Bei einem Link bleibt die Navigation erhalten. Hat eine Schaltfläche eine URL im Attribut `href`, startet das Skript den Download. Ohne URL löst sie nur das Ereignis aus und die Anwendung bereitet die Datei vor. Eine deaktivierte Zeile sendet kein Ereignis.

:::example {id="components/download-file/action" label="Datei auf Anforderung vorbereiten"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('Datei angefordert', event.detail.fileName);
});
```

Die Komponente registriert die Klasse `DownloadFile`. Sie erzeugt die Zeile aus `fileName`, `fileSize`, `fileType` (der sichtbare und vorgelesene Typ, etwa `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target` und `fullWidth` (volle Breite). Mit URL erzeugt sie einen Link, ohne URL oder im deaktivierten Zustand eine Schaltfläche. Sobald `SF.Loader` verfügbar ist, wird an `window` das Ereignis `sf-loader-init` ausgelöst. `SF.Loader.ready('DownloadFile', callback)` übergibt die registrierte Klasse an den Callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Bericht_Q3.pdf', fileType: 'PDF', fileSize: '2,4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-download-file` |
| Bestandteile | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modifikatoren | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Größen | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

Die [Smart-Komponente](/de/smart/actions/download-file/) setzt die Zustände für Vorbereitung und Fehler selbst. Dazu gehören `--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon`, `--narrow` und die Bestandteile `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live` und `__end`. Setzen Sie diese Klassen nicht manuell.

## CSS-Variablen

### Anpassung

Diese Variablen sind die öffentliche Schnittstelle zur Anpassung. Eine Umbenennung oder Entfernung muss wie bei einem Attribut vorab im Änderungsprotokoll angekündigt werden. Das Framework setzt diese Variablen nicht selbst. Sie können sie daher an der Komponente (`.sf-download-file`) oder an einem übergeordneten Element definieren. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte, deaktivierte und fehlerhafte Zustände bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-file-download-background-color` | Hintergrundfarbe im Grundzustand. Hover, gedrückter und deaktivierter Zustand verwenden eigene Farben. | `transparent` |
| `--sf-file-download-border-color` | Rahmenfarbe im Grundzustand. Hover und deaktivierter Zustand haben eigene Rahmenfarben. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Eckenradius der Karte. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | Innenabstand zum Rahmen. Vertikaler Abstand und seitlicher Einzug entsprechen der Schaltfläche gleicher Größe, abzüglich der Rahmenbreite. So sind beide gleich hoch. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))` (größenabhängig) |
| `--sf-file-download-gap` | Abstand zwischen Symbol, Namen und Größe, entsprechend dem Textabstand einer Schaltfläche derselben Größe. | `var(--sf-ui-1--text-space-x)` (größenabhängig) |
| `--sf-file-download-icon-size` | Größe des Downloadsymbols, entsprechend dem Symbol bzw. der Texthöhe einer gleich großen Schaltfläche. | `var(--sf-text-height-1)` (größenabhängig) |
| `--sf-file-download-icon-color` | Farbe des Downloadsymbols. Im deaktivierten Zustand gilt eine eigene Farbe. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau: Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-download-file`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## Siehe auch

- [Dateivorschau](/de/components/content/file-preview/)
- [Dateidownload als Smart-Komponente](/de/smart/actions/download-file/)
