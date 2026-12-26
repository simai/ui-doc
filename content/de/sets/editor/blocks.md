---
title: "Eigene Blöcke"
description: "Vorlage, Generator und Prüfung für eigene Knotentypen, die neben den Typen von SIMAI Framework in Seiten und Layouts verwendet werden."
---

# Eigene Blöcke erstellen

Im Seiteneditor fügen Autoren Blöcke wie Überschrift, Karte, Spalten oder Tabelle ein. Entwickler können den Katalog von SIMAI Framework um eigene Blöcke erweitern. Diese erscheinen neben den integrierten Blöcken und bringen eigene Varianten, Parameter und Daten mit.

Ein **Block** ist hier ein eigener Composition-Knotentyp, der mit dem Toolkit für Blockentwickler erstellt wird. Er steht neben den Typen von SIMAI Framework in einer Seite (Profil `structured-content`) oder einem Layout (Profil `ui-layout`). `SF.Composition.render` und die vorhandenen Editoren verarbeiten ihn wie die integrierten Typen. Eine Recipe-Vorlage ([Block](/de/guide/layouts/building/block/)) besteht hingegen aus vorhandenen Knoten und hat kein eigenes Manifest.

Ein Block verwendet die vorhandenen Formate von SIMAI Framework:

- **Typmanifest** (`simai.composition.type-manifest`, Schemaversion 1) mit Name, Daten, Parametern, Slots, Renderer und Ressourcen ([Typmanifest](/de/guide/layouts/reference/type-manifest/)).
- **Editormanifest** (`simai.composition.editor-manifest`, Schemaversion 1) mit den Feldern des Parameterformulars.
- **Renderer**, den der Host registriert. Die Funktion erzeugt aus einem Knoten HTML.
- **Prüfbeispiele** (`simai.composition.structured-content-conformance-case`, Schemaversion 1) mit Dokumenten, die den Block enthalten, und der jeweils erwarteten Ausgabe.

Das Toolkit liegt unter [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) im Repository von SIMAI Framework. Es enthält eine Vorlage als Ausgangspunkt, einen Generator und ein Prüfwerkzeug für den eigenen Block. Der Link verweist auf den Quellstand der Ausgabe `ui-1ed6b6c9a040`, für die diese Dokumentation erstellt wurde. Die Werkzeuge liegen außerhalb von `src/`, sind nicht Teil des ausgelieferten Pakets und ändern keine Modulversionen.

