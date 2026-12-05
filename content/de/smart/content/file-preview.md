---
title: "Dateivorschau"
description: "Zeigt ausgewählte oder angehängte Dateien mit Name, Größe, Vorschau und Schaltflächen zum Herunterladen und Entfernen."
---

# Dateivorschau

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Die Dateivorschau zeigt eine bereits ausgewählte oder angehängte Datei mit Symbol oder Miniaturansicht, Name und Größe sowie zwei Schaltflächen zum Herunterladen und Entfernen. Für die Auswahl und den Upload von Dateien verwenden Sie [Datei-Upload](/de/smart/forms/file-upload/).

Die Variante für statisches Markup ohne JavaScript steht unter [Dateivorschau](/de/components/content/file-preview/).

## Beispiel

:::example {id="smart-components/file-preview/overview" label="Dateien in einer Liste" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Markup

Die Zeile benötigt Dateiname und Dateigröße:

```html
<sf-file-preview file-name="Quartalsbericht.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name` enthält den sichtbaren Dateinamen. `file-size` kann die bereits formatierte Größe enthalten, etwa „1,2 MB“. `href` ist die Datei-Adresse für den Download. Am Zeilenanfang steht ein Symbol aus `icon` (standardmäßig `description`) oder eine Miniaturansicht.

## Varianten

### Miniaturansicht

`kind`, `mime-type`, `image-url` • [Referenz](#attribute)

`kind` bestimmt die Darstellung am Zeilenanfang:

- `auto` zeigt eine Miniaturansicht, wenn `mime-type` mit `image/` beginnt oder die Adresse mit einer Bilddateiendung endet. Geprüft werden `image-url`, dann `href`, dann der Dateiname. Andernfalls erscheint ein Symbol.
- `image` zeigt immer eine Miniaturansicht aus `image-url` oder ersatzweise `href`.
- `icon` zeigt immer ein Symbol.

Für eine Adresse ohne Dateiendung, etwa `data:` oder eine Speicheradresse, setzen Sie `kind="image"` ausdrücklich.

:::example {id="smart-components/file-preview/thumbnail" label="Miniaturansicht"}
:::

### Oberfläche

`surface` • [Referenz](#attribute)

`surface` hinterlegt die Zeile farbig, wenn eine Datei für sich steht und nicht zu einer Liste gehört.

:::example {id="smart-components/file-preview/surface" label="Oberfläche"}
:::

### Aktionen

`download-action`, `remove-action`, `actions` • [Referenz](#attribute)

`download-action="false"` und `remove-action="false"` blenden jeweils eine Schaltfläche aus. `actions="false"` blendet beide aus.

:::example {id="smart-components/file-preview/actions" label="Aktionen"}
:::

### Kompakte Ansicht

`compact` • [Referenz](#attribute)

`compact` zeigt nur das führende Symbol in Höhe einer Listenzeile, als Bild oder Dateiendung in einer Kachel. Verwenden Sie es für Dateien in Tabellenzellen.

:::example {id="smart-components/file-preview/compact" label="Kompakte Ansicht"}
:::

## Zustände

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` deaktiviert die Schaltflächen.

:::example {id="smart-components/file-preview/state-disabled" label="Deaktivierte Datei"}
:::

## Verhalten

### Herunterladen und Entfernen

Eine Aktion löst ein aufsteigendes, abbrechbares Ereignis aus: `sf-file-preview-download` oder `sf-file-preview-detach`. `event.detail` enthält:

| Feld | Inhalt |
|:---|:---|
| `action` | `download` oder `remove` |
| `value` | Dateidaten: `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl`, `target` |

Wenn niemand das Download-Ereignis abbricht und `href` angegeben ist, folgt die Komponente der Adresse. Mit `download` (Standard) speichert der Browser die Datei unter `file-name`. Bei `download="false"` öffnet er die Datei im angegebenen `target` und ohne `target` im aktuellen Tab. Beim Entfernen meldet die Komponente nur die Aktion. Die Anwendung entfernt die Zeile nach der Bestätigung.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

Im Beispiel bestätigt der simulierte Server das Entfernen nach einer halben Sekunde. Erst dann verschwindet die Zeile. Den Download fängt die Seite ab und nennt die Datei.

:::example {id="smart-components/file-preview/remove" label="Entfernen nach der Serverantwort" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### Dateidaten

`getValue()` liefert dieselben Dateidaten wie `event.detail.value`.

## Barrierefreiheit

- Solange die Zeile Schaltflächen enthält, ist sie eine Gruppe (`role="group"`) mit dem Dateinamen als zugänglichem Namen. `aria-label` ersetzt ihn.
- Die Schaltflächen verwenden die Standardnamen ihrer Sprache, beispielsweise „Download file“ und „Remove file“ auf Englisch. Um sie in einer Dateiliste zu unterscheiden, übergeben Sie in `download-label` und `remove-label` den Dateinamen, wie im Beispiel.
- Symbol und Miniaturansicht sind dekorativ. Der sichtbare Text benennt die Datei.
- Setzen Sie den Fokus nach dem Entfernen auf eine benachbarte Datei oder das Dateiauswahlfeld. Die entfernte Schaltfläche kann den Fokus nicht behalten.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `file-name` | Zeichenfolge | `File` | — | Sichtbarer Titel, zugänglicher Name und Name der heruntergeladenen Datei. |
| `file-size` | Zeichenfolge | leer | — | Eine Bytezahl wie `2457600` wird in der Seitensprache formatiert, etwa „2,3 MB“, und mit ausgeschriebener Einheit vorgelesen. Bereits formatierter Text wie `12 KB` bleibt unverändert. |
| `file-date` | Zeichenfolge | leer | — | Datum als ISO 8601 (`2026-11-12`) oder als Zeitstempel. Es steht nach Typ und Größe, lokalisiert und mit Jahreszahl, wenn es nicht zum laufenden Jahr gehört (C149 (7)). Ohne Wert fehlt das Datum. |
| `icon` | Zeichenfolge | `description` | — | Symbol aus Material Symbols, wenn kein Bild vorhanden ist. Ohne Angabe wird der Dateityp über `mime-type` oder die Dateiendung bestimmt, ersatzweise `description`. |
| `href` | Zeichenfolge | leer | — | Adresse für den Dateinamen als Link und für den Download. Der Download erfolgt im aktuellen Tab. Bei deaktiviertem `download` wird das gewählte `target` geöffnet. Ohne Adresse bleibt der Name Text und die Download-Aktion ohne Wirkung. |
| `kind` | Zeichenfolge | `auto` | `auto`, `icon`, `image` | Automatisch nach Dateityp, immer als Symbol oder immer als Bild anzeigen. |
| `mime-type` | Zeichenfolge | leer | — | MIME-Typ der Datei. Hilft `kind="auto"`, Bilder zu erkennen. |
| `image-url` | Zeichenfolge | leer | — | Vorschaubild für beliebige Dateien, etwa eine Foto-Miniaturansicht, die erste PDF-Seite oder ein Videostandbild (C149 (4)). Die Komponente rendert keine PDF-Seiten selbst. Bei Nichtbilddateien steht ein Typsymbol in der Ecke, bei Videos zusätzlich ein Wiedergabesymbol und die Dauer. Ohne Wert nutzt die Bildvorschau `href`. |
| `duration` | Zeichenfolge | leer | — | Videodauer in Sekunden, etwa `84`, wird als „1:24“ am Wiedergabesymbol angezeigt. Bereits formatierter Text bleibt unverändert (C149 (4)). |
| `surface` | Ja/Nein | nein | — | Hinterlegt die Zeile farbig als eigenen Block. Der Rahmen hat die Höhe der Größe 3, also 56 px am Desktop und 52 px mobil. |
| `appearance` | Zeichenfolge | `row` | `row`, `chip`, `tile` | Darstellung (C149 (1)), wie die Darstellungsachse `inline \| card \| window` bei `sf-confirm`. `row`: Vorschau 48 px, Name bis zwei Zeilen, darunter Typ, Größe und Datum, Aktionen am Ende. `chip`: Nachrichtenanhang mit Höhe 48 px, maximaler Breite `--sf-f8` (288 px), Vorschau 32 px, einzeiligem Namen, Typ und Größe und nur „×“. `tile`: Mediathekskachel mit Bild 4:3, einzeiligem Namen und Angaben neben den Schaltflächen. `compact` bleibt die Variante für Tabellenzellen. |
| `download` | Ja/Nein | ja | — | Mit `true` lädt die Aktion die Datei unter `file-name` im aktuellen Tab herunter. Mit `false` öffnet sie die Datei in `target` oder im aktuellen Tab. |
| `target` | Zeichenfolge | leer | — | Ziel für den Dateinamen als Link und für die Aktion ohne `download`. Ohne Wert bleibt der aktuelle Tab, `_blank` öffnet einen neuen Tab und ergänzt das entsprechende Symbol. |
| `actions` | Ja/Nein | ja | — | Zeigt die Schaltflächen am Zeilenende gemäß `download-action` und `remove-action`. |
| `download-action` | Ja/Nein | ja | — | Zeigt die Download-Aktion. |
| `remove-action` | Ja/Nein | ja | — | Zeigt die Aktion zum Entfernen (`detach`). „×“ mit „Dateiname entfernen“ löst sofort das Entfernen aus dem Entwurf oder dem Formularfeld an. Die Seite kann eine Benachrichtigung mit „Rückgängig“ anbieten (C25). Mit `stored` fragt „Dateiname löschen“ zuerst nach (C149 (8)). |
| `stored` | Ja/Nein | nein | — | Kennzeichnet eine gespeicherte Datei. Ein Papierkorbsymbol öffnet die Rückfrage „Dateiname löschen?“ in der Zeile über `sf-confirm` mit gefährlicher Aktion. Erst nach Bestätigung folgt `detach` mit `action="delete"`. Ohne `stored` entfernt „×“ den Anhang sofort aus der aktuellen Ansicht (C149 (8), C25). |
| `disabled` | Ja/Nein | nein | — | Zeigt die Zeile deaktiviert und unterdrückt ihre Aktionen. |
| `state` | Zeichenfolge | `ready` | `ready`, `uploading`, `error` | Dateizustand wie in der Upload-Zeile des Kerns (C81). Bei `ready` ist der Name ein Link, die Größe steht darunter und Download sowie Entfernen stehen bereit. Bei `uploading` ist der Name Text, darunter steht die Fortschrittsanzeige mit `value` in Prozent oder eine unbestimmte Anzeige, mit `aria-busy`. Entfernen bleibt möglich und erlaubt der Seite den Abbruch. Download fehlt. Bei `error` steht unter dem Namen „Nicht hochgeladen“ mit `error-text`. „Erneut versuchen“ löst `retry` aus und steht am Zeilenende in der Größe der benachbarten Schaltflächen. Unter der Containerstufe `g2` bleibt nur ein Symbol mit einem Namen aus „Erneut versuchen“ und dem Dateinamen sowie einem Tooltip „Erneut versuchen“ (C260). Entfernen bleibt möglich. |
| `value` | Zahl | — | 0 bis 100 | Prozentwert des laufenden Uploads, auf 0 bis 100 begrenzt. Ohne Wert läuft die Fortschrittsanzeige unbestimmt. |
| `error-text` | Zeichenfolge | leer | — | Fehlergrund nach „Nicht hochgeladen:“ bei `state="error"`. |
| `download-label` | Zeichenfolge | — | — | Ohne Vorgabe ein lokalisierter Text mit Dateiname, etwa „Bericht.pdf herunterladen“. |
| `remove-label` | Zeichenfolge | — | — | Ohne Vorgabe ein lokalisierter Text mit Dateiname, etwa „Bericht.pdf entfernen“ oder bei gespeicherten Dateien „Bericht.pdf löschen“ (C51, C149 (8)). |
| `compact` | Ja/Nein | nein | — | Zeigt nur das führende Bild oder die Dateiendung in einer zeilenhohen Kachel, für Tabellenzellen. |
| `aria-label` | Zeichenfolge | leer | — | Ohne Wert eine Standardbeschriftung in der Seitensprache, auf Englisch „File“. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `getValue()` | Objekt | Liefert den aktuellen Dateibezeichner und die Daten zur Anzeige. |
| `setOpen()` | Objekt | Die Aktionen bleiben unabhängig vom Wert sichtbar. |
| `toggleOpen()` | Objekt | Die Aktionen bleiben unabhängig vom Wert sichtbar. |
| `onDownload()` | Objekt | Registriert einen Handler für den Download. |
| `onRemove()` | Objekt | Registriert einen Handler für das Entfernen. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | Nach einem fehlgeschlagenen Upload wurde „Erneut versuchen“ aktiviert. Die Anwendung übermittelt die Datei erneut und setzt `state`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-file-preview>`, Vertrag `smart.file-preview`, Version `1.6.1` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Blockförmiger Platzhalter beim Laden des Codes mit `data-sf-skeleton="block"`. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Gruppe gelesen. Benötigt eine Beschriftung oder `aria-label`. Tastatur: `Tab`, Eingabe und Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## Siehe auch

- [Dateivorschau](/de/components/content/file-preview/) – Dieselbe Dateizeile mit CSS-Klassen.
- [Datei-Upload](/de/smart/forms/file-upload/) – Dateien auswählen und hochladen.
