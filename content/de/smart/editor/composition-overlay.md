---
title: "Editor-Overlay"
description: "Umrisse, Blocknamen, Aktionsleiste, Einfügepunkte und Strukturbaum über einer gerenderten Seite anzeigen."
---

# Editor-Overlay

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

Mit dem Editor-Overlay bearbeiten Sie die aus einem Composition Document gerenderte Seite direkt. Es zeichnet Umrisse für Auswahl und Zeigerposition, Blocknamen und Abzeichen, eine Aktionsleiste und Einfügepunkte zwischen Blöcken. Ein Strukturbaum ermöglicht die Tastaturbedienung. Die gerenderte Seite bleibt dabei erhalten und sieht nach dem Veröffentlichen genauso aus wie bei geschlossenem Editor.

## Beispiel

:::example {id="smart-components/composition-overlay/overview" label="Block auswählen"}
:::

## Markup

Setzen Sie das Overlay vor die Arbeitsfläche und verweisen Sie mit `for` auf deren ID:

```html
<sf-editor-overlay for="canvas" label="Seitenstruktur"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">Über uns</h3>
  </section>
</div>
```

Die Arbeitsfläche enthält das von `SF.Composition.render` erzeugte HTML. Jeder Document-Knoten trägt `data-sf-composition-id`. Setzen Sie `for` auf die ID der Arbeitsfläche oder übergeben Sie das Element mit `attach({canvas})`. Der SIMAI Framework Loader lädt das Overlay bei Bedarf auf Seiten mit `sf-editor-overlay`. Warten Sie vor Methodenaufrufen auf `customElements.whenDefined('sf-editor-overlay')`.

Platzieren Sie das Overlay im selben scrollbaren Bereich vor der Arbeitsfläche. So erreicht die Tabulatortaste den Baum zuerst. Umrisse und Aktionsleiste scrollen mit dem Inhalt. Das Overlay selbst beansprucht keine Breite oder Höhe. Ein Flex- oder Grid-Container mit `gap` reserviert trotzdem einen Abstand. Verwenden Sie als Elternelement vorzugsweise einen normalen Block.

Übergeben Sie das Document mit `setDocument({document, options: {describe}})`. Die Funktion `describe(node)` liefert `{label, badges}`, beispielsweise `{label: 'Kopfbereich', badges: ['Gemeinsam']}` für einen auf mehreren Seiten verwendeten Block. Ohne Beschriftung zeigt das Overlay die ID des Knotens an. Es zeigt bis zu vier Abzeichen.

## Verhalten

### Aktionen

Mit `setActions({actions})` legen Sie bis zu 16 Aktionen für den ausgewählten Knoten fest. Pflichtfelder sind `label` und eine `id` nach dem Muster `^[a-z][a-z0-9-]{0,63}$`.

Die Aktionsleiste beginnt mit dem Symbol und Namen des ausgewählten Blocks aus `describe(node)` (`{label, icon}`). Lange Namen werden mit Auslassungspunkten gekürzt. Über dem Umriss steht keine Beschriftung. Auf eine Aktion wie „Einstellungen“ hin öffnet die Anwendung die Blockeinstellungen in ihrer Seitenleiste.

- `icon` wählt das Symbol einer `sf-icon-button` der Größe `1/2` (32 px, auf Smartphones 44 px). `label` liefert den zugänglichen Namen. Der Tooltip zeigt ihn zusammen mit dem Tastenkürzel. Aktionen ohne Symbol erscheinen im Menü „Mehr“.
- `priority` bestimmt, welche Gruppen bei Platzmangel vollständig ins Menü „Mehr“ wechseln. Zuerst wechseln Gruppen ohne Nummer, dann nummerierte Gruppen in absteigender Reihenfolge. Eine mit `"pin"` markierte Gruppe und der Ziehgriff bleiben sichtbar.
- `shortcut` gibt das im Tooltip angezeigte Tastenkürzel an, etwa `⌥↑`, `⌥↓`, `⌘D`, `⌫` oder `Enter`. Liegt der Fokus im Baum, in der Leiste oder im Frame, führt das Kürzel die Aktion für den ausgewählten Knoten aus. `⌘` bezeichnet die Befehlstaste oder Strg und `⌫` die Rücktaste oder Entf.
- `disabled` blendet eine Schaltfläche ab und deaktiviert ihr Kürzel. Benachbarte Schaltflächen bleiben an ihrem Platz.
- `tone: 'danger'` ändert nur die Farbe unter dem Zeiger.
- Eine Aktion mit dem Symbol `drag_indicator` dient als Ziehgriff des Blocks (siehe „Einfügen und Verschieben“).

