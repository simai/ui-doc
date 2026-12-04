---
title: "Seiteneditor"
description: "Ein Editor für Layout und Text im selben Seitendokument. Die Bearbeitung folgt der Blockhierarchie."
---

# Seiteneditor

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

Mit `<sf-editor>` bearbeiten Sie in SIMAI das Layout und den Text einer Seite im selben Dokument. Ein Klick auf den Text startet die Eingabe, ein Klick daneben wählt den Block aus. Mit `Esc` gehen Sie eine Ebene nach oben, mit `Enter` eine Ebene nach unten.

Nach jeder Änderung meldet das Element `change` mit dem neuen Dokument. Der Host übernimmt die Speicherung. Verwenden Sie `<sf-editor>` für neue Seiten. Er bearbeitet Layout und Text und öffnet die Dokumente des bisherigen [Inhaltseditors](/de/pro/editor/editor-content/) als zusammenhängenden Text. `<sf-editor>` gehört zum Paket [`editor`](/de/sets/editor/). Unter [Eigene Blöcke](/de/sets/editor/blocks/) erfahren Sie, wie Sie den Katalog erweitern.

## Beispiel

Klicken Sie auf den Text, um ihn zu bearbeiten, oder daneben, um einen Block auszuwählen. Mit `Esc` gehen Sie eine Ebene nach oben. Das Protokoll zeigt nach jeder Änderung `change`. Die Seite übernimmt die Speicherung des Dokuments.

:::example {id="smart-components/editor/overview" label="Seite „Versand und Zahlung“ im Editor" preview=sandbox log="change" log_console=true log_open=false}
:::

## Daten

```js
editor.document = doc;           // Composition Document, Profil ui-layout
editor.types = [cardsType];      // eigene Blocktypen des Hosts
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // Websiteblöcke aus dem Block-Builder
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'Marken-Theme', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

Eine Seite mit Websitevorlage verwendet `layout.regions` mit den Bereichen `banner`, `main` und `contentinfo`. Kopf- und Fußbereich gehören zur Vorlage. Sie erscheinen gedimmt mit einem Schloss und lassen sich über „Vorlage bearbeiten“ (`edit-template`) freigeben. Ein `change` mit `scope: 'template'` bedeutet, dass der Kopf- oder Fußbereich aller Seiten geändert wurde.

## Symbolleiste und Slots für den Host

Die obere Leiste enthält Rückgängig und Wiederholen, die Geräteansicht in der Mitte sowie Hilfe und Ausgabe als Symbolschaltflächen. Die Theme-Schaltfläche erscheint, wenn der Host ein Theme über `theme` übergibt. Das Beispiel übergibt keins. Eigene Host-Elemente wie Seitenauswahl und Sprachwechsel kommen über Slots in dieselbe Zeile.

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Seiten"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Sprache"></sf-dropdown>
</sf-editor>
```

