---
title: "Tabelle"
description: "Zeigt serverseitige Datensätze in einer Tabelle mit Suche, Filtern, Zeilenauswahl, Aktionen, Spalteneinstellungen und Seitennavigation."
---

# Tabelle

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

Die Datenansicht zeigt Datensätze aus der Datenbank als Tabelle, etwa Produkte, Bestellungen und Benutzerkonten. Über der Tabelle stehen Suche und Filter, in den Zeilen die Auswahl und Aktionen, darunter die Seitennavigation. Die Spalten kann der Benutzer anpassen. Die Tabelle eignet sich für umfangreiche Datensatzlisten in der Verwaltung, in denen Inhalte nach Spalten verglichen werden. Die Anwendung verwaltet Daten und Berechtigungen und führt Aktionen aus. `<sf-view-table>` zeigt die übergebenen Daten an und meldet Benutzerabsichten per Ereignis. `<sf-view>` umschließt die Tabelle und verbindet sie über den Host-Port mit der Anwendung. Beide Elemente gehören zum Paket `view`.

**Komponente aus dem Paket `view`.** Sie gehört zu [SIMAI View](/de/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`), wird also getrennt vom SIMAI Framework veröffentlicht und verwendet die Lizenz [Pro](/de/sets/licence/). Die Komponentenversionen stehen unter [Paketversion](/de/sets/view/#paketausgabe).

## Beispiel

:::example {id="smart-components/table/overview" label="Projektübersicht"}
:::

## Verwendung

### Paket einbinden

Das Paket `view` liefert `<sf-view-table>` und `<sf-view>` außerhalb des Framework-Releases. Als Pro-Lizenz gelten PolyForm Small Business 1.0.0 oder PolyForm Noncommercial 1.0.0. Auf Anfrage ist eine kommerzielle SIMAI-Lizenz erhältlich. Zum Einbinden genügt das Attribut am Skript des Kerns:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Zum Paket gehören außerdem [`<sf-view-properties>`](/de/sets/view/properties/), Board, Karten und Kalender. Siehe [Paket einbinden](/de/sets/connect/). Projekte, die noch das bisherige Paket `pro` auf eine Version festgelegt haben, binden ihre Kopien wie auf der Seite [Pro](/de/pro/) beschrieben ein.

### Name und Einstellungsschlüssel

`aria-label` benennt die Tabellenregion. Sie benötigt einen zugänglichen Namen. `table-settings-key` bestimmt den Speicherschlüssel für die Spalteneinstellungen des Benutzers. Ohne dieses Attribut dient die `id` des Elements als Schlüssel. Fehlt auch die `id`, gilt die laufende Nummer der Instanz auf der Seite. Geben Sie den Schlüssel ausdrücklich an, wenn die Tabelle auf mehreren Seiten erscheint.

### Spalten und Zeilen

Übergeben Sie Daten über Methoden. `setColumns(columns)` setzt die von der Anwendung freigegebenen Spalten, `setRows(rows)` die aktuellen Datensätze. `setTableData(patch)` aktualisiert mehrere Teile gleichzeitig. `addRows(rows)` hängt im Modus „Mehr anzeigen“ die nächste Seite an. Jede Spalte braucht einen stabilen `key`, jede Zeile eine stabile `id`.

Bei `sortable: true` löst ein Klick auf die Überschrift eine Sortieranfrage aus. Die Tabelle sendet `sf-view-table-sort-change` mit `{key, direction}` (`asc`, `desc` oder `null`). Die Anwendung lädt die sortierten Daten. Mit `setSort(key, direction)` zeigt sie die aktuelle Sortierung an. Die Tabelle selbst ändert die Zeilenreihenfolge dabei nicht.

### Datenzustand

`data-state` oder `setDataState(state)` gibt den Datenzustand an: `loading`, `populated`, `empty` oder `error`. Im Standardmodus `auto` ist die Tabelle gefüllt, wenn Zeilen vorhanden sind, und sonst leer. Beim erneuten Laden bleiben bereits angezeigte Zeilen abgedunkelt stehen. Bei `error` erscheint eine Schaltfläche zum Wiederholen, die `sf-view-table-refresh` sendet. `loading-text`, `empty-text`, `error-text` und `retry-text` legen die Zustandstexte fest. Ohne sie verwendet die Komponente Texte in der Seitensprache. `loading-text` ist visuell verborgen und wird vom Screenreader angesagt, solange das Ladegerüst sichtbar ist.

### Teile der Oberfläche

Boolesche Attribute schalten Teile der Oberfläche ein und aus: `toolbar` die Werkzeugleiste, `selectable` die Zeilenauswahl und Sammelaktionen, `settings` die Spalteneinstellungen, `actions` die Zeilenaktionen und die Schaltfläche „Erstellen“. `row-actions` steuert nur die Spalte der Zeilenaktionen. „Erstellen“ bleibt sichtbar. `pagin` aktiviert die integrierte Seitennavigation. `pagination-total`, `pagination-page-size` und `page-sizes` legen Gesamtzahl, Seitengröße und die verfügbaren Größen fest. Die Ereignisse `sf-pagination-change`, `sf-pagination-size-change` und `sf-pagination-load-more` stammen aus der [Seitennavigation](/de/smart/navigation/pagination/). Mit `vertical-scroll="page"` scrollt die Seite statt der Tabelle vertikal. `context-menu-columns` teilt das Einstellungsmenü auf eine bis vier Spalten auf.

Das Attribut `chrome` von `<sf-view>` nennt die Teile seiner Oberfläche: `toolbar`, `pagination`, `select` und `settings`. Ohne das Attribut sind alle aktiv. `toolbar` enthält die Ersatzsuchleiste der Datenansicht. Sie bleibt verborgen, wenn im Slot `content` eine eigene `<sf-view-table>` mit Werkzeugleiste steht. Fehlt `toolbar` in `chrome`, setzt die Datenansicht `layout="table"`. Ein direkt an der Tabelle gesetztes `layout="auto"` bleibt erhalten und zeigt daher auf schmalen Flächen weiterhin eine Liste.

`aria-label` an `<sf-view>` benennt die Region der Datenansicht. Ohne das Attribut lautet der Name „Datenansicht“. Die Navigationszeile mit „Gesamt“ erscheint nach der ersten Antwort der Anwendung. Während des ersten Ladens, bei Fehlern oder verweigertem Zugriff bleibt sie verborgen.

### Suche und Filter

Die Suche sendet nach einer kurzen Eingabepause `sf-view-table-search-change` mit dem Suchtext in `event.detail.search`. `setFilterFields(fields)` übergibt erlaubte Filterfelder und Operatoren. Beim Anwenden des Filters sendet die Tabelle `sf-view-table-filter-change`; `event.detail` enthält die Vorlage (`templateKey`, `templateLabel)), die Werte `values` und die Markierungen `tags`. `getFilterPayload()` gibt jederzeit dasselbe Objekt zurück.

Optionen in `multi-select` und `single-select` lassen sich wie in Tabellenzellen mit farbigen Abzeichen darstellen. Setzen Sie `templateParams: {badge: true}`, die Farbe als Framework-Schema oder Hexwert in `option.color` und das Symbol in `option.icon`.

Der Filter für Dateifelder bietet Dateitypen wie Bilder, Dokumente, Archive und andere Formate. Der Filter für Farbfelder zeigt Farbmuster aus der Palette. Beide senden die ausgewählten Werte mit dem Operator `in`. Die Anwendung entscheidet über die Zuordnung zu einem Dateityp. Farben ohne Palette werden als Text durchsucht. Der Textfilter trägt die Beschriftung „Enthält …“.

Zellen und Filterfelder verwenden dieselben Renderer für Eigenschaftstypen. Siehe [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/).

### Aktionen und Erstellen

Eine Aktion für eine Zeile oder die ausgewählten Zeilen sendet `sf-view-table-apply` mit `{action, scope, ids, revisions}`. `scope` ist `entry` für eine Zeile oder `selection` für die Auswahl. `revisions` enthält die Revisionen der Datensätze nach Kennung. Die Datenansicht übernimmt die integrierten Zeilenaktionen `view` (Auge), `edit` (Stift) und `delete` aus dem Tabellenkatalog. „Löschen“ erscheint im Zeilenmenü in der Fehlerfarbe, auch wenn der Host es nicht in seinem Katalog nennt. `setBulkActions(actions)` setzt die Sammelaktionen. Sie bleiben deaktiviert, bis mindestens ein Datensatz ausgewählt ist. `getSelectedRecordIds()` liefert die ausgewählten Kennungen.

„Erstellen“ sendet `sf-view-table-create` mit `{item: null}`. `setCreateItems([{id, name}])` ergänzt ein Menü, dessen Einträge `{item: id}` senden. `setToolbarActions(items)` ergänzt eigene Aktionen im Werkzeugleistenmenü. Die Auswahl sendet das abbrechbare Ereignis `sf-view-table-toolbar-action` mit `{action, href}`. Ohne `preventDefault()` folgt die Komponente einer `href` auf derselben Website.

In `<sf-view>` erscheint „Erstellen“, wenn der Adapter die Fähigkeit `create-record` meldet. Der Port überträgt keine getrennte Erstellungsberechtigung. Der Host meldet die Fähigkeit in dem Adapter, den er für den Benutzer bereitstellt. Ohne Berechtigung beantwortet er `view.create_record` mit `refused`.

### Tabelle oder Liste

`layout` steuert die Darstellung der Datensätze: `table` für die Tabelle (Standard), `list` für eine kompakte Liste und `auto` für die Tabelle bis zur Breite `list-below`, darunter für die Liste. Maßgeblich ist der Container statt des Fensters. Auch neben einem geöffneten Panel kann die Tabelle daher zur Liste werden. `<sf-view>` mit Werkzeugleiste setzt `auto`; eine eingebettete Liste ohne Leiste bleibt eine Tabelle. Ein direkt von der Anwendung an `<sf-view-table>` gesetztes `layout` bleibt erhalten.

In der kompakten Liste ist jeder Datensatz ein Block mit Kontrollkästchen (bei `selectable`), Titel, einigen beschrifteten Feldern und Zeilenmenü. Den Titel liefert die Spalte mit `role: 'title'`, sonst die erste Datenspalte. Für die Felder zählt die `priority` der Spalten: kleinere Werte haben Vorrang. Spalten ohne `priority` folgen in ihrer bisherigen Reihenfolge. `list-fields` gibt die Anzahl der Felder an (standardmäßig drei). Weitere Datensatzdetails sehen Sie beim Öffnen, wie bei einer Tabellenzeile.

:::example {id="smart-components/table/list" label="Kompakte Liste mit zwei Feldern nach Priorität"}
:::

Die Werkzeugleiste der Liste steht in einer Zeile: Suchfeld sowie Symbolschaltflächen für Filter, Sortierung (bei sortierbaren Spalten) und Erstellen. Die Filterschaltfläche zeigt die Anzahl aktiver Bedingungen. Darunter stehen die Bedingungen als seitlich scrollbar angeordnete, einzeln entfernbare Markierungen. Der Filter öffnet ein bildschirmfüllendes Panel.

### Baum

Ein Adapter mit der Fähigkeit `tree` liefert Hierarchiedaten, und `<sf-view>` zeigt sie nach Ebenen. Die Antwort enthält `tree: {mode: 'tree', parent: null}` und zunächst die Wurzeln. Jeder Datensatz meldet `has_children`. Beim Öffnen eines Knotens sendet die Ansicht `tree.expand` mit dessen `id`. Der Adapter liefert die Kinder mit dieser Kennung in `tree.parent`. Bei langen Ebenen ergänzen `tree.has_next` und `tree.cursor` unten „Mehr anzeigen“, um die nächste Seite derselben Ebene zu laden. Der Baum hat keine herkömmliche Seitennavigation. `flat` ist die einfache Liste. In `flattened`, dem Ergebnis einer Suche oder Filterung im Baum, gibt jeder Datensatz den Pfad von der Wurzel als `path` an. In der kompakten Liste steht der Pfad unter dem Titel.

Der Baum wächst aus der Titelspalte (`role: 'title'`) oder der ersten Datenspalte. Dort erscheinen die Einrückung nach Ebene, bei Knoten mit Kindern eine Schaltfläche zum Öffnen sowie die Symbole des Datensatzes `icon` und `icon_expanded`. Als Vorgabe dient ein Ordner für Knoten mit Kindern und ein Dokument für Blätter. `icon` und `icon_expanded` gehören zum Port ab Version 1.9.0.

Die Fähigkeit `tree-move` ermöglicht das Verschieben. Steht `move` in `actions`, öffnet sich die Auswahl eines Ziels. Die Ansicht fragt den Adapter mit `node.targets` nach zulässigen übergeordneten Knoten, zeigt nur diese an (einschließlich der Wurzel, sofern erlaubt) und sendet `node.move` mit dem neuen `parent`, gegebenenfalls der erlaubten Position `index` und der Datensatzrevision. `create` legt einen Datensatz unter einem Knoten an: `view.create_record` enthält dabei `parent`. Beide Aktionen erscheinen nur bei Datensätzen, die sie in `actions` nennen.

