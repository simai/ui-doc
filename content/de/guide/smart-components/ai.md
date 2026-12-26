---
title: "Informationen für KI-Assistenten"
description: "Die maschinenlesbare Zusammenfassung simai.smart-component.ai.json enthält Regeln, Manifestbeispiele und einen Bausteinkatalog. Hier erfahren Sie, wie sie entsteht und wie KI-Assistenten sie zum Lesen und gezielten Ändern eines Manifests verwenden."
---

# Informationen für KI-Assistenten

Der Standard stellt eine kompakte maschinenlesbare Zusammenfassung bereit: `simai.smart-component.ai.json` im Schema `simai.smart-component.ai.v2`. KI-Assistenten können damit Smart-Komponenten einbinden, zu Oberflächen zusammensetzen und Regeln schreiben. Maßgeblich bleibt der vollständige Standard. Die Zusammenfassung muss mit ihm übereinstimmen.

## Die Zusammenfassung erzeugen

Bei jedem Release erzeugt das Skript `build-ai-summary.mjs` die Zusammenfassung aus vier Quellen:

- Versionen des Standards und seiner Regelliste;
- Verben des Wörterbuchs, deren Formen und Fakten des Flusses;
- Gültige Beispielmanifeste für einen Baustein, eine Datensatzansicht, das Löschen mit Bestätigung, nachgeladene Bereiche, verschachtelte Kompositionen, ein Formular mit abhängigen Feldern und eine Liste, deren Sonst-Zweig das Ergebnis auswertet. Hinzu kommen ein Layout mit Registerkarten über `<x-role>` und zwei Sprachdateien mit Rollentexten, Regelcodes mit Pluralformen sowie Beschriftungen für feste Optionen und Spalten.
- der Teilekatalog `parts-catalogue.json`, der von `build-parts-catalogue.mjs` erstellt wird – und nichts weiter zu Teilen.

Der **Katalog von Bauteilen** besteht aus echten Komponenten. Er enthält die Schnittstellen der bereitgestellten Komponenten des SIMAI Framework und seiner Sammlungen, angegeben in den Standardnamen (`real: true`, mit Quellcode), sowie Ersatzkomponenten aus den Testständen, wo keine bereitgestellte Komponente für diese Aufgabe vorliegt (`real: false`). Zeichenfolgenkonfigurationen mit Worten für Menschen – `label`, `text`, `title`, `placeholder`, `hint` – sowie die Namen, die darauf enden, sind im Schnittstelleninterface nicht enthalten: Der Katalog listet sie nach Namen in `words` auf. So sieht das KI, dass das konstante Wort dieser Einstellung im Wortdatei liegt und nicht im Manifest. Der Prüfer findet die Details in derselben Datei, daher stimmen das, was die KI zeigt, und das, was geprüft wird, überein.

Prüfung 37 hält die Zusammenfassung konsistent. Jedes eingebettete Beispiel durchläuft zusammen mit seinem Layout und seiner Sprachdatei die Prüfungen für Manifest, Komposition und Sprachdateien. Der Bausteinkatalog in der Zusammenfassung muss mit `parts-catalogue.json` übereinstimmen.

## Inhalt der Zusammenfassung

| Abschnitt | Was enthält |
| :--- | :--- |
| `model` | vier Teile der Schnittstelle, Arten `leaf` und `assembly`, Typen, geschlossene Liste der obersten Ebene Felder |
| `assembly` | Schlüssel und ihre Besitzer, abgeleitete Schlüssel, Rolleform, Regeln: Gründe, Schritte, Lesungen, Bedingungen, gleichzeitige Startvorgänge, Ablaufreihenfolge, Rahmen, Instanzcodes, Bereich |
| `host_answers`, `data_states` | Antworten des Hosts mit Quelle `cancelled` und sieben Datenzuständen |
| `events`, `verbs` | Ereignisse nach dem Verb, DOM-Namensmuster, Flow-Fakten, Verboten und alle Verben des Wörterbuchs mit Inhalt und russischem Wort |
| `page` | Knopf `data-sf-action` und drei Arten von Slots |
| `look`, `language`, `naming` | Ansicht, Reihenfolge der Sprachauswahl, Regeln für Namen, Paketpräfixe und reservierte Namen |
| `first_paint`, `saving` | Skelett und erster Baubild; gespeicherter Manifestansicht, Korrektur mit Patch, Versionen, |
| `quality_profile` | Zahlen des Qualitätsprofils: Fenster mit 300 Einträgen, 30 Knoten pro Eintrag, Zeiten der Darstellung, Tiefe der Kette 32 |
| `recipes` | Vorlagen für häufige Aufgaben |
| `do_not` | Was man nicht tun darf |
| `manifest_examples` | ganze, korrekten Manifeste mit Struktur und Dateien der Wörter: Form kopieren, nicht Namen |
| `parts_catalogue` | Teile, die eingestellt werden können: Schnittstellen, Markierung `real` und Konfigurationswörter `words` |
| `source_files` | wo liegen der Standard, der Wörterbuch, die Beispiele, der Register und der Skript selbst? |