`sample.quote` (Zitat mit Autor) und `sample.cards` (Block mit Datenquelle, Katalogeintrag, Varianten, Layoutparametern und benanntem Slot) wurden allein mit dem Toolkit erstellt. Beide liegen unter `src/core/kits/block/` und werden im Paket `@simai-studio/ui` vollständig ausgeliefert: `distr/core/kits/block/sample-quote/` und `distr/core/kits/block/sample-cards/`. Der Host kann sie vom CDN laden, etwa von `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Schnellstart

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

Der erste Befehl erstellt einen Block aus der Vorlage. Bearbeiten Sie anschließend `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css` und `cases/`. Der zweite Befehl aktualisiert die Sollausgabe in den Prüfbeispielen. Prüfen Sie danach den Diff. Der dritte Befehl prüft den Block.

Standardmäßig prüft das Werkzeug gegen `src/` in derselben Kopie des Repositorys. Mit `--framework <Ordner>` können Sie einen anderen Build von SIMAI Framework verwenden, etwa das veröffentlichte Paket (`--framework ../ui/distr`). `--json` gibt den Bericht als JSON aus.

## Dateien des Blocks

| Datei | Format | Inhalt |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | Name, Version, Kategorie, Modus, Profile, `data_schema`, `props_schema`, Slots, Renderer, Ressourcen |
| `editor.json` | `simai.composition.editor-manifest` v1 | Ein Feld pro Parameter |
| `words.json` | `simai.composition.editor-words` v1 | Feldbeschriftungen je Sprache |
| `renderer.mjs` | ES-Modul | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | Eigenes Stylesheet des Blocks als Ressource |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | Dokument und erwartete Ausgabe |

## Namensräume

Ein Typname besteht aus mindestens zwei kleingeschriebenen Segmenten nach dem Muster `<inhaber>.<name>`. Das erste Segment kennzeichnet den Inhaber des Typs:

- `content.*` für Inhaltstypen von SIMAI Framework ([Inhaltstypen](/de/guide/layouts/content-and-data/content-types/)).
- `layout.*` für Layouttypen von SIMAI Framework.
- `smart.*` für Smart-Komponenten von SIMAI Framework in Composition.
- `<produkt>.*` für eigene Typen im Namensraum des jeweiligen Produkts, etwa `acme.price-card` oder `sample.quote`.

Die Prüfung lehnt reservierte Namensräume und Typnamen ab, die bereits in SIMAI Framework vorkommen (`type_namespace_reserved`, `type_taken`). Der Namensraum kennzeichnet den Inhaber. Wo ein Block eingesetzt werden kann, bestimmen `category` (`content` oder `layout`) und `profiles`. Ein Inhaltsblock verwendet `category: "content"` und passt in jeden Slot für Inhalte. Seine Profile enthalten `structured-content` und zusätzlich `ui-layout`, falls er auch in einem Layout stehen kann.

## Daten, Parameter und Formular

Ein Knoten ruft den Block mit seinem Inhalt in `data` und seinen Parametern in `props` auf.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema` und `props_schema` sind geschlossene Objekte (`type: "object"`, `additionalProperties: false`). Der Composition-Validator berücksichtigt `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties` und `additionalProperties: false`. `title`, `description` und `default` dienen als Erläuterungen. Andere Schlüsselwörter wie `format`, `$ref` oder `anyOf` würde der Validator ignorieren. Damit könnten Dokumente die Prüfung trotz eines beabsichtigten Verbots bestehen. Die Toolkit-Prüfung lehnt solche Schlüsselwörter deshalb ab (`schema_keyword_unsupported`). Schlüssel, die das Dokumentformat überall verbietet, etwa `html`, `script`, `class`, `token` und `password`, sind auch im Block unzulässig (`schema_key_forbidden`).

Entspricht ein Parameter seinem Standardwert, wird er weggelassen. Das Feld im Editormanifest hält den Standardwert fest. Fehlt der Schlüssel, gibt der Renderer denselben Wert aus.

### Editormanifest

Jeder Parameter und jeder skalare Pflichtschlüssel der Daten benötigt ein Feld. So kann ein Formular anhand des Editormanifests einen vollständigen Block erzeugen. Fehlt ein Pflichtfeld, meldet die Prüfung `form_required_field_missing`.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` bindet die Feldliste an eine genaue Typversion. Der Eigenschaftstyp in `property` und gegebenenfalls `choices` bestimmen den Feldtyp:

| Feldtyp | `property` | `choices` | Darstellung |
|:---|:---|:---|:---|
| Auswahl | `string` 1 oder 2 | erforderlich | Auswahlliste |
| Ganzzahl | `integer` 1 | entfällt, `min` und `max` sind erforderlich | Zahlenfeld |
| Text | `string` 2 | entfällt, `max_length` (bis 2000) ist erforderlich | Textfeld |
| Schalter | `boolean` 1 | entfällt | Schalter, `false` wird weggelassen |

Zwei optionale Feldschlüssel:

- `property.format: "media"` – das Feld enthält eine Adresse, die der Host aus seinem
  Speicher füllen kann: Ein Upload liefert einen Verweis `media:<id>`. Eine gewöhnliche Adresse ist in einem solchen
  Feld ebenfalls gültig. So sind `src` bei `content.figure` und `content.media` sowie
  `href` bei `content.file` deklariert.
- `each: "column"` – ein Wert je Tabellenspalte: ein Array mit einem Eintrag für jede
  Spalte des Tabellenfelds des Blocks, jeder Eintrag in der Art des Felds. Das ist nur bei
  Auswahl und Ganzzahl möglich (sonst `editor_each_kind`), und das Tabellenfeld muss
  daneben stehen, nicht das Feld selbst sein (`editor_each_no_table`). Ein solches Feld wird
  zusammen mit der Tabelle bearbeitet: Es hat kein Ersatzfeld im Formular. Ein einzelner Wert
  statt eines Arrays wird akzeptiert und gilt als dieser Wert für jede Spalte.

`owner` bezeichnet den Inhaber des Blocks (`<produkt>/<name>`). Bei integrierten Feldern ist es `simai/framework`. Ein abweichender Wert führt zu `editor_owner_foreign`. Die Feldbeschriftungen stehen im Sprachwörterbuch. Für jede Sprache liefert `words.json` die Texte zu `label_key`, `help_key` und `<label_key>.<choice>` für jede Auswahloption. Der Host registriert diese Texte wie bei anderen Komponenten:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

Die Prüfung erstellt zu jedem Blockknoten aus den Prüfbeispielen ein Formular. Sie verwendet `projectEditorFields` und anschließend `renderFieldFallback` für jedes Feld. Sie setzt jede Auswahloption, beide Schalterstellungen sowie den kleinsten und größten ganzzahligen Wert in das Dokument ein. Das Dokument muss dabei jedes Mal gültig bleiben (`form_value_breaks_document`). So fällt beispielsweise eine Auswahloption auf, die das Typschema verbietet.

## Renderer registrieren

Bei `renderer: {"kind": "registered", "name": "sample.quote"}` liefert der Host den Renderer. Dazu ergänzt er die integrierten Typen und registriert die Funktion unter diesem Namen:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry` behält die Typen von SIMAI Framework bei. Mit `createRegistry(list)` bildet die Liste das gesamte Register ([Eigener Typ](/de/guide/layouts/reference/custom-type/)). Derselbe Aufruf funktioniert auf dem Server. Der Renderer ist ein gewöhnliches Modul. Composition läuft in Node (`core/js/composition/index.mjs` im veröffentlichten Paket).

