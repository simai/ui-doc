---
title: "Inhaltsblöcke"
description: "Inhaltstypen im Layout, ihre Felder, Renderer und Prüfregeln."
---

# Inhaltsblöcke

Artikel, Anleitungen und Nachrichten verwenden dasselbe Dokumentformat wie Layouts, mit dem Profil `structured-content`. Schema (Document v1), IDs, Validierung, kanonische Darstellung und Fingerabdruck bleiben gleich. Die zusätzlichen Blocktypen sind jeweils in Version 1.0.0 im Typregister des Frameworks eingetragen. Der Recipe-Vertrag und sein Fingerabdruck bleiben unverändert.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Wie beginnen?"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Vor dem Start"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Sparen Sie die Arbeit."}]}}]}}
    ]}
  }
}
```

Ein Block ist ein Aufruf: im `data` – der Inhalt, im `props` – die Parameter, und der Parameter wird nur dann gespeichert, wenn er vom Standardwert abweicht. Wo im SIMAI Framework-Component ein Wort für den Parameter existiert, nimmt der Block dieses Wort; in allen anderen Fällen gelten die Namen von Docara.

Die Erstellung solcher Seiten ist im [Seiteneditor](/de/sets/editor/editor/) bequem.

## Arten von Inhaltsblöcken

| Typ | Inhalt (`data`) | Parameter (`props`) | Bereiche | Was wird gezeichnet? |
| :--- | :--- | :--- | :--- | :--- |
| `content.document` | `title` |  | `default` | `article`, Überschrift — `h1` |
| `content.paragraph`, `content.heading` | `content` (Text), dem Header `level` (1–6) |  |  | `p`, `h1`–`h6` |
| `content.list` |  | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content` (Text) |  | `default`: geschachtelte Blöcke | `li` |
| `content.quote` |  |  | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` |  | Komponente `highlight` |
| `content.divider` |  |  |  | Komponent [Trenner](/de/components/content/content-divider/) |
| `content.table` | `rows` (Zellen – Text), `caption` | `header` (row, column, both, none), `align` (start, center, end – je Spalte), `widths` (relatives Gewicht jeder Spalte, für Seitenausgaben) |  | Utility `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) |  | Komponente [Abbildung](/de/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (Bytes), `value` (Speicherschlüssel) |  |  | Zeile [`sf-file-download`](/de/smart/actions/download-file/): Symbol nach Typ, Name, Größe; ohne Adresse und ohne Namen – nichts |
| `content.alert` | `title` (Text) | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | Klassen `sf-alert` |
| `content.details` | `summary` (Text) | `open`, `layout` (surface, lines) | `default` | `details`: wird ohne Skript aufgeklappt |
| `content.tabs` | `label` |  | `tabs`: `content.tab` | Komponente `tabs` |
| `content.tab` | `label` |  | `default` | Registerkarte-Leiste |
| `content.steps` |  | `current`, `layout` (timeline, list) | `steps`: `content.step` | Komponente [Schritte der Anleitung](/de/components/content/procedure/) |
| `content.step` | `title` (Text) |  | `default` | Schritt der Verfahrensweise |
| `content.grid` |  | `columns` (1–4), `gap` (0–4) | `default` | Utilities `grid`, auf dem Telefon eine Spalte; ein Block, der nichts darstellt, erhält keine Zelle |
| `content.card` | `title` (Text), `action_icon`, `action_label`, `action_href` — Kartenkopf: Überschrift und eine Symbolknopf am Ende; der Knopf wird gezeichnet, wenn alle drei Felder der Aktion festgelegt sind | `variant` (default, plain) | `default` | Komponente [Karte](/de/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | Hilfsklassen `grid` und Komponente `figure` |
| `content.html` | `markup` |  |  | Untermenge html@1 |
| `content.diagram` | `source` | `engine` (mermaid), `title` |  | Rendere, der den Host registriert |
| `content.math` | `source` (TeX) | `label` |  | Rendere, der den Host registriert |
| `content.outlet` |  |  |  | Stelle, wo der Mockup die Seite zeichnet |

Textfelder (`content`, `title`, `summary`, `caption` und Tabellenzellen) enthalten [strukturierten Text](/de/guide/layouts/content-and-data/structured-text/). Für sämtliche Links und Bildadressen gelten die URL-Regeln des Dokuments. Unzulässige Adressen führen zum Fehler `unsafe_url`.

Ein Block ohne Daten zeigt nichts an. Eine Datei ohne Adresse und ohne Namen wird auf der Seite wie ein leerer Absatz nicht dargestellt: Sie nimmt keinen Platz ein, wird keine Gitterzelle und verschiebt die Abstände der Nachbarn nicht. Die Speicheradresse (`media:<id>`) wird nie anstelle des Namens ausgegeben. Im Editor bleibt eine solche Datei eine Zeile mit Symbol und leerem Namen, damit sichtbar ist, was auszufüllen ist. Gitter (`content.grid` und `layout.grid`) geben einem Block, der nichts darstellt, keine Zelle.

## Regeln über das Typschema hinaus

- `content.list-item`, `content.tab` und `content.step` befinden sich ausschließlich in ihrem Elter, sonst — `content_parent_invalid`.
- Im Vorlage nicht mehr als ein `content.outlet` (`outlet_duplicate`); dieser Typ ist nur im Vorlage erlaubt.
- `content.html` — expliziter Ausgang für die fertige Markierung. Bei der Ausgabe wird die HTML-Regel html@1 generell gelöscht, einschließlich `sf-input-rich`: `p h2 h3 h4 strong em a[href] ul ol li blockquote br` und keiner weiteren Attribute, außer dem sicheren `href`. Schlüssel ist `markup`: Der Schlüssel `html` ist im Dokument überall verboten. Der Konverter erzeugt diesen Block nicht automatisch – nur auf direkte Bitte des Autors.

## Prüfsuite für den Renderer

Renderer-Framework (`SF.Composition.validate` und `SF.Composition.render`) – Referenz. Ein Renderer in einer anderen Sprache, beispielsweise auf dem Server, wird mit einer Menge von `contracts/conformance/structured-content/` aus `simai/ui-source` überprüft: In jedem Fall – ein Dokument als Eingabe und erwartete HTML- und Diagnose-Ausgabe, plus ein Vergleichsregel für HTML. Der Test wurde bestanden – die Seite aus jedem Renderer ist identisch.

## Diagramme und Formeln

Der Diagramm-Engine und die Menge an Formeln trägt das Framework nicht mit, weshalb `content.diagram` und `content.math` registrierte Typen sind: der Renderer liefert den Host und lädt die entsprechenden Dateien selbst (in der Liste `assets` erscheinen `composition/diagram` und `composition/math` als Ergebnis).

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Ohne Renderer `render` gibt `renderer_unavailable` an und zeichnet an der Stelle des Blocks nichts.

## Seite innerhalb eines Layouts

`layout.region` — Bereich des Layouts mit seinen eigenen Blöcken. Die Seite, die aus dem Außenbereich kommt, wird in `content.outlet` platziert: Ein Layout dient mehreren Seiten, und der Autor der Seite ändert das Layout nicht.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

Die Seite des Dokuments muss den Profil `structured-content` haben, sonst `outlet_content_invalid`. Sie wird durch den gleichen Register überprüft und gezeichnet, ihre Hinweise kommen unter `$.content`, und ihre Dateien werden den Dateien des Vorlagenpaketes hinzugefügt. Eine falsche Seite bei der Ausgabe wird nicht gezeichnet.

## Parameter im Editor

Jedem Typ mit Parametern gehört ein Editor-Manifest an: pro Parameter ein Feld mit `key`, `choices`, `default` und Sichtbarkeitsbedingung, wobei jedes Feld einen der veröffentlichten Typen (Auswahl, ganzzahlige Zahl, Text, Schalter) darstellt. Aus diesem Editor-Manifest erstellt der Inhaltseditor die Formularstruktur für die Parameter des Blocks.

Bei `content.table` werden die Ausrichtung `align` und die Breiten `widths` je Spalte festgelegt: Im Manifest sind das Felder mit `each: "column"`, und der Editor bearbeitet sie direkt in der Tabelle. Ein einzelner Wert statt einer Liste (`"align": "center"`, `"widths": 40`) gilt als dieser Wert für jede Spalte; das Dokument selbst schreibt die Prüfung nicht um. Die Adressfelder von Bild und Datei sind mit `property.format: "media"` gekennzeichnet: Der Editor kann dort einen Upload anbieten, eine gewöhnliche Adresse bleibt gültig. Mehr dazu im Abschnitt [Editor-Manifest](/de/sets/editor/blocks/#editormanifest).