## Auszug

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "the verb (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "role names in DOM event names", "sf- in a manifest event name"]
  },
  "recipes": [
    {"task": "open a modal from a page button",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## Verwendung der Zusammenfassung durch KI-Assistenten

1. **Das Modell lesen.** Jede Komponente bietet vier Listen an: Einstellungen, Werte, Ereignisse und Aktionen. Auf diese vier Listen beschränkt sich die KI.
2. **Bausteine aus dem Katalog verwenden.** Die KI bindet ausschließlich deklarierte Einstellungen und Werte, abonniert deklarierte Ereignisse anhand ihres Verbs und fordert deklarierte Aktionen an. Einen Baustein aus einem Partnerpaket bindet sie über die Schnittstelle `accepts` ein.
3. **Die Struktur eines Beispiels übernehmen.** Für eine neue Komposition wählt die KI das passendste Beispiel aus `manifest_examples`, behält dessen Aufbau bei und passt die Namen an.
4. **Sammlt nach Rezepten.** In `recipes` gibt es fertige Schemata: Aufzeichnungen vom Server anzeigen, Detail anzeigen oder verbergen, aus Schlüsseln ein Ergebnis berechnen, Zeilen hinzufügen oder entfernen, doppelte Absendung verhindern, wachsende Antwort anzeigen und anhalten, Partnerkomponente einsetzen, Seiten durchblättern, Spaltennamen der Tabelle benennen, Hostfehler in Wörtern ausdrücken, Port der Detailkomponente innerhalb der Komposition übergeben.
5. **Den Entwurf anhand von `do_not` prüfen.** Das Manifest darf keine Ausdrücke, Schleifen oder Zeichenkettenverkettungen enthalten. Verwenden Sie `latest` nicht zum Ändern eines Werts und benennen Sie ein Ereignis nicht nach seinem DOM-Namen. Lesbare Texte für Einstellungen, feste Auswahloptionen und Spalten gehören in die Sprachdatei. Bausteine dürfen nicht direkt miteinander verbunden werden. Neue Komponenten werden außerhalb des Produkts entwickelt.
6. **Den Wortschatz verwenden.** Das Verb für ein Ereignis stammt aus `verbs`. Ein eigenes Verb ist nur nötig, wenn keines der vorhandenen passt.

## Manifest mit einem Patch ändern

Die KI liefert Änderungen am Manifest als JSON Patch (RFC 6902). Das Werkzeug übernimmt sie so, dass unberührte Teile byteweise identisch bleiben. Der Diff zeigt damit genau die beabsichtigte Änderung. Um eine Regel zu ändern, prüft der Patch zunächst deren Kennung:

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

Steht an der erwarteten Position bereits eine andere Regel, wird der Patch verworfen. Nach einem erfolgreichen Patch durchläuft das Manifest die üblichen Prüfungen.

## Speicherort der Zusammenfassung

Zusammenfassung, Standard, Wörterbuch und kurze russische Version werden in `simai/ui-source` in das Verzeichnis `src/core/contracts/standards/simai.smart-component/<Version>/` verschoben.

## Regeln für die Bearbeitung

Allgemeine Regeln für die Arbeit mit KI im SIMAI Framework – Reihenfolge der Quellen der Wahrheit, Verboten und Abschlussbericht – im Abschnitt [Arbeit mit KI](/de/guide/standards/ai/), Anforderungen des Standards `simai.ai-development` – im [Kartierungsstandard](/de/guide/standards/map/#entwicklung-mit-ki-simai-ai-development). Für Smart-Komponenteen wird folgendes hinzugefügt:

- **Vorabvertrag.** Der Maschinenvertrag eines Komponenten – sein Manifest `component.json` und diese Zusammenfassung – dient als Ausgangspunkt; die Arbeit beginnt damit, nicht mit dem Quellcode oder einem Bildschirmablauf.
- **Nur deklarierte Schnittstellen verwenden.** Seiten und Projektcode verwenden Einstellungen, Werte, Ereignisse und Aktionen aus dem Manifest sowie öffentliche CSS-Variablen und die öffentlichen Namen von `window.SF` ([JavaScript-API](/de/guide/connection/js-api/)). Übernehmen Sie keine vermeintlichen Attribute aus anderen Bibliotheken und verwenden Sie in neuem Markup die aktuellen Namen.
- **Generierte Dateien unverändert lassen.** Bearbeiten Sie die fünf Quelldateien im Komponentenordner und generieren Sie die übrigen Dateien erneut. Siehe [Regeln für Autoren](/de/guide/smart-components/authors/).
- **Benötigte Portschlüssel deklarieren.** Deklarieren Sie jeden Schlüssel, den die Komponente liest. Ungenutzte Schlüssel für mögliche spätere Funktionen entfallen.
- **`detail` ohne JSON kopieren.** Wenn die Daten eines Ereignisses Dateien oder Datumswerte enthalten können, dürfen sie nicht durch einen JSON-Umweg kopiert werden.
- **Im Browser prüfen.** Testen Sie das Ergebnis mit dem im Projekt festgelegten Release. Geben Sie im Bericht an, welche Fälle geprüft wurden und welche noch offen sind.

## Siehe auch

- [Namens- und Alltagswörter](/de/guide/smart-components/names/) — menschliche Version von Verben und Datenwörtern.
- [Regeln](/de/guide/smart-components/rules/) – Form der Regeln, die der Abschnitt `assembly` beschreibt.
- [Studio](/de/guide/smart-components/studio/) – wie wird der Manifest beibehalten und was verändert sich bei dem Umbenennen.
- [Arbeit mit KI](/de/guide/standards/ai/) – allgemeine Regeln für die Arbeit mit KI im SIMAI Framework.