- `start` steht am Zeilenanfang vor Rückgängig und Wiederholen.
- `actions` steht am Zeilenende vor Hilfe, Ausgabe und Theme.
- `page` zeigt rechts die Seiteneinstellungen an, solange kein Block ausgewählt ist (siehe [Seiteneinstellungen](#seiteneinstellungen)).

Wie bei `sf-header-page` übernimmt der Editor die Slot-Elemente bei seiner ersten Verbindung mit dem DOM. Weitere Elemente fügen Sie mit `setSlot(name, element)` hinzu. Die Elemente in der Leiste haben die Größe `1/2`.

Der Host übergibt den Seitennamen und den dazugehörigen Untertitel über `heading` und `caption`. Beide erscheinen am Anfang der Zeile.

```html
<sf-editor heading="Startseite" caption="Website · Entwurf"></sf-editor>
```

Daneben steht „Vorlage bearbeiten“ als dezenter Textlink ohne Symbol.

Die Bibliothek links enthält die Kategorien von SIMAI Framework mit Symbol und Anzahl der Blöcke. Oben erscheinen Favoriten und zuletzt verwendete Blöcke. Sind die Favoriten leer, sehen Sie einen kurzen Hinweis. Eine Kategorie öffnet sich an Ort und Stelle und führt mit „Zurück“ zur Übersicht. Suchtreffer nennen ihre Kategorie. Blockvarianten erscheinen als Karten mit einem Vorschaubild aus der jeweiligen Variante. Am Stern „Zu Favoriten hinzufügen“ erkennen Sie den Zustand. Aktiv erscheint er mit einer dezenten Hintergrundfarbe und dünner Umrandung, das Sternsymbol behält seine Kontur.

Die Seite erscheint als Blatt mit Schatten auf ruhigem Hintergrund. Der ausgewählte Block erhält eine Umrandung. Über ihm erscheint eine schwebende Leiste mit Pfad, Ziehgriff, Pfeilen nach oben und unten, Duplizieren und „Mehr“. Rechts stehen Symbol, Name und Kategorie des Blocks sowie die Tabs „Parameter“, „JSON“ und „HTML“. Die Felder sind nach „Inhalt“, „Layout“ und „Erweitert“ gruppiert. Jedes Feld zeigt einen Punkt für die Herkunft des Wertes, „Zurücksetzen“ und die Verknüpfung zu SIMAI Framework in kleiner Festbreitenschrift. „Zurücksetzen“ übernimmt bei einem aus einer Variante eingefügten Block den Variantenwert, danach greifen die Werte des Themes und des Typs. Eine Instanz eines Websiteblocks zeigt nur die vom Block-Builder freigegebenen Parameter, ohne „Zusätzliche Klassen“.

## Seiteneinstellungen

Solange kein Block ausgewählt ist, zeigt das rechte Panel die Seiteneinstellungen an. Der Host übergibt sie als Eigenschaft `pageSettings` (Attribut `page-settings`) oder als Markup im Slot `page`.

```js
editor.pageSettings = {
  name: 'Startseite', address: '/', status: 'Entwurf · Änderungen unveröffentlicht',
  template: {value: 'main', options: [{value: 'main', text: 'Standard mit Kopf- und Fußbereich'}, {value: 'none', text: 'Ohne Kopf- und Fußbereich'}]},
  theme: {label: 'Standard', settings_url: '/admin/site'},
  publish: {note: 'Bis zur Veröffentlichung sehen Besucher die bisherige Version.'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

Alle Schlüssel sind optional. Das Panel blendet nicht übergebene Angaben aus. Bei einer Vorlage mit `options` erscheint eine Auswahlliste, sonst der Vorlagenname. Beim Theme sehen Sie den Namen und einen Link zu den Einstellungen. Eine Änderung von Name, Adresse oder Vorlage meldet der Editor als `sf-editor-page-change` mit `{key, value}`. `key` ist `name`, `address` oder `template`. „Veröffentlichen“ und „Verlauf“ lösen `sf-editor-page-action` mit `{action}` (`publish` oder `history`) aus. Der Host speichert die Änderung und setzt `pageSettings` erneut. Ohne Einstellungen und ohne Inhalt im Slot `page` zeigt das Panel einen kurzen Hinweis.

```html
<sf-editor>
  <div slot="page">…eigene Seiteneinstellungen…</div>
</sf-editor>
```

## Rechte und Theme

Der Host vergibt die Rechte. Mit `layout: false` darf der Autor nur innerhalb der Textbereiche (`layout.area`) schreiben. Die übrigen Bereiche erscheinen gedimmt mit Schloss und Erklärung. Über `reasons` kann der Host eigene Erklärungen für gesperrte Bereiche hinterlegen.

Der Editor liest das Theme. Dessen Standardwerte bilden eine Ebene bei der Ermittlung des jeweiligen Wertes. Die Attribute des Themes werden auf die gerenderte Seite übertragen. `settings_url` führt zum Bearbeiten des Themes.

## Einfügen, Verschieben und Spalten

Derselbe Katalog öffnet sich über „+“ zwischen Blöcken, über „/“ in einer leeren Zeile und über die Bibliothek links per Ziehen oder Klick. „+“ und „/“ zeigen dieselben Kategorien wie die Bibliothek. Eine Kategorie mit Symbol und Blockanzahl öffnet sich an Ort und Stelle. Mit „Zurück“ oder in einem leeren Suchfeld mit `←` und `Backspace` gelangen Sie zur Kategorieübersicht. Suchtreffer nennen ihre Kategorie. „/“ im Text führt direkt zur Kategorie „Text“. Ein Typ mit `catalogue.also_in`, etwa eine Schaltfläche, erscheint in seiner eigenen und den dort genannten Kategorien. In der Suche erscheint er einmal. Der Katalog blendet Kategorien ohne passende Blöcke für die aktuelle Position aus.

Verschieben Sie einen Block am Ziehgriff. Eine Linie zeigt die Einfügeposition. Alternativ verwenden Sie Alt+↑↓ bei ausgewähltem Block oder Alt+Shift+↑↓ beim Schreiben. Legen Sie ihn am Seitenrand eines benachbarten Blocks ab, um Spalten zu bilden. „In Spalten teilen“ finden Sie auch im Menü des Ziehgriffs und im Panel.

## Parameter und Daten

Das rechte Panel zeigt die Quelle jedes Werts an: Typ, Theme, Variante, Block oder Geräteansicht. Der Umschalter für Desktop, Tablet und Smartphone zeigt die Seite in der gewählten Breite an und legt fest, für welche Ansicht Sie den Wert bearbeiten. Der Tab „Daten“ verknüpft einen Block über die Quellenschnittstelle mit einer Datenquelle des Hosts. Dort wählen Sie die Quelle, die Zuordnung der Felder, die Anzahl, den Text für leere Ergebnisse, den Vorschauzustand (Daten, leer, Fehler oder Laden) und die Verbindung mit einem Block desselben Abschnitts. Die Daten lädt der Host.

## Block-Builder

„Eigenen Block erstellen“ und „In Websiteblock umwandeln“ öffnen den Block-Builder. Stellen Sie dort aus vorhandenen Bausteinen einen Block zusammen, geben Sie ausgewählte Parameter für Autoren frei und speichern Sie ihn als Websiteblock (`sf-editor-block-save`). Änderungen an Websiteblöcken werden als neue Version gespeichert. `upgradeComposed` aktualisiert die Instanzen auf der Seite und erhält dabei die Texte und Werte der Autoren.

## Ausgabe

„Ausgabe“ zeigt die Seite als JSON, als HTML mit Utility-Klassen und als Markdown der Textbereiche. Über `output` erhalten Sie dieselbe Ausgabe.

## Tastenkürzel

Die Kürzel verwenden die Schreibweise von `data-sf-shortcut` für [Tastenkombinationen](/de/components/content/kbd/#tastenkombination-im-text). `mod` steht für `⌘` auf dem Mac und `Ctrl` in anderen Systemen, `alt` für `⌥` auf dem Mac und `Alt` in anderen Systemen. Der Editor versteht beide Schreibweisen.

| Kontext | Taste | Aktion |
|:---|:---|:---|
| Seite | `enter` / `escape` | Eine Ebene nach unten oder oben |
| Seite | `up`, `down` | Benachbarten Block auswählen |
| Seite | `alt+up`, `alt+down` | Block verschieben |
| Seite | `backspace` oder `delete`, `mod+d` | Block löschen oder duplizieren |
| Text | `enter`, `backspace` am Anfang | Teilen oder zusammenführen |
| Text | `/` | Katalog öffnen |
| Text | `alt+shift+up`, `alt+shift+down` | Block während der Eingabe verschieben |
| Überall | `mod+z`, `mod+shift+z` | Text- und Strukturänderungen rückgängig machen oder wiederholen |

## API-Referenz

Dieser Abschnitt stammt aus dem Komponentenmanifest des Pakets `editor` in Ausgabe `editor-bf638d73f3ea` auf Basis der Framework-Ausgabe `ui-da57c86bfa12`. Er wird mit der Ausgabe aktualisiert. Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine gleichnamige Eigenschaft in camelCase, zum Beispiel `searchPlaceholder` für `search-placeholder`. Die Eigenschaft zu `template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-editor>` |
| Zweck | Der SIMAI-Seiteneditor bearbeitet Layout und Text in einem Composition Document entlang der Blockhierarchie. Ein Klick auf den Text startet die Eingabe, ein Klick daneben wählt den Block aus, Esc führt nach oben und Enter nach unten. Bibliothek, „+“ zwischen Blöcken und „/“ im Text verwenden denselben Katalog mit Text, Blöcken, Gruppen, Vorschaubildern, Suche, Favoriten und zuletzt verwendeten Blöcken. Verschieben funktioniert am Ziehgriff mit Positionsmarkierung oder mit Alt+Pfeiltasten. Ablegen neben einem Block bildet Spalten. Das Parameterpanel zeigt die Herkunft der Werte (Typ, Theme, Variante, Block, Geräteansicht) und bearbeitet Werte je Ansicht. „Daten“ verknüpft den Block mit einer Quelle des Hosts. Der Block-Builder erstellt Websiteblöcke und aktualisiert deren Instanzen. Die Websitevorlage bearbeiten Sie ausdrücklich separat. Rechte und Theme kommen aus der Anwendung. Eine gemeinsame Änderungshistorie, Ausgabe als JSON, HTML und Markdown. |
| Vertrag | `smart.editor`, Version `1.6.3` |
| Bereitstellung | Paket `editor` (`SF_BOOT_CONFIG.packages.editor`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell, die API kann sich zwischen Ausgaben ändern |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |

### Attribute

- `template` — `string`, Standard `default`. Name der Rendervorlage. `default` ist integriert.
- `root-class` — `string`, standardmäßig leer. Eigene CSS-Klassen für das gerenderte Element.
- `root-style` — `string`, standardmäßig leer. Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`.
- `screen` — `string`, Standard `desktop`. `desktop` (lg), `tablet` (md) oder `phone` (xs) bestimmt, für welche Geräteansicht die Seite gerendert und ihre Werte bearbeitet werden.
- `readonly` — `boolean`, Standard `false`. Öffnet die Seite schreibgeschützt. Bibliothek, Einfügen, Verschieben, Löschen, Parameter, Upload und Speichern sind deaktiviert. Auswahl, Struktur, Geräteansicht und Ausgabe bleiben verfügbar. Der Editor wechselt automatisch in den Schreibschutz, wenn die Dokumentschnittstelle `rights.save: false` meldet oder die Sprache nicht in `rights.languages` enthalten ist.
- `preferences-key` — `string`, standardmäßig leer. Speicherort für Favoriten und zuletzt genutzte Blöcke über SF.Preferences (sf-editor/&lt;key&gt;). Bei leerem Wert bleiben die Daten nur während der Sitzung erhalten.
- `heading` — `string`, standardmäßig leer. Name der bearbeiteten Seite aus der Anwendung, am Anfang der oberen Leiste.
- `caption` — `string`, standardmäßig leer. Kurzer Text unter dem Titel, etwa der Ablageort oder Status der Seite, aus der Anwendung.
- `label` — `string`. Zugänglicher Name der Seite.
- `document` — `object`, Standard `null`. Composition Document mit dem Profil ui-layout (layout.page oder layout.regions mit banner, main und contentinfo für eine Websitevorlage). Ein neues Dokument startet eine neue Bearbeitung. Ein vom Editor mit change gesendetes Dokument erkennt er wieder und übernimmt es.
- `types` — `array`, Standard `[]`. Eigene Blocktypen der Anwendung zusätzlich zu den Typen von SIMAI Framework. Die Renderer stehen in renderers.
- `renderers` — `object`, Standard `null`. Renderer der Anwendungstypen. So rendert der Editor die Seite wie die Website.
- `editor-manifests` — `array` aus `object`, Standard `[]`. Parameterbeschreibungen für eigene Blocktypen oder Ersatz für integrierte Beschreibungen. Sie steuern den Aufbau des Parameterpanels.
- `site-blocks` — `array`, Standard `[]`. Websiteblöcke aus dem Block-Builder. Im Katalog erscheint jeweils die neueste Version.
- `words` — `object`, Standard `null`. Texte für Blöcke der Anwendung je Sprache.
- `rights` — `object`, Standard `null`. Von der Anwendung übergebene Bearbeitungsrechte. layout false beschränkt die Bearbeitung auf Textbereiche. template false sperrt die Websitevorlage. builder false blendet den Block-Builder aus. Die Anwendung verwaltet die Rollen.
- `theme` — `object`, Standard `null`. Das Theme der Website liefert Standardwerte und Attribute für die gerenderte Seite. Der Editor liest es, und settings_url führt zu den Einstellungen.
- `media` — `object`, Standard `null`. Upload-Anbindung des Hosts neben der Dokumentschnittstelle. Das Bildfeld erhält eine Upload-Schaltfläche, sendet die Datei per `upload(file)` und übernimmt die zurückgegebene Medienreferenz. Die Arbeitsfläche ermittelt die Medien-URL über `url(ref)`. Ohne Anbindung ist der Upload verborgen und die Referenz bleibt als undurchsichtiger String erhalten.
- `page-settings` — `object`, Standard `null`. Einstellungen für das Parameterpanel, solange kein Block ausgewählt ist: Name und Adresse (bearbeitbar), Websitevorlage (Auswahlliste bei `options`), Theme mit Link zu den Einstellungen, Veröffentlichung und Verlauf. Die Anwendung speichert Änderungen, die sie per `page-change` und `page-action` erhält, und setzt die Einstellungen erneut. Ohne Einstellungen oder Slot-Inhalt in `page` zeigt das Panel einen kurzen Hinweis.

### Methoden

- `select(args?: object)` gibt `object` zurück. Wählt einen Block wie durch einen Klick aus. Ohne ID hebt die Methode die Auswahl auf.
- `edit(args: object)` gibt `object` zurück. Setzt den Cursor an das Ende des Textblocks.
- `insert(args: object)` gibt `object` zurück. Fügt einen Block mit Typ und optionaler Variante nach einem Block oder an der ersten geeigneten Stelle ein. Der Ergebniswert ist die ID des neuen Blocks.
- `undo()` gibt `object` zurück. Macht einen Schritt rückgängig (mod+Z, auf Apple-Geräten ⌘Z, sonst Ctrl+Z). Texteingabe und Struktur verwenden eine gemeinsame Historie.
- `redo()` gibt `object` zurück. Wiederholt einen Schritt (shift+mod+Z, auf Apple-Geräten ⇧⌘Z, sonst Ctrl+Shift+Z).
- `setParameter(args: object)` gibt `object` zurück. Legt einen Blockparameter fest, bei geräteabhängigen Werten für die gewählte Ansicht.
- `editTemplate(args?: object)` gibt `object` zurück. Startet oder beendet mit false die Bearbeitung des Kopf- und Fußbereichs aller Seiten.
- `buildBlock(args?: object)` gibt `object` zurück. Öffnet den Block-Builder für einen neuen Websiteblock, einen Block aus der Auswahl oder einen bestehenden Websiteblock, der überall aktualisiert werden soll.
- `output(args: object)` gibt `object` zurück. Liefert die Seite als JSON, HTML mit Framework-Klassen oder Markdown des Textes. Der Ergebniswert ist Text.

### Ereignisse

Alle Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben in den Ereignisnamen beschreibt das Glossar [Namen und gemeinsame Begriffe](/de/guide/smart-components/names/). Die allgemeinen Ereignisse stehen im [Komponentenmodell unter Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. Die Seite wurde geändert. Die Anwendung speichert `{document, reason, scope}`. Bei scope template betrifft die Änderung den Kopf- oder Fußbereich aller Seiten.
- `sf-editor-select` — `detail`: `{ ids: array }`. Ein Block wurde ausgewählt. Ohne Auswahl ist `{ids}` leer.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. Ein Websiteblock wurde gespeichert. Übernehmen Sie das Manifest in site-blocks.
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`. Eine Seiteneinstellung wurde geändert. Speichern Sie sie und setzen Sie `page-settings` erneut.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. Die Schaltfläche für Veröffentlichung oder Verlauf wurde betätigt. Die Anwendung führt die Aktion aus.

### Barrierefreiheit

- Rolle: Gruppe (`group`).
- Zugänglicher Name: intern.
- Tasten: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- Fokus: Die Seite ist ein Tabstopp. Enter und Esc wechseln in die nächsttiefere oder -höhere Ebene, Pfeiltasten zu Nachbarblöcken. Mit Tab wechseln Sie durch die Bedienfelder. Die Statuszeile kündigt Änderungen an.

### Minimales Markup

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Quelle

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## Siehe auch

- [Inhaltseditor](/de/pro/editor/editor-content/) beschreibt den bisherigen Editor und den Wechsel zu `<sf-editor>`.
- [Eigene Blöcke](/de/sets/editor/blocks/) erklärt, wie Sie einen Block für den Katalog erstellen.
- [Layouteditor](/de/guide/layouts/editor/overview/) beschreibt die Bausteine des Editors.
