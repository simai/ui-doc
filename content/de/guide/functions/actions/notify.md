---
title: "Benachrichtigungen"
description: "SF.notify und SF.notifications zeigen Meldungen im gemeinsamen Benachrichtigungsbereich der Seite an, mit Status, Titel, Text und optionaler Aktion."
---

# Benachrichtigungen

Nach dem Speichern, Versenden oder einem fehlgeschlagenen Vorgang kann ein Skript mit `SF.notify` eine Meldung anzeigen. Alle Meldungen erscheinen nacheinander in einem gemeinsamen Bereich am Fensterrand. Mit `SF.notifications` konfigurieren Sie diesen Bereich und fragen die angezeigten Meldungen ab.

## Aufruf

```js
const handle = SF.notify({status: 'success', title: 'Gespeichert', text: 'Änderungen sind für alle sichtbar.'});
SF.notify('Der Link wurde kopiert');      // Zeile — Text der Nachricht
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // letzte 50 Nachrichten, neue zuerst
```

| Parameter | Wirkung |
| :--- | :--- |
| `status` | `neutral` (Standardwert), `info`, `success`, `warning`, `error`. Ungültiger Wert — `neutral`. |
| `title`, `text` | Umschreibung und Text. Mindestens ein. |
| `action` | Knopf im Nachrichten: `{label, onSelect(record)}`. Nach Anklicken wird die Nachricht geschlossen. |
| `actions` | Zwei Knöpfe anstatt eines: Liste `[{label, onSelect}, …]`. |
| `duration` | Wie viele Millisekunden ist die Nachricht sichtbar; `0` – bis zum Schließen. Ohne Wert – 5 Sekunden; Warnung und Fehler bleiben bis zum Schließen. |
| `icon` | Ihren eigenen Emoji anstelle des Status-Emojis. |
| `key` | Nachrichten mit einem Schlüssel werden als eine gezählt: Wiederholungen erhöhen den Zähler für bereits angezeigte Nachrichten. Ohne Schlüssel werden Nachrichten mit demselben Status, Titel und Text als eine gezählt. |
| `source` | Wer das Nachrichten erhoben hat; wird in die Aufzeichnung aufgenommen. |
| `silent` | `true` protokolliert die Nachricht und deklariert sie als Ereignis, zeigt sie jedoch nicht. |

`SF.notify` gibt `{id, close()}` zurück. `SF.notifications`: `configure({placement, max})` – Winkel (`top-start`, `top-end`, `bottom-start`, `bottom-end`; Standardwert `bottom-end`) und die Anzahl der Nachrichten, die sofort angezeigt werden (Standardwert 4); `close(id)` – Nachricht schließen; `history()` – Einträge `{id, status, title, text, source, time}`.

## Verfügbarkeit

Kern: sofort nach der Ausführung `core.js`. Der Nachrichtenkomponente wird beim ersten Aufruf geladen.

## Beispiel

Die Buttons zeigen Nachrichten mit drei Statusanzeichen, wobei das dritte eine Aktion enthält. Der Log zeigt das Ereignis `sf-notification` an, das vor jedem Anzeigevorgang und bei der Aktivierung der Aktion eintritt.

:::example {id="guide/functions/notify" label="Benachrichtigungen" preview=sandbox log_console=true}
:::

## Sonderfälle

- Ohne Titel und Text wird nichts angezeigt: `SF.notify` gibt `null` zurück und schreibt in die Konsole eine Warnung.
- Bevor die Nachricht auf dem Dokument angezeigt wird, tritt ein Ereignis `sf-notification` mit einer Eintragung in `detail` auf. Das Benachrichtigungscenter kann diese Aufzeichnung speichern und das Ereignis (`preventDefault()`) widerrufen: dann wird die Nachricht gespeichert, aber nicht angezeigt.
- Der Fehler wird dem Screenreader sofort mitgeteilt, den anderen Statusn wird vorsichtig mitgeteilt.
- Der Nachrichtenzähler wird angehalten, solange ein Zeiger oder der Fokus darauf liegt.

## Siehe auch

- [Popup-Meldungen](/de/components/feedback/toast/#seitenbenachrichtigungen) – Art der Meldung und deren Parameter.
- [Fenster und Leiste](/de/guide/smart-components/layers/) – die Bereichsbenachrichtigungen steht über den Fenstern.