Ein Renderer erhält `{node, slots, locale, context, manifest, resolvedBindings}` und gibt einen String oder ein Promise auf einen String zurück.

- `node` ist der bereits geprüfte Knoten aus dem Dokument. Der Renderer liest ihn und muss ihn unverändert lassen. Die Prüfung kontrolliert das bei jedem Aufruf (`renderer_mutates_node`).
- `slots.<name>` enthält das von den jeweiligen Renderern erzeugte HTML der Kindknoten eines Slots. `slots.<name>List` enthält einen String je Kindknoten. Alle im Typ deklarierten Slots müssen in der HTML-Ausgabe vorkommen (`renderer_slot_dropped`).
- `locale` ist die Sprache des Dokuments. Ohne Angabe gilt `en`.
- Das äußere Element enthält `data-sf-composition-id="<knoten-id>"` genau einmal (`renderer_node_id_missing`). Über diese ID finden die Layout- und Texteditoren sowie Drag-and-drop den Knoten auf der gerenderten Seite.

Ein unregistrierter Typ erzeugt keine Ausgabe. `render` meldet `renderer_unavailable` in `node:<id>`. Die Prüfung beginnt mit diesem Fall und erkennt so Namen, die bereits ein Renderer von SIMAI Framework belegt (`renderer_name_taken`). Für einen Block als Web Component setzen Sie `"kind": "custom-element"` und geben in `name` den Element-Tag an. Composition rendert ihn mit Parametern als Attribute und führt ihn unter `hydration` im Ergebnis von `render` auf. Der Host bindet das Skript des Elements als Ressource ein.

## Slots und Inline-Formatierung

