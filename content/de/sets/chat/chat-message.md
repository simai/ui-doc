---
title: "Chatnachricht"
description: "Zeigt eine einzelne Nachricht: eine formatierte Assistentenantwort mit Quellen und Bewertung, eine Nutzerfrage mit Dateien oder eine Nachricht zwischen Personen."
---

# Chatnachricht

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

Die Komponente zeigt eine einzelne Nachricht an: eine Antwort des Assistenten mit Formatierung, Quellen, Prüfhinweis und Bewertung oder eine Frage mit Dateianhängen. Die Vorlage `person` zeigt Nachrichten zwischen Personen an. Die Komponente meldet jede Benutzeraktion an die Anwendung, die über die Verarbeitung entscheidet und den Versand übernimmt. Verwenden Sie die Komponente für einen individuell aufgebauten Nachrichtenverlauf.

**Komponente aus dem Paket `chat`.** Sie gehört zu [SIMAI Chat](/de/sets/chat/)
(`simai/ui-chat`, npm `@simai-studio/chat`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Beispiel und Referenz verwenden die Paketausgabe
dieser Website. Das Kennzeichen oben zeigt die Komponentenversion. Alle
Komponentenversionen stehen unter [Paketausgabe](/de/sets/chat/#paketausgabe).

## Beispiel

:::example {id="smart-components/chat-message/overview" label="Formatierte Antwort mit Quellen und Bewertung"}
:::

## Markup

Im Markup steht `<sf-chat-message>`. Die Anwendung übergibt die Nachricht
sowie `display` und `features` als Eigenschaften oder eingebetteten
JSON-Einstellungsblock.

- `message` ist die Nachricht. Ohne sie ist das Element leer. Jede Zuweisung, auch desselben Objekts, rendert die Nachricht erneut.
- `display` enthält anwendungsspezifische Zustände: laufendes Warten, Auslastung, Bewertung, erneuter Versuch, geöffnete Quellen und Entwürfe. Bei `person` kommen eigene Nachrichten, erste und letzte Nachricht einer Gruppe, Bearbeitung und Löschbestätigung hinzu.
- `features` legt die angebotenen Aktionen fest: Bewertung, Änderungsvorschläge, Gedächtnisnotizen und Rückfragen zur Aufgabe.
- Das Element bereinigt vom Server geliefertes Markup nochmals im Browser. Zugelassen sind Absätze, Listen, Zitate, Code, Tabellen, drei Überschriftenebenen und Links mit `http`, `https`, `mailto` oder einem Stammverzeichnispfad.

## Varianten

### Chat zwischen Personen

Die Vorlage `person` zeigt Autor, Gruppierung mit benachbarten Nachrichten,
eigene Nachrichten rechts, Zeit, Bearbeitungsmarkierung, Dateien sowie
Aktionen zum Bearbeiten und Löschen.

:::example {id="smart-components/chat-message/person" label="Nachricht des Gesprächspartners und eigene Antwort"}
:::

## Zustände

### Antwort wird erstellt

Beim Warten zeigt die Nachricht einen Status wie „Wissensdatenbank wird
durchsucht“ oder „Antwort wird erstellt“. Bei abgebrochenem oder
verzögertem Warten oder einer unterbrochenen Verbindung erscheint
zusätzlich „Aktualisieren“.

:::example {id="smart-components/chat-message/waiting" label="Statuszeile während der Antwort"}
:::

### Keine Antwort verfügbar

Ablehnungen, geschlossene Gespräche, Fehler und Anfragelimits erscheinen
mit Meldungen der Anwendung. „Erneut versuchen“ steht nur an der
letzten fehlgeschlagenen Antwort bis zum ersten Wiederholungsversuch.
Das Chatfenster kennzeichnet sie durch `sf-chat-message--last`. Bei
einer eigenständigen Nachricht setzt die Seite diese Klasse. Für ein
Limit steht die Rücksetzzeit in einer zweiten Zeile, wenn der Server
sie in `limit_resets_at` geliefert hat.

:::example {id="smart-components/chat-message/failed" label="Fehler und Anfragelimit"}
:::

## Verwendung

### Einzelne Nachricht auf einer Seite

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Der Jahresurlaub beträgt 28 Kalendertage.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Nachricht im Feed

Das Chatfenster setzt Nachrichten über `renderMessage` in den
[Feed](/de/smart/content/list-feed/) ein. Der Feed bleibt unabhängig
vom Chat. Für eine einzelne Nachricht, etwa in einer Vorschau, kann
die Seite das Element direkt einsetzen.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Quellen und Bewertung

Fußnoten `[n]` werden zu Schaltflächen, wenn es eine passende Quelle
gibt. Innerhalb von Code bleiben sie Text. „Quellen · N“ in der
Aktionsleiste öffnet die Quellenliste. Eine Fußnote öffnet sie an der
jeweiligen Quelle. Auszüge mit mehr als 160 Zeichen werden auf zwei
Zeilen gekürzt. Die Bewertung „Hilfreich“ oder „Nicht hilfreich“ fragt
nach Grund und Kommentar („Was fehlt in der Antwort?“). Die Ereignisse
sind `rate`, `cancel` und `drafted`.

### Gespräche zwischen Personen

Die Anwendung aktiviert die Funktionen über die Felder und `display`.
Ohne diese Einstellungen bleibt das bisherige Verhalten erhalten.

| Feld oder Einstellung | Bedeutung |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]` für beide Vorlagen. Reaktionsmarker unter der Nachricht. Eine Betätigung sendet `react {id, emoji, on}`. Die Anwendung verwaltet die Anzahl. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}` für beide Vorlagen. Ein Zitat oberhalb der Nachricht. Eine Betätigung sendet `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}` für die Vorlage `default`. Absender der Nachricht. |
| `message.asked_by` | `{name}`: „Auf Anfrage von …“. Die Anwendung liefert den Namen in der passenden Form. |
| `display.document` | Dokument ohne Sprechblase über die ganze Spaltenbreite. Kopieren und Bewerten bleiben sichtbar. `display.showAuthor: false` blendet Symbol und Namen im Einzelgespräch aus. |
| `display.canReact`, `canReply` | Aktionen „Reagieren“ und „Antworten“. Bei `person` verschiebt sich „Bearbeiten“ und „Löschen“ dann in „⋯“. Sind beide Optionen aus, bleiben die bisherigen zwei Aktionen sichtbar. |
| `display.reacting` | Eine Reaktion wird übermittelt. Der Marker wartet und lässt keine weitere Betätigung zu. |
| `display.picker` | Auswahl mit sechs Reaktionen geöffnet. Öffnen und Schließen melden `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | Ist das Original nicht im Feed, erscheint ein Hinweis und die Position bleibt. Wurde es gelöscht, erscheint „Nachricht gelöscht“. |
| `display.canStop` | „Antwort stoppen“ beim Warten auf ein Dokument, mit `stop {id}`. |
| `display.fold_open` | Langer Text aufgeklappt, mit `toggle {kind: fold, open}`. |

Langer Dokumenttext wird ab ungefähr 14 Zeilen mit zwei Zeilen Spielraum
eingeklappt. Maßgeblich ist die Zeilenhöhe in der Spalte. Tabellen werden
nicht mitgezählt und bleiben sichtbar. Ein Vorschlag liegt außerhalb des
Texts. Der Avatar einer Person nutzt `sf-avatar` mit `inert` und hat
keinen Tabstopp im Feed. Kann ein Bild nicht geladen werden, erscheinen
Initialen in einer dezenten, aus dem Namen abgeleiteten Farbe.
Für Absender ohne Personenavatar verwendet die Vorlage `avatars`
mit `sf-icon`. `sf-avatar` hat keine Einstellung für dieses Symbol.
Der Text neben dem Namen nutzt `sf-badge`. Die Darstellung ohne
Laufzeit, etwa in einem Widget oder Pilotprojekt, nutzt die bisherigen
Buchstaben und das Symbol, da dort `ctx.avatar` fehlt.

### Aussehen

Die Komponente liest die öffentlichen CSS-Variablen
`--sf-chat-message-width` für die Lesespalte,
`--sf-chat-message-text-color`, `--sf-chat-message-muted-color`,
`--sf-chat-message-bubble-color` und `--sf-chat-message-border-color`.

## Barrierefreiheit

- Die Nachricht hat die Rolle `article` und einen eigenen Namen wie „Assistent“, „Sie“ oder bei `person` der Name des Absenders. Eine ausstehende Antwort hat `aria-busy="true"`.
- Schaltflächen zum Kopieren und Bewerten sowie Quellen und Fußnoten haben Namen. Eine höfliche Live-Region meldet das Ergebnis von Kopieren oder Bewerten. Fehler und Verbindungsabbrüche verwenden `role="alert"`.
- In der Rückfrage „Was fehlt in der Antwort?“ sendet Enter, Escape schließt. Im Editor der Vorlage `person` speichert Enter, Umschalt+Enter fügt eine neue Zeile ein und Escape bricht ab. Beim Bestätigen eines Löschvorgangs liegt der Fokus auf „Abbrechen“.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente in `chat-1b76c55e12c8`
für Framework `ui-22467e65a6a9`. Er wird mit der Paketausgabe aktualisiert.
Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-message>` |
| Zweck | Einzelne Chatnachricht: Assistentenantwort mit Formatierung, Quellen, Prüfstatus, Notizen, Änderungsvorschlag, Bewertung und Rückfrage, der Status einer ausstehenden Antwort, eine Frage mit Anlagen oder eine Nachricht zwischen Personen mit `person`. Die Anwendung verarbeitet gemeldete Aktionen. |
| Vertrag | `smart.chat-message`, Version `1.8.2` |
| Paket | `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |

### Attribute

- `template` — `string`, Standard `default`. `default` zeigt die Assistentenantwort oder Nutzerfrage (API.md, Message), `person` eine Nachricht zwischen Personen.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `message` — `object`. Eine Nachricht als Eigenschaft oder eingebetteter JSON-Block. Text wird als Text angezeigt. HTML wird bereinigt. Gespräche zwischen Personen unterstützen `reactions` und `reply_to` seit 1.4.0. `asked_by` gilt für die anfragende Person bei einem Dokument.
- `display` — `object`, Standard `{}`. Anwendungszustand (Ansicht 0.3): `wait`, `busy`, `feedback`, `retried`, `note`, `code`, `sources_open`, `steps_open`, `brief`, `brief_draft`. Für `person`: `own`, `first`, `last`, `showName`, `editing`, `askDelete`, `conflict` (1.2.0), `divider` (1.2.0), `day`, `editLimit` (1.3.0). Für Gespräche zwischen Personen seit 1.4.0: `canReact`, `canReply`, `reacting`, `picker`, `replyLoaded`, `replyDeleted` sowie `document`, `showAuthor`, `canStop`, `askDelete`, `fold_open`.
- `features` — `object`, Standard `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. Verfügbare Funktionen zur Bewertung, zu Änderungsvorschlägen, Gedächtnisnotizen und Aufgabenrückfragen.

### Methoden

- `focus(options?: object)` — gibt `null` zurück. Fokusverhalten des Basiselements.
- `focusField(blockId: string, key?: string)` — gibt `boolean` zurück. Zeigt das Feld einer Karte an und fokussiert es (`x-blocks`, 1.7.0). Fehlende Dokumentangaben werden über die Block-ID der Karte und den Feldschlüssel benannt. Rückgabe je nachdem, ob die Karte in dieser Nachricht vorhanden ist.
- `settleBlock(blockId: string, result: object)` — gibt `null` zurück. Antwort der Anwendung nach dem Senden einer Karte (`x-blocks`, 1.6.0): `applied {block}`, `conflict` oder `refused` mit Feldfehlern, dem Grund `closed` (die Kartenaktionen entfallen) oder einer Anwendungsmeldung. Das Chatfenster ruft die Methode auf und die Karte zeigt das Ergebnis.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-chat-message-retry` — `detail`: `{ id?: any, key?: string, kind?: string }`. „Erneut versuchen“ für eine fehlgeschlagene Antwort (`{id}`), eine nicht zugestellte Nachricht mit ihrem clientseitigen Schlüssel (`{key}`) oder eine fehlgeschlagene Datei (`{id, key, kind: file}`).
- `sf-chat-message-check` — `detail`: `{ id: any }`. „Aktualisieren“ bei abgebrochenem, verzögertem oder unterbrochenem Warten. Fragt die Anwendung, ob die Antwort vorliegt (Chat-Verb `check`).
- `sf-chat-message-rate` — `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. „Hilfreich“ oder „Nicht hilfreich“ sendet `{id, value: up|down}`. „Senden“ in der Rückfrage schickt `{id, value: down, reason, note}`. Die Schaltflächen zeigen die Bewertung sofort. Die Anwendung hält sie in `display.feedback`.
- `sf-chat-message-cancel` — `detail`: `{ id: any, kind: string }`. „Jetzt nicht“ oder Escape in der Rückfrage sendet `{id, kind: rate}`. Die negative Bewertung bleibt erhalten.
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`. Grund oder Kommentar in der Rückfrage hat sich geändert: `{id, reason, note}`. Die Anwendung speichert den Entwurf auch in `display.feedback.draft`.
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. Ein Teil der Nachricht wurde geöffnet oder geschlossen. Quellenliste: `{kind: sources}` in `display.sources_open`. Antwortschritte: `{kind: steps}` in `display.steps_open` seit 1.1.0. Bei `person` meldet der Editor `{kind: edit}` und die Löschbestätigung `{kind: delete}`, die die Anwendung in `display.editing` und `display.askDelete` hält. Ab 1.4.0 gibt es außerdem die Reaktionsauswahl `{kind: react}` und eingeklappten Text `{kind: fold}`.
- `sf-chat-message-open` — `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. Vorschau einer Quelle oder Antwortdatei: `{id, kind: preview, source}`. Zeigt die Anwendung eine eigene Vorschau, bricht sie das Ereignis ab. Sonst öffnet eine Fußnote die Quellenliste und eine Datei einen neuen Tab. Zitat: `{id, kind: quote, target}`. Diskussionsverlauf angefordert: `{id, kind: thread}`. „Öffnen“ am Dokument: `{id, kind: document, document}`.
- `sf-chat-message-copied` — `detail`: `{ id: any, done: boolean }`. Die Antwort wurde mit Quellen kopiert: `{id, done}`. Die Aktionsleiste meldet das Ergebnis höflich.
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. Antwort auf eine Aufgabenrückfrage als Nachricht (API.md v1.2): vorgegebene Auswahl, eigene Antwort, mehrere Antworten getrennt durch „; “ mit „—“ bei Auslassungen oder „Ja“ in der Karte. Beim Speichern oder Abbrechen einer Karte (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`. `values` enthält nur geänderte Felder. Zahlenwerte werden als Zeichenfolge gesendet. Das Fenster antwortet über `settleBlock`.
- `sf-chat-message-save` — `detail`: `{ id: any, values: object }`. Geänderte Nachricht in `person`: `{id, values: {body}}` über `message.edit`. Unveränderter oder leerer Text löst stattdessen `toggle {kind: edit, open: false}` aus.
- `sf-chat-message-delete` — `detail`: `{ ids: array }`. Bei `person` wurde „Löschen“ bestätigt: `{ids: [id]}` über `message.delete`.
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`. Ein Reaktionsmarker oder eine Reaktion wurde gewählt: `{id, emoji, on}`. Die Anwendung verwaltet die Anzahl. `display.reacting` kennzeichnet eine ausstehende Übermittlung.
- `sf-chat-message-reply` — `detail`: `{ id: any }`. „Antworten“: `{id}`. Die Anwendung legt fest, auf welche Nachricht das Eingabefeld antwortet.
- `sf-chat-message-stop` — `detail`: `{ id: any }`. Warten auf ein Dokument beenden, wenn `display.canStop` dies erlaubt: `{id}`.

### Barrierefreiheit

- Rolle: Artikel (`article`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Tab`, `Enter`, `Escape`, `Shift+Enter`.
- Fokus: Der Artikel heißt „Assistent“, „Sie“ oder bei `person` wie der Absender oder „Sie“. Ausstehende Antworten haben `aria-busy`. Kopieren, Bewerten, Quellen und Fußnoten sind beschriftete Schaltflächen. Eine Fußnote öffnet den Quellenbereich und fokussiert die zugehörige Quelle. Eine höfliche Live-Region in der Aktionsleiste meldet Ergebnisse. Fehler und Verbindungsabbrüche verwenden `role=alert`. In der Bewertungsrückfrage sendet Enter, Escape schließt. In einer Aufgabenrückfrage sendet Enter die eigene Antwort. Im Editor von `person` speichert Enter, Umschalt+Enter fügt einen Zeilenumbruch ein und Escape bricht ab. Bei der Löschbestätigung steht der Fokus auf „Abbrechen“.

### Minimales Markup

```html
<sf-chat-message></sf-chat-message> mit element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Der Jahresurlaub beträgt 28 Kalendertage.'}
```

### Quelle

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## Siehe auch

- [Feed](/de/smart/content/list-feed/) — stellt die Folge der Nachrichten dar.
- [Chat-Eingabefeld](/de/sets/chat/chat-composer/) — Eingabe von Fragen und Anhängen.
- [Änderung bestätigen](/de/smart/actions/confirm-change/) — Vorschlagskarte innerhalb der Antwort.