Auf Smartphones unterhalb von `sm` (32 rem) erscheint die Aktionsleiste am unteren Bildschirmrand. Ihre Schaltflächen sind 44 px groß. Das Pluszeichen fügt hinter der Auswahl einen Block ein. Diese Leiste hat keinen Ziehgriff.

Eine Schaltfläche sendet `sf-editor-overlay-apply` mit `{action, scope: 'entry', ids}`. Die Anwendung führt die passende Aktion am Knoten aus. Die Leiste aktualisiert ihre Schaltflächen anhand der `id` an Ort und Stelle. Auch wiederholte Aufrufe von `setActions` erhalten Fokus und Tooltip. Sie können die Aktionen deshalb nach jeder Änderung aktualisieren.

Das Attribut `placement` positioniert die Leiste. Mit `top` (Standard) steht sie bei jeder Breite rechtsbündig über dem Block und verdeckt ihn nicht. Reservieren Sie im scrollbaren Bereich oben mindestens die Leistenhöhe (40 px) plus Abstand, andernfalls erscheint sie unter dem ersten Block. Mit `side` steht sie bevorzugt neben dem Block und weicht bei Platzmangel nach oben aus. Ist ein Block höher als der Bildschirm, bleibt die Leiste am Rand des Bereichs, solange der Block sichtbar ist.

Wählen Sie einen Absatz aus. Mit der Leiste können Sie ihn nach oben oder unten verschieben, duplizieren oder löschen. Die zugehörigen Kürzel sind `⌥↑`, `⌥↓`, `⌘D` und `⌫`. Ist ein Verschieben in eine Richtung unmöglich, bleibt die zugehörige Schaltfläche abgeblendet an ihrem Platz.