Für einen Slot geben Sie die Grenzen und die zulässigen Kinder an ([Slots und Reihenfolge](/de/guide/layouts/building/slots/)):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` listet die zulässigen Typen auf. `categories` (`content`, `layout`, `smart`) lässt ganze Kategorien zu. Ein unzulässiger Kindknoten führt zu `slot_child_type_forbidden` oder `slot_child_category_forbidden`. Liegt die Knotenzahl außerhalb von `min` und `max`, meldet die Prüfung `slot_cardinality`. Ein Blattknoten deklariert keine Slots.

Text mit Hervorhebungen und Links gehört in einen Slot mit `content.paragraph` oder anderen Inhaltstypen. Dort verwaltet ihn das integrierte Textmodell von SIMAI Framework. Es unterstützt Textabschnitte mit `strong`, `em` und `code`, Links in Textabschnitten sowie Inline-Komponenten ([Strukturierter Text](/de/guide/layouts/content-and-data/structured-text/)). Für jeden Link gilt die URL-Regel des Dokuments, der Absatzrenderer maskiert ihn, und die Editoren bearbeiten die Absätze an Ort und Stelle anhand ihrer `data-sf-composition-id`. So speichert `sample.quote` den Wortlaut des Zitats im Slot und den Autor in den einfachen Datenfeldern.

Benötigt ein Block Inline-Text in den eigenen Daten, kann er das Inline-Schema von `content.paragraph` übernehmen (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). Der Validator erkennt integrierte Typen von SIMAI Framework anhand ihrer Namen und wendet die URL-Regel darauf an. Links und Adressen in Daten eines Produkttyps prüft dessen Renderer. Die Toolkit-Prüfung setzt zu Testzwecken eine `javascript:`-Adresse in jedes Inline-Textfeld und jedes Textfeld ein, dessen Schema den Wert zulässt. Erscheint die Adresse im HTML, schlägt die Prüfung fehl.

## Ressourcen und sichere Vorschau

`assets` benennt die Ressourcen, die der gerenderte Block zusätzlich zum HTML benötigt. Verwenden Sie für Teile von SIMAI Framework dieselben Namen wie bei den integrierten Typen (`component/alerts`, `utility/table-frame`). Das eigene Stylesheet des Blocks liegt in seinem Namensraum (`sample/quote`). `render` gibt die Ressourcen des gesamten Dokuments aus, und der Host bindet die aufgelisteten Ressourcen ein. Eine Seite ohne Zitat lädt daher auch dessen Stylesheet nicht. Das Stylesheet verwendet öffentliche Variablen von SIMAI Framework (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`). So folgt der Block dem Theme und dem Dunkelmodus.

Dasselbe HTML erscheint im Editor als Blockvorschau und auf der veröffentlichten Seite. Der Renderer muss es daher sicher ausgeben:

- Alle Werte werden maskiert (`& < > " '`).
- Jede Adresse muss der URL-Regel des Dokuments entsprechen. Zulässig sind relative URLs, Fragmente sowie `http:`, `https:`, `mailto:` und `tel:`.
- Die Elemente `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link` und `template` sind unzulässig. Das gilt auch für Attribute `on*` und `style`-Werte, die etwas laden oder ausführen.

Interaktionen wie ein Karussell oder Zähler übernimmt ein Custom Element, das der Host als Ressource einbindet. Die Toolkit-Prüfung untersucht das HTML aller Prüfbeispiele sowie die Ausgabe mit absichtlich problematischen Werten in jedem Text-, Adress- und Inline-Feld (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`).

## Versionen

`version` in `type.json` ist die Blockversion. `type_version` in `editor.json` muss exakt übereinstimmen (`editor_type_registration_mismatch`). Ein Dokument speichert den Typnamen ohne Version. Gespeicherte Dokumente müssen bei jeder späteren Version unter demselben Namen gültig bleiben und dieselbe Ausgabe erzeugen. Deshalb gelten die Regeln des Konformitätskits ([Versionen und Prüfsummen](/de/guide/layouts/reference/versions/)):

- **Patch** für Renderer-Korrekturen, welche die HTML-Ausgabe aller Prüfbeispiele erhalten, für neue Prüfbeispiele und korrigierte Texte.
- **Minor** für optionale Datenfelder oder Parameter, zusätzliche Auswahloptionen oder ein höheres `max` eines Slots. Alle bisherigen Prüfbeispiele bestehen unverändert.
- **Major** für Änderungen, die ein gespeichertes Dokument ungültig machen oder anders darstellen. Dazu zählen entfernte oder umbenannte Schlüssel, neue Pflichtschlüssel, entfernte Optionen und geändertes HTML eines vorhandenen Beispiels. Soll der Typname gleich bleiben, muss der Host zuerst seine Dokumente migrieren. Bei einem neuen Typnamen bleibt der alte registriert, solange noch Dokumente darauf verweisen.

Eine Abweichung meldet die Prüfung als `case_html_mismatch`. Ist die Änderung beabsichtigt, aktualisieren Sie die Beispiele mit `--update` und erhöhen Sie die Version.

## Unbekannte Typen bleiben undurchsichtig

Kennt der Host einen Typ nicht, bewahrt er ihn unverändert:

- `validate` meldet `type_unknown` für den Knoten. Das Dokument ist ungültig, und `render` gibt nichts aus. Eine Seite erscheint nie nur teilweise.
- Der frühere Inhaltseditor `sf-editor-content` ([Inhaltseditor](/de/pro/editor/editor-content/)) zeigt beim unbekannten Knoten einen Platzhalter mit dem Typnamen. Daten und Slots bleiben bytegenau erhalten, der Host kann den Knoten als Ganzes verschieben oder löschen. Der Texteditor behandelt unbekannte Inline-Elemente ebenso.
- Die Prüfung meldet den unbekannten Typ. Beim Speichern gehen seine Daten nicht verloren.

Damit übersteht ein Dokument auch das Speichern beim Host, dem sein Blocktyp fehlt. Die Prüfung verlangt dieses Verhalten von der Laufzeit. Ein Host ohne Block lehnt das Beispieldokument vollständig ab (`unknown_not_refused`, `unknown_drawn`). Dasselbe gilt für einen unbekannten Typ in einem Slot des Blocks. Beim Speichern bleibt dieser Knoten unverändert (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`). Der Renderer lässt sämtliche Knoten bytegenau unverändert (`renderer_mutates_node`).

