---
title: "Chat-Eingabefeld"
description: "Eingabe von Chatnachrichten und Anhängen mit Senden per Enter, Zeichenzähler sowie Upload-Fortschritt und Fehlermeldungen an den Dateimarkern."
---

# Chat-Eingabefeld

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

Im Chat-Eingabefeld schreiben Sie Fragen und hängen Dateien an. Das Textfeld wächst auf bis zu acht Zeilen. Enter sendet die Nachricht, Umschalt+Enter fügt einen Zeilenumbruch ein. Die Komponente prüft die Dateien und meldet die Auswahl. Die Anwendung lädt die Dateien hoch und entscheidet, welche sie annimmt. Verwenden Sie das Eingabefeld für einen individuell aufgebauten Chat. Im Chatfenster ist es bereits enthalten.

**Komponente aus dem Paket `chat`.** Sie gehört zu [SIMAI Chat](/de/sets/chat/)
(`simai/ui-chat`, npm `@simai-studio/chat)) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Beispiel und Referenz verwenden die Paketausgabe
dieser Website. Das Kennzeichen oben zeigt die Komponentenversion. Alle
Komponentenversionen stehen unter [Paketausgabe](/de/sets/chat/#paketausgabe).

## Beispiel

:::example {id="smart-components/chat-composer/overview" label="Leeres Eingabefeld mit Anhängen"}
:::

## Markup

Die Attribute `maxlength`, `attachments`, `accept`, `max-files` und
`max-bytes` legen Grenzen fest. Die Anwendung übergibt Text und Dateimarker
als Eigenschaften.

- `placeholder` zeigt einen Hinweis im leeren Feld. `maxlength` begrenzt die Textlänge.
- `attachments` erlaubt Dateien. `accept` nennt Dateiendungen durch Kommas getrennt. `max-files` und `max-bytes` begrenzen Anzahl und Größe.
- `value` enthält den Text. Das Attribut setzt den Anfangswert. Über die Eigenschaft kann die Anwendung den Text wie bei einer Eingabe lesen und schreiben.
- `files` liefert die Dateimarker als `[{id, localId, name, bytes, progress, error}]`. `progress` liegt beim Hochladen zwischen 0 und 1. `error` enthält eine Ablehnung des Servers.

## Varianten

### Anhänge

Fügen Sie Dateien per Schaltfläche, Drag-and-drop oder Einfügen hinzu. Das
Feld prüft Endungen anhand von `accept`, die Größe anhand von `max-bytes` und
die Anzahl anhand von `max-files` abzüglich der bereits hinzugefügten Dateien.
Ablehnungen erscheinen unter dem Feld, geeignete Dateien werden über `attach`
gemeldet. Der Dateimarker zeigt Namen, Größe und Upload-Fortschritt, eine
Serverablehnung in einer zweiten Zeile sowie die Aktion zum Entfernen.

:::example {id="smart-components/chat-composer/files" label="Fertiger, laufender und abgelehnter Upload"}
:::

## Zustände

### Eine Antwort steht aus

Im Zustand `busy` wechselt die Schaltfläche von „Senden“ zu „Warten beenden“.
Enter sendet den eingegebenen Text dann nicht, und ein Hinweis erklärt den
Grund. „Warten beenden“ bringt den Fokus zurück ins Feld.

:::example {id="smart-components/chat-composer/busy" label="Die Antwort wird erstellt"}
:::

### Eingabe deaktiviert

`disabled` sperrt die Eingabe, etwa solange eine Zustimmung fehlt. Die
Sendeaktion ist auch dann inaktiv, wenn das Feld leer ist, eine Datei
hochlädt oder der Text `maxlength` überschreitet.

:::example {id="smart-components/chat-composer/disabled" label="Das Eingabefeld ist gesperrt"}
:::

## Verwendung

### Einbinden

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Senden und Leeren

Die Anwendung lädt Dateien hoch und ruft `clear()` auf, sobald sie die Nachricht
angenommen hat. `setFiles(files)` entspricht der Eigenschaft `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Vertrag.pdf', bytes: 48213}];
```

Im Beispiel sendet die Anwendung die Nachricht nach einer kurzen Pause,
zeigt sie über der Eingabe an und ruft `clear()` auf. Der simulierte Upload
liefert hinzugefügte Dateien als Dateimarker zurück.

:::example {id="smart-components/chat-composer/send" label="Nachricht senden und Eingabe leeren" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Zeichenzähler

Ab 80 % von `maxlength` erscheint unter dem Feld ein Zeichenzähler. Über
dem Limit werden Rahmen und Zähler rot, und die Sendeaktion wird deaktiviert.

### Aussehen

Die öffentlichen Variablen sind `--sf-chat-composer-background-color`,
`--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color` und
`--sf-chat-composer-height`. Dateimarker verwenden Klassen der Familie
`sf-chat-attachment…`.

## Barrierefreiheit

- Das Wurzelelement ist ein `form`. Das Feld hat den Namen „Nachricht“, der Zeichenzähler beschreibt es. Eine Live-Region meldet das Erreichen der Grenze.
- Die Ablehnung einer Datei und Serverfehler im Dateimarker verwenden `role="alert"`. Der Hinweis unter dem Feld steht in einer höflichen Live-Region.
- Bei Tastaturfokus erscheint ein Fokusring um das Feld. Auf Touchscreens messen die Schaltflächen 44 px und der Enter-Hinweis ist ausgeblendet.
- Enter sendet während der Eingabe mit einem Eingabemethoden-Editor (IME) keine Nachricht.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente in `chat-1b76c55e12c8`
für Framework `ui-22467e65a6a9`. Er wird mit der Paketausgabe aktualisiert.
Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu `template`
heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-composer>` |
| Zweck | Fragen und Anhänge eingeben. Enter sendet, Umschalt+Enter fügt einen Zeilenumbruch ein und ein IME-Vorgang bleibt ungestört. Bei ausstehender Antwort wird „Senden“ zu „Warten beenden“. Die Anwendung lädt gemeldete Dateien hoch und gibt Dateimarker in `files` zurück. |
| Vertrag | `smart.chat-composer`, Version `1.3.1` |
| Paket | `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `placeholder` — `string`. Ohne Angabe gilt „Stellen Sie eine Frage“.
- `maxlength` — `integer`, Standard `4000`, ab 1. `bootstrap.limits.message_chars`.
- `max-files` — `integer`, Standard `5`, ab 1.
- `max-bytes` — `integer`, Standard `0`, ab 0. Bei 0 gibt es keine Größenprüfung.
- `accept` — `string`, standardmäßig leer. Dateiendungen mit Kommas trennen, zum Beispiel `.pdf,.docx`.
- `attachments` — `boolean`, Standard `false`. Erlaubt Anhänge.
- `busy` — `boolean`, Standard `false`. Beim Warten auf eine Antwort wird „Senden“ zu „Warten beenden“.
- `queue` — `boolean`, Standard `false`. Reine Textnachrichten werden auch bei ausstehender Antwort an die Anwendung übergeben. Sie hält sie bis zum Ende der Antwort zurück. Nachrichten mit Anhängen warten wie im Normalfall.
- `disabled` — `boolean`, Standard `false`. Sperrt die Eingabe, etwa solange eine Zustimmung fehlt.
- `no-stop` — `boolean`, Standard `false`. Blendet „Warten beenden“ während der laufenden Antwort aus, wenn die Anwendung die Aktion an anderer Stelle anbietet.
- `value` — `string`, standardmäßig leer. Entwurf im Feld. Beim Schreiben wächst das Feld wie bei normaler Eingabe. Das Attribut setzt den Anfangstext und die Eigenschaft liest ihn.
- `files` — `array` aus `object`, Standard `[]`. Dateimarker aus Sicht der Anwendung. Die Daten kommen über die Eigenschaft, die Aktion `set-files` oder einen eingebetteten JSON-Block.

### Methoden

- `setFiles(args: object)` — gibt `object` zurück. Setzt die Dateimarker wie die Eigenschaft `files` (Aktion `set-files`).
- `clear()` — gibt `object` zurück. Leert Feld und Warnung (Aktion `clear`).
- `focus(options?: object)` — gibt `null` zurück. Leitet den Fokus des Basiselements an das Eingabefeld weiter.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben im Namen erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`. Versand mit getrimmtem Text und IDs der fertigen Anhänge. Während einer Antwort funktioniert der Versand nur mit `queue` und bei reinem Text. Wird das Ereignis abgebrochen, bleibt der Hinweis erhalten.
- `sf-chat-composer-stop` — ohne Daten. „Warten beenden“ wurde betätigt.
- `sf-chat-composer-attach` — `detail`: `{ files: array, rejected: array }`. Dateien wurden per Schaltfläche, Drag-and-drop oder Einfügen angeboten. Jede wegen Typ, Größe oder Anzahl abgelehnte Datei enthält ihren Ablehnungsgrund.
- `sf-chat-composer-detach` — `detail`: `{ id: any, name?: string }`. Die Aktion zum Entfernen eines Dateimarkers wurde betätigt.
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`. „Erneut versuchen“ wurde an einem fehlgeschlagenen Upload betätigt. Die Anwendung sendet die Datei erneut. `id` enthält die gleichnamige Eigenschaft des Markers oder sonst seine `localId`.

### Barrierefreiheit

- Rolle: Formular (`form`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Enter`, `Shift+Enter` und `Tab`.
- Fokus: Der Zeichenzähler erscheint ab 80 % des Limits und beschreibt das benannte Feld. Die Live-Region meldet nur das Erreichen dieser Schwelle. Eine Dateiablehnung erscheint mit `role=alert`. Beim Warten auf eine Antwort erläutert Enter, warum keine Nachricht gesendet wurde oder dass `queue` sie nach der Antwort senden lässt. „Warten beenden“ bringt den Fokus zurück ins Feld.

### Minimales Markup

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Quelle

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## Siehe auch

- [Chatnachricht](/de/sets/chat/chat-message/) — eine einzelne Nachricht im Feed.
- [Chatfenster](/de/sets/chat/chat-window/) — vollständiges Chatfenster an der Host-Schnittstelle.
- [Feed](/de/smart/content/list-feed/) — zeigt die Nachrichten eines Chats.
