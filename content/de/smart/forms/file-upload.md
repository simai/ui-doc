---
title: "Datei-Upload"
description: "Lässt Dateien auswählen oder ablegen und zeigt ihren Übertragungsfortschritt sowie Fehler an."
---

# Datei-Upload

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

Die Upload-Komponente nimmt Dateien aus dem Systemdialog oder per Drag-and-drop an. Sie zeigt die ausgewählten Dateien mit Fortschritt und Übertragungsstatus. Die Anwendung überträgt und prüft die Dateien.

Die Klassenvariante beschreibt [Datei-Upload](/de/components/forms/file-upload/). `<sf-file-upload>` erzeugt dieses Markup aus den Attributen.

## Beispiel

:::example {id="smart-components/file-upload/overview" label="Ergebnis" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Markup

Geben Sie der Upload-Zone einen zugänglichen Namen, der die Aktion bezeichnet:

```html
<sf-file-upload aria-label="Dokumente auswählen"></sf-file-upload>
```

Der Einladungstext allein gibt der Zone keinen zugänglichen Namen. Setzen Sie deshalb immer `aria-label`. Ohne eigene Textattribute verwendet die Komponente ihre Einladung in der Seitensprache.

## Varianten

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

`size` wählt die Stufe der Größenkala aus: `1/2`, `1` oder `2`.

:::example {id="components/file-upload/smart-sizes" label="Größen 1/2, 1 und 2"}
:::

### Inhalt des Uploadbereichs

`link-text`, `text`, `supporting-text` • [Referenz](#attribute)

`link-text` gibt den Linktext im Bereich an („Datei auswählen“), `text` den Text **nach** dem Link in derselben Zeile („oder hier ablegen“). Ein als ganze Aufforderung gesetztes `text` erscheint weiterhin neben `link-text`. `supporting-text` legt die Zeile unter der Aufforderung fest. Ohne sie wird `formats` angezeigt, ohne `formats` wird die Liste aus `accept` gebildet. Fehlen beide, gibt das Feld keine Dateiformate an. `icon` ändert das Bereichssymbol. Der neutrale Standard ist `upload_file`.

:::example {id="smart-components/file-upload/composition" label="Inhalt des Uploadbereichs"}
:::

### Eine oder mehrere Dateien

`accept`, `multiple` • [Referenz](#attribute)

Das Attribut `accept` gibt die Arten der Dateien im Systemfenster der Auswahl und beim Überziehen an. Über abgelehntes Dateien berichtet das Ereignis `sf-file-upload-rejected`. Überprüfen Sie Größe und Inhalt auch in der Anwendung und auf dem Server. Mit `multiple` werden neue Dateien zu dem alten hinzugefügt, und Duplikate werden verpasst. Im Modus eines Dateies ersetzt das neue angenommenes Datei das vorherige.

:::example {id="components/file-upload/smart-selection" label="PDF und Word"}
:::

### Einschränkungen

`max-files`, `max-size`, `max-total-size`, `required` • [Referenz](#attribute)

`max-files` - wie viele Dateien das größte Feld hält, `max-size` - die größte Größe eines Dateien, `max-total-size` - alle Dateien zusammen; Größe - in Bytes, `0` - ohne Grenzen. Ein Datei, das nicht passiert, wird nicht hinzugefügt und unter dem Feld ist geschrieben warum. `required` lässt das Formular ohne Datei senden: „File hinzufügen“ oder bei `multiple` „Ein oder mehrere Dateien hinzufügen“. Legen Sie die Grenzen in den Textfeld an, damit die Person sie im Voraus kennt.

:::example {id="smart-components/file-upload/limits" label="Bis zu drei Dateien mit jeweils 5 MB" log="sf-file-upload-rejected" log_open=false}
:::

### Gestaltung

`root-class` fügt die SIMAI Framework - Oberfläche, Abstücke, Strahlung - ohne Stile zur Zone hinzu.

:::example {id="components/file-upload/smart-customization" label="Gestaltung"}
:::

## Zustände

Der Zustand jeder Liste wird durch `setItems()` in den Bereich `state` des Elements angezeigt.

### Übertragung

`state: 'process'` zeigt den Fortschrittsstreifen; `progress` von 0 bis 100 wird als festgelegt herausgegeben.

:::example {id="smart-components/file-upload/state-process" label="Datei wird übertragen"}
:::

### Übertragen

`state: 'done'` zeigt das Zeichen der Bereitschaft.

:::example {id="smart-components/file-upload/state-done" label="Übertragene Datei"}
:::

### Fehler

`state: 'error'` zeigt die Ursache einer einzelnen Zeile mit der Farbe des Fehleres - „Nicht heruntergeladen: ...“ aus `errorMessage` - und den Button „Return“ mit dem Dateinamen.

:::example {id="smart-components/file-upload/state-error" label="Datei mit Übertragungsfehler"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` schaltet die Auswahl und das Überziehen aus, entfernt die Zone aus dem Reihenfolge von `Tab` und schaltet die Schaltflächen in den Zeilen aus; dabei wird die Liste gespeichert.

:::example {id="components/file-upload/smart-disabled" label="Deaktivierter Uploadbereich"}
:::

## Verhalten

### Übertragung und Status der Dateien

Die Dateiauswahl löst `sf-file-upload-attach` aus. `event.detail.files` ist das Array der Dateieinträge, `event.detail.source` ist `input` für den Systemdialog oder `drop` für Ziehen und Ablegen. In jedem Eintrag ist `file` das gewählte `File`-Objekt. `name` und `fileSize` beschriften die Zeile, `progress` liegt zwischen 0 und 100, und `state` ist `process`, `done` oder `error`. `getItems()` liefert die aktuelle Liste. Das native `change` steigt nur bei der Auswahl im Systemdialog auf. Verwenden Sie `sf-file-upload-attach` für beide Eingabewege.

Der Weg der Übertragung der Anwendung zeigt durch `setItems()`: für einen Fehler geben Sie `state: 'error'` und die Ursache in `errorMessage`. Übertragung der Datei in `done` sendet `sf-file-upload-completed`, in `error` - `sf-file-upload-failed`; wenn in `done` alle Dateien kommen `sf-file-upload-finished`. Ereignisse werden nach der Unterschied zu der vorherigen Liste, so übertragen Sie in `setItems()` neue Objekte, nicht verändert alte.

:::example {id="components/file-upload/smart-states" label="Drei Dateien werden übertragen"}
:::

### Listeneintrag

Jeder Listeneintrag ist ein Objekt. `getItems()` gibt solche Objekte zurück, `setItems()` nimmt sie entgegen. Jedes Ereignis liefert den Eintrag als `event.detail.item` mit seinem `index` und der ganzen Liste `items`. Die Komponente bildet diese Objekte aus der Benutzerauswahl und speichert darin jeweils das `File`-Objekt.

| Der Schlüssel | Wert |
|:---|:---|
| `id` | Ein ständiger Identifizierer des Elements zwischen den Anrufen `setItems()`: Der Zustandsschritt wird zu den Ereignissen `sf-file-upload-failed`, `sf-file-upload-completed` und `sf-file-upload-finished` verwandelt. Für die gewählte Datei ist dies `<Name>-<Größe>-<lastModified>`. Ohne `id` wird das Element nach der Datei oder nach Namen und Position erkannt. |
| `name` (oder `fileName`) | Der Name des Dateien ist in der Zeile. Beide werden `File` ausgelöst. |
| `fileSize` (oder `sizeText`) | Die fertige Größenangabe („348 kB“) für einen Eintrag ohne `File` und ohne `size` in Bytes. Bytes aus `File` oder `size` formatiert die Zeile in Sprache und Einheiten der Seite. |
| `progress` | Von 0 bis 100: Die Stück bleibt, die Wert hinter den Randen wird auf sie gedrückt. `null` - der Anteil ist noch nicht bekannt, die Straße geht ohne Zahl. 100 übersetzt nicht das Element in `done`. |
| `state` (oder `status`) | `ready` ist gewählt und wartet ohne Fortschrittsbalken. `process` zeigt den Fortschrittsbalken, `done` die Abschlussmarkierung und `error` Grund und Schaltfläche zum Wiederholen. Dateiauswahl und Ziehen übergeben Dateien an `ready`. Die Anwendung oder `uploader` wechselt sie in `process`. |
| `errorMessage` (oder `error`) | Warum das Datei in `error` nicht verlassen: seine Farbe Fehler, „Nicht heruntergeladen: ...“. |
| `retryText` | Unterschreiben Sie den Wiederholungs-Taste in der Klasse; Die Smart-Taste schreibt „Erneut“ mit dem Dateiname. |
| `icon` | Das Zeilenzeichen in den Klassen. Smart-Streifen nimmt das Dateitype bei `sf-file-preview`. |
| `imageUrl` | Ein Bild der Zeile für jede Datei: Miniatur, Video, PDF-Seite. Das gewählte Foto zeigt sich selbst und ohne. |
| `stored` | `true` - Datei bereits gespeichert: die Entfernung löscht es, die "Entfernen" -Karte mit dem Datei-Name fragt zunächst. |
| `href` | Adresse der übertragenen Datei (`done`): Name wird zu einem Verweis, Zeile empfiehlt herunterzuladen. |
| `file` | Das Objekt `File`1 ist für die Übertragung durch die App. |

Stellen Sie `state` und `progress` in jedem Element, das Sie in `setItems()` übermitteln, eindeutig ein. Übertragung, Fortschritt und Überprüfung auf dem Server bleiben bei der Anwendung: Sie ändert `progress` und `state` durch `setItems()` im Laufe ihrer Übertragung.

### Entfernen und erneut versuchen

Die Tasten in der File-Zeile löschen die Datei aus der Liste und wiederholen die Übermittlung mit einem Fehler. Das Komponente sendet `sf-file-upload-detach` und `sf-file-upload-retry` mit `detail.item`, `detail.index` und `detail.items`, und wiederholt die Datei in den Zustand von `process` mit Nullfortschritt zurück. Die Anfrage selbst annulliert und wiederholt die Anwendung. `removeItem({index})` und `clear()` löschen die Dateien aus der Liste aus dem Code ohne Ereignisse.

### Ereignisse vor der Registrierung des Elements abonnieren

`onFileAdd()` und andere Methoden `on…()` sind verfügbar, wenn der Lader das Element registriert hat. Auf `<sf-file-upload>`, die noch nicht registriert ist, kommt die Herausforderung mit `… is not a function` Fehler. Zwei Methoden funktionieren immer:

```js
// 1. Ereignis: Es erfordert keine Methode und springt aus dem Element.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Warten Sie auf die Registrierung und rufen Sie dann die Methoden ein.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` kommt auf jeden hinzugefügtes Datei, und `sf-file-upload-attach` - einmal auf die gesamte Auswahl. Methoden entsprechen den Ereignissen `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry` und `sf-file-upload-finished`.

### Dateien absenden

Wenn Sie eine Form senden, fügt das Feld mit dem Attribut `name` in `FormData` eine Aufzeichnung unter diesem Namen für jede Datei hinzu: Objekt `File` für die gewählte Datei oder Identifikator für die bereits gespeicherte. Das abgeschlossene Feld und das Feld ohne Namen werden übersehen. Für das Versenden geben Sie sofort nach der Auswahl die Funktion `uploader` ein. In diesem Beispiel gibt der Server JSON mit dem Feld `id` zurück.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('Der Server hat die Datei nicht akzeptiert');
  const {id} = await response.json();
  return {value: id};
};
```

### Import im Browser ohne Server

Die Dateien werden in IndexedDB gespeichert, und der Komponent zeigt, was mit jedem passiert ist: Auswahl, Überprüfung, Speicherung und Wiederholung nach dem Fehler.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → Element

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // Die Strecke bewegt sich
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('Die Datei ist größer 5 MB');
    await put(item.id, item.file); // Ein Eintrag in IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

Der Grund aus `errorMessage` steht in der Linie unter dem Datei-Name, und die Schaltfläche wiederholt den Datei: Die Person liest, warum es nicht gelungen ist, und drückt auf "Erneut" um die gleiche Datei noch einmal zu senden.

Im Beispiel gibt es kein IndexedDB im Dokumentationskader, so dass `put()` die Dateien in der Speicher hält; das Rest ist wie im Code oben. „Speicher überfüllt“, wählen Sie den Datei aus, schalten Sie den Schalter aus und klicken Sie auf „Erneut“.

:::example {id="smart-components/file-upload/browser-import" label="Import ohne Server" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Barrierefreiheit

- Zone - eine Knochen mit einer Stopp `Tab`; `Enter` oder `Space` öffnen das System-Wahlfenster. Stellen Sie es `aria-label`, die eine Aktion nennt, zum Beispiel "Dokumente auswählen": der Einladungstext selbst gibt keinen Namen.
- Entfernung und Wiederholung-Knoten in den Zeilen sind übliche Knoten mit ihren verfügbaren Namen; bei unzugänglichen Komponenten sind sie ausgeschaltet.
- Das Überspringen ist nicht die einzige Möglichkeit: Die gleiche Option ist über das Systemfenster aus der Tastatur verfügbar.
- Bitte melden Sie die Übertragung mit Text, zum Beispiel in der Region `aria-live` - die Änderung des Zeichens in der Zeile wird nicht angekündigt.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `name` | Zeichenfolge | leer | — | Name in der Form, unter der Dateien gesendet werden: Auf der Registrierung auf die Datei - die ausgewählte Datei, gespeichert ID (Wert) der gesendet. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe wie bei sf-input (`1/3`, `1/2`, `1`, `2`, `3`). Die Texte der Zone entsprechen der Stufe, Innenabstände und Lücken der Abstandsskala. Beschriftung, Hilfesymbol und Zeile für abgewiesene Dateien sind eine Stufe kleiner. Die Dateizeile behält ihre drei Dateigrößen bei (`1/2` bei `1/3`, `2` bei `3`). |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung über dem Bereich, eine Textstufe unter seiner Hauptbeschriftung wie bei anderen Feldern (C153 (1)). Sie benennt den Bereich, wenn `aria-label` fehlt. Mit `required` steht daneben ein farblich passender Stern. Ohne Angabe entfällt die Beschriftungszeile. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Ende des Beschriftungstexts (C153 (8)), eine Textstufe kleiner als der Bereichstext. Die Beschriftungszeile bleibt gleich hoch. Zugänglicher Name „Details: &lt;Beschriftung&gt;“. Ohne Angabe oder Beschriftung erscheint kein Symbol. |
| `icon` | Zeichenfolge | `upload_file` | — | — |
| `link-text` | Zeichenfolge | — | — | Die Seite ist in der Sprache des Textes (Click to upload). |
| `text` | Zeichenfolge | — | — | — |
| `formats` | Zeichenfolge | leer | — | Eine Zeile von Formaten unter Handlung. Wenn nicht angegeben, wird sie aus `accept` herausgenommen; leer, wenn nichts angegeben ist: Die Komponente nennt keine Formaten, die sie nicht kennen kann. |
| `supporting-text` | Zeichenfolge | leer | — | Hilfsschnitt; als Standard wird aus formats genommen. |
| `accept` | Zeichenfolge | leer | — | — |
| `multiple` | Ja/Nein | nein | — | — |
| `max-size` | Zahl | `0` | — | Die größte Dateigröße in Bytes; 0 - ohne Grenze. Eine große Datei wird nicht hinzugefügt, dies wird unter dem Bereich (Größe der Gründe) genannt. |
| `min-size` | Zahl | `0` | — | Die geringste Dateigröße in Bytes; 0 - ohne Grenze (gründe min-size). |
| `max-files` | Zahl | `0` | — | Wie viele Dateien die größte hält das Feld für mehrere Dateien; 0 - ohne Grenze (Rate count). |
| `max-total-size` | Zahl | `0` | — | Alle Dateien der Liste zusammen in Bytes; 0 - ohne Grenze (Total Cause). |
| `disabled` | Ja/Nein | nein | — | — |
| `required` | Ja/Nein | nein | — | Ohne Datei wird das Formular nicht gesendet: value-missing „File hinzufügen“ (für Multiple – „Ein oder mehrer Datei hinzufügen“) und der Browser zeigt auf das Gebiet. |
| `invalid` | Ja/Nein | nein | — | Anzeige des Fehlerzustands: Punktendrand der Verlagerungszone in der Farbe des Fehler. |
| `error-message` | Zeichenfolge | leer | — | Der Text unter dem Element, solange es sich um einen Fehler handelt, wird in der Fehlerfarbe angezeigt – was von allen Elementen der Familie (`sf-input`, `sf-input-choice`) beschrieben wird. Ohne `invalid` entsteht nichts. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `items` | Liste | `[]` | — | Dateien und ihre Download: Wählen oder überklicken, jedes Datei in ready (erwählt, nicht gesendet) zu setzen; die App oder Download wird es in den Prozess mit progress 0-100 übersetzt, dann in done oder error. Jede Aufnahme in den Prozess ist ein Stream. |
| `uploader` | Objekt | `null` | — | Übertragung der Datei durch eine Seite, Eigenschaft: Async-Funktion (file, {signal, onProgress, item}), die den gespeicherten Werte entspricht ({value, href} oder id). Mit ihm sendet die Komponente jedes Datei der Liste (ready oder repetitive) und führt die Linie selbst: Prozess mit einem Teil von onProgress(done, total), done mit dem Wert, error mit der Nachricht und die Ursache des verlassenen Fehler. „Einstallieren“ unterbreitet die Übertragung durch den Signal. Ohne sie führt die App Zeilen durch die Elemente und antwortet auf Retry. |
| `value` | Liste | `[]` | — | Die Dateien, die Form erhalten, sind in Form sf-input-image: {label, mime, size, file} für die ausgewählte Datei, die mit dem Formular versendet wird, {value, label, mime, size, href} für die gespeicherte Datei. Wenn eingestellt, stehen die gespeicherten Dateien in den bereitgestellten Zeilen; das Attribut nimmt die Liste in JSON oder die Adresse über die Zeichnung an. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `removeItem(args: object)` | Objekt | Entfernt einen Punkt mit diesem Index aus der Liste; der Index außerhalb der Liste tut nichts. Er gibt das Tag zurück. |
| `clear()` | Objekt | Es löscht die Liste und stellt das Tag zurück. |
| `getItems()` | Liste: Objekt | Die Liste-Dateien in Form von Punkteobjekten. |
| `setItems(items: array)` | Objekt | Ersetzt die Liste durch diese Punkte (name, fileSize, state, progress, errorMessage). |
| `setState(state: object)` | Objekt | Verwendet mehrere Eingabe-Einstellungen gleichzeitig (size, icon, linkText, text, formats, supportingText, accept, multiple, disabled, items). |
| `onFileAdd(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-attached. Der Handler erhält das Ereignis. Gibt das Element zurück. |
| `onFileError(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-failed. Der Handler erhält das Ereignis. Gibt das Element zurück. |
| `onFileComplete(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-completed. Der Handler erhält das Ereignis. Gibt das Element zurück. |
| `onFileRemove(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-detach. Der Handler erhält das Ereignis. Gibt das Element zurück. |
| `onFileRetry(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-retry. Der Handler erhält das Ereignis. Gibt das Element zurück. |
| `onComplete(handler: function, options?: object)` | Objekt | Abonniert sf-file-upload-finished. Der Handler erhält das Ereignis. Gibt das Element zurück. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | Die ausgewählten Dateien - durch das Fenster der Auswahl oder durch die Überschlüsselung (dass in `detail` sind `files` und `source: 'drop'`); Form wird über beide Fälle erfahren. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Die Filter zum Laden sind ausgewählt. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | Die Datei ist auf der Liste. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | Die Datei wurde aus der Liste gelöscht. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Dateien, die nicht ausgewählt oder überlaufen, haben jede Ursache und Nachricht: Typ, der nicht in accept (und bei der Auswahl und beim Überlaufen), zweite Datei im Bereich für einen Datei, eine Datei, die bereits auf der Liste. Die gleichen Worte werden unter dem Bereich angezeigt. Der frühere Name sf-file-upload:reject kommt mit demselben Detail bis 2026-12-01. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | Die Fehlerdatei ist wieder gesendet: die Zeile ist wieder in Betrieb, der Progress ist null (der Streifen geht ohne Zahl), bis die Übertragung den Anteil mitteilt; der Ladener sendet die Datei erneut, die Seite ohne Ladener antwortet auf dieses Ereignis. Der vorherige Name sf-file-upload:retry kommt mit demselben Detail bis 2026-12-01. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | Die Aufnahme ist in den Prozess übertragen - ausgewählt, übergedreht oder wieder gesendet: Ihr Ladenfluss begann. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | Die App verschiebte den Aufnahmegetrag, während sie in der Prozess: `{id, done, total}` von total 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | Die Datei ist geladen. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | Die Datei ist nicht geladen. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | Die Aufnahme ist in einem Prozess verlassen worden - sie wurde von einer Person oder einer App entfernt: ihre Fluss endete, ohne zu beenden. |
| `sf-file-upload-finished` | `{ items: array }` | Alle Dateien sind bearbeitet. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-file-upload>`, Vertrag `smart.file-upload` Version `1.6.5` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich wie eine Schaltfläche; eine Signatur oder `aria-label`; aus der Tastatur: `Tab`, `Enter`, `Leerzeichen`. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## Siehe auch

- [Bildfeld](/de/smart/forms/image-field/) zeigt ein einzelnes Bild mit Miniatur an.
- [Dateien auf Klassen hochladen](/de/components/forms/file-upload/) ist die gleiche Zone in der statischen Kennzeichnung.
- Rezepte: ["File mit Fortschritt herunterladen"](/de/recipes/progress/file-upload-progress/)