## Vorlage und Generator

`node kits/block/new.mjs <produkt>.<name> <ordner>` kopiert `kits/block/template/` mit dem Beispielblock `product.block-name` in einen neuen Ordner. Dabei trägt der Generator den Blocknamen in allen verwendeten Schreibweisen ein, vom Typ- und Renderernamen über Textschlüssel, Inhaber und Ressourcenname (`<produkt>/<name>`) bis zu Klassennamen. Namensräume von SIMAI Framework weist er zurück (`block_namespace_reserved`). Bestehende Ordner mit Inhalt überschreibt er nicht (`block_folder_not_empty`). Passen Sie anschließend Schemata, Felder, Texte und HTML an. Ergänzen Sie Prüfbeispiele und prüfen Sie Ihren Block.

## Prüfung

`node kits/block/check.mjs <blockordner>` führt in der Composition-Laufzeit von SIMAI Framework fünf Prüfgruppen aus:

| Gruppe | Was sie prüft |
|:---|:---|
| `manifest` | `type.json` gegen das veröffentlichte Schema, Namensraum, geschlossene Schemata und zulässige Schlüsselwörter, `editor.json` über `validateEditorManifest` sowie Feldtypen |
| `renderer` | `renderer.mjs` exportiert eine Funktion. Vor der Registrierung erzeugt der Typ keine Ausgabe. Danach rendert er den Block mit seiner `id` und seinen Slots. |
| `form` | Jeder skalare Pflichtschlüssel hat ein Feld. Das Formular wird für jeden Knoten aus den Beispielen erstellt. Alle angebotenen Werte ergeben gültige Dokumente. Die Sprachtexte sind vorhanden. |
| `output` | Alle Prüfbeispiele folgen dem Konformitätskit für `valid`, HTML, Diagnosen und Ressourcen. Auch mit problematischen Eingaben bleibt die Ausgabe sicher. |
| `unknown` | Unbekannte Typen werden wie oben beschrieben behandelt. |

Kann eine Gruppe nicht ausgeführt werden, meldet sie `SKIP` mit Begründung. Damit besteht der Block die Prüfung nicht. `WARN` nennt sinnvolle Ergänzungen, etwa einen Parameter ohne Feld, eine ungetestete Auswahloption, einen fehlenden Sprachtext oder ein fehlendes Beispiel für eine abgelehnte Eingabe.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

Der Exitcode ist 0 bei bestandener und 1 bei fehlgeschlagener Prüfung. Bei 2 konnte die Prüfung nicht ausgeführt werden. Die Tests des Toolkits (`tests/block-author-kit.test.mjs`) prüfen ein Beispiel, die Vorlage und gezielt veränderte Kopien des Beispiels.

## Siehe auch

- [Eigener Typ](/de/guide/layouts/reference/custom-type/) registriert Typ und Renderer.
- [Typmanifest](/de/guide/layouts/reference/type-manifest/) beschreibt die Felder von `simai.composition.type-manifest`.
- [Diagnosen](/de/guide/layouts/reference/diagnostics/) erklärt die Fehlercodes des Dokuments.
- [Toolkit für Blockentwickler auf GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) enthält Vorlage, Generator und Prüfung.
- [Blockbeispiele auf GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) enthält `sample.quote` und `sample.cards`.
