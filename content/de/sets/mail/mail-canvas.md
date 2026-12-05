---
title: "E-Mail-Arbeitsfläche"
description: "Zeigt die fertige E-Mail in einer Vorschau ohne Skriptausführung, mit Breitenwahl, Hinweisen und einer Ebene zur Blockauswahl."
---

# E-Mail-Arbeitsfläche

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

Die Arbeitsfläche zeigt die E-Mail so, wie sie bei den Empfängern erscheint. Sie umfasst eine Vorschau in einem Frame ohne Skriptausführung, eine Breitenwahl und Hinweise auf eine veraltete Vorschau oder eine zu große E-Mail. Über der Vorschau liegen Blockrahmen, eine Aktionsleiste und ein per Tastatur bedienbarer Baum. Die Anwendung liefert den gerenderten HTML-Code und die zugehörigen Daten. Die Arbeitsfläche meldet die Aktionen der Person. Platzieren Sie sie in der Mitte des E-Mail-Editors.

**Komponente aus dem Paket `mail`.** Sie gehört zu [SIMAI Mail](/de/sets/mail/)
(`simai/ui-mail`, npm `@simai-studio/mail`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/mail/#paketausgabe).

## Beispiel

:::example {id="smart-components/mail-canvas/overview" label="E-Mail bei einer Breite von 600"}
:::

Die Beispiele laufen im isolierten Dokumentationsrahmen. Weil der
verschachtelte Frame keinen Zugriff auf das E-Mail-Dokument hat, fehlen in
diesen Beispielen Blockauswahl und Auswahlrahmen. In der Anwendung stehen
sie zur Verfügung.

## Markup

Im Markup stehen der Tag und seine Attribute. Das Skript übergibt
die lokalisierten Daten in den Eigenschaften.

## Varianten

### Smartphone-Breite

:::example {id="smart-components/mail-canvas/phone" label="Smartphone-Breite"}
:::

### Hinweise auf veraltete und große E-Mails

:::example {id="smart-components/mail-canvas/notes" label="Veraltete Vorschau und große E-Mail"}
:::

## Verhalten

### Daten

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Desktop 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Smartphone 375', icon: 'smartphone'},
  {value: '320', label: 'Schmal 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'Kopfbereich · Logo'},
  {id: 'b2', label: 'Überschrift'},
];
canvas.actions = [{id: 'up', label: 'Nach oben'}, {id: 'remove', label: 'Löschen'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Einstellung | Bedeutung |
|:---|:---|
| `html` | HTML der E-Mail als Zeichenfolge. Die Eigenschaft hat Vorrang vor dem Attribut. |
| `mark-attribute` | Attribut, das einen Block in der E-Mail markiert, standardmäßig `data-block`. Der Wert ist die `id` des Eintrags. |
| `box-attribute` | Attribut der Box innerhalb eines Blocks, die das Overlay umrandet. Ohne Angabe wird der ganze Block umrandet. |
| `paper` | Selektor der E-Mail-Fläche im Frame. Die Fläche wirft einen Schatten, wenn der Frame breiter ist als die E-Mail. |
| `widths`, `width` | Verfügbare Breiten als `{value, label, icon, frame, icon-only, aria-label}` und aktuelle Auswahl. `frame` gibt die von `value` abweichende Frame-Breite an. |
| `selected` | Gewählter Block. Leer bedeutet keine Auswahl. |
| `stale` | Zeigt den Hinweis auf eine veraltete Vorschau. Die Vorschau bleibt sichtbar. |
| `weight` | `{bytes, max}` in Kilobyte für einen Größenhinweis. Ein leerer Wert blendet den Hinweis aus. |
| `items` | Einträge der E-Mail für das Overlay: `{id, label, kind, parent, editable, rect}`. |
| `actions` | Bis zu 16 Aktionen für den gewählten Block: `{id, label, icon, shortcut, disabled, tone}`. Siehe die Dokumentation zu `sf-editor-overlay`. |
| `accepts` | Durch Leerzeichen getrennte `sf-sortable`-Gruppen, deren Elemente per Drag-and-drop in die E-Mail eingefügt werden dürfen. |
| `overlay-target` | `id` des Overlays, das die Anwendung an einer anderen Stelle der Seite platziert. |

Die Anwendung liefert `widths` und ihre Beschriftungen. Sie legt etwa
fest, ob eine Schaltfläche auf dem Smartphone nur ein Symbol zeigt
(`icon-only`). Namen für Frame und Overlay sowie Hinweise kommen aus
`lang/` in der Seitensprache.

### E-Mail-Inhalt im isolierten Frame

Der Frame verwendet ausschließlich `sandbox="allow-same-origin"`.
Skripte der E-Mail werden nicht ausgeführt. Die Seite kann das
E-Mail-Dokument lesen, um es zu vermessen und Blöcke zu markieren.
Eine Markierung wird nur als Block anerkannt, wenn ihre `id` in
`items` steht. So erhält die Anwendung nur gültige Auswahlen.

Das von der Anwendung gelieferte `html` enthält das Aussehen der E-Mail,
einschließlich Hintergrund und Abständen der Blockbox. Das Element ergänzt
ein Stylesheet für den Zeiger über einem Block und den Schatten der
E-Mail-Fläche. Das Overlay kennzeichnet Hover und Auswahl mit Rahmen,
damit die Farben der E-Mail gleich bleiben. Bei einer Auswahl lädt
der Frame die E-Mail nicht neu.

### Blöcke im bestehenden Dokument aktualisieren

Ein neues `html` wird in das bestehende Frame-Dokument eingearbeitet.
Die Komponente findet Blöcke anhand von `mark-attribute` und ordnet sie
neu, ohne unveränderte Blöcke anzufassen. Der Frame lädt nicht neu und
behält seine Scrollposition. Verschobene Blöcke bewegen sich animiert
an ihre neue Position. Nur Änderungen an Doctype, Attributen von
`<html>` oder `<head>` erfordern das vollständige Schreiben.
Text, der in der E-Mail gerade bearbeitet wird, bleibt erhalten.

### Letzte erfolgreich gerenderte Vorschau

Ein leerer Wert in `html` lässt das Frame-Dokument unverändert. Bis das
vollständig neu geschriebene Dokument geladen ist, bleibt die vorige
Vorschau sichtbar und die Komponente trägt `data-sf-drawing`.
`stale` zeigt lediglich einen Hinweis. Schlägt das Rendern fehl, sendet
die Anwendung keinen neuen `html`-Wert. Die Scrollposition bleibt
beim Neuzeichnen und bei einem Breitenwechsel erhalten. Übergeben Sie
ein leeres Dokument als Zeichenfolge, um die Arbeitsfläche zu leeren.

### Ereignisse

| Ereignis | Auslöser | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | Klick auf oder neben einen Block oder Auswahl im Overlay-Baum. Leere `id` bedeutet keine Auswahl. | `{ids, id}` |
| `sf-mail-canvas-hover` | Zeiger wechselt zu einem anderen Block. Leere `id` bedeutet, dass er über keinem Block steht. | `{id}` |
| `change` | Die gewählte Breite wurde bereits übernommen. | `{value, previous}` |
| `sf-mail-canvas-apply` | Eine Aktion der Leiste wurde gewählt. | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | „+“ in der E-Mail oder Ablegen eines Elements aus `accepts`. | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Verschieben eines Knotens am Overlay-Griff. | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | Text in der E-Mail geändert. Das Ereignis lässt sich abbrechen, um den früheren Text wiederherzustellen. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | Neue E-Mail geladen oder eingearbeitet, der Frame ist noch nicht vermessen. | `{}` |

Bei `draw` kann die Anwendung das Dokument über `canvas.frameDocument`
anpassen. Die Frame-Höhe wird danach ermittelt. Die eigenen Ereignisse
des Overlays werden weiterhin nach oben weitergereicht. Verwenden Sie
die Ereignisse der Arbeitsfläche.

### Aktionen

| Aktion | Wirkung | Antwort |
|:---|:---|:---|
| `select {id}` | Wählt wie ein Klick den Block aus. Ohne `id` wird die Auswahl aufgehoben. | `applied`; `refused unknown` |
| `set-width {value}` | Wechselt die Breite wie die Schaltfläche. | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | Zeigt den Block auf der Arbeitsfläche. Ohne `id` wird der gewählte Block gezeigt. | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Vermisst den Frame erneut und aktualisiert das Overlay, etwa nach `transform` an einem Vorfahren. | `applied` |

Getter: `canvas.frame` liefert den Frame, `canvas.frameDocument` sein
Dokument und `canvas.overlay` das Overlay für `setDropFilter`,
`setMessages`, `setInsertionTarget` und `edit`.

### Position des Overlays

Das integrierte Overlay steht innerhalb des scrollbaren Bereichs vor dem
Frame. Rahmen und Leiste scrollen mit der E-Mail. Oberhalb der E-Mail
ist Platz für die Leiste, auch beim ersten Block. `contain: layout`
an einem Vorfahren ändert dieses Verhalten nicht.

Ein extern platziertes Overlay folgt dem Scrollen per Skript mit einer
Verzögerung von einem Frame. Verwenden Sie `overlay-target` nur, wenn
das Overlay außerhalb der Komponente stehen muss:

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Bearbeitungsebene über der E-Mail">
  <sf-editor-overlay id="canvas-overlay" label="Vorschau"></sf-editor-overlay>
</section>
```

Mit `overlay-target` entfällt das integrierte Overlay im Markup.
Das Element verbindet das externe Overlay mit dem Frame, übergibt ihm
Knoten, Aktionen und Auswahl und reicht seine Ereignisse als eigene
weiter. Fehlt die `id` auf der Seite, erscheint eine Konsolenwarnung.
Beim nächsten Rendern sucht das Element erneut nach dem Overlay.

## Barrierefreiheit

Zuerst folgt die Breitenwahl, dann der Overlay-Baum. Frame und Links
der E-Mail liegen außerhalb der Tabreihenfolge. Baum und Leiste verwenden
die Tasten von `sf-editor-overlay`: Pfeiltasten, Pos1, Ende, Enter
für Leiste oder Bearbeitung und Escape. Nach einem Klick in die E-Mail
funktionieren dieselben Tasten im Frame. Der Größenhinweis ist eine
Statuszeile. Frame und Overlay erhalten Namen in der Seitensprache.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `html` | Zeichenfolge | leer | — | Fertiges E-Mail-Dokument, das der Frame zeigt. Bei leerer Zeichenfolge bleibt die letzte gültige Vorschau sichtbar. |
| `selected` | Zeichenfolge | leer | — | Gewählter Block. Leer bedeutet keine Auswahl. |
| `width` | Zeichenfolge | leer | — | Aktuelle Breite nach `value`. Bei fehlendem oder unbekanntem Wert gilt die erste Breite aus `widths`. Die Komponente übernimmt eine Betätigung der Breitenwahl sofort. |
| `stale` | Ja/Nein | Nein | — | Kennzeichnet eine veraltete Vorschau und lässt sie sichtbar. |
| `accepts` | Zeichenfolge | leer | — | Durch Leerzeichen getrennte `sf-sortable`-Gruppen, deren Elemente das Overlay per Drag-and-drop akzeptiert. |
| `mark-attribute` | Zeichenfolge | `data-block` | — | `data-`-Attribut, das einen Block markiert. Sein Wert ist die ID des Eintrags. |
| `box-attribute` | Zeichenfolge | leer | — | `data-`-Attribut der Box innerhalb des Blocks, die das Overlay umrandet. Ohne Wert ist es der Block selbst. |
| `paper` | Zeichenfolge | leer | — | Selektor der E-Mail-Fläche im Frame. Ist der Frame breiter als die E-Mail, wirft die Fläche einen Schatten. Ansonsten wirft ihn der Frame. |
| `overlay-target` | Zeichenfolge | leer | — | ID des extern platzierten `sf-editor-overlay`, außerhalb eines Vorfahren mit `contain` (`simai/ui-source#58`). Ohne Angabe steht das Overlay im Markup der Komponente. |
| `widths` | Liste von Objekten | `[]` | — | Breiten im Format von `sf-segmented`: `{value, label, icon, icon-only, aria-label}`. `value` ist die E-Mail-Breite, `frame` eine von ihr abweichende Frame-Breite in Pixeln. Ist die Liste leer, nimmt der Frame den verfügbaren Platz ein und blendet die Breitenwahl aus. |
| `weight` | Objekt | `{}` | — | Größe des E-Mail-HTML als `{bytes, max}` in Kilobyte, wenn sich die E-Mail einer Abschneidegrenze nähert. Ohne Angabe erscheint kein Hinweis. |
| `items` | Liste von Objekten | `[]` | — | Einträge für das Overlay: `{id, label, kind, parent, editable, rect}`. Markierungen ohne ID in dieser Liste gelten nicht als Block. |
| `actions` | Liste von Objekten | `[]` | — | Bis zu 16 Aktionen für den gewählten Block: `{id, label, icon, shortcut, disabled, tone}`. Das Overlay prüft sie selbst. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der integrierten Rendervorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa `iconStart`
zu `icon-start`. Die Eigenschaft zu `template` heißt `templateName`.

### Methoden

| Methode | Rückgabe | Wirkung |
|:---|:---|:---|
| `select(id: any)` | Objekt | Wählt einen Block wie ein Klick. Ohne ID wird die Auswahl aufgehoben. Ein Block außerhalb von `items` ergibt `refused unknown`. |
| `setWidth(value: string)` | Objekt | Wechselt die Breite wie die Schaltfläche. `refused unknown` für eine nicht angebotene Breite, `unchanged` für die bereits gewählte. |
| `reveal(id: any)` | Objekt | Zeigt den Block auf der Arbeitsfläche. Ohne ID zeigt es den gewählten Block. `refused unknown` für einen unbekannten Block, `unchanged` für einen bereits sichtbaren. |
| `refresh()` | Objekt | Vermisst den Frame neu und aktualisiert das Overlay nach Änderungen ohne Ereignis, etwa `transform` an einem Vorfahren. |

### Ereignisse

Die Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben folgen dem [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen im
[Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Ein Block wurde ausgewählt: `{ids, id}`. Leere ID bedeutet keine Auswahl. |
| `sf-mail-canvas-hover` | `{ id: any }` | Der Zeiger steht über dem Block: `{id}`. Leere ID bedeutet, dass er über keinem Block steht. |
| `change` | `{ value: string, previous: string }` | Die aktive Breite hat sich geändert: `{value, previous}`. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Eine Aktion der Leiste wurde für den Block gewählt: `{action, scope, ids}`. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Ein Block wurde an dieser Position angefordert: `{parent, slot, index, item, from, mode}`. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Verschieben des Blocks zu dieser Position: `{ids, id, parent, position, slot}`. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Der Text des Knotens hat sich geändert: `{id, value, previous}`. Ein Abbruch stellt den früheren Text wieder her. |
| `sf-mail-canvas-draw` | leeres Objekt | Im Frame steht eine neue E-Mail. Der Frame wurde noch nicht vermessen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-mail-canvas>`, Vertrag `smart.mail-canvas`, Version `1.1.10` |
| Paket | `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Vorschau. Änderungen in späteren Ausgaben sind möglich. Die Komponente setzt eine Anwendung an der Host-Schnittstelle voraus. |
| Barrierefreiheit | Wird als Seitenbereich vorgelesen. Die Komponente vergibt ihren Namen. Tastatur: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| Quelle | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Klassenregel | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