:::example {id="smart-components/composition-overlay/actions" label="Aktionsleiste des ausgewählten Blocks" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Knoten auswählen

Die Auswahl per Maus, Tastatur oder `select({id})` sendet `sf-editor-overlay-select` mit `{ids, id}`. Der Composition-Host erhält zusätzlich `node_id`. Mit `null` heben Sie die Auswahl auf. `select({id, options: {emit: false}})` wählt einen Knoten ohne Ereignis, etwa wenn die Seitenleiste der Anwendung die Auswahl ausgelöst hat. Beim Überfahren ist der Umriss 1 px breit, bei Auswahl 2 px. Der Inhalt erhält weder Füllung noch Farbtönung und bleibt so sichtbar wie auf der veröffentlichten Seite.

Ein weiterer Klick auf den ausgewählten Knoten, ein Doppelklick auf einen Knoten oder die Eingabetaste auf dem ausgewählten Baumknoten sendet `sf-editor-overlay-open`. Das Feld `trigger` enthält `click`, `dblclick` oder `enter`. Die Anwendung kann die Knoteneigenschaften oder den passenden Editor öffnen.

Das [erste Beispiel](#beispiel) zeigt, wie Sie Knoten auswählen und die Auswahl aufheben.

### Einfügen und Verschieben

An der Blockgrenze unter dem Zeiger erscheint ein einzelner Einfügepunkt mit dünner Linie und einer 24 px großen Plus-Schaltfläche. Er bleibt nach dem Verlassen 140 ms sichtbar, damit der Zeiger die Schaltfläche erreichen kann. Nur die Schaltfläche fängt Zeigerereignisse ab. Unter der Linie bleiben die Blöcke anklickbar. Für die Tastatur folgt in der Fokusreihenfolge auf die Leiste ein Einfügepunkt hinter dem ausgewählten Block. Eine Auswahl sendet `sf-editor-overlay-insert` mit `{parent, slot, index}` und für den Composition-Host mit `parent_id`. Beim Ablegen aus einer Bibliothek kommen `{item, from, mode}` für Eintrag, Quellliste und Vorgang hinzu. `accepts` enthält die Gruppen von [`sf-sortable`](/de/smart/editor/sortable/), deren Einträge sich auf der Arbeitsfläche ablegen lassen. Ziehen Sie den Block an der Aktion `drag_indicator`. Der Block wird abgeblendet, eine Linie markiert das Ziel und nahe am Rand scrollt die Arbeitsfläche. Escape bricht ab. Fehlt die Aktion auf einer mit `for` angebundenen Arbeitsfläche, ziehen Sie die Beschriftung des ausgewählten Knotens. Das Verschieben sendet `sf-editor-overlay-move` mit `{ids, id, parent, position, slot}`. Für `position` zählen nur die übrigen Geschwisterknoten. Der Composition-Host erhält außerdem `node_id`, `parent_id` und `index`. Drücken und Loslassen ohne Bewegung löst kein Ereignis aus.

Wenn ein neues Document oder eine neue Knotenliste die Reihenfolge ändert oder Knoten einfügt oder entfernt, bewegen sich Blöcke und Umriss innerhalb von 180 ms an ihre Positionen. Bei `prefers-reduced-motion` erfolgt die Änderung sofort.

Blenden Sie mit `setDropFilter({filter: (place, item) => boolean})` Ziele aus, welche die Anwendung ablehnen würde. Das Document prüft den Vorgang abschließend. Mit `setInsertionTarget({target: {parent_id, slot, index}})` markieren Sie das nächste Einfügeziel der Anwendung auf der Arbeitsfläche. `{target: null}` entfernt die Markierung.

Bewegen Sie den Zeiger zwischen zwei Absätze und klicken Sie auf das Pluszeichen, um einen Absatz einzufügen. Alternativ wählen Sie einen Absatz und ziehen ihn am Griff. Im Protokoll erscheinen Einfügeposition und Verschiebevorgang.

:::example {id="smart-components/composition-overlay/insert-move" label="Absätze einfügen und verschieben" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Arbeitsfläche im Frame

Liegt die Arbeitsfläche in einem Frame desselben Ursprungs, setzen Sie `frame` auf dessen ID anstelle von `for`, oder rufen Sie `attachFrame({iframe})` auf. Das Overlay liest das Document im Frame nicht selbst. Die Anwendung übergibt eine flache Knotenliste mit `setNodes({nodes, options: {describe}})`. `describe(node)` liefert Beschriftung und Abzeichen. Umrisse, Leiste, Einfügepunkte und Tastaturbaum stehen wie bei einer gewöhnlichen Arbeitsfläche zur Verfügung. Für eine Liste auf oberster Ebene enthält `sf-editor-overlay-insert` eine leere `parent_id` und den Slot `default`.

Ein als bearbeitbar markierter Knoten lässt sich im Baum mit Eingabe oder per `edit({id})` direkt bearbeiten. Dieser Editor bearbeitet eine einfache Zeichenfolge. Eingabe speichert, Escape bricht ab. Beim Speichern sendet `sf-editor-overlay-change` die Felder `id`, `value` und `previous`. Brechen Sie das Ereignis ab, um den ursprünglichen Text wiederherzustellen. Aktualisiert die Anwendung das Frame-Dokument direkt, rufen Sie anschließend `setNodes` auf. Die Knoten gleiten ohne Neuladen des Frames an ihre neuen Positionen. Im Frame löst die Leertaste kein Verschieben aus. Verwenden Sie die zugewiesenen Kürzel der Anwendung (`⌥↑`, `⌥↓`).

Die Dokumentationsbeispiele laufen in einem isolierten Frame. Das Overlay kann deshalb für eine Live-Vorführung nicht auf einen verschachtelten Frame zugreifen. Das übrige Verhalten entspricht den vorigen Beispielen.

### Änderungen in der Anwendung übernehmen

Ereignisse melden die gewünschte Aktion. Die Anwendung ändert das Document und rendert das Ergebnis. Speichern Sie das geänderte Document mit der erwarteten Revision und validieren Sie es. Rendern Sie die Arbeitsfläche erneut und übergeben Sie das Document wieder an das Overlay.

Nach dem Laden bietet `SF.CompositionOverlay` die Ereignisnamen in `OVERLAY_EVENTS`, Document-Knoten in Dokumentreihenfolge über `overlayNodes(document)` und eine Vorabprüfung für Aktionen mit `checkOverlayActions(actions)`.

### Beschriftungen

Baum, Leiste und Ansagen verwenden die Beschriftungen der Seitensprache. Im Overlay sind Englisch und Russisch enthalten. Mit `setMessages({messages})` können Sie sie überschreiben.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['Gemeinsam'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Verschieben', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Nach oben', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Löschen', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Barrierefreiheit

- Der Strukturbaum (`role="tree"`) macht die Arbeitsfläche mit der Tastatur bedienbar. Vergeben Sie mit `label` einen Namen, etwa „Seitenstruktur“.
- Pfeil nach oben und unten bewegt den Fokus in Dokumentreihenfolge, links zum Elternknoten und rechts zum ersten Kind. Pos1 und Ende springen zum ersten und letzten Knoten. Eingabe öffnet die Leiste. Escape kehrt zur vorherigen Stelle zurück oder hebt die Auswahl auf.
- Die Leertaste nimmt den ausgewählten Knoten zum Verschieben auf. Mit den Pfeiltasten wählen Sie ein Ziel. Eingabe legt ihn ab, Escape bricht ab. Das Overlay sagt die Auswahl und jeden Verschiebeschritt an.
- Die Leiste hat einen Tabstopp. Bei der Rückkehr mit Tab erhält die zuletzt benutzte Aktion den Fokus. Pos1 und Ende springen zur ersten und letzten Aktion. Mit den Pfeiltasten wechseln Sie innerhalb der Leiste.
- Die konfigurierten Aktionskürzel (`shortcut`) haben Vorrang.
- Das Overlay liegt unter Seitenleisten und modalen Dialogen, verwendet Farbtoken des Farbschemas und deaktiviert bei `prefers-reduced-motion` die Animation.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `for` | Zeichenfolge | leer | — | ID der Arbeitsfläche unter dem Overlay. |
| `frame` | Zeichenfolge | leer | — | ID eines Frames derselben Herkunft, der die Arbeitsfläche enthält. Übergeben Sie die Knoten mit `setNodes`. |
| `accepts` | Zeichenfolge | leer | — | Durch Leerzeichen getrennte `sf-sortable`-Gruppen, die auf der Arbeitsfläche ablegen dürfen. |
| `label` | Zeichenfolge | leer | — | Name des Strukturbaums. Ohne Angabe gilt `runtime.tree` aus der Sprachdatei. |
| `placement` | Zeichenfolge | `top` | `top`, `side` | `top` (Standard) positioniert die Leiste rechtsbündig über dem Block. `side` setzt sie bei genügend Platz neben den Block, sonst darüber. |
| `passive` | boolesch | false | — | Leitet Klicks, Doppelklicks, Tastatur, Zeigerbewegungen und Ziehen an die Seite weiter. So erhält ein im ausgewählten Block eingesetzter Editor die Eingaben. Auswahl und Umriss bleiben sichtbar. Aktionsleiste, Einfügepunkte und Ziehgriff verschwinden. Der Baum verlässt die Tabulatorreihenfolge. Wenn Sie den Modus ausschalten, verarbeitet das Overlay wieder Eingaben. |
| `actions` | Liste | `[]` | — | Bis zu 16 Aktionen für den ausgewählten Knoten. Jeder Eintrag `{id, label}` kann `icon`, `shortcut`, `disabled`, `tone` und `priority` enthalten. Die Prüfung entspricht `setActions`. Die Leiste gruppiert benachbarte Aktionen gleicher Priorität und zeigt bis zu fünf Symbolaktionen. Der Griff `drag_indicator` bildet eine eigene Gruppe. Weitere Aktionen und solche ohne Symbol erscheinen unter „⋯ Mehr“. Nach C155 ist `priority` eine Ganzzahl ab 1. Bei Platzmangel wechseln zuerst Gruppen ohne Nummer, dann höhere Werte ins Menü. `"pin"` hält die Gruppe sichtbar. |
| `messages` | Objekt | `{}` | — | Anwendungsspezifische Beschriftungen überschreiben die Sprachdatei. Mit `setMessages` setzen. |
| `insertion-target` | Objekt | `{}` | — | Markierte Einfügestelle der Anwendung (`{parent_id, slot, index}`). Mit `setInsertionTarget` setzen. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `attach(args: object)` | — | Zeichnet über der Arbeitsfläche und lässt deren Inhalt bestehen. |
| `attachFrame(args: object)` | — | Bindet eine Arbeitsfläche in einem Frame desselben Ursprungs an. Knoten liefert die Anwendung mit `setNodes`. |
| `setDocument(args: object)` | — | Liest die Blöcke aus dem Seitendokument. |
| `setNodes(args: object)` | — | Liest eine flache Knotenliste für den Frame-Modus. |
| `setDropFilter(args: object)` | — | Blendet mit `filter({parent_id, slot, index}, item)` ungeeignete Ablageziele aus. |
| `setActions(args: object)` | — | Legt die Aktionen für den ausgewählten Knoten fest (`actions`). |
| `setMessages(args: object)` | — | Setzt anwendungsspezifische Beschriftungen (`messages`). |
| `setInsertionTarget(args: object)` | — | Markiert die Einfügeposition (`insertion-target`). |
| `select(args: object)` | — | Wählt einen Knoten mit den Optionen `{focus, emit}` aus. |
| `edit(args: object)` | boolesch | Beginnt die Bearbeitung einer einfachen Zeichenfolge in einem bearbeitbaren Knoten. |
| `refresh()` | — | Vermisst die Arbeitsfläche neu. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | Die Auswahl eines Knotens wurde geändert oder aufgehoben. `detail` enthält auch `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | Eine Aktion der Leiste wurde für den ausgewählten Eintrag ausgelöst. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | Ein Einfügepunkt wurde gewählt oder ein Bibliothekseintrag auf der Arbeitsfläche abgelegt. Enthält `{parent, slot, index}`, gegebenenfalls den gezogenen Eintrag und in `detail` die `parent_id`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | Ein Knoten wurde per Maus oder Tastatur verschoben. `{id, parent, position}` beschreibt die Änderung. `detail` enthält auch `node_id`, `parent_id` und `index`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | Eine Textänderung wurde übernommen. Das Abbrechen des Ereignisses stellt den vorherigen Text wieder her. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | Erneuter Klick auf einen ausgewählten Knoten, Doppelklick auf einen Knoten oder Eingabe auf dem ausgewählten Baumknoten. Jede Geste löst genau ein Ereignis aus, sofern der passive Modus aus ist. Ein bearbeitbarer Knoten in einer Frame-Arbeitsfläche öffnet seinen eigenen Texteditor. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-editor-overlay>`, Vertrag `smart.editor-overlay` Version `1.12.12` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Baum angekündigt. Vergeben Sie einen Namen mit `label` oder `aria-label`. Tastatur: Pfeiltasten, Pos1, Ende, Eingabe, Leertaste und Escape. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## Siehe auch

- [Drag-and-drop](/de/smart/editor/sortable/) stellt die Blockbibliothek bereit, aus der Sie Einträge auf die Arbeitsfläche ziehen.
- Der [Inline-Editor](/de/smart/editor/inline-editor/) bearbeitet den Text des ausgewählten Knotens.
- [Funktionsweise des Seiteneditors](/de/guide/layouts/editor/overview/) erklärt das Zusammenspiel der Editorteile.
