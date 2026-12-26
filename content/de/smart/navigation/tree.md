---
title: "Baumansicht"
description: "Ordner oder Bereiche als Hierarchie mit aufklappbaren Zweigen, Auswahl und Tastaturnavigation darstellen."
---

# Baumansicht

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

Eine Baumansicht stellt verschachtelte Einträge dar, etwa Ordner und Dateien, Websitebereiche oder Katalogkategorien. Benutzer können Zweige ausklappen und Einträge mit Maus oder Tastatur auswählen. Jeder Eintrag ist ein [Baumknoten](#baumknoten) vom Typ `<sf-tree-item>`. Für eine kurze, flache Sammlung genügt eine Liste. Den Pfad zur aktuellen Seite zeigt die [Brotkrumennavigation](/de/smart/navigation/breadcrumbs/).

Statisches Markup mit derselben Gestaltung ohne JavaScript finden Sie unter [Klassenbasierte Baumansicht](/de/components/navigation/tree/).

## Beispiel

:::example {id="smart-components/tree/overview" label="Ergebnis" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Markup

Geben Sie der Baumansicht einen Namen und Einträge.

```html
<sf-tree aria-label="Projektordner">
  <sf-tree-item label="Dokumente" open>
    <sf-tree-item label="Verträge"></sf-tree-item>
    <sf-tree-item label="Rechnungen"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Archiv"></sf-tree-item>
</sf-tree>
```

Verschachteln Sie `<sf-tree-item>`-Elemente entsprechend der gewünschten Struktur. Beim Verbinden liest der Baum die Elemente einmal als Daten ein, entfernt sie und rendert eigene Zeilen. Beschriftungen, URLs, Typen und Zustände sind unter [Baumknoten](#baumknoten) beschrieben.

### Baumknoten

Ein `<sf-tree-item>` ist ein einzelner Eintrag, etwa ein Ordner mit Kindern, eine Datei oder ein Abschnittslink. In `<sf-tree>` wird der Knoten einmal als Datensatz eingelesen und durch eine Baumzeile ersetzt. Außerhalb eines Baums rendert das Element seine eigene Zeile und im aufgeklappten Zustand auch seine Kinder.

Benennen Sie den Knoten mit `label` oder als Text in `<sf-tree-item>`. `value` ist der Code, den Baumereignisse melden. Alle [Knotenattribute](#attribute-1) lassen sich auch als Datensatzfelder in [`items`](#einträge-aus-daten) übergeben.

:::example {id="smart-components/tree-item/overview" label="Abschnitte des Leitfadens" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Ordner oder Datei

`kind` • Standardwert `folder` • [Attributreferenz](#attribute-1)

Ordner mit Kindern haben einen Pfeil zum Aufklappen und je nach Zustand ein offenes oder geschlossenes Ordnersymbol. Dateien zeigen ein Dokumentsymbol und lassen sich nicht aufklappen. Weitere Typen und Dateiendungen sind unter [Symbole](#symbole) beschrieben.

:::example {id="smart-components/tree-item/kind" label="Ordner und Dateien"}
:::

#### Knotensymbol

`icon`, `open-icon`, `closed-icon` • [Attributreferenz](#attribute-1)

Mit `icon="false"` erhalten Sie einen Bereichsbaum ohne Dateisymbole. `open-icon` und `closed-icon` überschreiben die Ordnersymbole. `chevron-open-icon` und `chevron-closed-icon` ändern die Pfeile.

:::example {id="smart-components/tree-item/icons" label="Knoten ohne Symbole und mit eigenen Symbolen"}
:::

#### Verlinkter Name

`href`, `target`, `rel` • [Attributreferenz](#attribute-1)

Mit `href` wird die Beschriftung zum Link. Dieser übernimmt `target` und `rel`. Die Eingabetaste auf dem Knoten folgt dem Link.

:::example {id="smart-components/tree-item/link" label="Verlinkte Knoten"}
:::

#### Knotenzustände

`open`, `selected`, `active`, `disabled` • [Attributreferenz](#attribute-1)

`open` öffnet einen Zweig. Mit `selected` markieren Sie bei entsprechendem Auswahlmodus einen Knoten als ausgewählt. `active` kennzeichnet die aktuelle Seite und setzt `aria-current="page"`. Ein Knoten mit `disabled` lässt sich weder öffnen noch aktivieren und folgt keinem Link.

:::example {id="smart-components/tree-item/states" label="Geöffnet, ausgewählt, aktuelle Seite und deaktiviert"}
:::

#### Knoten im Skript

Knotenaktionen liefern `{outcome: "applied"}` oder `{outcome: "refused"}`. Gründe für eine Ablehnung sind etwa `leaf` bei einer Datei oder einem Blatt ohne Kinder und `disabled` bei einem deaktivierten Knoten.

| Aktion | Wirkung |
|:---|:---|
| `expand()` | Zweig ausklappen. |
| `collapse()` | Zweig einklappen. |
| `toggleOpen()` | Öffnungszustand umschalten. |
| `activate()` | Wie bei Eingabe auf einem Blatt dem Link folgen oder `sf-tree-item-open` melden. |
| `focusItem()` | Zeile des Knotens fokussieren. |

Innerhalb von `<sf-tree>` werten Sie `sf-tree-open` und `sf-tree-toggle` aus (siehe [Ereignisse](#ereignisse)). Das erste Beispiel protokolliert beide. Ein eigenständiger Knoten meldet `sf-tree-item-open` mit `{id, value}` und `sf-tree-item-toggle` mit `{id, open, value}`.

## Varianten

### Symbole

`icons`, `file-types` • Standardwert `all` • [Attributreferenz](#attribute)

Jede Baumzeile hat Platz für Aufklapppfeil und Typsymbol. Zuerst prüft die Komponente `icon`, dann `kind`: `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio` oder `link`. Danach entscheidet die Dateiendung (Budget.xlsx ist eine Tabelle). Ohne Treffer gilt Ordner oder Datei. Zweige zeigen offene oder geschlossene Ordnersymbole. Blätter gelten als Dateien, sofern sie nicht `kind="folder"` setzen.

`icons="all"` (Standard) zeigt Typsymbole in allen Zeilen. `icons="branches"` beschränkt sie auf Ordner. Bei `icons="none"` bleiben nur die Pfeile. Mit `file-types="none"` bleiben Dateiendungen unberücksichtigt.

:::example {id="smart-components/tree/icons" label="Symbole nach Datensatztyp"}
:::

### Größe und Einrückung

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Mit `size="1/2"`, `1` (Standard) oder `2` bestimmen Sie Zeilenhöhe, Text-, Pfeil- und Symbolgröße. Auf jeder Ebene beginnt die Beschriftung eines Kindes unter dem Symbol des Elternknotens. Eine Einrückung entspricht der Pfeilspalte plus Zeilenabstand. Blätter reservieren Platz für den Pfeil, sodass ihre Namen ausgerichtet bleiben.

:::example {id="smart-components/tree/sizes" label="Drei Größen"}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken die Zeilen des Baums zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/tree/density" label="Normal und kompakt" preview=inline}
:::

### Statische Baumansicht

`static` • [Attributreferenz](#attribute)

Mit `static` zeigen Sie Verzeichnisstrukturen in der Dokumentation. Alle Ebenen erscheinen als verschachtelte Liste ohne Pfeile, Tabstopps oder Hovereffekte. Die Zeilen entsprechen der Texthöhe, die Namen erscheinen in Festbreitenschrift. Eine Einrückung entspricht der Symbolbreite plus Abstand.

:::example {id="smart-components/tree/static" label="Ordnerstruktur des Projekts"}
:::

## Verhalten

### Daten aus einer Quelle

`data-sf-source` • `data-sf-fields`

Mit dem Attribut `data-sf-source` liest der Baum selbst eine Quelle auf dem Server und öffnet Zweige mit neuen Lesevorgängen. Solange die erste Portion unterwegs ist, erscheint die Zeile „Wird geladen…“ und `aria-busy`. Schlägt das Lesen fehl, erscheint „Baum konnte nicht geladen werden“ mit „Wiederholen“ (Ereignis `sf-tree-retry` mit `{id: null}`), „Kein Zugriff“ oder der Satz des Servers; eine Antwort ohne Einträge ist ein leerer Baum, kein Fehler. Ohne Quelle schalten die Einstellung `loading` und die Methode `loadFailed()` dasselbe ein. Mehr dazu unter [Seitendaten](/de/guide/smart-components/data/#seitendaten-data-sf-source).

```html
<sf-tree aria-label="Bereiche" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Einträge aus Daten

Die Eigenschaft `items` nimmt ein Array entgegen. Datensätze unterstützen `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (etwa `folder` oder `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision` und verschachtelte `children`. Schreibweisen wie `openIcon` und der Alias `type` für `kind` funktionieren ebenfalls. Als Knotencode gilt zuerst `id`, dann `value`, sonst die Position. Setzen Sie `items` nach der Registrierung des Tags.

:::example {id="smart-components/tree/files" label="Ergebnis"}
:::

### Klassenbasierte Zeilen und große Bäume

Der Baum rendert die Datensätze als flache Zeilen im [klassenbasierten Baum-Markup](/de/components/navigation/tree/): `.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container` und `.sf-tree-item-name` mit `aria-level`, `aria-setsize` und `aria-posinset`. Im gerenderten Baum gibt es keine `<sf-tree-item>`-Elemente. Symbole verwenden Schriftglyphen anstelle von `<sf-icon>`.

- Die `id` ordnet Zeilen den Datensätzen zu. Ändert sich nur ein Datensatz im neuen `items`-Array, aktualisiert die Komponente nur seine vorhandene Zeile. Die Zweige behalten ihren Öffnungszustand.
- Bei mehr als 300 sichtbaren Einträgen rendert der Baum nur den Ausschnitt des nächsten Scrollcontainers mit einem Puffer. `sf-tree-window {first, last}` meldet den Bereich. Bei Messungen brauchten Bäume mit 10.000 und 2.000 Einträgen ähnlich lange für die erste Darstellung, jeweils höchstens zwei Frames. Öffnen, Auswählen und Pfeilnavigation benötigten ebenfalls höchstens zwei Frames und aktualisierten eine oder zwei Zeilen.
- Sucht bestehender Code innerhalb des Baums nach `sf-tree-item`, verwenden Sie stattdessen den Zeilenselektor `.sf-tree-item[data-value]`.

### Auswahl

Mit `selection` legen Sie fest, was beim Aktivieren eines Eintrags geschieht.

| Wert | Bei Aktivierung |
|:---|:---|
| `none` (Standard) | Link öffnen oder `sf-tree-open` melden. |
| `one` | Einen Eintrag auswählen. |
| `many` | Die Auswahl jedes Eintrags unabhängig umschalten. |

`selected` enthält den Code des aktuellen Eintrags. Bei `many` enthält `selected-ids` alle ausgewählten Codes in Datensatzreihenfolge. Für eine Vorauswahl setzen Sie am Knoten das Attribut `selected` oder am Datensatz `selected: true`.

:::example {id="smart-components/tree/selection" label="Ergebnis"}
:::

### Ereignisse

| Ereignis | Auslöser | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | Ein Name wurde aktiviert oder auf einem Blatt ohne URL die Eingabetaste gedrückt. | `id`, `value` |
| `sf-tree-select` | Die Auswahl hat sich geändert. | `ids` (alle ausgewählten Codes), `id` (aktivierter Eintrag), `selected` |
| `sf-tree-toggle` | Ein Zweig wurde geöffnet oder geschlossen. | `id`, `open`, `value` |
| `sf-tree-move` | Listendatensätze wurden auf einem Eintrag abgelegt (`accept-records`). | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Dateien wurden auf einem Eintrag abgelegt (`accept-files`). | `files`, `parent` |
| `sf-tree-window` | Der gerenderte Ausschnitt eines langen Baums hat sich geändert. | `first`, `last` |

Die Ereignisse werden auf `<sf-tree>` ausgelöst. `detail` enthält Daten und identifiziert Datensätze über ihren Code. Der über `onToggle(handler)` registrierte Handler erhält das Zeilenelement als erstes Argument.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Aktionen

Mit `expand({id})` und `collapse({id})` öffnen oder schließen Sie einen Zweig. `focusEntry({id})` fokussiert den Eintrag und rendert ihn bei Bedarf zuerst. Aktionen liefern `{outcome: "applied"}` oder `{outcome: "refused"}`, etwa bei unbekanntem Code, Blatt oder deaktiviertem Eintrag.

### Elemente auf einem Knoten ablegen

In einem Dateimanager können Baumknoten als Ablageziele dienen. Der Baum hebt das Ziel hervor und meldet, was wo abgelegt wurde. Das eigentliche Verschieben oder Hochladen übernimmt die Anwendung.

- Mit `accept-records` akzeptieren Knoten Datensätze aus einer Liste, etwa Zeilen aus einer [Tabelle](/de/sets/view/table/) mit `drag-rows`. Beim Ablegen meldet `sf-tree-move` die Daten `{ids, parent, before, source}`. `ids` bezeichnet die Datensätze, `parent` das Ziel und `source` die Herkunft. Die Anwendung führt die angeforderte Verschiebung aus.
- Mit `accept-files` akzeptieren Knoten lokale Dateien. Das Ereignis `sf-tree-attach` mit `{files, parent}` fordert die Zuordnung an.

### Erste Darstellung

Solange Datensätze fehlen, zeigt die Komponente einen Ladeplatzhalter aus ihrem Snapshot. Balken vertreten die Beschriftungen auf Höhe der endgültigen Zeilen. Im Manifest steht `"presentation": {"skeleton": {"late": ["items"]}}` für nachgelieferte Daten. Siehe [Erste Darstellung und verzögertes Laden](/de/guide/smart-components/first-paint/).

## Barrierefreiheit

- Benennen Sie `<sf-tree>` mit `aria-label` oder `aria-labelledby` am Host. Die interaktive Baumansicht hat die Rolle `tree`.
- Der Baum besitzt einen Tabstopp. Pfeil auf und ab wechseln zwischen sichtbaren Einträgen, Pos1 und Ende zum ersten und letzten. Pfeil rechts öffnet einen Zweig oder springt zum ersten Kind, Pfeil links schließt ihn oder springt zum Elternknoten. Durch Eingeben von Buchstaben finden Sie Einträge mit entsprechendem Namensanfang.
- Eingabe öffnet einen Zweig oder aktiviert bei einem Blatt den Link bzw. `sf-tree-open`. Die Leertaste wählt bei `selection="one"` oder `many` aus. Pfeiltasten bewegen nur den Fokus.
- Jedes `treeitem` erhält seinen zugänglichen Namen aus der Beschriftung. Deaktivierte Knoten haben `aria-disabled="true"`, die aktuelle Seite `aria-current="page"`.
- Die Pfeile haben lokalisierte Namen zum Aus- und Einklappen. Überschreiben Sie sie bei Bedarf wie in den Beispielen mit `open-label` und `close-label`.
- Auswählbare Einträge verwenden `aria-selected`, bei `selection="many"` setzt der Baum zusätzlich `aria-multiselectable`.

## Referenz

### `<sf-tree>`

#### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `selection` | Zeichenfolge | `none` | `none`, `one`, `many`, `check` | `none` öffnet den Eintrag oder seinen Link, `one` wählt einen Eintrag, `many` schaltet Einträge einzeln um. `check` zeigt pro Zeile ein Kontrollkästchen. Ein Zweig wählt alle Nachfahren. Sind nur einige ausgewählt, zeigt er den gemischten Zustand (`aria-checked` mit true, false oder mixed). |
| `icons` | Zeichenfolge | `all` | `all`, `branches`, `none` | Typsymbole auf allen Zeilen, nur bei Ordnern oder gar nicht. Der Pfeil bleibt. |
| `file-types` | Zeichenfolge | `name` | `name`, `none` | Bei `name` leitet die Dateiendung den Typ eines Blatts ohne `kind` ab, etwa Tabelle für Budget.xlsx. Bei `none` gilt ein Blatt als Datei. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größenstufe von Pfeilspalte, Typsymbol, Zeile und Beschriftung. Auch die Einrückung je Ebene folgt dieser Größe (Spalte plus Abstand). |
| `static` | boolesch | false | — | Statische verschachtelte Liste für Verzeichnisstrukturen in Texten, ohne Rolle tree. Alle Ebenen sind sichtbar, ohne Pfeile, Tabstopps oder Hovereffekte. Zeilenhöhe wie Fließtext, Namen in Festbreitenschrift, Hinweise dahinter. CSS-Klasse: `.sf-tree--static`. |
| `reorder` | boolesch | false | — | Erlaubt das Ziehen von Einträgen vor oder hinter eine Zeile oder in einen Ordner bzw. eine Seite. Der Baum fordert den Wechsel mit move und `{ids, parent, before}` an, verschiebt selbst jedoch nichts. |
| `loading` | boolesch | nein | — | Erstes Lesen unterwegs: statt eines leeren Baums die Zeile „Wird geladen…“ (sf-empty-state processing inline, Wort `loading`) und `aria-busy`. Beendet wird sie durch `items` und `load-failed`; die sf.data-Quelle (`data-sf-source`) setzt sie selbst. |
| `accept-records` | boolesch | false | — | Akzeptiert aus einer Liste gezogene Datensätze (`application/x-sf-records+json`). |
| `accept-files` | boolesch | false | — | Akzeptiert vom Computer gezogene Dateien. |
| `selected` | Zeichenfolge | leer | — | ID des aktuellen Eintrags (§18.2), bei Mehrfachauswahl die zuletzt aktivierte ID. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `items` | Liste von Objekten | `[]` | — | Baumdaten mit verschachtelten Kindern. Andernfalls werden untergeordnete `sf-tree-item` einmal eingelesen. Als ID gilt `id`, dann `value`, sonst die Position. |
| `selected-ids` | Array | `[]` | — | Ausgewählte IDs in Eintragsreihenfolge bei `selection="many"` (§18.2). |

##### Gemeinsame Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

#### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `expand(args: object)` | Objekt | Öffnet einen Zweig. Unbekannte ID, Blatt oder deaktivierter Eintrag führen zur Ablehnung. |
| `collapse(args: object)` | Objekt | Schließt einen Zweig. |
| `focusEntry(args: object)` | Objekt | Fokussiert einen Eintrag. Liegt er außerhalb des gerenderten Ausschnitts, wird er zuerst gerendert. |
| `expandAll()` | Objekt | Öffnet alle aktivierten Zweige. Für jeden neu geöffneten Zweig wird ein Umschaltereignis ausgelöst. |
| `collapseAll()` | Objekt | Schließt alle offenen Zweige. |
| `loadFailed(args: object)` | Objekt | Das erste Lesen ist fehlgeschlagen, und es gibt nichts anzuzeigen: statt eines leeren Baums ein Fehler wie bei sf-list (sf-empty-state). `error`: Quelle nicht verfügbar, „Wiederholen“ sendet `retry {id: null}`; `no-access`: kein Zugriff; `refused`: Satz des Hosts (`text`), nichts zu klicken. Die nächsten `items` entfernen den Fehler. Die sf.data-Quelle (`data-sf-source`) ruft die Methode selbst auf. |
| `onToggle(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-tree-toggle` aller Baumeinträge. Er erhält `(item, detail, event)`. |

#### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | Aktivierung eines Eintragsnamens oder Eingabe auf einem Blatt ohne Link (Vokabular 1.1.5 §5, open). |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | Geänderte Auswahl. `ids` ist die gesamte Auswahl, `id` der aktivierte Eintrag und `selected` sein neuer Zustand (§5, select). |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | Ein Zweig wurde geöffnet oder geschlossen (§5, toggle). |
| `sf-tree-retry` | `{ id: any, value: string }` | „Wiederholen“ (Wörterbuch §5, `retry`): In der Fehlerzeile eines verzögert geladenen Zweigs mit `{id, value}` – der Zweig zeigt erneut „Wird geladen…“, und der Host lädt seine Kinder noch einmal und übergibt neue `items`; im Fehler des ganzen Baums (`load-failed error`) mit `{id: null, value: null}` – der Baum zeigt die Ladezeile, und der Host liest den Baum neu (die sf.data-Quelle erledigt beides selbst). Ein Abbrechen des Ereignisses lässt Fehlerzeile oder Fehler stehen. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Aus einer Liste gezogene Datensätze oder ein Baumknoten wurden an einem neuen Ort abgelegt. Die Anwendung soll sie in `parent` vor `before` verschieben. Ein leeres Ziel (`null`) bezeichnet die oberste Ebene, ein leerer Nachfolger das Ende. Der Baum meldet nur die Anforderung (§5, move). |
| `sf-tree-attach` | `{ files: array, parent: any }` | Dateien wurden auf einem Eintrag abgelegt. Fordert ihre Zuordnung zum Knoten an (§5, attach). Das Hochladen übernimmt die Anwendung. |
| `sf-tree-window` | `{ first: number, last: number }` | Meldet bei mehr als 300 sichtbaren Einträgen den tatsächlich gerenderten Bereich (§18.4). |

#### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tree>`, Vertrag `smart.tree`, Version `2.7.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="menu"` einen menüförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Benannter Baum mit Beschriftung oder `aria-label`. Unterstützt Tab, Pfeiltasten, Pos1, Ende, Eingabe, Leertaste und Suche über Anfangsbuchstaben. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | leer | — | Name des Knotens. Ohne Angabe wird der Textinhalt verwendet. |
| `href` | Zeichenfolge | leer | — | — |
| `target` | Zeichenfolge | leer | — | — |
| `rel` | Zeichenfolge | leer | — | — |
| `kind` | Zeichenfolge | leer | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | Knotentyp und damit das Symbol. Ohne Angabe ergibt sich bei Kindern ein Ordner, sonst ein Blatt mit Typ aus der Dateiendung. Ein leerer Ordner ist mit `kind="folder"` möglich. |
| `value` | Zeichenfolge | leer | — | ID des Knotens. Sie steht in `data-value` der Zeile und in den Knotenereignissen. |
| `disabled` | boolesch | false | — | — |
| `has-children` | boolesch | false | — | Zweig mit noch nicht geladenen Kindern. Er zeigt schon einen Pfeil und lässt sich öffnen. Das Umschaltereignis dient als Signal zum Laden. |
| `open-icon` | Zeichenfolge | `folder_open` | — | — |
| `closed-icon` | Zeichenfolge | `folder` | — | — |
| `icon` | Zeichenfolge | leer | — | Symbolname oder `false` zum Ausblenden. Ohne Angabe entscheiden Typ, Dateiendung und Position. |
| `chevron-open-icon` | Zeichenfolge | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | Zeichenfolge | `chevron_right` | — | — |
| `open-label` | Zeichenfolge | — | — | Zugänglicher Name des Pfeils am geschlossenen Zweig. |
| `close-label` | Zeichenfolge | — | — | Zugänglicher Name des Pfeils am offenen Zweig. |
| `item-class` | Zeichenfolge | leer | — | Klassen für das äußere Zeilenelement. |
| `container-class` | Zeichenfolge | leer | — | Klassen für den Inhaltscontainer der Zeile. |
| `name-class` | Zeichenfolge | leer | — | Klassen für die Namensbeschriftung. |
| `open` | boolesch | false | — | Der Zweig ist geöffnet. |
| `selected` | boolesch | false | — | — |
| `active` | boolesch | false | — | Der Knoten ist die aktuelle Seite (`aria-current`). |
| `items-data` | Liste von Objekten | `[]` | — | Kindknoten im Datenformat von `sf-tree`. Ohne Datensätze werden enthaltene Kindelemente einmal erfasst. |

##### Gemeinsame Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

#### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `expand()` | Objekt | Öffnet einen Zweig. Bei Datei, Blatt oder deaktiviertem Knoten wird die Aktion abgelehnt. |
| `collapse()` | Objekt | Schließt den Zweig. |
| `toggleOpen()` | Objekt | Öffnet einen geschlossenen Zweig oder schließt einen geöffneten. |
| `activate()` | Objekt | Folgt wie Eingabe auf einem Blatt dessen Link oder meldet das Öffnen. |
| `focusItem()` | Objekt | Fokussiert die Knotenreihe. |
| `setOpen(open?: boolean)` | Objekt | Öffnet oder schließt einen Zweig und meldet `sf-tree-item-toggle`. Implementiert die Aktionen zum Öffnen, Schließen und Umschalten. Bei Datei, Blatt oder deaktiviertem Eintrag wird die Aktion abgelehnt, bei unverändertem Zustand ohne Ereignis bestätigt. |
| `onToggle(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-tree-item-toggle` mit `(open, detail, event)`. Ignoriert Werte, die keine Funktionen sind. |

#### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | Aktivierung des Namens oder Eingabe auf einem Blatt ohne Link (open mit ID, Vokabular 1.1.5 §5). |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | Öffnen oder Schließen des Zweigs (§5, toggle). Der DOM-Ereignisname bleibt `sf-tree-item-toggle`. |

#### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tree-item>`, Vertrag `smart.tree-item`, Version `1.4.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="line"` einen zeilenförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Baumeintrag mit Beschriftung oder `aria-label`. Unterstützt Pfeiltasten, Pos1, Ende, Eingabe und Leertaste. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## Siehe auch

- [Klassenbasierte Baumansicht](/de/components/navigation/tree/) stellt denselben Baum als statisches Markup dar.
- [Brotkrumennavigation](/de/smart/navigation/breadcrumbs/) zeigt den Pfad zur aktuellen Seite.
