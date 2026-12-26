---
title: "Dateiupload mit Fortschrittsanzeige"
description: "Fortschritt und Fehler je Datei anzeigen. Große Uploads laufen in einem Panel am Bildschirmrand weiter."
---

# Dateiupload mit Fortschrittsanzeige

Nutzer hängen Dokumente und Fotos an Beiträge, Chatnachrichten oder E-Mails an oder laden sie in den Bereich „Dateien“. Die Oberfläche zeigt den Fortschritt je Datei. Bei einem Fehler nennt sie Datei und Ursache und erlaubt einen neuen Versuch. Bei mehr als zehn Dateien oder einer geschätzten Dauer von mehr als 30 Sekunden wechseln die Einträge in ein Panel am Bildschirmrand, damit Nutzer weiterarbeiten können.

## Beispiel

Wählen Sie einen Uploadzustand oder fügen Sie eigene Dateien hinzu. Das Beispiel simuliert den Upload. Mehr als zehn Dateien oder eine Dauer von mehr als 30 Sekunden führen zum Panel am Bildschirmrand.

:::example {id="recipes/file-upload-progress/overview" label="Dokumente zu einem Beitrag" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Datei als Anhang eines Eintrags, einer E-Mail oder einer Nachricht | Dieses Rezept |
| Bis zu zehn Dateien und weniger als 30 Sekunden | Dateizeilen im Feld mit je einer Fortschrittsanzeige |
| Mehr als zehn Dateien oder mehr als 30 Sekunden | Gemeinsames Panel am Bildschirmrand |
| Ein einzelnes Bild für einen Eintrag | Feld für ein Einzelbild |
| Serverseitiger Import, etwa Tabelle oder Website-Archiv | [Langer Vorgang](/de/recipes/progress/long-job/) |
| Automatischer Upload, etwa bei einer Synchronisierung | Fortschrittsbalken oder Benachrichtigungszentrale |

## Zustände

:::example {id="recipes/file-upload-progress/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

„Dateien auswählen“ bleibt sichtbar. Das Eckpanel wird am unteren Bildschirmrand fast über die ganze Breite angezeigt. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/file-upload-progress/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verkleinert `data-sf-density="compact"` am Wurzelelement die Auswahlzone, Dateizeilen und Fortschrittsbalken um eine Stufe.

:::example {id="recipes/file-upload-progress/density" label="Dichte" preview=sandbox}
:::

## Texte

| Situation | Geeignet | Ungeeignet |
|:---|:---|:---|
| Dateityp nicht erlaubt | „kostenvoranschlag.zip: Erlaubt sind PDF, DOCX, XLSX, JPG und PNG“ | „Ungültiger Dateityp“ |
| Datei zu groß | „video.mov: 340 MB, erlaubt sind 20 MB“ | „Datei zu groß“ |
| Upload abgebrochen | „Verbindung bei 62 % unterbrochen“ mit „Erneut versuchen“ | „Uploadfehler (ERR_NETWORK)“ |
| Ergebnis mehrerer Uploads | „46 von 48 Dateien hochgeladen. Zwei Dateien konnten nicht hochgeladen werden.“ mit „Erneut versuchen“ | „Mit Fehlern abgeschlossen“ |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Auswahlzone mit gestricheltem Rahmen und Dateiformaten | [Dateiupload](/de/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| Dateizeile mit Symbol, Name, Größe und Fortschritt | [Dateiupload](/de/smart/forms/file-upload/) | `items[]` mit `state: 'process'` und `progress` |
| Ablehnung unter dem Feld, Fehler in der Dateizeile mit „Erneut versuchen“ | [Dateiupload](/de/smart/forms/file-upload/) | Ereignis `sf-file-upload-rejected`, `state: 'error'`, `errorMessage` und `retryText` |
| Eckpanel mit „N von M“, Restzeit, Abbrechen und Minimieren | [Langer Vorgang](/de/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable` und `minimizable`. Die Seite positioniert das Panel |
| Wechsel ins Eckpanel | Seite | Mehr als 10 Dateien oder geschätzte Dauer über 30 Sekunden |
| Anhang an einer Nachricht mit Fortschrittsring beim Dateinamen | [Fortschrittsring](/de/smart/feedback/progress-ring/) | `size="1/3"`, `value` und `label` |
| Abschlussmeldung „Dateien hochgeladen“ | [`SF.notify`](/de/guide/functions/actions/notify/) | `status: 'success'`. Ein Ergebnis mit Fehlern bleibt bis zum Schließen im Panel |

## Barrierefreiheit

- Die Dateiauswahl ist eine Schaltfläche mit Name und erlaubten Formaten. Enter und Leertaste öffnen die Auswahl.
- Die Zeile enthält Dateiname, Größe und Fortschritt. Der Balken hat einen aktuellen Wert.
- Ein Dateifehler wird als Text angegeben. „Erneut versuchen“ ist eine Schaltfläche mit dem Dateinamen.
- Das Panel am Bildschirmrand übernimmt den Fokus nicht. Eine Meldung wie „48 Dateien hochgeladen“ kündigt den Abschluss an.
- Die Tab-Reihenfolge führt von der Dateiauswahl über die Dateizeilen mit Entfernen und Wiederholen zum Panel mit Minimieren und Abbrechen.

## Umsetzung

- **Den Grund in der Dateizeile nennen.** „banner.jpg: Verbindung bei 62 % unterbrochen“ und „Erneut versuchen“ stehen nebeneinander.
- **Große Uploads am Bildschirmrand anzeigen.** Bei mehr als zehn Dateien oder mehr als 30 Sekunden ersetzt ein gemeinsames Panel die Dateizeilen im Formular.
- **Erfolg kurz anzeigen, Fehler bis zum Schließen.** „Dateien hochgeladen“ blendet sich automatisch aus. Bei Fehlern bleibt das Ergebnis sichtbar, bis Nutzer es schließen.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Dateiupload mit Fortschrittsanzeige“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. sf-file-upload multiple mit formats, accept und max-size, Zeilen in items[] {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Erneut versuchen'}.
2. Der uploader der Seite oder der Server steuert den Upload. In der Zeile die Ursache angeben, etwa „Verbindung bei 62 % unterbrochen“. sf-file-upload-retry löst den neuen Versuch aus.
3. Bei mehr als 10 Dateien oder über 30 Sekunden das Panel sf-progress-run look="notice" am Bildschirmrand statt Dateizeilen anzeigen, mit total, value, remaining, cancelable und minimizable. Bei Fehlern run-state="partial", result-text, errors und retryable setzen.
4. Nach fehlerfreiem Abschluss SF.notify({status: 'success', title: 'Dateien hochgeladen'}) aufrufen.
5. Bei Nachrichtenanhängen sf-progress-ring size="1/3" neben dem Dateinamen anzeigen. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Dateien auswählen" text="oder hierher ziehen"
  formats="PDF, DOCX, XLSX, JPG oder PNG, bis 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Fotos werden hochgeladen" unit="Dateien" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'Dateien hochgeladen'}));
</script>
```

## Einsatzorte

- Einträge und der Bereich „Dateien“ in Larena.
- Nachrichten im Chat von SIMAI Pro mit einem Fortschrittsring am Anhang.
- Anhänge in E-Mails.

## Hinweise

Die Seite steuert den Wechsel von der Dateiauswahl zum Eckpanel.

## Siehe auch

- [Dateiupload](/de/smart/forms/file-upload/) zur Komponente
- [Langer Vorgang](/de/recipes/progress/long-job/) für Importe und andere Serveraufgaben
- [Erste sichtbare Ansicht einer Seite](/de/recipes/progress/first-paint/)
