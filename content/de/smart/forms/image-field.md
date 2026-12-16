---
title: "Bildfeld"
description: "Wählt ein Bild aus und zeigt Vorschau, Dateinamen und Größe. Unterstützt Ersetzen, Entfernen und Drag-and-drop."
---

# Bildfeld

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Das Bildfeld nimmt ein Bild für ein Formular an, etwa ein Logo, Titelbild, Produktfoto oder Profilbild. Es zeigt eine Vorschau mit Dateinamen und Größe sowie „Ersetzen…“ und „Entfernen“. Dateien lassen sich in das Feld ziehen oder einfügen. Dort können Sie das Bild beschneiden, einen Fokuspunkt setzen und es beschreiben. Für mehrere Dateien verwenden Sie [den Datei-Upload](/de/smart/forms/file-upload/).

## Beispiel

:::example {id="smart-components/image-field/overview" label="Logo mit Vorschau" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Markup

Ein Tag mit `label` und `name` genügt. Ist schon ein Bild vorhanden, geben Sie zusätzlich `value` an:

```html
<sf-input-image label="Logo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` enthält das Bild als Dateiobjekt `{value, label, mime, size, href}`. `value` ist die ID der Anwendung, `label` der Dateiname und zugleich `alt` der Vorschau, `mime` der Typ, `size` die Byteanzahl oder ein formatierter Text und `href` die Bildadresse. Das Attribut kann dieses Objekt als JSON oder nur die Adresse enthalten.
- Die gewählte Datei wird über ein natives Dateifeld unter `name` mit dem Formular übermittelt.
- `accept` beschränkt, was das Auswahlfenster anbietet und was durch Überziehen angenommen wird; nach Standard `image/*`.

## Varianten

### Zeile oder Bild

`layout` • Standardwert: `row` • [Referenz](#attribute)

`row` stellt das Miniatur, den Namen, die Größe und die Button in eine Linie - für Formen, Einstellungen und engen Panelen. `preview` zeigt ein Bild im Rahmen, und die gleiche Linie - unter ihm, die Breite mit dem Bild: so setzen Sie die Decke, Avatar, Logo oder Foto des Produkts.

:::example {id="smart-components/image-field/layout" label="Zeile und Bild im Rahmen"}
:::

### Form und Rahmen

`shape`, `aspect`, `fit` • [Referenz](#attribute)

`shape="circle"` macht das Rahmen rund - für den Menschen; Quadratram - für die Sache. `aspect` stellt das Verhältnis der Seiten des Rahmen: `16/9`, `1/1`, `1.91/1`. `fit="cover"` füllt das Rahmen, `fit="contain"` schreibt das Bild ganz - für das Logo und die Ware auf einem weißen Hintergrund.

:::example {id="smart-components/image-field/shape" label="Rund für Personen, quadratisch für Produkte"}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

`size` wählt eine Größenstufe für die Formularfelder: `1/2`, `1` oder `2`.

:::example {id="smart-components/image-field/sizes" label="Größen 1/2, 1 und 2"}
:::

## Zustände

### Leer

`empty-text` • [Referenz](#attribute)

Während keine Bilder vorhanden sind, zeigt das Feld `empty-text` („Image nicht ausgewählt“ nach Standard) und den Button „Vorwahl...“.

:::example {id="smart-components/image-field/empty" label="Leeres Titelfotofeld"}
:::

### Fehler

`invalid`, `error-message`, `required` • [Referenz](#attribute)

`invalid` und `error-message` zeigen einen Fehler statt einer Erklärung. `required` lässt kein Bild ohne Form senden.

:::example {id="smart-components/image-field/state-error" label="Pflichtfeld mit Fehler"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` zeigt ein Bild mit nicht erreichbaren Tasten an; Überziehung wird nicht akzeptiert.

:::example {id="smart-components/image-field/state-disabled" label="Deaktiviertes Feld"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

`readonly` zeigt ein Bild ohne Knopf; Überziehung wird nicht akzeptiert.

:::example {id="smart-components/image-field/state-readonly" label="Schreibgeschütztes Feld"}
:::

## Verhalten

### Bildquellen

`sources`, `library-label` • standardmäßig `device` • [Referenz](#attribute)

`sources` listet die Bildquellen auf: `device` für eine Datei vom Gerät, `library` für die Bibliothek der Seite, `url` für eine Bildadresse. Bei einer Quelle öffnen „Auswählen …“ und „Ersetzen …“ diese direkt. Bei mehreren öffnet „Ersetzen ▾“ ein Menü. Der Bibliothekseintrag sendet `sf-input-image-library`. Die Seite öffnet die Bibliothek und übergibt das ausgewählte Bild über `setValue()`. `library-label` ändert den Eintragstext.

Öffnen Sie „Ersetzen ▾“ und wählen Sie „Aus Websitedateien“. Das Protokoll zeigt das Ereignis, und die Seite setzt ein Bild aus der Bibliothek ein.

:::example {id="smart-components/image-field/sources" label="Gerät, Bibliothek und Adresse" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Zuschnitt und Fokuspunkt

`edit` • [Referenz](#attribute)

`edit="crop,focus"` fügt den Button „Veränderung“ hinzu. Sie öffnet ein separates Fenster über die Seite, auf dem Telefon - auf der ganzen Bildschirm. Im Fenster werden die Schnittframe bewegt und erhöht und ein Fokuspunkt gestellt - das bleibt bei jedem Schnitt im Bild. „Gestellte“ schreibt `crop` und `focus` in den Worten, „Rückweis“, `Escape` und das Kreuz hinterlassen alles wie es war. Der Original wird nicht geschnitten: Die Schnitze wird von dem angezeigt, der das Bild zeigt.

:::example {id="smart-components/image-field/edit" label="Zuschnitt 16:9 und Fokuspunkt" preview=sandbox log="change" log_console=true log_open=false}
:::

### Bildbeschreibung

`alt` • Standardwert: `none` • [Referenz](#attribute)

`alt="field"` zeigt „Bildbeschreibung“ und das Kontrollkästchen „Dekorativ“ für Bilder ohne Informationsgehalt an. `alt="required"` blockiert das Absenden, solange keine Beschreibung vorliegt und das Bild nicht als dekorativ markiert ist. Der Wert enthält `alt` und `decorative`.

:::example {id="smart-components/image-field/alt" label="Pflichtbeschreibung" preview=sandbox log="change" log_console=true log_open=false}
:::

### Dateiprüfung

`accept`, `max-size`, `min-width`, `min-height` • [Referenz](#attribute)

Das Feld nimmt keine Datei des Typs, mehr als `max-size` byte, bereits `min-width` oder unter `min-height` Pixel. Der Grund ist unter dem Feld sichtbar, und die Ereignis `sf-input-image-rejected` verfasst die abgeschalteten Dateien mit der Grund: `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` oder `count` - übrige Dateien, wenn Sie mehrere verschoben.

Ziehen Sie ein kleines Bild oder ein Dokument auf das Feld, und das Zeitschrift zeigt Ihnen den Grund.

:::example {id="smart-components/image-field/checks" label="Dateityp, Dateigröße und Bildbreite" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Upload und Ereignisse

Ohne den Ladenfeld nur berichtet über die Datei: kommt `sf-input-image-attach` mit `file`, die Anwendung laden sie und dann die gespeicherte Wert durch `setValue()`. „Entfernen“ senden `sf-input-image-detach` mit der vorherigen Bedeutung. Jede Änderung begleitet `input` und `change` mit `value`, `file`, `source` und `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'Das Datei-Laden ist nicht möglich'});
  }
});
```

### Upload-Funktion

`uploader` • [Referenz](#attribute)

Die Eigenschaft `uploader` gibt die Übertragung des Dateien dem Feld - das gleiche Vertrag, dass [Dateien lädt](/de/smart/forms/file-upload/): die Funktion erhält den Datei, `signal` und `onProgress` und entspricht den gespeicherten Werte. Während der Datei übertragen wird, wird auf dem Bild ein Ring mit den Teilen und „Abläumen“ angezeigt, und das Formular wird nicht gesendet; wenn ein Fehler unter dem Feld - seine Text und „Erneut“. Nach der Übertragung kommt `change` mit `source: "upload"`, nach der Löschung - mit `source: "cancel"`.

Wählen Sie in einem Beispiel ein Bild aus: Hier ist die Übertragung anzeigend und dauert zwei Sekunden.

:::example {id="smart-components/image-field/upload" label="Upload mit Fortschrittsring" preview=sandbox log="change" log_console=true log_open=false}
:::

## Barrierefreiheit

- Feld - eine Gruppe, die `label` (ohne sie - "Bild") genannt wird, mit einer Erklärung oder einem Fehler in der Beschreibung.
- „Veränder...“, „Entfernen“ und „Vorwahl...“ sind echte Buttonen mit den Namen des Dateien: „Veränder das Bild von „logo.png“.
- Das Fenster der Schnittstelle ist Dialog: Der Fokus geht in ihn und kehrt zurück auf „Veränder“, wenn das Fenster geschlossen ist. Bild und die Fokusstelle werden mit den Schildstellen bewegt, die Größe ändert `+` und `−`; `Enter` - „Geschlossen“, `Escape` - „Aufrufen“.
- Das Umschaltungsbereich erhält keine Fokus. Nach der Entfernung wird die Fokus auf „Vorwahl...“ übertragen; Auswahl, Entfernung und abgeschaltetes Datei werden freundlich angekündigt.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `name` | Zeichenfolge | leer | — | Name, unter dem die ausgewählte Datei mit dem Formular über den integrierten Datei-Eingang verschwindet. |
| `label` | Zeichenfolge | leer | — | Beschriftung oberhalb des Bildes und zugänglicher Gruppenname. Ohne Angabe lautet der Gruppenname „Bild“ in der Seitensprache. |
| `hint` | Zeichenfolge | leer | — | Erläuterung unter dem Feld; der Slott `hint` nimmt die Kennzeichnung statt der Zeile an. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Ende der Beschriftung (C153 (8)). Das Symbol nutzt die Textstufe der Beschriftung, eine Stufe unterhalb des Werts, und behält die Zeilenhöhe bei. Zugänglicher Name „Details: &lt;Beschriftung&gt;“. Ohne Angabe oder Beschriftung erscheint es nicht. |
| `accept` | Zeichenfolge | `image/*` | — | Was das File-Auswahlfenster anbietet und was durch das Ziehen von: `.ext`, `type/*` oder `type/sub` durch die Fingerhöhe angenommen wird. |
| `max-size` | Zahl | `0` | — | Die größte Dateigröße in Bytes; 0 - ohne Grenzen. Eine große Datei wird nicht angenommen, dies wird unter dem Feld (Größe Gründe) genannt - das gleiche Name wie sf-file-upload. |
| `min-width` | Zahl | `0` | — | Die geringste Bildbreite in Pixeln; 0 - ohne Grenzen. Die Bild wird vor dem Aufnehmen gelesen und die engere wird unter dem Feld gemeldet (der Grund für die Min-width). |
| `min-height` | Zahl | `0` | — | Die geringste Bildhöhheit in Pixeln; 0 - ohne Grenze (gründe min-height). |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Der Grad der Treppe Felder wie sf-input (`1/3`, `1/2`, `1`, `2`, `3`): Abzug der Linie - Abzug der Linie, Name - Text der Linie, Beschriftung, Referenzzeichen, Größenlinie und Nachricht - Stufe unten, Miniatur - Höhe des Steuerelements auf Stufe höher (Höhe des Elements `3` auf `2` und `3`), Knopf - Stufe unten des Feldes. |
| `layout` | Zeichenfolge | `row` | `row`, `preview` | Wie das Feld. row: Miniatur, Name, Größe und Button in einer Linie - für Formen, Einstellungen und engen Panelen. preview: Bild im Rahmen und unter ihm die gleiche Linie der Breite mit dem Bild (nicht mehr, als Sie Namen und Button benötigen) - für den Deck, Avatar, Logo oder Foto des Produkts. Die Knochen werden nie über das Bild gelegt. |
| `shape` | Zeichenfolge | `square` | `square`, `circle` | Form und Form: Circle für den Menschen, Square für die Sache. |
| `aspect` | Zeichenfolge | leer | — | Die Verhältnis der Seiten des Bildschirms und des Redaktor-Ramens: „16/9“, „1/1“, „1.91/1“. Fehl - bei 1/1, sonst die eigene Verhältnis des Bildes (16/9, bis es heruntergeladen wurde). |
| `fit` | Zeichenfolge | `cover` | `cover`, `contain` | Cover: ein Bild füllt das Rahmen, der Fokuspunkt bleibt in ihm (Foto, Umschlag); contain: das Bild passt sich vollständig ein (Logo). Das Bild dehnt sich nie aus. |
| `sources` | Zeichenfolge | `device` | — | Bildquellen als Liste mit Kommas oder Leerzeichen: device (Dateiauswahl), library (Websitebibliothek, das Feld sendet library und die Seite ruft setValue() auf), url (im Feld eingegebene Adresse). Bei einer Quelle öffnen „Auswählen …“ und „Ersetzen …“ diese direkt. Bei mehreren öffnet „Ersetzen ▾“ ein Menü. |
| `library-label` | Zeichenfolge | leer | — | Die Worte des Buchstabenpunkts im Menü, „Aus der Schrift“; unter Standardmäßigkeit „Aus der Bibliothek“. |
| `edit` | Zeichenfolge | leer | — | Was eine Person auf dem Bild regieren kann, die Liste über den Schlag oder den Schlag: Crop (Ram in `aspect`, mit Erhöhung und Position), Focus (Fokuspunkt). „Veränder“ öffnet den Editor im Fenster über der Seite (sf-modal; bereits md - auf dem gesamten Bildschirm); „Geschlossen“ schreibt crop {aspect, zoom, x, y} und focus {x, y} in den Worten, „Entfernen“, Escape, Dunkelheit und × lassen ihn wie es war, und die Fokus auf „Veränderung“ zurückkehrt. Der Original wird nie abgeschnitten. |
| `alt` | Zeichenfolge | `none` | `none`, `field`, `required` | Beschreibung des Bildes im Feld: Feld zeigt „Bildbeschreibung“ und „Dekorative“; required noch nicht geben Sie das Formular, bis die Beschreibung geschrieben oder das Bild dekorative notiert. |
| `meta` | Zeichenfolge | leer | — | Schnitt unter dem Namen; Standardmäßig - die Bildgröße nach der Lade und seine Größe („450×300 · 2 KB“). |
| `empty-text` | Zeichenfolge | leer | — | Worte im leeren Feld; nach Standard "Image nicht ausgewählt" / No image chosen. |
| `required` | Ja/Nein | nein | — | Das Feld muss ein Bild haben: ohne das Form wird nicht gesendet, und das leere Feld schreibt unter dem "Vorwahl des Bildes", wenn die Fokus verlässt oder die Form überprüft wird. |
| `disabled` | Ja/Nein | nein | — | Es wird angezeigt und nicht verändert: ohne Einlagerung, Linie und Text ausgeschaltet, wie in sf-input; Schaltflächen ausgeschaltet, Überziehung und Einfügung abgelehnt. |
| `readonly` | Ja/Nein | nein | — | Es wird ohne Knopf angezeigt, die Kante dient als Bereichlinie, wie bei sf-input nur zum Lesen; Ziehen und Einfügen werden abgelehnt. |
| `invalid` | Ja/Nein | nein | — | Fehlerzustand: Rand und Meldung verwenden die Fehlerfarbe. Die Gruppe erhält aria-invalid. |
| `error-message` | Zeichenfolge | leer | — | Fehler, der statt der Erklärung sichtbar ist, solange das Feld mit einem Fehler ist; der Slot `error` nimmt die Kennzeichnung statt der Zeile an. |
| `aria-label` | Zeichenfolge | leer | — | Der Name der Gruppe, der verfügbar ist, wenn die Beschriftung innerhalb des Feldes nicht ausgegeben wird: Eine Form, die die Beschriftung nebenan drückt (Renderer der Framework-Felder), nennt ein Feld ohne die zweite sichtbare Beschriftung. |
| `uploader` | Objekt | `null` | — | Die Übertragung eines Dateien durch eine Seite, Eigenschaft ist die gleiche Vereinbarung, dass der Downloader sf-file-upload: Async-Funktion (file, {signal, onProgress, value}), die den gespeicherten Werte ({value, href} oder id) entspricht. Mit ihr sendet das Feld jedes erfassten Datei und zeigt die Übertragung auf dem Bild: ein Ring mit dem Teil, das onProgress(done, total) berichtet, und „Rückschreiben“; bei einem Versagen – eine Meldung eines verlassenen Fehler unter dem Feld und „Rückschreiben“. Während die Übertragung vorläuft, wird die Form nicht verschickt. Ohne sie herunterladen die app selbst die Datei aus den Ereignissen und nimmt setValue(). |
| `value` | Objekt | `null` | — | Bild in Dateiform {value, label, mime, size, href, file?} plus das, was das Feld über das Bild weiß: width, height, alt, decorative, focus {x, y} und crop {aspect, zoom, x, y} - jeder, nur wenn es gibt. null, wenn es leer ist; das Attribut nimmt die Adresse oder die gleiche Form in JSON. |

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
| `clear()` | Objekt | Das gleiche wie setValue (null) - das gleiche wie ein Tag. |
| `choose()` | Ja/Nein | Er öffnet die Systemwahl von Dateien wie „Sie wählen...“ und „Verändern...“ mit der Quelle „Gerät“. Erhebt false, wenn das Feld ausgeschaltet ist oder nur zum Lesen. |
| `removeImage()` | Ja/Nein | Es löscht die Bild wie die Entfernungsknoppe: Eintritt, Änderung und sf-input-image-detach kommen, der Fokus auf „Vorwählen...“ geht; das Pflichtfeld informiert dann, dass es leer ist. |
| `takeFile(args: object)` | Ja/Nein | Nehmen Sie die Datei, als ob eine Person es ausgewählt hat (Input-Quelle, drop, paste oder eine andere App genannt): Überprüfungen (accept, max-size, min-width, min-height), Miniatur zeigt die Datei nach object URL, kommt input, change und sf-input-image-attach; die abgelaufene Datei wird stattdessen unter dem Feld und in rejected berichtet. Mit Min-Wide oder Min-Height wird das Bild zuerst gelesen und die Antwort ist die Versprechung des Ergebnisses. |
| `setError(args: object)` | Objekt | Er zeigt die Fehlermeldung und den Fehlerzustand an oder löscht sie beide mit leeren Nachrichten. Er schreibt die Fehlermeldung und den invalid auf. Er stellt das Tag zurück. |
| `setValue(value: object\|string\|null)` | Objekt | Es gibt ein Bild aus dem Code - in Form eines Datei oder einer Adresse; null reinigt das Feld. Ereignisse senden nicht: die Bedeutung aus dem Code - keine Änderung. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Das Bild wurde ausgewählt, überzogen, eingefügt, adressiert, beschrieben, bearbeitet oder entfernt: einmal für jede menschliche Änderung, CustomEvent auf dem Komponent mit einem Wert, File und Name in Form (source sagt genau). Mit dem Download kommt change (source upload) auch nach der Endübertragung, und dann trägt die gespeicherte id den Wert; die abgesagte Übertragung sendet source cancel. Eigene change des Systemfeldes und der inneren Felder kommen nicht aus. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Es kommt mit jeder von der Person gemacht Änderung vor Change und mit dem gleichen Detail wie ein normales Feld Datei senden Ein- und Change zusammen; bei Eingabe des Beschreibens - auf jedem Tast. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | Die Datei ist ausgewählt oder überzogen: File zum Laden. Die Anwendung lädt sie und gibt den gespeicherten Wert ein. |
| `sf-input-image-detach` | `{ value: object, name: string }` | Der Mensch hat das Bild entfernt; das Detail ist das, was es war. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Abgewiesene Dateien mit Grund und Meldung unter dem Feld: rejected [{file, name, reason, message}]. reason ist type \| empty \| size \| min-width \| min-height \| unreadable \| count (weitere Dateien beim Ablegen mehrerer). Der bisherige Name sf-image-field:reject wird bis 2026-12-01 mit demselben detail ausgelöst. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | Der Mensch hat die „Bibliothek“ (Quelle der Bibliothek) ausgewählt: Die Seite öffnet ihre Bibliothek – „Larena-Dateien“, die Bilder des Schreibens – und ruft setValue() mit dem Bild. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-image>`, Vertrag `smart.input-image` Version `1.10.8` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich als Gruppe; eine Signatur oder `aria-label`; mit der Tastatur: `Tab`, `Enter`, `Leerzeichen`. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-image` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-image` |

## Siehe auch

- [Datei-Upload](/de/smart/forms/file-upload/) - mehrere Dateien mit Übertragungs- und Fortschrittsliste.
