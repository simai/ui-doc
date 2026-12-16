---
title: "Leerzustand"
description: "Erklärt, warum eine Liste, ein Panel oder eine Seite leer ist: fehlende Daten, keine Treffer, fehlende Berechtigung oder ein Fehler."
---

# Leerzustand

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

Ein Leerzustand erklärt, warum an einer Stelle keine Inhalte erscheinen. Für jede Ursache zeigt die Komponente ein passendes Symbol, eine Überschrift, eine Erläuterung und bei Bedarf eine Aktion.

## Beispiel

:::example {id="smart-components/empty-state/overview" label="Vier Ursachen"}
:::

## Markup

Als Mindestangabe genügt die Ursache. Ohne `kind` gilt `no-data`:

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

Mit `heading-level` wählen Sie eine Überschriftenebene von 2 bis 6 (Standard 3). Bei einer ganzen Seite eignet sich meist Ebene 2 und bei einem Panel 3 oder 4. Die Ebene beeinflusst die Darstellung der Überschrift nicht. Übergeben Sie Aktionen als `sf-button` im Slot `actions`.

## Varianten

### Ursache

`kind`, `icon`, `heading` • [Attributreferenz](#attribute)

| `kind` | Symbol | Standardüberschrift und Erläuterung |
|:---|:---|:---|
| `no-data` (Standard) | `inbox` | „Noch keine Einträge“ / „Hier erscheinen Einträge, sobald Sie welche hinzufügen.“ |
| `nothing-found` | `search_off` | „Keine Treffer“ / „Versuchen Sie es mit einem anderen Suchbegriff oder anderen Filtern.“ |
| `no-access` | `lock` | „Kein Zugriff“ / „Wenden Sie sich an die Administration.“ |
| `error` | `error` | „Laden fehlgeschlagen“ / „Versuchen Sie es erneut.“ mit der Schaltfläche „Erneut versuchen“ |
| `first-use` | `inbox` | Einführung beim ersten Öffnen und Hauptaktion „Erstellen“ |
| `offline` | `cloud_off` | „Keine Verbindung“ mit der Aktion „Erneut versuchen“. Sobald die Verbindung zurückkehrt, wird der Versuch automatisch wiederholt. |
| `processing` | Ladeindikator | Erklärt, welcher Hintergrundvorgang läuft und wie lange er dauert. Mit `value` erscheint ein Ring mit Prozentangabe. |

Die Standardtexte richten sich nach der Seitensprache. Die deutschen Beispiele registrieren die Texte für diese Sprache. Mit `icon`, `heading` und `text` präzisieren Sie die Ursache, etwa „Noch keine Fahrzeuge“ und „Legen Sie das erste Fahrzeug an“. Für die Überschrift verwenden Sie `heading`. Das allgemeine HTML-Attribut `title` erscheint beim Überfahren als Browser-Tooltip.

:::example {id="smart-components/empty-state/kinds" label="Ursachen und eigene Texte"}
:::

Beispiele für die erste Nutzung, eine fehlende Verbindung und Daten in Vorbereitung:

:::example {id="smart-components/empty-state/more-kinds" label="Erste Nutzung, offline und Verarbeitung"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

- `size="1/2"` eignet sich für Tabellen und Panels.
- `size="1"` ist die Standardgröße.
- `size="2"` eignet sich für eine ganze Seite.

Die Größe bestimmt Symbol, typografische Rolle der Überschrift, Text und Abstände. Die maximale Breite beträgt 28rem. Sie lässt sich über `--sf-empty-state-max-inline-size` anpassen.

:::example {id="smart-components/empty-state/sizes" label="Größen des Leerzustands"}
:::

### Kompakte Darstellung

`layout`, `size`, `text` • [Attributreferenz](#attribute)

`layout="inline"` oder die Größe `1/3` ergibt eine Zeile in Höhe eines Bedienelements der Größe `1/2` mit dem Innenabstand eines Listeneintrags. Sie enthält ein kleines Symbol, `text` oder die Standardüberschrift der Ursache sowie höchstens eine Aktion als Link. Eine gesonderte Überschrift entfällt. Diese Darstellung passt in Menüs, Dropdowns und Suchergebnisse. In einer `listbox` oder einem Menü platzieren Sie die Meldung außerhalb der auswählbaren Einträge.

:::example {id="smart-components/empty-state/inline" label="Kompakte Darstellung"}
:::

## Verhalten

### Aktionen

Übergeben Sie `sf-button` im Slot `actions` oder setzen Sie die Eigenschaft `actions` auf eine Liste im Format `[{id, text, appearance}]`. Die erzeugten Schaltflächen übernehmen die Komponentengröße und senden `sf-empty-state-action` mit `{id}`. Ohne eigene Aktion zeigt `kind="error"` die Schaltfläche „Erneut versuchen“ (`id: retry`). Auch `actions = []` und Schaltflächen im Slot gelten als eigene Aktionen und unterdrücken die Standardaktion. Mit `actions = null` stellen Sie diese wieder her.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Barrierefreiheit

- Bei `live="auto"` (Standard) werden „Keine Treffer“ und Fehler als höfliche Meldung angesagt (`role="status"`). Die übrigen Ursachen bleiben stumm. Verwenden Sie `live="alert"` für Fehler infolge einer Nutzeraktion und `live="off"`, wenn die Anwendung selbst die Ansage übernimmt.
- Die Überschrift verwendet die mit `heading-level` festgelegte semantische Ebene und steht damit für die Überschriftennavigation zur Verfügung.
- Das Symbol ist dekorativ.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `kind` | Zeichenfolge | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | Bestimmt Symbol, Farbton und Standardtexte. `first-use` bietet `create`, `error` und `offline` bieten `retry`. Bei Wiederherstellung der Verbindung löst `offline` automatisch einen Versuch aus. `processing` zeigt einen Ladeindikator oder bei gesetztem `value` einen Fortschrittsring. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` ist immer einzeilig, `1/2` passt in Tabellen und Panels, `2` füllt eine Seite. Symbol, Überschrift und Text folgen der Größe. Die Abstände entsprechen stets `sf-placeholder`. |
| `icon` | Zeichenfolge | leer | — | Für `no-data` und `first-use` eignet sich das Menüsymbol des Bereichs. Ohne Angabe gilt `inbox`. Für leere Filterergebnisse bietet sich `filter_alt_off` an. Andere Ursachen behalten ihr Symbol, solange kein eigenes gesetzt wird. |
| `heading` | Zeichenfolge | leer | — | Überschrift. |
| `value` | Zahl | — | 0 bis 100 | Nur für `processing`: ganzzahliger Prozentwert zwischen 0 und 100. Mit Wert erscheint ein `sf-progress-ring`, sonst ein rotierender Indikator. Die einzeilige Form behält den Indikator bei. Der Attributname ist vorläufig. |
| `text` | Zeichenfolge | leer | — | Erläuterung. |
| `heading-level` | Ganzzahl | `3` | 2 bis 6 | Semantische Überschriftenebene. Das Aussehen bestimmt die Größe. |
| `layout` | Zeichenfolge | `block` | `block`, `inline` | Einzeilige Darstellung mit kleinem Symbol, Text und höchstens einem Aktionslink, ohne separate Überschrift. |
| `live` | Zeichenfolge | `auto` | `auto`, `alert`, `off` | `auto` kündigt nur `nothing-found` und `error` höflich an. `alert` für Fehler nach einer Aktion, `off` bei Ansage durch die Anwendung. |
| `expressive` | boolesch | nein | — | Optionaler dezenter Kreis in der Primärfarbe hinter dem Symbol. Gilt für `no-data` und `nothing-found` in Seitengröße 2. Listen, Tabellen und Karten bleiben schlicht. Standardmäßig aus. `data-sf-style="expressive"` an Wurzel oder Container aktiviert die Darstellung für enthaltene Zustände, `data-sf-style="strict"` deaktiviert sie. |
| `actions` | Liste | — | — | Liste der Aktionen. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Zeitpunkt |
|:---|:---|:---|
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | Eine Aktion wurde aktiviert. Ohne eigene Aktionen lautet die ID für `error` und `offline` `retry`, für `first-use` `create`. Bei `offline` löst das `online`-Ereignis des Fensters nach Wiederherstellung der Verbindung außerdem automatisch ein Ereignis mit `auto: true` aus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-empty-state>`, Vertrag `smart.empty-state` in Version `1.6.10` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: im Studio im Einsatz, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Beim Laden des Codes erscheint ein Blockplatzhalter. Der Server gibt `data-sf-skeleton="block"` aus. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Statusmeldung lesbar. Die Komponente vergibt den Namen. Tastatur: Tabulator, Eingabe, Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## Siehe auch

- [Leerzustände in zusammengesetzten Komponenten](/de/guide/smart-components/data/#leerzustand)

- [Ladeplatzhalter](/de/smart/feedback/skeleton/)
- [Datendarstellung](/de/sets/view/table/)
- Rezepte: [Verwaltungsoberfläche](/de/recipes/navigate/admin-frame/), [Listenende](/de/recipes/find/list-bottom/), [Erste Schritte](/de/recipes/progress/onboarding-checklist/), [Erste Seitenansicht](/de/recipes/progress/first-paint/), [Leerer Bereich und erste Aktion](/de/recipes/progress/empty-state/), [Datensatzliste](/de/recipes/find/resource-list/), [Filter im Seitenpanel](/de/recipes/find/filter-drawer/).