`<sf-view-table>` zeichnet lediglich die Zeilen mit `__tree`, die `<sf-view>` schreibt. Die Knotenschaltfläche sendet `sf-view-table-expand` mit `{id, expanded}`. „Mehr anzeigen“ sendet `sf-view-table-load-more` mit `{direction, parent, cursor}`. Die Datenansicht bearbeitet beides. Ihre Baumabsichten werden über `sf-data-view-tree` mit `{intent, payload}` übermittelt. Im Code stellen `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)` und `openMoveDialog(record)` dieselben Funktionen bereit.

### Spaltenbreite und Reihenfolge

**Breite.** Ziehen Sie die Grenze zwischen den Spaltenüberschriften. Rundherum liegt eine unsichtbare Grifffläche. Der Zeiger wechselt zu `col-resize`, und beim Überfahren oder Ziehen erscheint die Spaltengrenze über alle Zeilen. Die Grifffläche ist eine Schaltfläche mit dem zugänglichen Namen „Spaltenbreite ändern: …“. Mit `Tab` erreichen Sie die Schaltfläche, mit `ArrowLeft` und `ArrowRight` ändern Sie die Breite. `minWidth` und `maxWidth` setzen die Grenzen.

**Reihenfolge.** Ziehen Sie eine Spaltenüberschrift an die gewünschte Position. Die Spalte ist währenddessen abgedunkelt. Eine gestrichelte Kontur über die gesamte Tabellenhöhe markiert das Ziel. Fixierte Spalten lassen sich nur unter fixierten Spalten umordnen, freie nur unter freien. Das Loslassen löst weder einen Klick auf die Überschrift noch eine Sortierung aus. Mit der Tastatur lässt sich die Reihenfolge in der Spaltenliste der Tabelleneinstellungen ändern. Die systemeigene Aktionsspalte hat eine feste Breite und Position.

