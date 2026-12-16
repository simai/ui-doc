---
title: "Dateiupload"
description: "Nehmen Sie Dateien per Dateidialog oder Drag-and-drop entgegen und zeigen Sie den Fortschritt der Übertragung."
profile: reference
---

# Dateiupload

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Der Dateiupload nimmt eine oder mehrere Dateien per Dateidialog oder Drag-and-drop entgegen und zeigt die ausgewählten Dateien mit ihrem Übertragungsfortschritt an. Die Anwendung sendet die Dateien mit ihrer eigenen Anfrage.

## Beispiel

:::example {id="components/file-upload/overview" label="Uploadbereich für Bilder" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## HTML-Struktur

`sf-file-upload` enthält das Symbol `sf-featured-icon` und `sf-file-upload-bottom`. In `sf-file-upload-block` steht `sf-file-upload-block-text` mit dem Link `sf-file-upload-link`, gefolgt vom Hinweis `sf-file-upload-text`. Direkt nach dem Uploadbereich steht die leere Dateiliste `sf-file-upload-files`.

- Verwenden Sie `<div class="sf-file-upload">` mit einer Größenklasse für die Drop-Zone. Das Skript findet Zonen mit `.sf-file-upload`, setzt `role="button"` und `tabindex="0"` und fügt einen versteckten `<input type="file">` hinzu. Die Aktivierung der Zone öffnet den Systemdateipicker.
- Die Zone passiert `accept` und `multiple` (oder `data-accept` und `data-multiple`) an den Systempicker. Das Skript überprüft `accept` auf ausgewählte oder fallengelassene Dateien. Es lehnt nicht unterstützte Dateitypen ab.
- Verwenden Sie Zonenattribute, um Grenzen zu setzen. `data-max-size` und `data-min-size` geben in Bytes einzelne Dateigrößenbegrenzungen an. `data-max-files` begrenzt die Dateianzahl in der Liste (mit `multiple`) und `data-max-total-size` begrenzt die kombinierte Größe in Bytes. Bei Validierungsfehlern schließt das Skript die Datei aus, zeigt den Grund unterhalb der Zone in `sf-file-upload-message` (`role="status"`) und sendet `sf-file-upload:reject`.
- Der zone-Text wird zu seinem zugänglichen Namen. Geben Sie eine Zone ohne Text ein `aria-label`.
- Das Skript füllt die `sf-file-upload-files`-Liste mit `sf-upload-progress`-Elementen, die ein Dateityp-Symbol, einen Namen, eine Größe oder Statuszeile und Schaltflächen enthalten. Liefern Sie die Einträge mit `SF.FileUpload.setItems` (siehe JavaScript). Legen Sie die Liste unmittelbar nach der Zone oder innerhalb dieser. Für eine Liste an anderer Stelle auf der Seite geben Sie in `data-target` den Auswahlknopf an.

## Varianten

### Größe

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [Klassenreferenz](#css-klassen)

Die drei Größen sind `sf-file-upload--size-1/2`, `sf-file-upload--size-1` und `sf-file-upload--size-2`. Listenelemente erben die Größe der Zone mit `sf-upload-progress--size-*`. Passen Sie die anderen Felder in der Form an.

:::example {id="components/file-upload/sizes" label="Größen des Bereichs und des Listeneintrags"}
:::

### Bestandteile des Bereichs

Verwenden Sie für die primäre Aktion der form , eine volle Zone mit einem Symbol, einen Link gefolgt von    , oder ziehen Sie sie hier , und eine Hinweisliste akzeptierte Dateien . In einer kompakten Form ist die `sf-file-upload-link` Link allein ausreichend . Benutzer können noch Dateien auf der Zone fallen lassen .

:::example {id="components/file-upload/composition" label="Vollständiger und kompakter Bereich"}
:::

### Eine oder mehrere Dateien

Ohne `multiple` akzeptiert der Picker eine Datei. Das Droppen mehrerer wählt die erste aus und zeigt eine Meldung über die anderen unterhalb der Zone an. Mit `multiple` werden neue Auswahlen an die Liste angehängt und bereits aufgeführte Dateien als Duplikate abgelehnt.

:::example {id="components/file-upload/selection" label="Einzelauswahl und Mehrfachauswahl"}
:::

## Zustände

Der Status eines Listeelements wird vom Anwendungscode über das Feld `state` (siehe JavaScript) bestimmt, Bereiche werden über den nativen Attribut `disabled` oder eine Klasse definiert. Die Mauszeigeranzeige des Komponenten wird automatisch angezeigt.

### Ausgewählt

`sf-upload-progress--ready` • [Bezugsklasse](#css-klassen)

Eine neu ausgewählte Datei zeigt ihren Namen, ihre Größe und eine Schaltfläche zum Entfernen an, ohne Fortschrittsbalken. Sie bleibt in diesem Zustand, bis die Anwendung mit dem Hochladen beginnt und `process` setzt.

:::example {id="components/file-upload/state-ready" label="Ausgewählte Datei"}
:::

### Übertragung

`sf-upload-progress--process` • [Bezugsklasse](#css-klassen)

`sf-upload-progress--process` zeigt einen Upload an. Unter dem Namen erscheint ein Fortschrittsbalken mit einer Schaltfläche zum Entfernen auf der rechten Seite.

:::example {id="components/file-upload/state-process" label="Datei wird übertragen"}
:::

### Übertragen

`sf-upload-progress--done` • [Bezugsklasse](#css-klassen)

`sf-upload-progress--done` zeigt einen abgeschlossenen Upload an. Der Artikel zeigt die     .84 KB · hochgeladen . Unter dem Namen, ein erfolgsfarbiges Häkchen und eine Schaltfläche zum Entfernen . Der Fortschrittsbalken verschwindet . Allein 100 erreicht keinen Erfolg . Die Anwendung setzt `done` nach Erhalt der Serverantwort .

:::example {id="components/file-upload/state-done" label="Übertragene Datei"}
:::

### Fehler

`sf-upload-progress--error` • [Bezugsklasse](#css-klassen)

`sf-upload-progress--error` zeigt einen fehlgeschlagenen Upload an. Ein Fehlersymbol ersetzt das Dateityp-Symbol. Unterhalb des Dateinamens zeigt das Element     .Upload failed . und der Grund. Es zeigt auch eine Schaltfläche entfernen und eine Schaltfläche `sf-upload-progress-repeat` erneut versuchen. Legen Sie den Grund in `errorMessage` und das Retry-Label in `retryText` (Standard  .Retry ).

:::example {id="components/file-upload/state-error" label="Übertragungsfehler"}
:::

### Deaktiviert

Das `disabled` Attribut oder die `disabled` Klasse dimmt die Zone und verhindert Auswahl und Drag & Drop. Das Skript entfernt die Zone aus der Fokusreihenfolge und deaktiviert Listenbuttons. Die Anwendung behält bereits ausgewählte Dateien.

:::example {id="components/file-upload/state-disabled" label="Deaktivierter Bereich"}
:::

### Fokus

Beim Taste-Wechsel erhält die Zone ein Fokusring über `:focus-visible`. Im Beispiel wird der Fokus auf der Zone mit der Klasse `focus-visible` dargestellt.

:::example {id="components/file-upload/state-focus" label="Bereich mit Tastaturfokus"}
:::

## Barrierefreiheit

- Zone – Schaltfläche: Enter und Leerzeichen öffnen das Systemfenster. Der Text der Zone beschreibt die Aktion; bei einer Zone ohne Text verwenden Sie `aria-label`.
- Drag & Drop ergänzt den Datei-Picker. Alle Aktionen bleiben über den Picker verfügbar.
- Die Entfernungsknopf erhält den Namen „Löschen“ mit der Datei-Bezeichnung, die Fortschrittsleiste – den Namen mit der Datei-Bezeichnung, falls der Autor dies nicht gesetzt hat: Der Bildschirmdiktator unterscheidet die Dateien voneinander.
- Status akzeptierte Dateitypen und Größe in der Zone. Beschreiben Sie Validierungsergebnisse in Text in der Liste Element.
- Sie können auch Auswahl- oder Fehlermeldungen in einer Region mit `aria-live="polite"` ankündigen, wie in den Beispielen gezeigt.

## JavaScript

Die Komponente sendet blubble Ereignisse in der Zone für Dateiauswahl und Aktionen.

| Ereignis | Anwendungsfall | `detail` |
|:---|:---|:---|
| `sf-file-upload:select` | Dateien wurden ausgewählt oder fallen gelassen. | `files` enthält die Listenelemente, `source` ist `input` oder `drop`, und `multiple` gibt an, ob mehrere Selektionen aktiviert sind. |
| `sf-file-upload:file-add` | Einmal für jede ausgewählte Datei. | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | Taste „Löschen“ gedrückt | `item`, `index`, `items` |
| `sf-file-upload:retry` | Knopf „Wiederholen“ gedrückt | `item`, `index`, `items` |
| `sf-file-upload:file-error` | Ein Element wurde in `error` geändert. | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | Ein Element wurde in `done` geändert. | `item`, `index`, `items` |
| `sf-file-upload:complete` | alle punkte in `done` | `items` |
| `sf-file-upload:reject` | Eine Datei wurde nicht validiert und wurde ausgeschlossen. | `files` enthält die abgelehnten `File`-Objekte. `rejected` enthält pro Datei einen Eintrag mit `file`, `name`, `reason` (`type`, `empty`, `size`, `min-size`, `count`, `total` oder `duplicate`) und `message` (Meldung unter der Ablagefläche). Weitere Angaben sind `accept` und `source`. |

Ein Listenelement hat `name`, `fileSize` (Größentext), `progress` (0–100), `state` (`ready`, `process`, `done` oder `error`), `errorMessage` (Fehlergrund auf der zweiten Zeile), `retryText` (Retry Button Label) und `file` (das ausgewählte `File`). Das Entfernen eines Elements fällt aus der Liste. Das Retrying gibt es mit Nullfortschritt in `process` zurück. Die Anwendung storniert oder retryt die Anfrage.

Stellen Sie `state` und `progress` auf jedem Element ein. Ohne sie zeigt das Markup das Element als hochgeladen an (`done`, Progress 100), während Ereignisse es als Upload behandeln (`process`), so dass es nie `sf-file-upload:file-complete` produziert. Fortschritt außerhalb von 0–100 wird in diesen Bereich eingeklemmt. Nicht-numerische Werte werden als 0 behandelt.

:::example {id="components/file-upload/actions" label="Entfernen"}
:::

Verwenden Sie `SF.FileUpload`, um die Liste zu verwalten. Übergeben Sie die Zone oder eines ihrer Kinder als `target`.

| Funktion | Funktion |
|:---|:---|
| `SF.FileUpload.getItems(target)` | Gibt die Liste zurück. |
| `SF.FileUpload.setItems(target, items)` | Ersetzt die Einträge und zeichnet die Liste neu. |
| `SF.FileUpload.removeItem(target, index)` | Entfernt einen Artikel und versendet `sf-file-upload:remove`. |
| `SF.FileUpload.clear(target)` | Leert die Liste |

Die Komponente fügt keine ausgewählten Dateien in das native `FormData` hinzu, es löscht die versteckten Dateieingaben nach der Auswahl, so dass eine Standard-Formular-Einreichung keine Dateien enthält. Die Anwendung liest jedes `File` aus dem Feld item-`file`, entweder über `detail` in den Ereignissen `sf-file-upload:select` und `sf-file-upload:file-add` oder über `SF.FileUpload.getItems(target)`. Sie lädt die Dateien in ihrer eigenen Anfrage hoch und aktualisiert die Einträge mit `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'Der Server antwortet nicht'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## CSS-Klassen

**`sf-file-upload`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-file-upload` |
| Bestandteile | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Größen | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-upload-progress` |
| Bestandteile | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modifikatoren | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Größen | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-file-upload`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-file-upload-background-color` | Zone füllen im Ruhezustand. Hover, Fokus, Drag-over und deaktivierte Staaten verwenden ihre eigenen Füllungen. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Zone Grenze in Ruhe. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Zone Eckradius. Individuelle Ecküberschreibungen haben immer noch Vorrang. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Farbe des Textes, der den Dateiauswahler öffnet. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Farbe des Textes nach dem Link. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Zone füllen, während Dateien über sie gezogen werden. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Zone Grenze, während Dateien über sie gezogen werden. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-file-upload`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## Siehe auch

- [Fortschrittsbalken](/de/components/feedback/progress-bar/)
- [Datei lädt intelligente Komponente hoch](/de/smart/forms/file-upload/)
