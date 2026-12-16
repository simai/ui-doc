---
title: "Recipe, Document und HTML"
description: "Ein Seitenaufbau in drei Darstellungen: Regeln im Recipe, aufgelöste Struktur im Document und fertiges HTML."
---

# Recipe, Document und HTML

Eine Seite liegt in drei Formen vor: Bauanleitung, fertiger Knotenbaum und HTML. Hier erfahren Sie, was jede Form enthält und welche Sie speichern sollten.

## Warum drei Darstellungen?

Jede Darstellung erfüllt eine andere Aufgabe.

| Darstellung | Was speichert | Verwendet von |
| :--- | :--- | :--- |
| **Recipe** | Bauanleitung mit Vorlagen, Einfügepunkten, Varianten und Verweisen auf Einstellungen oder Inhalte | Autoren, Redaktion und Produkt |
| **Document** | Fertiger, geprüfter Knotenbaum mit ausgewählten Varianten, eingesetzten Daten und stabilen Knoten-IDs | Framework, Cache und Veröffentlichung |
| **HTML** | Fertiges Markup | Browser |

Das **Recipe** ist die Bauanleitung, das **Document** der fertige Knotenbaum, **HTML** die Ausgabe.

Für die Wahl des Speicherformats gilt:

- Verwenden Sie ein Recipe, wenn die Seite in mehreren Varianten erzeugt werden soll.
- Gibt es nur eine Variante, können Sie das Document direkt speichern.
- HTML eignet sich als Ausgabe. Die Quelldaten der Seite liegen im Recipe oder im Document.

Ein Recipe muss nicht von Hand geschrieben werden. Ein Produkt kann es aus seinen Quelldateien erzeugen. Ein statischer Websitegenerator kann beispielsweise Markdown und Einstellungen speichern und beim Build in ein Recipe umwandeln. Autoren bearbeiten ihre Quelldateien. Document und HTML entstehen bei jedem Build erneut.

## Beispiel: Artikel mit zwei Kopfvarianten

Im Artikelbeispiel verwendet das Recipe eine gemeinsame Seitenvorlage, wählt den Kopfbereich anhand einer Einstellung und fügt den Artikeltext ein. Die Einstellung `headerMode` akzeptiert `compact` oder `expanded`. Der Satz „Der Artikeltext bleibt in beiden Varianten gleich.“ stammt in beiden Fällen aus derselben Quelle.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

Das erzeugte Document enthält bereits den gewählten Kopf und den Text. Bei `expanded` umfasst die Seite einen Abschnitt mit der Überschrift „Erweiterter Artikelkopf“, der Erläuterung „Zusätzliche Zeile im Artikelkopf“ und dem Absatz „Der Artikeltext bleibt in beiden Varianten gleich.“ Bei `compact` fehlt die Erläuterung. Das Document enthält keinen Auftrag zur Variantenwahl mehr. Im Browser erscheinen beide Varianten als gewöhnliche Artikel.

Wechseln Sie die Einstellung im Beispiel und öffnen Sie „Erzeugtes Document“ oder „Erzeugtes HTML“, um die drei Darstellungen anhand derselben Daten zu vergleichen.

:::internal_preview {size="tall" title="Variante des Artikelkopfs"}
[Beispiel öffnen](/de/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.de.js" lang="javascript" title="index.js"}
:::

Die vollständigen Recipes, Quelldaten, beide Einstellungssätze und die erwarteten Documents stehen in einer [prüfbaren JSON-Datei](/de/demos/guide/composition-recipe/header-switch.json). Damit können Entwickler oder KI-Werkzeuge den Build wiederholen und das Ergebnis vergleichen. Daten und Quellverweise liefert das Projekt. Das Framework baut den Knotenbaum auf und erzeugt das HTML.

## Layoutdokument

Dokument hat den Format `simai.composition.document`. Seine Oberfläche ist für jedes Baumstruktur gleich:

| Feld | Bedeutung |
| :--- | :--- |
| `schema` | Name des Formats `simai.composition.document`, wie im folgenden Beispiel; die Version enthält `schema_version` (auch der Name mit Versionsangabe wird akzeptiert, siehe [Namens- und Versionsbezeichnungen](/de/guide/standards/map/#namen-und-versionen)) |
| `schema_version` | Version des Format: `1` |
| `id` | Dokumentenidentifikator |
| `profile` | `ui-layout` — Schnittstelle; `structured-content` — selbstständiger strukturierter Inhalt |
| `locale` | nicht erforderlicher Dokumentationssprache |
| `root` | der einzige Wurzelknoten |
| `extensions` | optionale Erweiterungen mit Namensräumen |

Jeder Knoten des Baums besteht aus den Feldern `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings` und `extensions`. Andere Felder existieren nicht – unbekannte Felder werden abgelehnt.

- `type` — registrierter Knotentyp ([Knotentyp](/de/guide/layouts/introduction/levels/#knotentyp)).
- `data` — Inhalt, beispielsweise der Text des Überschriften.
- `props` — Einstellungen der Struktur, z. B. die Anzahl der Spalten.
- `slots` — benannte Plätze für untergeordnete Knoten ([Slots und Reihenfolge](/de/guide/layouts/building/slots/)).
- `presentation` — Auswahl des Formats aus einer geschlossenen Liste: `view`, `preset`, `modifiers`.
- `bindings` — Verbindung des Felds zu einem externen Quellsystem ([Zuordnungen zu Quelle](/de/guide/layouts/content-and-data/data-sources/#bindung-an-eine-datenquelle)).

Der folgende Beispiel zeigt eine minimale Informationsseite:

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "Über das Unternehmen"}]}}
      ]}}
    ]}
  }
}
```

Achten Sie darauf: Alle `id` innerhalb des Dokuments sind eindeutig. Der Dokumentinhalt ist begrenzt: maximal 1 MiB in UTF-8, Tiefe der Verkettung bis zu 32, bis zu 2.000 Knoten und bis zu 500 Kinder pro Slot. Diese Felder und Grenzwerte werden bei der Generatorenstellung, beim Speichern des Vorlagenmodells und beim Auswerten eines oberen Fehlers überprüft.

Minimale Informationsseite aus Beispiel des Inspektors:

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.de.json" lang="json" title="Minimale Informationsseite"}
:::

**Erweiterungen.** Eine Erweiterung ist ein Schlüssel des Typs `Raum:Name`. Eine unbekannte, optionalen Erweiterung wird gespeichert, aber nicht ausgeführt. Eine Erweiterung mit `required: true`, die vom Handler nicht deklariert wurde, führt zur Abbruch der Verarbeitung: Der Handler zeigt nicht, dass er den Dokumentinhalt verstanden hat.

Der Katalog-Prüfdokument zeigt alle Hülle-Teile sofort an: strukturierten Text mit Link, Verknüpfung an externe Daten, Formatierung der Abschnitts und Erweiterung mit Namensräumen. Dies ist ein Prüfbeispiel des Framework `tests/fixtures/composition/catalog-page.json`: die Dokumentation vergleicht ihre Kopie mit ihm byte für byte.

## Siehe auch

- [Ablauf des Builds](/de/guide/layouts/introduction/document-flow/) – wie aus einem Recipe ein Document und HTML werden.
- [Ebenen des Mockups](/de/guide/layouts/introduction/levels/) – Knotentypen.
- [Versionen und Fingerabdrücke](/de/guide/layouts/reference/versions/) — Versionen und Fingerabdrücke.