Das Ziehen der Überschriften verwendet `SF.Sortable.attach` (siehe [Tabellenspalten](/de/smart/editor/sortable/#tabellenspalten-mit-sf-sortable-attach)). `sf-sortable` wird beim ersten Ziehen automatisch nachgeladen. Änderungen an Breite oder Reihenfolge sendet die Tabelle mit `sf-view-table-save` und `kind: 'columns'` an die Anwendung.

### Zeilen und Dateien ziehen

- Mit `drag-rows` ziehen Sie Datensätze aus der Tabelle. Wenn die angefasste Zeile ausgewählt ist, werden alle ausgewählten Datensätze gezogen. Sonst wird nur dieser Datensatz gezogen. Der Start meldet `sf-view-table-rows-drag` mit `{ids, source}`. Ein [Baum](/de/smart/navigation/tree/) mit `accept-records` kann die Datensätze beispielsweise in Ordnern ablegen.
- Mit `row-reorder` verschieben Sie Zeilen innerhalb der Liste. Während des Ziehens ist das Ziel markiert. Nach dem Loslassen sendet die Tabelle `sf-view-table-move` mit `{ids, before, order}`: verschobene Kennungen, die nachfolgende Zeile (`null` am Ende) und die neue Gesamtreihenfolge. Bei unveränderter Reihenfolge bleibt das Ereignis aus. Die Anwendung speichert die Reihenfolge, in `<sf-view>` über den Host-Port (siehe [Zeilen umordnen und in Zellen schreiben](#zeilen-umordnen-und-in-zellen-schreiben)).
- Mit `accept-files` an `<sf-view>` ziehen Sie Dateien vom Rechner in die Ansicht. Über der Ansicht erscheint der Ablagebereich. Das Loslassen sendet `sf-data-view-files-drop` mit `{files}`. Den Upload übernimmt die Anwendung.

### Kontrollkästchen in Zellen

Mit `inline-edit` wird eine boolesche Zelle (Spalte mit `type: 'boolean'`) als Kontrollkästchen angezeigt, wenn der Datensatz den Spaltenschlüssel in `editable` angibt. So entscheidet die Anwendung pro Datensatz, was der Benutzer ändern darf:

```js
table.setColumns([
  {key: 'title', label: 'Name'},
  {key: 'published', label: 'Veröffentlicht', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Quartalsbericht', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Entwurf', published: false, editable: []}
]);
```

Der Klick sendet `sf-view-table-cell-set` mit `{id, key, value, revision}`. Bis zur Antwort der Anwendung bleibt das Kontrollkästchen deaktiviert. Die Anwendung speichert den Wert. Die Tabelle zeichnet die Zeile anhand der Antwort neu. In `<sf-view>` läuft die Änderung über den Host-Port (siehe [Zeilen umordnen und in Zellen schreiben](#zeilen-umordnen-und-in-zellen-schreiben)).

Die Aktionsschaltflächen sind standardmäßig in der Zeile unter dem Zeiger, mit Fokus oder in der aktuellen Zeile sichtbar (`row-actions-visible="hover"`). `always` zeigt sie in jeder Zeile.

### Leerzustände

Wenn die Antwort keine Zeilen enthält, zeigt die Tabelle einen [Leerzustand](/de/smart/feedback/empty-state/) in passender Größe. Die Tabelle unterscheidet fehlende Berechtigung (`refused`), einen Fehler mit „Erneut versuchen“, „Keine Treffer“ mit Zurücksetzen der aktiven Suche oder Filter oder beider sowie „Keine Datensätze“ mit „Erstellen“, falls die Berechtigung vorliegt. Während der Anfrage bleibt das Ladegerüst sichtbar. `empty-text` und `error-text` liefern die Überschriften für „Keine Datensätze“ und Fehler. Der Slot `empty` ersetzt den Block bei jeder Ursache, auch bei Fehlern. „Erneut versuchen“ und die integrierten Texte entfallen in diesem Fall.

Beim ersten Rendern nimmt die Tabelle das Slot-Element aus dem Dokument. Eine Suche nach seiner `id` liefert danach `null`, auch nach `customElements.whenDefined('sf-view')`. Halten Sie deshalb die Referenz auf oberster Ebene eines Skripts am Ende von `body` fest, bevor der Paketcode geladen wird. Aktualisieren Sie den Block bei `sf-data-view-state`. Die Tabelle setzt den Grund in `emptyContext`, bevor die Datenansicht das Ereignis sendet:

| `detail.state` | Inhalt von `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` ist `no-access`, `nothing-found` oder `no-data`. Bei `nothing-found` ist `reset` entweder `search`, `filters` oder `both` |
| `error` | `{caused}`: `true`, wenn Benutzersuche oder Benutzerfilter den Fehler ausgelöst haben |

Die Tabelle behandelt die Aktionen mit `id` `retry`, `create` und `reset-query` im Slot selbst. Sie wiederholt die Anfrage, sendet die Erstellungsabsicht nach der Prüfung von `create-record` wie bei der Werkzeugleiste oder löscht die in `reset` genannten Eingaben. Der Seitencode braucht keine zweite Anfrage zu senden.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Lösungen">
  <sf-view-table slot="content" aria-label="Lösungen">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // vor dem Laden des Paketcodes
  const words = {
    'no-data': ['Noch keine Lösungen', [{id: 'create', text: 'Erstellen'}]],
    'nothing-found': ['Keine Lösungen gefunden', [{id: 'reset-query', text: 'Suche zurücksetzen', appearance: 'outline'}]],
    'no-access': ['Kein Zugriff auf die Lösungen', []],
    error: ['Lösungen konnten nicht geladen werden', [{id: 'retry', text: 'Erneut versuchen', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

Eine eigenständige Tabelle ohne `<sf-view>` zeigt nur „Keine Datensätze“ und Fehler an. Siehe [Leerzustand](/de/guide/smart-components/data/#leerzustand).

### Scrollen auf einer Listenseite

`vertical-scroll` an `<sf-view-table>` steuert den vertikalen Bildlauf. Mit `self` scrollt die Tabelle innerhalb ihres Rahmens, mit `page` die Seite selbst. Die Datenansicht setzt standardmäßig `page`, wenn die Anwendung nichts anderes vorgibt. Die Tabelle wächst dann mit ihren Zeilen und vertikal scrollt nur die Seite. Horizontal scrollt die Tabelle weiterhin intern. An die Stelle ihrer Bildlaufleiste tritt eine am unteren Fensterrand fixierte Leiste. Die Werkzeugleiste bleibt oben angeheftet und der Tabellenkopf steht darunter. In den Tabelleneinstellungen unter „Darstellung“ schaltet „Filter und Tabellenkopf fixieren“ dieses Verhalten um. Die Fixierung ist standardmäßig aktiv.

### Persönliche Ansicht

Mit `preferences-key` an `<sf-view>` (meist der Sammlungsname) speichert die [persönliche Ansicht](/de/guide/smart-components/view-preferences/) Spaltenlayout, Sortierung und Seitengröße unter `sf-table/<preferences-key>`. Sie werden vor der ersten Anfrage angewandt. Bereits die erste Anfrage enthält Sortierung und Seitengröße des Benutzers und beim ersten Rendern der Datenspalten steht sein Layout fest. Das Ladegerüst zeigt vor der Antwort keine Datenspalten an. Ohne Schlüssel wird nichts gespeichert. Das Manifest der Tabelle führt `columnSettings`, `widths`, `view`, `sort` und `pageSize` unter `persistence.view_preference` auf. Der Server kann alle fünf Felder für das erste Rendern in die Seite einbetten. Siehe die Referenz zu `<sf-view-table>` weiter unten sowie [Persönliche Ansicht → Wertfelder](/de/guide/smart-components/view-preferences/#bestandteile-des-werts).

### Vorlagen und Spalteneinstellungen

Breite, Reihenfolge, Sichtbarkeit und Fixierung der Spalten gehören zu den Ansichtseinstellungen. Eine Änderung sendet `sf-view-table-save` mit `kind: 'columns'`, `reason`, `tableSettingsKey` und den vollständigen `columnSettings`. Eine eigenständige Tabelle übergibt sie der Anwendung. Diese wendet sie beim nächsten Laden mit `setTableSettings(settings)` an. In `<sf-view>` schreibt `settings.save_personal` dieselbe Änderung immer in die persönliche Ebene des Benutzers. `base_revision` ist die Revision aus `data.column_settings.layers.personal` oder, bevor der Host diese Ebene geliefert hat, aus `data.column_settings.target`. Wenn beides fehlt, antwortet die Datenansicht selbst mit `unavailable`. Senden Sie daher in der Antwort auf die Abfrage eine persönliche Ebene oder ein `target` mit Revision.

Bei `conflict` stehen neben `answer` die aktuelle Revision der Ebene (`current_revision`) und ihre aktuellen Spalten (`columns`). Die Ansicht zeigt `message` als Meldung und aktualisiert die beim nächsten Schreiben verwendete Revision. Sie liest die Einstellungen aus `data.column_settings`, falls vorhanden, sonst aus `current_revision` und `columns`. Fehlen auch diese, fragt sie die Liste erneut ab. Die Antwort liefert die Ebene mit der aktuellen Revision. Damit verwendet die nächste Spaltenänderung auf diesem Gerät bereits die neue Revision.

`saveColumnSettings(columnSettings, {shared, base_revision})` speichert ein Layout aus dem Code. `shared: true` schreibt über `settings.save_shared` in die gemeinsame Ebene (Fähigkeit `shared-column-settings`), sonst in die persönliche. In der Tabelle selbst kann der Benutzer keine Ebene wählen. Die gemeinsame Ebene schreibt nur der Seitencode mit diesem Aufruf. `base_revision` ersetzt die Revision, die die Ansicht sonst aus der Ebene lesen würde. `resetColumnSettings()` entspricht „Zurücksetzen“ in den Tabelleneinstellungen. Es schreibt ein leeres Layout `{}` in die persönliche Ebene unter Verwendung ihrer Revision. Die Standardeinstellungen liefert der Host. Siehe [Persönliche Ansicht → Tabellenlayout](/de/guide/smart-components/view-preferences/#tabellenlayout-nutzereinstellung-und-port). `setTemplates(templates)` übergibt gespeicherte Ansichten. Änderungen im Tab „Vorlagen“ werden über `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`) und `sf-view-table-template-delete` (`{key}`, je Vorlage) gemeldet. `sf-view-table-template-save` enthält eine Formularvorlage oder mehrere Vorlagen aus „Anwenden“, wenn sich Reihenfolge, Fixierung oder Standardauswahl mehrerer Vorlagen geändert haben. `<sf-view>` speichert jede Vorlage mit `key` über eine eigene Absicht `view.save`.

Eine gemeinsame gespeicherte Ansicht wird vom Seitencode geschrieben. Er sendet `sf-data-view-saved-view-intent` an `<sf-view>` mit `{key, label, revision, roles}`. `revision` und `roles` sind optional. Die Ansicht sendet `view.save_shared` mit Abfrage, Spalten und Einstellungen an den Host. Erforderlich sind `shared-saved-views` und Portversion 1.1.0 oder höher. Bei Port 1.0.0 antwortet die Ansicht selbst mit `unavailable`. `saveView({key, label, level: 'shared'})` hat denselben Effekt.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'Überfällig'},
}));
```

### Host-Port

`<sf-view-table>` erhält Daten über Methoden und meldet Benutzerabsichten als Ereignisse. Es besitzt keine Methode `setHostPort()`. Den Anwendungsadapter binden Sie an `<sf-view>`: `setHostPort(host)` erwartet ein Objekt mit `version`, `capabilities` und der Methode `raise(intent, payload, {signal})`. Sie antwortet mit `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. `<sf-view>` unterstützt `simai.dataview-port` 1.16.0 und Adapter von 1.0.0 bis 1.16.0. Das Manifest von `<sf-view-table>` nennt Portversion 1.0.0. Ohne Adapter fordert `<sf-view>` ihn einmal über `sf-host-port-request` an.

Der Host meldet seine Fähigkeiten in `capabilities`. Die Ansicht bietet die gemeldeten Funktionen an. Auch das Erstellen von Datensätzen (`create-record`) und die persönlichen Spalteneinstellungen (`personal-column-settings`) sind Fähigkeiten. Beim Port 1.10.0 blendet die Ansicht die entsprechenden Schaltflächen aus, wenn der Host sie nicht meldet. Bei älteren Portversionen erscheinen beide auch ohne Meldung. Port 1.11.0 bietet Schreiben in booleschen Zellen (`inline-edit`) und das Umordnen von Zeilen (`row-reorder`), sofern der Host die Fähigkeiten meldet. Port 1.12.0 ergänzt keine Absichten oder Fähigkeiten, sondern präzisiert die Antwort: `sequence`, Konfliktdaten und bekannte Gründe. `column_settings` ist nur vorgeschrieben, wenn der Host `personal-column-settings` oder `shared-column-settings` meldet. Ohne diese Fähigkeiten kann er `column_settings` weglassen und die Ansicht zeichnet die erhaltenen Spalten unverändert. Port 1.16.0 ergänzt die Ebenen gespeicherter Ansichten und den persönlichen Zustand. Jede gespeicherte Ansicht nennt ihre Ebene: `system` (Produktansicht), `shared` (für alle) oder `personal` (eigene Ansicht). Das Menü gruppiert danach. Eine Systemansicht lässt sich nicht über den Port schreiben. Änderungen speichert die Ansicht stattdessen als neue persönliche Ansicht. Ein Host mit `personal-preferences` sendet in der ersten Antwort auf `query.change` die `data.preferences` mit Seitengröße, Zustand des Ansichtsbereichs, zuletzt geöffneter Ansicht und Revision. `preferences.save` sendet nur Änderungen. Für Gäste ohne diese Fähigkeit speichert die Ansicht den Zustand im Browser. Alle Erweiterungen sind optional. Die Attribute `creatable`, `settings-menu` und `filter-templates` schalten die entsprechenden Teile an der Tabelle selbst ein und aus.

Die Adapterantwort ist ein Umschlag mit den Nutzdaten in `data`. Der Port beschreibt sowohl den Umschlag (`answer`) als auch die Antwortdaten zu jeder Absicht (`answer_data)). Der Adapter leitet die Absicht an den Server weiter und liefert dessen Umschlag unverändert zurück. Der Server entscheidet zwischen `applied`, `conflict` und `refused`. Der Adapter bildet HTTP-Fehler auf `unavailable` ab. Nicht unterstützte Absichten lehnt der Server mit `unavailable` und dem Grund `capability-not-provided` ab:

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

Die Anwendung ist für Transport, Sitzung und Schutz vor gefälschten Anfragen (CSRF) zuständig. Der Port beschreibt die Absicht, ihre `payload` und den Antwortumschlag.

- `answer` ist `applied`, `conflict`, `refused` oder `unavailable`. `message` enthält benutzerlesbaren Text. Enthält die Antwort auf `query.change` bei abgelehnter (`refused`) oder nicht verfügbarer (`unavailable`) Liste eine nicht leere `message`, wird sie als Überschrift im Leerzustand („Keine Berechtigung“) oder Fehlerzustand angezeigt und im Statusbereich angesagt. Die Anzeige verwendet Klartext. Bei `unavailable` mit `message` erscheint keine zusätzliche Fehlermeldung, weil der Zustand den Grund bereits nennt, etwa „Die Liste wird vorbereitet …“. Ohne `message` zeigt die Ansicht ihren eigenen Text („Daten vorübergehend nicht verfügbar“) und eine Meldung.

  `refused` bedeutet fehlende Berechtigung, wenn `reason` fehlt, `forbidden`, `access_denied` oder `scope_denied` lautet oder auf `_access_denied` beziehungsweise `_scope_denied` endet. Dann verschwinden Zeilen, Werkzeugleiste, Auswahl und „Erstellen“. Jeder andere Grund betrifft die Abfrage, etwa `query_invalid` bei zu langer Suche oder unzulässigem Filter. Die Liste zeigt den Fehlerzustand mit `message` des Hosts oder „Abfrage fehlgeschlagen“. Werkzeugleiste, eingegebene Suche und Filter bleiben zur Korrektur sichtbar. Es erscheint keine überlagernde Meldung.
- `reason` bezeichnet den maschinenlesbaren Grund einer Ablehnung oder Nichtverfügbarkeit. Der Host kann eigene Zeichenfolgen ergänzen. Ohne `message` verwendet die Ansicht für bekannte Portgründe eigene Texte in der Seitensprache. Eine `message` des Hosts hat Vorrang:

  | `reason` | Text der Ansicht |
  |:---|:---|
  | `capability-not-provided` | Der Host unterstützt diese Aktion nicht. |
  | `confirm_required` | Bestätigen Sie zuerst die Aktion. |
  | `not-confirmed` | Die Aktion wurde abgebrochen. |
  | `port-not-connected` | Die Datenquelle ist nicht verbunden. |
  | `no-base-revision` | Die Einstellungen lassen sich noch nicht speichern, weil der Ansicht ihre aktuelle Version fehlt. Aktualisieren Sie die Ansicht. |
  | `record_invalid` | Der Datensatz wurde nicht gefunden. |
  | `forbidden` | Für diese Aktion fehlt die Berechtigung. |
  | `stale-revision` | Die Daten wurden inzwischen geändert. Aktualisieren Sie die Ansicht und wiederholen Sie die Aktion. |

  Bei anderen Gründen zeigt die Ansicht den allgemeinen Text für die Antwortart, etwa „Aktion abgelehnt.“ bei `refused`.
- `sequence` in der Antwort auf `query.change` und `query.count` wiederholt die Nummer der Anfrage. Die Ansicht verwirft Antworten auf veraltete Anfragen. Dies prüft `query-answer-names-its-sequence`.
- Bei einem Konflikt steht `current_revision` neben `answer`, außerhalb von `data`. Dies ist die Revision, auf der das Schreiben hätte basieren müssen. Ein Konflikt beim Speichern der Spalteneinstellungen liefert außerdem die aktuellen `columns` der Ebene. Ein Konflikt einer Sammelaktion liefert `conflicts` mit je `{id, current_revision}` pro veraltetem Datensatz. Ohne `current_revision` fragt die Ansicht die Liste neu ab.
- `data` enthält die Portdaten, etwa `columns`, `records`, `total`, `has_next`, `echo` und `column_settings`. `column_settings` sind nur für Hosts mit persönlichen oder gemeinsamen Spalteneinstellungen erforderlich. Eine Antwort auf `query.change` ohne `data` behandelt die Ansicht als Fehler. Jede Abfrageantwort muss `records` und `echo` enthalten. `columns` ist in der ersten Antwort erforderlich und gilt bis eine spätere Antwort neue Spalten liefert. `total` ist erforderlich, wenn der Host `count-on-request` nicht meldet. Wenn er diese Fähigkeit meldet, kann er statt der Gesamtzahl `has_next` liefern. Eine Antwort auf eine Änderung kann nur die geänderten Datensätze in `data.records` zurückgeben oder `data` weglassen. Im letzten Fall fragt die Ansicht die Liste neu ab.
- Eine Ablehnung mit `confirm_required` enthält `data.confirm` mit `digest` und `summary`. Die Ansicht fragt den Benutzer und wiederholt die Absicht mit Bestätigung.

Sobald der Adapter an `setHostPort()` übergeben wird, sendet die Ansicht `query.change` mit `reason: 'host-connected'`. Die `payload` lautet `{sequence, query, reason}`. Die `query` der Ansicht enthält immer fünf Felder. Testfälle senden nur die jeweils benötigten Felder, etwa `page` und `per_page`. Der Host ergänzt fehlende Werte nach dieser Tabelle:

| Feld in `query` | Inhalt |
|:---|:---|
| `search` | Suchtext, standardmäßig leer |
| `filters` | Objekt mit Filterwerten, standardmäßig `{}` |
| `sort` | Array `[{key, direction}]` oder leeres Array ohne Sortierung |
| `page` | Seitennummer ab 1 |
| `per_page` | Seitengröße, standardmäßig 25 |

Die Seitennavigation bietet die Größen aus ihrem `page-sizes` an, standardmäßig 10, 20, 30 und 40. Die Ansicht ergänzt die aktuelle Größe, sodass auch 25 zur Auswahl steht. Eigene Größen definieren Sie mit einer eigenen Seitennavigation im Slot: `<sf-pagination slot="pagination" page-sizes="25,50,100">`. `page-sizes` direkt an `<sf-view-table>` innerhalb der Ansicht bleibt ohne Wirkung.

Suche, Filter und Sortierung setzen `page` auf 1 zurück. `reason` benennt den Auslöser: `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry` oder `after-write` (neue Abfrage nach einer Datensatzänderung).

Aus der Zeilenaktion entsteht eine Absicht:

| Benutzerauswahl | Absicht |
|:---|:---|
| `view` für einen Datensatz | `record.open` |
| andere Aktion für einen Datensatz | `record.mutate` mit der Revision in `revisions`, einem Objekt mit der Datensatzkennung als Zeichenfolge: `{"1": "r1"}` |
| Aktion für ausgewählte Datensätze aus der Auswahlleiste oder für mehrere zugleich | `bulk.apply_selected` |
| Schaltfläche „Erstellen“ | `view.create_record` |
| Kontrollkästchen in der Zelle (Fähigkeit `inline-edit`) | `record.set` |
| Zeilen innerhalb einer flachen Liste ziehen (Fähigkeit `row-reorder`) | `record.reorder` |

Eine Zeilenaktion (`sf-view-table-apply`) außerhalb der `actions` des Datensatzes gelangt nicht zum Host. Die Ansicht lehnt sie lokal mit `action-not-allowed` ab. Eine Sammelaktion (`sf-pagination-apply` aus der Auswahlleiste) verwendet immer `bulk.apply_selected`, auch bei nur einem gewählten Datensatz. Ihre Kennung, zum Beispiel `bulk_delete`, kann in den `actions` der Datensätze fehlen. Ihre Berechtigung prüft der Host. Die Ansicht prüft nur, ob jeder ausgewählte Datensatz in der aktuellen Antwort vorkommt, und legt dessen Revision bei. Fehlende Datensätze lehnt sie lokal ab. Nur `view`, `edit` und `delete` haben integrierte Beschriftungen. Für eigene Aktionen sendet die Anwendung Beschriftungen und Symbole im Katalog `data.row_actions: [{id, label, icon}]`. Für einen fehlenden Katalogeintrag erscheint „Aktion“ und die Konsole warnt mit der Kennung. Nach `record.open` und `view.create_record` übernimmt die Anwendung die Navigation.

Der Port übergibt keine Filterfelder. Die Filterschaltfläche erscheint, wenn die Seite Felder bereitstellt, gespeicherte Vorlagen vorliegen oder bereits ein Filter aktiv ist. Zur Bereitstellung setzt die Seite eine eigene `<sf-view-table>` in den Slot `content` und ruft `setFilterFields(fields)` darauf auf (siehe [Suche und Filter](#suche-und-filter)). Den aktiven Filter übergibt die Ansicht dem Host in `query.filters`.

Ein erneuter Aufruf von `setHostPort()` ersetzt den Adapter und fragt die Liste neu ab. Bei einer Ausnahme in `raise` oder Abbruch über `signal` zeigt die Ansicht einen Fehler. Antworten auf veraltete Anfragen verwirft sie. Bei verweigertem Zugriff in der Antwort auf `query.change` entfernt sie die vorherigen Zeilen und die Seitennavigation und blendet Werkzeugleiste (Suche, Filter und „Erstellen“) sowie Auswahl aus. Wie `message` bei Ablehnung oder Nichtverfügbarkeit angezeigt wird, ist oben beim Antwortumschlag beschrieben. Bei der nächsten Antwort `applied` erscheinen Werkzeugleiste und Auswahl wieder so, wie sie der Autor konfiguriert hat. Die Abfrageantwort nennt ihre `sequence` auch bei `refused` oder `unavailable`. Fehlt sie, ordnet die Ansicht die Antwort der aktuellen Abfrage zu.

Der Port der Datensatzkarte (`<sf-view-properties>`) hat ein eigenes Format. Der Datensatz steht unmittelbar in der Antwort ohne `data`.

Der Port dokumentiert die Schnittstelle unabhängig von der Komponente:

| Teil des Ports | Inhalt |
|:---|:---|
| Daten | Spalten, Datensätze mit Revision, erlaubte Aktionen und inline bearbeitbare Felder (`editable`), Gesamtzahl, Abfrage-Echo und Spalteneinstellungen nach Ebene |
| Abfrage-Echo | Auswahl des Benutzers, angewandte und abgelehnte Werte, Suche, Sortierung, Ausschnitt und Werte, die beim Ansichtswechsel entfallen |
| Absichten | Abfrage, Datensatzaktionen, Schreiben in einer Zelle, Umordnen von Datensätzen, Sammelaktionen für Auswahl oder Filter, persönliche und gemeinsame Einstellungen, Vorlagen, Erstellen |
| Fähigkeiten | Gespeicherte Ansichten, gemeinsame Spalteneinstellungen, Sammelaktionen für Filter, Datensatzaktionen, Erstellen, persönliche Spalteneinstellungen, Schreiben in Zellen und Umordnen von Zeilen. Die Anwendung meldet, was sie anbietet |
| Einstellungen | Ebenen `package`, `shared` und `personal`. Jeder Schreibvorgang verwendet die Revision der Ebene. Beim Zurücksetzen wird ein leeres Layout `{}` unter dieser Revision geschrieben |
| Spaltenverzeichnis | Sichtbarkeit, Reihenfolge, Breite, Mindestbreite, Priorität bei Platzmangel und Fixierung |

Berechtigungen kommen mit den Daten. Jeder Datensatz führt die Aktionen auf, die die Anwendung für ihn erlaubt. Nur diese bietet die Ansicht an. Siehe [Port 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) und die zugehörige [Testsammlung](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json). Ältere Versionen sind daneben veröffentlicht. Eine Anwendung meldet Unterstützung einer Version, sobald sie alle zugehörigen Prüfungen bestanden hat. Die Schnittstellenregeln stehen im [Standard zum Host-Port](/de/guide/standards/map/#host-port-simai-composite-host-port).

### Abfragen und Ereignisse im Seitencode

`changeQuery(patch, reason)` verbindet `patch` mit der aktuellen Abfrage und fordert die Liste an. `patch` enthält die `query`-Felder `search`, `filters`, `sort`, `page` und `per_page`. `reason` erreicht den Host in `payload.reason` und lautet standardmäßig `query-change`. Nur `page-change`, `page-size-change` und `show-more` behalten `page` bei. Andere Gründe setzen die Seite auf 1. `search` und `filter` markieren eine Benutzeraktion, deren Abfragefehler sofort angesagt werden. Das Suchfeld zeigt den Suchtext der Abfrage unabhängig von dessen Herkunft. Nach `changeQuery({search: 'Vertrag'})` enthält es „Vertrag“. `refresh(reason)` wiederholt die aktuelle Abfrage.

| Ereignis | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state` ist `loading`, `populated`, `empty` oder `error`. `message` ist der Screenreader-Text zu Ladevorgang, Fehler oder Hostmeldung |
| `sf-data-view-answer` | Hostantwort zu einer Absicht: `{intent, answer, reason, message, data, sequence, effects, instance_id}`. In der Antwort fehlende Felder sind hier ebenfalls nicht enthalten |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. Die Ansicht antwortet mit `resetColumnSettings()` |

### Beispiel: Verbindung mit der Anwendung

Das Beispiel bindet `<sf-view>` über den Host-Port an die Anwendung. Hier besteht diese aus wenigen JavaScript-Zeilen mit Testdatensätzen und einer verzögerten Antwort. In einer produktiven Seite sendet `raise()` dieselben Absichten an den Server und gibt seine Antwort im gleichen Umschlag zurück. Über der Tabelle lässt sich das Antwortszenario wechseln: Daten, Zugriff verweigert oder Serverfehler. Bei verweigertem Zugriff entfernt die Ansicht Zeilen, Seitennavigation und Werkzeugleiste, zeigt „Kein Zugriff“ und gibt `message` als Meldung aus. Bei einem Fehler erscheint der Fehlerzustand mit „Erneut versuchen“.

:::example {id="smart-components/table/application" label="Datenansicht mit Anwendungsadapter"}
:::

Der Adapter im Beispiel:

- meldet Portversion `1.12.0` sowie `row-actions` und `personal-column-settings`. Ohne die jeweilige Fähigkeit erreichen Absichten die Anwendung nicht und die zugehörige Oberfläche bleibt verborgen.
- antwortet bei nicht unterstützten Absichten mit `unavailable` und `capability-not-provided`. Abfrageantworten tragen auch bei Ablehnung und Fehler die `sequence` der Anfrage.
- antwortet auf `query.change` mit `applied` und `data`: Spalten, Datensätze der Seite, `total`, Abfrage-Echo, Aktionskatalog `row_actions` und Spalteneinstellungen mit persönlicher Ebene.
- legt Werte direkt unter die Spaltenschlüssel: `{id, revision, actions, name, owner, status, updated_at}`.
- gibt auf `record.mutate` nur die geänderten Datensätze zurück. Die Ansicht zeichnet genau diese Zeilen neu.
- prüft bei `settings.save_personal` die `base_revision` gegen die Revision der persönlichen Ebene und antwortet bei Abweichung mit `conflict`.
- formatiert Datumswerte über `formatFieldValue(field, value)` am selben Objekt (siehe [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/)). Ohne diese Methode bleibt der Rohwert `2026-10-01T09:00:00Z` in der Zelle.

Felder des Datensatzes und des Abfrage-Echos:

| Feld | Inhalt |
|:---|:---|
| `id`, `revision` | Kennung und Revision des Datensatzes. Bei `record.mutate` wird die Revision in `revisions` gesendet |
| `actions` | Aktionen, die die Anwendung für diesen Datensatz erlaubt |
| `<Spaltenschlüssel>` | Zellwert. Den Typ legt `property_type` an der Spalte fest |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | aus der Anfrage angewandte Werte |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | gewählter Filter, angewandter Filter und abgelehnte Felder |

### Zeilen umordnen und in Zellen schreiben

Port 1.11.0 ergänzt beide Fähigkeiten als abwärtskompatibles Minor-Release. Ein Host mit 1.10.0 funktioniert weiter, ohne dass die Ansicht die beiden Funktionen anbietet. Ein Host mit 1.11.0 erhält sie, wenn er sie in `capabilities` meldet.

**Schreiben in Zellen (`inline-edit`).** Der Datensatz kann in `editable` die Schlüssel der Felder nennen, die dieser Benutzer ändern darf. Die Ansicht setzt `inline-edit` an der Tabelle und zeigt bei booleschen Zellen Kontrollkästchen. Eine Änderung sendet `record.set`:

| Feld | Inhalt |
|:---|:---|
| `id` | Datensatzkennung |
| `key` | Feldschlüssel |
| `value` | neuer boolescher Wert |
| `revision` | Datensatzrevision |
| `confirm` | Bestätigungsdigest, falls vom Host angefordert |

Der Host liest den gespeicherten Wert erneut und vergleicht die Revision. Eine Antwort `applied` kann in `data.records` den aktuellen Datensatz enthalten. Dann zeichnet die Ansicht nur dessen Zeile neu. Fehlt er, fragt sie die Liste neu ab. Eine Änderung mit Auswirkungen auf andere Datensätze, etwa wenn ein Feld erforderlich wird, kann der Host zunächst mit `confirm_required` und `data.confirm` ablehnen. Die Ansicht fragt den Benutzer und wiederholt die Absicht mit `confirm`. Bei `conflict`, `refused` oder `unavailable` behält die Zelle den gespeicherten Wert.

**Zeilen umordnen (`row-reorder`).** Das gilt nur für flache Listen. Im Baum verschiebt `node.move` die Knoten. Die Ansicht setzt `row-reorder` an der Tabelle, zeigt sofort die neue Reihenfolge und sendet `record.reorder`:

| Feld | Inhalt |
|:---|:---|
| `record_ids` | gezogene Datensätze in Ziehreihenfolge, mindestens einer, ohne Duplikate |
| `before` | nachfolgender Datensatz oder `null` für das Ende |
| `revision` | Revision des ersten verschobenen Datensatzes |
| `confirm` | Bestätigungsdigest, falls vom Host angefordert |

`applied` kann die verschobenen Datensätze in `data.records` mitgeben. Sonst wird die Liste neu abgefragt. Bei jeder anderen Antwort, etwa `conflict` mit der aktuellen Revision, stellt die Ansicht die vorherige Reihenfolge wieder her.

Port 1.12.0 enthält 44 Testfälle. Drei prüfen das Schreiben in eine Zelle mit Rückgabe eines Datensatzes, das Schreiben mit Bestätigung und das Umordnen mit veralteter Revision. `query-answer-names-its-sequence` prüft, dass die Abfrageantwort ihre `sequence` angibt.

### Serverseitige Prüfung

Prüfen Sie Kennung, Aktion, Sortierung, Filter und Grenzwerte erneut auf dem Server. Dass die Komponente die Werte gesendet hat, macht sie nicht vertrauenswürdig.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Barrierefreiheit

- Die Tabelle ist eine benannte Region (`role="region"`). Geben Sie in `aria-label` den Namen der Sammlung an. `<sf-view>` benötigt einen eigenen Namen.
- Alle reinen Symbolschaltflächen und Menüs haben zugängliche Namen. `Escape` schließt Menüs, Filter und Einstellungsfenster und führt den Fokus zur auslösenden Schaltfläche zurück.
- Mit `ArrowLeft` und `ArrowRight` ändern Sie die Spaltenbreite auf der dafür vorgesehenen Schaltfläche. Der Fokus bleibt auf ihr.
- Für die Baumtabelle gilt die Rolle `treegrid`. Zeilen melden Ebene, Position unter Geschwistern und den Aufklappzustand. `ArrowRight` auf der Zeile klappt einen geschlossenen Knoten auf, `ArrowLeft` einen offenen zu. Die Knotenschaltfläche benennt die Aktion „Aufklappen“ oder „Zuklappen“.
- Die kompakte Liste trägt den Namen der Tabelle. Die Symbolschaltflächen ihrer Werkzeugleiste haben zugängliche Namen. Die Filterschaltfläche nennt auch die Zahl aktiver Bedingungen.
- Beim Aktualisieren der Daten bleibt der Fokus unverändert. Laden wird als Status angesagt, ein Fehler als dringende Meldung.
- Stellen Sie für schmale Bildschirme Sichtbarkeit und Priorität der Spalten ein. Text und interaktive Ziele behalten dabei ihre Größe.

## API-Referenz

Dieser Abschnitt stammt aus den Manifesten des Pakets `view` im Release `view-576ff3348e33` auf Basis des Framework-Releases `ui-da57c86bfa12`. Er wird mit dem Release aktualisiert. Korrigieren Sie die Beschreibung im Manifest.

Zu jedem Attribut gehört eine gleichnamige Elementeigenschaft in camelCase. `search-placeholder` wird zu `searchPlaceholder`. Die Eigenschaft für `template` heißt `templateName`.

### `<sf-view>`

| | |
|:---|:---|
| Tag | `<sf-view>` |
| Zweck | Vom Element verwaltete Datenansicht mit Werkzeugleiste, Inhalt und Seitennavigation um einen separaten Datenport. |
| Vertrag | `smart.view`, Version `1.41.1` |
| Lieferung | Paket `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell, die API kann sich zwischen Releases ändern |
| [Bereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Vor dem Laden des Codes | Der Server schreibt `data-sf-skeleton="rows"` und zeigt bis zum Eintreffen der Daten das eigene Ladegerüst ([Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes)) |

#### Attribute

- `template` — `string`, standardmäßig `default`. Name der Rendervorlage. `default` bezeichnet die integrierte Vorlage.
- `root-class` — `string`, standardmäßig leer. Eigene CSS-Klassen für das gerenderte Element.
- `root-style` — `string`, standardmäßig leer. Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`.
- `chrome` — `string`, standardmäßig `toolbar pagination select settings`. Durch Leerzeichen getrennte Oberflächenteile. `toolbar` und `pagination` gehören zum Element selbst. `select` und `settings` sind die beiden Funktionsspalten der Tabelle: Die Kontrollkästchen speisen die Sammelaktionsleiste, das Zahnrad führt zu den Spalteneinstellungen. Eine eingebettete Liste braucht diese Teile normalerweise nicht. Ein leerer Wert blendet alle genannten Teile aus, etwa für Listen innerhalb eines Abschnitts mit eigenem Titel. Die explizite Liste erlaubt es, für eine eingebettete Liste nur die Auswahl anzufordern. `status` bleibt aktiv, damit Ladefehler nicht wie eine leere Liste aussehen. Ab `sf-view` 1.32.0 hat `toolbar` die Unterteile `search`, `filter` (mit Lesezeichen und Feldern) und `look` („Darstellung“ und daneben „Spalten“ in der Tabelle); `pagination` hat `page-size` („10 pro Seite ▾“). Wenn keiner der Unterteile genannt ist, erscheinen aus Kompatibilitätsgründen alle. Sobald einer genannt wird, erscheinen nur die genannten. `chrome="toolbar search pagination"` zeigt eine Suche im Kopf und keine Größenauswahl unten. Dieselbe Liste lässt sich als `head.chrome` (nur die Teile) oder per `view.chrome = [...]` oder `view.setChrome([...])` setzen. „Filter“ verschwindet automatisch, wenn der Host keine Filterfelder beschreibt.
- `head` — `string`, standardmäßig leer, Werte: leer, `list`. Kopf der Liste. Der leere Wert verwendet die eigene Tabellenwerkzeugleiste. `list` verwendet einen Listenkopf mit Titelzeile (Listenname, Ansichtsmenü, Darstellungsart über `sf-segmented`, „Spalten“ für die Tabelle und „Darstellung“, Listenmenü „⋯“ gemäß `describe().permissions`) und Werkzeugzeile („Filter“ mit Lesezeichen, Filterfelder, „Leeren“, Suche bis 20rem und „Erstellen“ mit Menü). Auf dem Telefon erscheint die Darstellungsart in einem Symbolmenü. Die Werkzeugzeile enthält „Filter“, Suche und „+“. Filterfelder stehen in einer horizontal scrollbar angeordneten Zeile, Dialoge öffnen sich unten als Panel. Der Kopf erscheint, wenn `chrome` den Teil `toolbar` enthält. Dann zeichnet die Tabelle ihre eigene Leiste und das Zahnrad im Kopf nicht. Das Zeilenmenü bleibt.
- `heading` — `string`, standardmäßig leer. Listenname in der Titelzeile bei `head="list"`. Ohne Wert verwendet die Ansicht ihre `aria-label`.
- `row-cap` — `integer`, standardmäßig `0`, Werte: ab 0. Maximale Zeilenzahl in einer eingebetteten Liste. Bei ausgeblendeten Zeilen erscheint „Alle anzeigen“ unter der Liste. Null bedeutet unbegrenzt wie in einer Liste auf eigener Seite. Unabhängig von der anwendungsseitigen Seitengröße `page-size` steuert die Grenze, wie viele Zeilen aus der vorhandenen Seite das Element anzeigt.
- `expected-columns` — `integer`, standardmäßig `4`, Werte: ab 1. Anzahl der Spalten im Ladegerüst vor der ersten Antwort. Sie steuert nur die Form des Gerüsts. Die Antwort liefert ihre eigenen Spalten. Die Seite oder der Server kennt die Anzahl. Mit der passenden Zahl verschiebt sich die Liste beim Eintreffen der Daten nicht.
- `list-shape` — `string`, standardmäßig leer. Hinweis des Hosts zur Datensatzform in der kompakten Liste auf dem Telefon. Die Zahl der Zeilen je Teil, beginnend beim Titel, wird durch Leerzeichen oder Kommas getrennt. „1 1 2 1“ bedeutet einen einzeiligen Titel und drei Felder; der dritte Teil hat zwei Zeilen. Das Ladegerüst übernimmt die Form, damit die Liste beim Laden nicht springt. Ohne Hinweis erscheinen der Titel und jedes der `list-fields` in einer eigenen Zeile, wie bei satzlangen Werten. Kurze Werte stehen zu zweit oder dritt nebeneinander. Bei kurzen Feldern wie Status, Betrag und Ort kann die Liste daher kürzer sein: Ein Titel und drei kurze Felder auf zwei Zeilen entsprechen etwa „1 1 1“, 85 px bei 390 statt 109 px ohne Hinweis. Zulässig sind bis zu 12 Teile mit jeweils 1–8 Zeilen. `resource` steht für eine Ressourcenzeile mit Titel und einer Zeile darunter. Andere Eingaben gelten als fehlender Hinweis. Die Ansicht liest den Wert zuerst am eigenen Element, sonst an ihrer `sf-view-table`.
- `port-owner` — `string`, standardmäßig leer. Zusammengesetzte Komponente, in der diese Liste eingebettet ist. Der Wert geht an den Anwendungsport, damit er den Austausch zuordnen kann. Er identifiziert die zusammengesetzte Komponente, sodass ein anderer Einbauort der Liste keinen neuen Wert erfordert.
- `port-record` — `string`, standardmäßig leer. Datensatz, den die einbettende zusammengesetzte Komponente zeigt. Wird mit der Portanfrage übergeben.
- `port-group` — `string`, standardmäßig leer. Gruppe innerhalb der zusammengesetzten Komponente, die diese Liste repräsentiert. Wird mit der Portanfrage übergeben.
- `size` — `string`, standardmäßig `1`, Werte: `1/2`, `1`. Größe der Schaltflächen und Felder sowie der Tabelle, Seitennavigation und Auswahlleiste: `1` oder das kompakte `1/2` für die Verwaltung.
- `layout` — `string`, standardmäßig `auto`, Werte: `auto`, `table`, `list`, `board`, `cards`, `calendar`. Datensatzdarstellung: `auto` zeigt bei ausreichendem Platz eine Tabelle und unter `list-below` eine Liste, `table` eine Tabelle und `list` eine Liste. Die drei Werte werden an die Tabelle weitergegeben. `board` zeigt Spalten von `sf-view-board` (`kanban` wird als `board` gelesen), `cards` das Raster von `sf-view-cards`, `calendar` Monat, Woche, Tag oder Liste von `sf-view-calendar`. Ein vom Host an der Tabelle gesetztes `layout` bleibt erhalten. Eine eingebettete Ansicht ohne Werkzeugleiste und ohne dieses Attribut bleibt eine Tabelle.
- `layout-switch` — `boolean`, standardmäßig `false`. Schalter zwischen Liste und Tabelle in der Werkzeugleiste (`layout-switch` an `sf-view-table`). Die Wahl wird unter `preferences-key` und in der gespeicherten Ansicht (`settings.layout`) abgelegt. Die gespeicherte Ansicht stellt sie beim Öffnen wieder her. Unter `list-below` erscheint nur die Liste ohne Schalter. Ansichten ohne Werkzeugleiste haben keinen Schalter.
- `list-below` — `number`, standardmäßig `600`. Breite des Tabellencontainers in Pixeln, unter der `auto` eine Liste zeichnet (`list-below` an `sf-view-table`). Wird weitergegeben, sofern gesetzt.
- `quick-actions` — `string`, standardmäßig leer. Kennungen von höchstens drei Zeilenaktionen, die in der Liste als Symbolschaltflächen erscheinen (`quick-actions` an `sf-view-table`). Andere bleiben im Mehr-Menü. Die Kennungen kommen aus den Zeilenaktionen der Anwendung, die Symbole aus `row_actions`.
- `row-open` — `string`, standardmäßig `title`, Werte: `title`, `row`. Bei `row` öffnet auch ein Klick in die Zeile außerhalb ihrer Bedienelemente den Datensatz über `record.open`, wie beim Titellink (`row-open` an `sf-view-table`).
- `column-search-placeholder` — `string`, standardmäßig leer. Wird als `column-search-placeholder` an die von der Ansicht gerenderte Tabelle weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `column-search-empty-text` — `string`, standardmäßig leer. Wird als `column-search-empty-text` an die von der Ansicht gerenderte Tabelle weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `column-move-label` — `string`, standardmäßig leer. Wird als `column-move-label` an die von der Ansicht gerenderte Tabelle weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `filter-apply-text` — `string`, standardmäßig leer. Wird als `filter-apply-text` an die von der Ansicht gerenderte Tabelle weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `show-more-text` — `string`, standardmäßig leer. Wird als `show-more-text` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `selected-label` — `string`, standardmäßig leer. Wird als `selected-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `total-label` — `string`, standardmäßig leer. Wird als `total-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `pages-label` — `string`, standardmäßig leer. Wird als `pages-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `first-label` — `string`, standardmäßig leer. Wird als `first-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `previous-label` — `string`, standardmäßig leer. Wird als `previous-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `page-label` — `string`, standardmäßig leer. Wird als `page-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `next-label` — `string`, standardmäßig leer. Wird als `next-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `last-label` — `string`, standardmäßig leer. Wird als `last-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `page-field-label` — `string`, standardmäßig leer. Wird als `page-field-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `action-choose-label` — `string`, standardmäßig leer. Wird als `action-choose-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `actions-label` — `string`, standardmäßig leer. Wird als `actions-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `actions-region-label` — `string`, standardmäßig leer. Wird als `actions-region-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `clear-selection-label` — `string`, standardmäßig leer. Wird als `clear-selection-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `page-size-label` — `string`, standardmäßig leer. Wird als `page-size-label` an die von der Ansicht gerenderte Seitennavigation weitergegeben. Ohne Angabe gilt deren integrierter Text in der Seitensprache.
- `pagination-aria-label` — `string`, standardmäßig leer. Wird als `aria-label` an die Seitennavigation übergeben. Die eigene `aria-label` benennt weiterhin die Datenansicht selbst.
- `paging` — `string`, standardmäßig `both`, Werte: `pages`, `more`, `both`, `endless`. Nachladen der Tabellenzeilen: `pages` zeigt nur die Seitennummern, `more` eine Schaltfläche „Mehr anzeigen“ in voller Breite unter der letzten Zeile. `both` (Standard) zeigt die Schaltfläche, darunter die Seitennummern und daneben etwa „1–20 von 48“. `endless` lädt beim Erreichen des Listenendes die nächste Seite und wird für Tabellen nicht empfohlen. Die Benutzerwahl unter „Darstellung“ wird pro Ansicht gespeichert. Deren `layouts.table.paging` hat Vorrang vor diesem Attribut.
- `preferences-key` — `string`, standardmäßig leer. Schlüssel der persönlichen Ansicht in SF.Preferences (`sf-table/<key>`): Tabellenlayout, Sortierung und Seitengröße. Die Werte gelten vor dem ersten Rendern und der ersten Anfrage. Der Schlüssel ist gewöhnlich die Sammlung.
- `accept-files` — `boolean`, standardmäßig `false`. Die Anwendung lädt Dateien hoch, die vom Rechner auf die Ansicht gezogen werden. Über der Ansicht erscheint der Ablagebereich. `sf-data-view-files-drop {files}` meldet das Loslassen.
- `collection` — `string`, standardmäßig leer. Kennung der Anwendungssammlung. Aus ihr wird der Standardschlüssel der Ansichtsvoreinstellungen abgeleitet (`component.json settings.collection`).
- `current` — `string`, standardmäßig leer. Kennung des auf der Seite geöffneten Datensatzes. Die Zeile erhält `aria-current`. Das Schreiben des Werts sendet kein Ereignis (`component.json settings.current`).
- `record-card` — `string`, standardmäßig leer. `id` des Panels `sf-view-properties` auf der Seite. Es öffnet den aus Liste oder Board gewählten Datensatz neben der Liste. Die Navigation folgt der Ansichtsreihenfolge (`recordBeside`), beim Schließen geht der Fokus zurück. Bei leerem Wert übernimmt der Host wie bisher `record.open`.
- `aria-label` — `string`, standardmäßig `Datenansicht`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Eigenschaften im Layoutdokument

Ein Knoten des Typs `smart.view` im [Layoutdokument](/de/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) akzeptiert:

- Eigenschaften: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Die Eigenschaften verwenden dieselben Werte und Typen wie die gleichnamigen Attribute. Schreiben Sie Zeichenfolgen als solche, zum Beispiel `"size": "1"`. Die Zahl `1` wird mit `schema_enum` oder `schema_type` abgelehnt. Boolesche Werte sind `true` oder `false`.

#### Methoden

- `refresh(args?: object|string)` — Rückgabe: `object`. Fragt das aktuelle Ergebnis mit neuer Sequenznummer ab.
- `changeQuery(args: object)` — Rückgabe: `object`. Ändert Suche, Filter, Sortierung oder den dargestellten Ausschnitt.
- `openView(args: object|string)` — Rückgabe: `object`. Öffnet eine gespeicherte Ansicht.
- `saveView(args: object)` — Rückgabe: `object`. Speichert eine persönliche oder gemeinsame Ansicht über `view.save` oder `view.save_shared` mit Port 1.1.0 oder höher. Löst `TypeError` aus, wenn `key` oder `label` fehlen oder eine andere Ebene angegeben ist.
- `deleteView(args: object|string)` — Rückgabe: `object`. Löscht eine gespeicherte Ansicht.
- `applyUnderFilter(args: object)` — Rückgabe: `object`. Führt eine bestätigte Aktion für alle Treffer des aktuellen Filters aus (`bulk.apply_under_filter`). Löst `TypeError` aus, wenn `confirmedTotal` von der aktuellen Gesamtzahl abweicht.
- `resetColumnSettings()` — Rückgabe: `object`. Setzt die persönliche Spaltenanordnung zurück. Der Port schreibt eine leere persönliche Ebene gegen deren Revision, statt sie zu löschen. Die Anwendung liefert die Vorgaben.
- `clearSelection()` — Rückgabe: `object`. Führt `clear-selection` aus.
- `notify(args: object)` — Rückgabe: `object`. Zeigt eine Meldung über der Karte oder entfernt sie bei leerem Text. Ablehnung, Konflikt und Nichtverfügbarkeit zeigen die Meldung selbst an.
- `applyProjection(data: object)` — Rückgabe: `null`. Zeigt die Anwendungsantwort in allen drei Slots an.
- `saveColumnSettings(columnSettings: object, options?: object)` — Rückgabe: `object`. Schreibt die persönliche oder gemeinsame Ebene gegen ihre Revision über `settings.save_personal` oder `settings.save_shared`. Die Basisrevision ist die übergebene Revision, sonst die Revision der Ebene, sonst die Revision des Portziels. Nach einem Konflikt liest die Ansicht `current_revision` und die Spalten der Ebene neben `answer`, wie in `simai.dataview-port` 1.12.0 vorgeschrieben. Sie liest auch `data.current_revision` und `data.column_settings`. Ohne Revisionsangabe fordert sie die Liste neu an.
- `setHostPort(host: object)` — Rückgabe: `object`. Bindet einen bestimmten Anwendungsadapter.
- `updateRecord(id: string|integer, patch?: object)` — Rückgabe: `boolean`. Aktualisiert einen Datensatz direkt. Die Zeile wird überschrieben, ohne eine Abfrage auszulösen. Ein Datensatz aus einer Antwort, die nur Datensätze enthält, nimmt automatisch diesen Weg.
- `expandNode(id: string|integer)` — Rückgabe: `object`. Öffnet einen Knoten, für den die Anwendung Kinder meldet. Verwendet vorhandene Daten oder fragt sie über `tree.expand` ab.
- `collapseNode(id: string|integer)` — Rückgabe: `null`. Schließt einen geöffneten Knoten lokal ohne Anwendungsanfrage.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` — Rückgabe: `object`. Fordert eine weitere Seite einer Ebene an: Wurzeln über die Abfrage, Kinder über `tree.expand` mit dem Cursor des Knotens.
- `openMoveDialog(record: object)` — Rückgabe: `object`. Fragt über `node.targets` nach zulässigen Zielen, bietet nur diese an und verschiebt den Datensatz per `node.move`.

#### Ereignisse

Alle Ereignisse erreichen das Element und steigen zu seinen Vorfahren auf. Die Bedeutung der Verben steht unter [Benennung und gemeinsamer Wortschatz](/de/guide/smart-components/names/). Die gemeinsamen Ereignisse des Basiselements finden Sie unter [Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-open` — `detail`: `{ id: any }`. Die Zeilenaktion „Anzeigen“ fordert das Öffnen an (`{id}`). Die Anfrage ist abbrechbar. Ohne Abbruch folgt `record.open` der Anwendung.
- `sf-view-deleted` — `detail`: `{ ids: array }`. Meldet ein ausgeführtes Löschen mit `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. Folgt jeder Portantwort, die die Ansicht verarbeitet, einschließlich lokaler Antworten bei fehlendem Port, nicht gemeldeter Fähigkeit oder fehlender Berechtigung. Die Seite kann sie beobachten, ohne den Port zu umschließen. Das Antwortobjekt der Anwendung wird samt Zusatzfeldern unverändert weitergegeben.
- `sf-view-state` — `detail`: `{ state: string, message: string, instance_id: string }`. Meldet jeden Wechsel zwischen `loading`, `populated`, `empty` und `error` mit dem Text der Live-Region. Die Seite kann ihn an anderer Stelle anzeigen.
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`. Angekündigte Baumabsichten des Ports (`{intent, payload}`). Der bisherige Name `sf-table-tree-intent` wird einmal bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-files-drop` — `detail`: `{ files: array }`. Dateien vom Rechner wurden auf einer Ansicht mit `accept-files` abgelegt. Die Anwendung lädt sie hoch. Die Ansicht überträgt keine Dateien über den Port.
- `sf-pagination-count` — `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. Die Seitennavigation sendet das Ereignis, wenn der Benutzer Gesamtzahl, letzte Seite oder eine Filteraktion anfordert und die Anzahl noch unbekannt ist. Die Ansicht antwortet mit `query.count`. Die Anwendung braucht das Ereignis nicht zu abonnieren.
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. Der Seitencode sendet dieses Ereignis an die Datenansicht, um eine gemeinsame Ansicht zu speichern (Wörterbuch 1.1.5, §9, `save`, `kind: view`, Port 1.1.0 oder höher). Die Ansicht sendet `view.save_shared` mit Schlüssel und Name aus dem Ereignis. Andere Ansichten bleiben unverändert. Die vorherigen Namen `sf-view-saved-view-intent` und `sf-data-view-saved-view-intent` gelten bis 2027-01-01 und werden in `SF.deprecations` vermerkt.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. Die Ansicht hört auf dieses Tabellenereignis für Einzel- oder Sammelaktionen. Sie prüft, ob die Zeile die Aktion erlaubt, und sendet `record.open` (`view`), `record.mutate` (eine Zeile) oder `bulk.apply_selected` mit Revisionen. Verschieben im Baum öffnet die Zielauswahl. Erstellen sendet `view.create_record`.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Die Ansicht hört auf die Änderung von Breite, Reihenfolge, Fixierung oder Sichtbarkeit. Sie speichert sie mit `settings.save_personal` in der persönlichen Ebene. Die Tabelle bietet keine Ebenenauswahl. Eine von der Ansicht gerenderte Tabelle gibt kein `target` an. Der Seitencode schreibt die gemeinsame Ebene über `saveColumnSettings(settings, {shared: true})`.
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`. Die Ansicht hört auf das Wiederherstellen der Standardspalten. Sie ruft `resetColumnSettings` auf und schreibt eine leere persönliche Ebene gegen deren Revision. Die Anwendung liefert die Vorgaben.
- `sf-table-create-intent` — `detail`: `{ item: string|null }`. Die Ansicht hört auf die Erstellen-Schaltfläche und ihr Menü. Sie sendet `view.create_record` mit dem unveränderten `detail`.
- `sf-table-query-intent` — `detail`: `{ reason: any, context: object, sequence: integer }`. Die Ansicht hört auf Änderungen am Eingang des Tabellenkontextports. Sie fragt die Liste mit ihrem eigenen `query.change` ab, ohne die Sequenznummer der Tabelle zu übernehmen.
- `sf-table-template-delete` — `detail`: `{ key: string }`. Die Ansicht hört auf das Löschen einer gespeicherten Vorlage unter „Vorlagen“. Pro Vorlage kommt ein Ereignis. Die Ansicht sendet `view.delete` mit dem Schlüssel.
- `sf-table-template-save` — `detail`: `{ templates: array }`. Die Ansicht hört auf das Speichern von Filtervorlagen (`detail {templates}`). Sie sendet jede Vorlage einzeln über `saveView` (`view.save`) mit `key`, `label`, `revision`, `level`, `roles`, `layout` und `settings`. Einträge ohne `key` werden übersprungen.
- `sf-table-template-select` — `detail`: `{ key: string }`. Die Ansicht hört auf die Wahl einer anderen gespeicherten Vorlage im Tab „Vorlagen“. Sie sendet `view.open` mit dem Schlüssel und stellt die gespeicherten Filterfelder wieder her.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Fordert den Anwendungsport von der Seite an, einmal pro Verbindung und nur solange kein Port vorhanden ist. Diese Konvention gilt für alle Komponenten mit `setHostPort`. Einbettende Komponenten brauchen das Element nicht zu suchen, um seine Methode aufzurufen. Die Seite antwortet sofort oder später mit einem Aufruf von `setHostPort` am Ereignisziel.
- `sf-view-list-open` — `detail`: `{ reason: "row-cap", query: object }`. Der Benutzer hat die vollständige Liste angefordert, die wegen der Zeilengrenze nur teilweise angezeigt wurde. Das Ereignis übergibt die Abfrage an die Anwendung, die die vollständige Liste mit denselben Datensätzen öffnet. Die Komponente generiert keine eigene Adresse.
- `sf-table-cell-set` — `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. Die Ansicht hört auf die Änderung des Kontrollkästchens in einer Zelle. Sie sendet `record.set` an `simai.dataview-port` 1.11.0 (Fähigkeit `inline-edit`) mit `record_id`, `key`, `value` und `revision`. Bei einer anderen Antwort als `applied` setzt sie das Kontrollkästchen zurück.
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`. Die Ansicht hört auf das Umordnen durch Ziehen. Sie zeigt die neue Reihenfolge sofort und sendet `record.reorder` an `simai.dataview-port` 1.11.0 (Fähigkeit `row-reorder`). Ablehnung oder Konflikt stellen die frühere Reihenfolge wieder her.
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. Der Benutzer hat im Listenkopf (`head="list"`) eine andere Darstellung gewählt. Das Ereignis kann abgebrochen werden. Ohne Abbruch schreibt die Ansicht `data-display`, wechselt das Layout (`switchLayout`: Tabelle ↔ Board unter Beibehaltung von Auswahl und Datensatzkarte) und fragt den Host einmal nach dem Layout und per `query.view {id, type}`. Darstellungsarten, die das Paketlayout nicht enthält, sind nicht auswählbar.
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`. Der Benutzer hat im Listenkopf eine Einstellung angefordert, die der Host auf eigenen Seiten anbietet: Berechtigungen oder Export im Menü „⋯“ oder „Feld hinzufügen“ in den Datensatzfeldeinstellungen. Die Ansicht öffnet selbst nichts.

#### Barrierefreiheit

- Rolle: Region (`region`).
- Zugänglicher Name: erforderlich.
- Tasten: Standardtasten der Formularfelder und eingebetteten Komponenten.
- Fokus: Bleibt beim Aktualisieren der Daten unverändert.

#### Minimales Markup

```html
<sf-view aria-label="Datensätze"><sf-view-table slot="content" aria-label="Datensätze"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Quelle

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| Tag | `<sf-view-table>` |
| Zweck | Vollständige Ansicht einer serverseitigen Sammlung mit Suche, Filtern, Tabelleneinstellungen, Zeilen- und Sammelaktionen sowie Seitennavigation. |
| Vertrag | `smart.view-table`, Version `1.40.1` |
| Lieferung | Paket `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell, die API kann sich zwischen Releases ändern |
| [Bereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Vor dem Laden des Codes | Der Server schreibt `data-sf-skeleton="rows"` und zeigt bis zum Eintreffen der Daten das eigene Ladegerüst ([Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes)) |

#### Attribute

- `template` — `string`, standardmäßig `default`, Werte: `default`. Name der Rendervorlage. `default` bezeichnet die integrierte Vorlage.
- `root-class` — `string`, standardmäßig leer. Eigene CSS-Klassen für das gerenderte Element.
- `root-style` — `string`, standardmäßig leer. Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`.
- `selectable` — `boolean`, standardmäßig `true`.
- `settings` — `boolean`, standardmäßig `true`.
- `actions` — `boolean`, standardmäßig `true`.
- `row-actions` — `boolean`, standardmäßig `true`.
- `creatable` — `boolean`, standardmäßig `true`. „Erstellen“ und das Menü der Erstellungsarten innerhalb von `actions`. Die Datenansicht schaltet dies bei einem Host auf Port 1.10.0 ohne `create-record` aus. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `filter-templates` — `boolean`, standardmäßig `true`. Schaltfläche zum Speichern des Filters als Vorlage. Die Datenansicht schaltet sie aus, wenn der Host keine gespeicherten Ansichten verwaltet. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `settings-menu` — `boolean`, standardmäßig `true`. Zahnrad im Kopf der Einstellungsspalte, das die Spalteneinstellungen öffnet. Ohne Zahnrad bleibt das Zeilenmenü in der Spalte bestehen. Die Datenansicht schaltet es bei Port 1.10.0 ohne `personal-column-settings` aus.
- `pagin` — `boolean`, standardmäßig `false`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `filter-text` — `string`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `clear-text` — `string`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `search-placeholder` — `string`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `create-text` — `string`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `pagination-total` — `integer`, standardmäßig `10`, Werte: ab 0. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `pagination-page-size` — `integer`, standardmäßig `10`, Werte: ab 1 bis 100. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `page-sizes` — `string`, standardmäßig `10,20,30,40`. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `context-menu-columns` — `integer`, standardmäßig `1`, Werte: ab 1 bis 4. Anzahl der Spalten für die Einträge des Einstellungsmenüs. Vorgabe ist eine Spalte, bis die Anwendung mehr anfordert. Zuvor wurde der Eingang direkt gelesen, sodass weder der deklarierte Standard noch der übergebene Wert das Menü erreichte.
- `remember-widths` — `boolean`, standardmäßig `false`. Speichert die Spaltenbreiten als persönliche Ansicht in SF.Preferences unter `preferences-key` oder `table-settings-key`, wenn die Anwendung keine Tabelleneinstellungen verwaltet. Ein Doppelklick auf die Spaltengrenze verwirft die gespeicherte Breite.
- `table-settings-key` — `string`, standardmäßig leer, Werte: mindestens ein Zeichen. Schlüssel der gespeicherten Tabelleneinstellungen. Ein leerer Wert verwendet die Element- oder ersatzweise die Instanzkennung. So speichert jede Tabelle ihre eigenen Einstellungen. Ein fester Standardwert würde die Einstellungen aller Tabellen unter demselben Schlüssel überschreiben.
- `data-state` — `string`, standardmäßig `auto`, Werte: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`, standardmäßig leer.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` — `boolean`, standardmäßig `true`. Zeigt die integrierte Werkzeugleiste. Eine zusammengesetzte Komponente kann einen eigenen Slot dafür anbieten. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `stripes` — `boolean`, standardmäßig `false`. Abwechselnde Zeilenhintergründe für breite, nur lesbare Berichtstabellen. Der Autor entscheidet darüber. Die persönliche Ansicht bietet diese Wahl nicht mehr an. Zeilenlinien und die Markierungen für Zeigerposition und Auswahl steuert die Tabelle selbst.
- `pin-column-label` — `string`. Name und Hinweistext der Schaltfläche zum Fixieren einer Spalte.
- `unpin-column-label` — `string`. Name und Hinweistext der Schaltfläche zum Lösen einer Spalte.
- `column-move-label` — `string`. Zugänglicher Name des Griffs zum Verschieben einer Spalte in der Einstellungsliste. Die Spaltenbeschriftung wird angehängt.
- `column-search-placeholder` — `string`. Platzhalter und zugänglicher Name des Suchfelds über der Liste der Spalteneinstellungen.
- `column-search-empty-text` — `string`. Ersetzt die Liste der Spalteneinstellungen, wenn die Suche kein Feld gefunden hat.
- `vertical-scroll` — `string`, standardmäßig `self`, Werte: `self`, `page`. Steuert, ob die Tabelle intern oder die ganze Seite scrollt. Das Attribut ist eine Zeichenfolge mit einem der beiden Werte.
- `filter-apply-text` — `string`. Beschriftung der Schaltfläche zum Anwenden im Filterdialog. Bei vorhandenen Änderungen wird die Anzahl der von der Anwendung betroffenen Bedingungen ergänzt. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `layout` — `string`, standardmäßig `auto`, Werte: `auto`, `table`, `list`. Darstellung als Tabelle, kompakte Datensatzliste oder `auto` (Standard seit 1.19.0). Bei `auto` bleibt die Tabelle oberhalb der in Pixeln angegebenen Containerbreite `list-below` sichtbar, darunter die Liste. `table` behält die Tabelle bei jeder Breite bei. In einem schmalen Rahmen scrollt sie horizontal, wobei die erste Spalte feststeht. Mit `layout-switch` hat die Benutzerwahl Vorrang.
- `layout-switch` — `boolean`, standardmäßig `false`. Umschalter „Liste/Tabelle“ (`sf-segmented` mit zwei Symbolen) vor „Erstellen“ in der Werkzeugleiste. Die Wahl wird mit den Tabelleneinstellungen (`preferences-key`, `table-settings-key` oder `remember-widths`, sonst seitenbezogen) und den Einstellungen der gespeicherten Ansicht abgelegt. Dann wird `layout="table"` als `auto` gelesen. Unter `list-below` gibt es nur die Liste und keinen Umschalter. Bisherige Tabelleneinstellung mit Übergangsfrist. Zuständig sind die Container `sf-view`, `sf-pagination` und `sf-bulk-actions`. Bis 2027-01-01 gilt das bisherige Verhalten. Eine eigenständige Tabelle vermerkt die Verwendung einmal in `SF.deprecations`.
- `list-below` — `number`, standardmäßig `600`. Containerbreite in Pixeln, unter der `auto` die kompakte Liste anzeigt.
- `list-fields` — `number`, standardmäßig `3`. Anzahl der Felder unter dem Titel in der kompakten Liste. Die Spaltenpriorität bestimmt die Auswahl.
- `quick-actions` — `string`, standardmäßig leer. Kommagetrennte Kennungen von bis zu drei Zeilenaktionen, die als sichtbare Symbolschaltflächen in der Liste stehen. Die übrigen bleiben im Zeilenmenü, das dort „Mehr“ (`more_horiz`) statt des Menüsymbols öffnet. Unter 37.5rem wandern auch die Schnellaktionen in das Menü. Eine Aktion ohne Symbol erscheint als Textschaltfläche.
- `row-open` — `string`, standardmäßig `title`, Werte: `title`, `row`. Bei `title` öffnet der Titellink den Datensatz, ebenso Doppelklick oder `Enter`. Bei `row` öffnet ein Klick innerhalb der Zeile außerhalb ihrer Bedienelemente den Datensatz mit derselben Absicht (`sf-view-table-apply view`), sowohl in der Tabelle als auch in der Liste.
- `size` — `string`, standardmäßig `1`, Werte: `1/2`, `1`. Größe der Schaltflächen und Tabellenzeilen: `1` oder das kompakte `1/2` mit 32 px hohen Schaltflächen und Textgröße 14/20. `size="1"` an einem Element in der Tabelle übernimmt die Tabellengröße.
- `preferences-key` — `string`, standardmäßig leer. Schlüssel des persönlichen Tabellenlayouts (Reihenfolge, Sichtbarkeit, Fixierung und Breiten) in SF.Preferences (`sf-table/<key>`). Die Datenansicht übergibt ihren eigenen. Ohne ihn gilt `table-settings-key`. Ohne beide Schlüssel wird nichts gespeichert.
- `row-actions-visible` — `string`, standardmäßig `hover`, Werte: `hover`, `always`. `hover` zeigt Zeilenaktionen unter dem Zeiger, bei Fokus oder in der aktuellen Zeile. `always` zeigt die Aktionen in allen Zeilen.
- `drag-rows` — `boolean`, standardmäßig `false`. Datensätze lassen sich als `application/x-sf-records+json` aus der Liste ziehen: entweder der Datensatz der Zeile allein oder alle ausgewählten Datensätze, wenn die Zeile zur Auswahl gehört.
- `row-reorder` — `boolean`, standardmäßig `false`. Zeilen werden durch Ziehen innerhalb der Liste umgeordnet. Das Loslassen sendet `sf-table-rows-reorder {ids, before, order}`. Die Datenansicht setzt das Attribut, wenn die Anwendung `row-reorder` anbietet.
- `inline-edit` — `boolean`, standardmäßig `false`. Erlaubt das Bearbeiten einer Zelle. Ein boolesches Feld aus `editable` erscheint als Kontrollkästchen. Kurze Felder, etwa Auswahl, Person mit Optionen, Datum, Zahl oder Geldbetrag, öffnen sich per Doppelklick oder F2 als Optionsmenü oder kleines Fenster mit passendem Feld sowie „Speichern“ und „Abbrechen“. Beide senden `sf-view-table-cell-set {id, key, value, revision}`, bis zur Hostantwort wartet die Zelle. Für lange Felder dient die Datensatzkarte. Die Datenansicht setzt das Attribut, wenn der Host `inline-edit` anbietet.
- `total` — `number`, standardmäßig `0`. Anzahl der gefilterten Datensätze gemäß Host. Die `aria-rowcount` des Rasters meldet `total + 1` einschließlich Kopfzeile. Die Aktionsleiste bietet „Alle N“ an. Bei 0 oder ohne Wert bilden die angezeigten Zeilen die gesamte Liste.
- `row-offset` — `number`, standardmäßig `0`. Anzahl der gefilterten Datensätze vor der ersten sichtbaren Zeile, etwa ab der zweiten Seite. Zusammen mit `total` bezeichnet `aria-rowindex` jeder Zeile ihre Listenposition. Bei 0 beginnen die angezeigten Zeilen die Liste. `sf-view` setzt den Wert zusammen mit `total`.
- `current` — `string`, standardmäßig leer. Kennung der auf der Seite geöffneten Zeile. Sie erhält `aria-current` und `data-current`. Ein neuer Wert markiert die Zeile, verschiebt aber weder den Fokus noch sendet er ein Ereignis (`component.json settings.current`).
- `aria-label` — `string`, standardmäßig `Data table`, Werte: mindestens ein Zeichen. Zugänglicher Tabellenname. Lesen Sie ihn aus dem Prop-Kontext. Weil die Plattform `aria-label` spiegelt, liefert `element.ariaLabel` ohne gesetztes Attribut `null` und überdeckt den von der Komponente berechneten Wert.
- `active-filter-fields` — `array` aus `object`.
- `bulk-actions` — `array`. Sammelaktionen einer eigenständigen Tabelle (`{id, name}`). Wenn die Seite `sf-bulk-actions` bereitstellt, setzt die Tabelle die Leiste hinter ihre Zeilen und zeigt Anzahl, Aufheben der Auswahl und „Alle N“. Ohne Leiste erscheinen weiterhin die umrandeten Schaltflächen oberhalb der Zeilen. In `sf-view` zeichnet die Ansicht die Leiste. `setBulkActions` ist der bisherige Name für die Leistenaktionen bis 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array` aus `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` — `object`. Ergebniszeile am Tabellenende, vom Host bereitgestellt.
- `selection` — `array`, standardmäßig `[]`. Kennungen der ausgewählten Zeilen in Tabellenreihenfolge.

#### Eigenschaften im Layoutdokument

Ein Knoten des Typs `smart.view-table` im [Layoutdokument](/de/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) akzeptiert:

- Eigenschaften: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Daten: `columns`, `rows`.

Die Eigenschaften verwenden dieselben Werte und Typen wie die gleichnamigen Attribute. Schreiben Sie Zeichenfolgen als solche, zum Beispiel `"size": "1"`. Die Zahl `1` wird mit `schema_enum` oder `schema_type` abgelehnt. Boolesche Werte sind `true` oder `false`.

#### Methoden

- `addRows(args: object|list)` — Rückgabe: `object`. Hängt im Modus „Mehr anzeigen“ eine weitere Seite vom Backend an.
- `applyQueryResult(args: object)` — Rückgabe: `boolean`. Übernimmt die Zeilen für die jüngste ausstehende Kontextabfrage. Veraltete, doppelte oder unbekannte Sequenznummern liefern `false` und ändern nichts.
- `clearSelection()` — Rückgabe: `object`. Hebt die explizite Auswahl dieser Instanz auf und sendet den Auswahlport einmal, wenn sich dabei etwas ändert.
- `requestActionIntent(args: object)` — Rückgabe: `object`. Sendet eine typisierte Anfrage für eine Einzel- oder Sammelaktion. Die Anwendung führt sie aus und prüft die Berechtigung. Ungültige Argumente lösen vor dem Senden `TypeError` aus.
- `requestCreateIntent(args?: object|string)` — Rückgabe: `object`. Sendet `sf-table-create-intent` für die Hauptschaltfläche (`null`) oder für die Kennung eines angegebenen Menüeintrags.
- `requestRetry()` — Rückgabe: `object`. Sendet nach fehlgeschlagener Datenabfrage die Absicht zur Wiederholung.
- `setSort(args: object)` — Rückgabe: `object`. Zeigt die aktuelle Anwendungssortierung in den Überschriften an, ohne ein Ereignis auszulösen. `(null, null)` setzt sie zurück.
- `toggleTreeRow(args: object)` — Rückgabe: `object`. Meldet das Auf- oder Zuklappen einer Baumzeile (`sf-table-tree-toggle`).
- `requestTreeMore(args: object)` — Rückgabe: `object`. Fordert die nächste Seite der Baumebene an (`sf-table-tree-more`).
- `focusRow(args: object|string)` — Rückgabe: `object`. Zeigt die Zeile und setzt den Fokus darauf, den einzigen `Tab`-Stopp im Raster.
- `setLayout(args: object|string)` — Rückgabe: `object`. Wählt wie der Umschalter die Listen- oder Tabellendarstellung, speichert sie in den Einstellungen und zeigt sie sofort an. Andere Werte werden abgelehnt. Bei gleicher Wahl ändert sich nichts.
- `scrollToRow(args: object)` — Rückgabe: `object`. Scrollt die Zeile innerhalb der Tabelle in Sicht und zeichnet sie bei Bedarf zuerst. Der Fokus bleibt unverändert. Liefert `applied` oder bei unbekannter `id` `rejected`.
- `getActiveFilterFieldKeys()` — Rückgabe: `array`. Liest die sichtbaren Filterfelder in der von der Anwendung definierten Reihenfolge.
- `getColumnSettings()` — Rückgabe: `object`. Liest die aktuelle Änderung der Spalteneinstellungen.
- `getFilterPayload()` — Rückgabe: `object`. Liest den aktuellen Filterentwurf zur Prüfung der Anfrage durch die Anwendung.
- `getInstanceId()` — Rückgabe: `string`. Liefert die Instanzkennung: die vom Autor gesetzte `id` oder den eigenen Zähler. Daraus leiten sich Kennungen, Ersatzschlüssel für Einstellungen und Portal ab.
- `getQueryContext()` — Rückgabe: `object` | `null`. Liest den unveränderlichen, zuletzt über den Kontexteingang erhaltenen Kontext oder `null`.
- `getSelectedRecordIds()` — Rückgabe: `array` aus `string` | `integer`. Liest die typisierten Kennungen der in diesem Tabellenergebnis gewählten Datensätze ohne DOM-Auswertung.
- `getSort()` — Rückgabe: `object`. Liest die in den Überschriften angezeigte Sortierung.
- `getToolbarActions()` — Rückgabe: `array`. Liefert eine Kopie der Werkzeugleistenaktionen in der deklarierten Form.
- `requestContextQuery(sequence: integer)` — Rückgabe: `object`. Interne Methode des Kontextports. Sendet `sf-table-query-intent` für den aktuellen Kontext mit einer neuen ausstehenden Sequenznummer.
- `setActiveFilterFields(keys: array)` — Rückgabe: `object`. Zeigt in der gewählten Filtervorlage genau die angegebenen Felder. Beim Öffnen einer gespeicherten Ansicht nennt `settings.filter_fields` die zuvor sichtbaren Felder.
- `setBulkActions(actions: array)` — Rückgabe: `object`. Setzt die Aktionen für ausgewählte Zeilen mit Beschriftung und Code. Ihre Schaltflächen bleiben ohne Auswahl deaktiviert.
- `setColumns(columns: array)` — Rückgabe: `object`. Ersetzt die maßgeblichen Spalten des Backends.
- `setCreateItems(items: array)` — Rückgabe: `object`. Setzt die Menüeinträge der geteilten Erstellen-Schaltfläche (nur `{id, name}`). Ohne Einträge hat sie keinen Pfeil.
- `setDataState(state: string)` — Rückgabe: `object`. Wechselt den Anzeigezustand: automatisch, Laden, gefüllt, leer oder Fehler.
- `setFilterFields(fields: array)` — Rückgabe: `object`. Setzt die Filterfelder und -schaltflächen aus der vom Server erlaubten Liste.
- `setRows(rows: array)` — Rückgabe: `object`. Ersetzt die aktuellen Zeilen aus dem Backend.
- `setTableData(patch: object)` — Rückgabe: `object`. Aktualisiert die von der Anwendung übergebenen Spalten, Zeilen oder den zugehörigen Tabellenzustand.
- `setTableSettings(settings: object)` — Rückgabe: `object`. Wendet die Änderung der Spalteneinstellungen an, ohne ihre Speicherung anzufordern.
- `setTemplates(templates: array)` — Rückgabe: `object`. Wendet gespeicherte Filter- und Ansichtsvorlagen an.
- `setToolbarActions(items: array)` — Rückgabe: `object`. Setzt eigene Aktionen für das Werkzeugleistenmenü: `{id, label, icon?, href?}`. `href` muss zur selben Website gehören. Ohne Aktionen entfällt die Menüschaltfläche.
- `sfPortInput(port: any, value: array, meta: object)` — Rückgabe: `null`. Empfängt gewählte Datensätze (`record-ids.v1`) von `sf-composition-scope`. Ein ungültiger Port oder Wert löst `TypeError` aus, ohne etwas zu ändern.
- `isTree()` — Rückgabe: `boolean`. Prüft, ob die Zeilen einen Baum bilden. Mindestens eine Zeile hat dann das von der Datenansicht anhand der Anwendungsebenen gesetzte `__tree`.
- `treeColumnKey(columns?: array)` — Rückgabe: `string` | `null`. Liefert die Spalte, aus der der Baum wächst: Titelspalte oder erste Datenspalte.

#### Ereignisse

Alle Ereignisse erreichen das Element und steigen zu seinen Vorfahren auf. Die Bedeutung der Verben steht unter [Benennung und gemeinsamer Wortschatz](/de/guide/smart-components/names/). Die gemeinsamen Ereignisse des Basiselements finden Sie unter [Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-table-select` — `detail`: `{ ids: array }`. Die explizite Zeilenauswahl wurde geändert, auch beim Aufheben der Auswahl. Pro Änderung kommt ein Ereignis nach §5 des Wörterbuchs, `select {ids}`. Der alte Name `sf-port-output` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. Zeilen- oder Auswahlaktion, nach §5 des Wörterbuchs `apply`: `{action, scope: entry | selection, ids, revisions}`. Der Host entscheidet, das Ereignis meldet noch keinen Erfolg. Der alte Name `sf-table-action-intent` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. Persönliche Spalteneinstellungen nach §5 des Wörterbuchs, `save {kind: columns, reason, columnSettings, tableSettingsKey}`. Der alte Name `sf-table-column-settings-change` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`. Der Benutzer hat die Standardspalten angefordert. Die Tabelle entfernt ihr gespeichertes Layout. Anwendung oder Datenansicht setzen die persönliche Ebene zurück und liefern die Standardwerte.
- `sf-view-table-create` — `detail`: `{ item?: string|null }`. „Erstellen“ oder eine der Erstellungsarten nach §5 des Wörterbuchs, `create {item}`. Der alte Name `sf-table-create-intent` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Fordert nach Anwenden, Entfernen einer Markierung oder Zurücksetzen des Filters ein neues Abfrageergebnis an. Die Datenansicht sendet `query.change` mit `filters` aus `values`. `detail` ist das Ergebnis von `getFilterPayload()`: zuerst die eigenen Datenfelder der gewählten Vorlage und danach die vier angegebenen Felder.
- `sf-view-table-query` — `detail`: `{ reason: string, context: object, sequence: integer }`. Kontextanfrage für den Kompositionseingang, `query {reason, context, sequence}`. Der alte Name `sf-table-query-intent` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-refresh` — ohne Nutzdaten. Schaltfläche zum Wiederholen bei fehlgeschlagener Listenabfrage, nach §5 des Wörterbuchs, `refresh`. Der alte Name `sf-table-retry` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-search-change` — `detail`: `{ search: string }`. Fordert nach Änderung des Suchwerts mit einer kurzen Eingabeverzögerung neue Ergebnisse an.
- `sf-view-table-sort-change` — `detail`: `{ key: string, direction: "asc" | "desc" | null }`. Eine sortierbare Überschrift wurde aktiviert. Die Richtung wechselt zyklisch zwischen `asc`, `desc` und `null` (keine Sortierung). Die Tabelle markiert nur die Überschrift, die Anwendung ordnet die Zeilen um oder lädt sie neu.
- `sf-view-table-template-delete` — `detail`: `{ key: string }`. Der Benutzer hat Vorlagen im Tab „Vorlagen“ gelöscht und „Anwenden“ gewählt. Die Anwendung löscht die gespeicherte Ansicht. Pro gelöschter Vorlage kommt ein Ereignis.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. Fordert das Speichern einer oder mehrerer Filtervorlagen an, einschließlich Reihenfolge, Fixierung, Löschen, Standard- und Auswahlangaben oder Daten. `detail {templates}` umfasst einen oder mehrere Einträge. Das Laden einer Ansicht meldet `sf-table-template-select`.
- `sf-view-table-template-select` — `detail`: `{ key: string }`. Im Tab „Vorlagen“ wurde eine andere gespeicherte Vorlage angewandt. Das Ereignis fordert die Anwendung zum Laden dieser Ansicht auf.
- `sf-view-table-toolbar-action` — `detail`: `{ action: string, href?: string|null }`. Der Benutzer hat eine eigene Aktion im Werkzeugleistenmenü gewählt. Das Ereignis ist abbrechbar. Die Komponente folgt der `href` auf derselben Website, sofern die Anwendung dies nicht mit `preventDefault` verhindert.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. Eine Baumzeile wurde auf- oder zugeklappt, nach §5 des Wörterbuchs `expand {id, expanded}`. Der alte Name `sf-table-tree-toggle` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. Nächste Seite der Baumebene, nach §5 des Wörterbuchs `load-more {direction: after, parent, cursor}`. Der alte Name `sf-table-tree-more` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-rows-drag` — `detail`: `{ ids: array, source: string|null }`. Zeilen mit `drag-rows` werden aus der Liste zu einem Ziel wie einem Baum gezogen. Dieselben `{ids, source}` sind in den Ziehdaten als `application/x-sf-records+json` enthalten.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. Zeilen wurden umgeordnet, nach §5 des Wörterbuchs `move {ids, before, order}`. Der alte Name `sf-table-rows-reorder` wird mit den alten Daten einmal zusätzlich bis 2027-01-01 gesendet (`aliases.json`).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. Eine Zelle wurde direkt bearbeitet, über ein Kontrollkästchen oder durch Wahl eines kurzen Feldwertes im Menü oder Speichern im Popup. Das Ereignis enthält Datensatz, Feld, neuen Wert und Revision.
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`. Die Tabellendarstellung hat sich geändert, etwa Dichte, Einzeiligkeit oder Linien. `view` enthält die gesamte Darstellung. `everywhere` ist `true`, wenn sie für alle Listen dieser Art als gemeinsame persönliche Einstellung gespeichert wird (Standard), oder `false`, wenn sie nur für diese Liste gilt.
- `sf-view-table-window` — `detail`: `{ first: integer, last: integer }`. Die gerenderten Zeilen der langen Liste haben sich geändert. `{first, last}` bezeichnet die Zeilennummern der ersten und letzten gerenderten Zeile.
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`. Die Liste oder Tabelle wurde über den Umschalter oder mit `set-layout` gewählt. Die Auswahl wurde bereits gespeichert. `sf-view` speichert sie zusammen mit der Ansicht.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. Der Datensatz wurde durch Klick auf den Titel, Doppelklick auf die Zeile oder `Enter` geöffnet (`newTab: false`), oder bei vorhandenem Link durch Klick auf den Titel mit Zusatztaste oder mittlerer Maustaste (`newTab: true`). Das Ereignis kommt neben der Absicht der Ansicht. Der Host öffnet die Datensatzkarte oder folgt dem Link.

#### Persönliche Ansicht

Der Schlüssel ist `sf-table/<preferences-key>`, für alle Elemente dieser Art gemeinsam `sf-table/*`. Die Formatversion ist `v: 1`. Ein „Ja“ in der Spalte „Beim ersten Rendern“ bedeutet, dass der Server das Feld im Block `data-sf-preferences` der Seite bereitstellen kann.

| Feld | Typ | Schreibt | Beim ersten Rendern | Inhalt |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Ja | Spaltenlayout des Benutzers je Schlüssel: `visible` (boolesch), `width` (CSS-Länge), `order` (Zahl), `pinned` (`start` oder `end`). Es wird über die Einstellungen der Anwendung gelegt. Fehlt eine Spalte, bleibt deren Anwendungseinstellung erhalten. |
| `widths` | `object` | `sf-view-table` | Ja | Durch Ziehen gesetzte Spaltenbreiten je Spaltenschlüssel in der Form `"<N>px"`. Mit `remember-widths` werden sie auch ohne `preferences-key` gespeichert, dann unter dem eigenen Schlüssel der Tabelle. |
| `view` | `object` | `sf-view-table` | Ja | Tabellendarstellung: Dichte `normal` oder `compact` für die ganze Liste (vor 1.30.0 gespeichertes `spacious` wird als `normal` gelesen), Zeilenstreifen, Linien, `singleLine` und `stickyHead`. Unter `sf-table/*` liegt die persönliche Darstellung für alle Tabellen, die unter dem Schlüssel dieser Tabelle gelesen wird. |
| `sort` | `array` | `sf-view` | Ja | Vom Benutzer gewählte Sortierung: `[{key, direction}]`. Die umgebende Datenansicht schreibt und liest sie, damit schon die erste Abfrage diese Reihenfolge verwendet. |
| `pageSize` | `integer` | `sf-view` | Ja | Vom Benutzer gewählte Seitengröße. Die Datenansicht schreibt und liest sie, sodass schon die erste Abfrage diese Größe anfordert. |

#### Barrierefreiheit

- Rolle: Raster.
- Zugänglicher Name: erforderlich.
- Tasten: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` und Pfeiltasten. `ArrowLeft` und `ArrowRight` ändern die Breite der fokussierten Spalte, sofern sie veränderbar ist.
- Fokus: Jede Symbolschaltfläche und jedes Popup-Panel haben einen Screenreader-Namen. Panels bleiben im Fenster, schließen per `Escape` und geben den Fokus an ihre Schaltfläche zurück. Beim Ändern der Spaltenbreite bleibt der Fokus auf der zugehörigen Schaltfläche.

#### Minimales Markup

```html
<sf-view-table aria-label="Datensätze" table-settings-key="package.records"></sf-view-table>
```

#### Quelle

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## Siehe auch

- Rezepte: [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/) und [Werkzeugleiste über der Liste](/de/recipes/find/list-toolbar/).
