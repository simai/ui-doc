---
title: "Kennzahlkachel"
description: "Zeigt eine wichtige Kennzahl mit Beschriftung, Änderung zum Vergleichszeitraum, Grenzwert, Skala und Status."
---

# Kennzahlkachel

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

Eine Kennzahlkachel hebt auf einem Verwaltungsdashboard oder einer Übersichtsseite eine Zahl hervor, zum Beispiel die Serverauslastung, belegten Speicher, Besucherzahlen im Vergleich zur Vorwoche, die Länge einer Warteschlange oder belegte Lizenzplätze. Sie zeigt Beschriftung, Wert und Einheit, Änderung zum Vergleichszeitraum, Grenzwert mit Skala sowie Status und Hinweis.

Mehrere Kennzahlen zu einem Datensatz zeigen Sie besser in einer [Liste](/de/smart/content/list/) oder Tabelle statt in mehreren Kacheln.

## Beispiel

:::example {id="smart-components/tile-metric/overview" label="Kennzahlkacheln" preview=sandbox}
:::

## Markup

Die Kachel liest ihre Daten aus Attributen. `value` erhält die Zahl und `format` bestimmt die Schreibweise:

```html
<sf-tile-metric label="Speicher" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Setzen Sie mehrere Kacheln in einen Container mit der Klasse `sf-tile-metric-grid`. Das Raster verwendet Spalten mit einer Mindestbreite von `--sf-tile-metric-min-width` (14rem). Auf dem Smartphone hat es eine Spalte.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Besucher" value="12480" previous="11020"
    format="integer" period-text="zur Vorwoche"></sf-tile-metric>
  <sf-tile-metric label="Speicher" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` formatiert den Wert in der Seitensprache, etwa `number`, `integer`, `decimal-2`, `percent` (Anteil von 0 bis 1), `compact` („1,2 Mio.“), `currency-RUB` oder `unit-gigabyte`. Andere Einheiten wie „Anfragen/s“ geben Sie über `unit` an. Mit `value-text` übergeben Sie einen bereits formatierten Wert. Änderung und Skala verwenden weiterhin die Zahl in `value`.

## Varianten

### Änderung zum Vergleichszeitraum

`previous`, `delta`, `delta-format`, `period-text`, `better` • Standardwert `percent` und `up` • [Referenz](#attribute)

`previous` enthält den Wert des vorherigen Zeitraums. Die Kachel berechnet die Änderung und zeigt einen Pfeil mit einem Wort wie „Anstieg“, „Rückgang“ oder „Keine Änderung“. Eine bereits berechnete Änderung geben Sie mit `delta` an. `delta-format` zeigt sie prozentual (`percent`), als Differenz (`absolute`) oder in beiden Formen (`both`). `period-text` nennt den Vergleichszeitraum.

Die Farbe folgt der Bedeutung der Änderung. Bei `better="up"` ist ein Anstieg positiv, etwa bei Besucherzahlen. Bei `better="down"` ist ein Anstieg negativ, etwa bei Last, Fehlern oder Wartezeiten. `better="none"` bewertet die Änderung neutral.

:::example {id="smart-components/tile-metric/change" label="Änderung zum Vergleichszeitraum" preview=sandbox}
:::

### Grenzwert

`max`, `limit-text`, `warning-at`, `error-at` • [Referenz](#attribute)

`max` zeigt den Wert als „45 GB von 100 GB“ mit einer Skala darunter, etwa für Speicher, Kontingente oder Lizenzplätze. `limit-text` ersetzt den Text unter der Skala. `warning-at` und `error-at` sind Schwellen in Prozent von `max`. Ab dem jeweiligen Wert wechselt die Skala zusammen mit der Kachel in den Warn- oder Fehlerzustand. Die Seite gibt die Schwellen vor.

:::example {id="smart-components/tile-metric/limit" label="Grenzwert" preview=sandbox}
:::

### Status und Hinweis

`status`, `hint` • Standardwert `neutral` • [Referenz](#attribute)

`status` bewertet die Kennzahl als `success`, `info`, `warning`, `error` oder `neutral`. Vor dem Hinweis `hint` steht das Statussymbol. Mit Schwellenwerten gilt der schwerwiegendere Zustand aus `status` und der erreichten Schwelle.

:::example {id="smart-components/tile-metric/status" label="Status und Hinweis" preview=sandbox}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt `1/2` für eine kompakte Reihe, `1` als Standard und `2` für die wichtigste Kennzahl auf der Seite. Beschriftung und Zeilen unter dem Wert liegen eine Stufe darunter, der Wert selbst zwei Stufen darüber.

:::example {id="smart-components/tile-metric/sizes" label="Größen 1/2, 1 und 2" preview=sandbox}
:::

### Link oder Schaltfläche

`href`, `openable` • [Referenz](#attribute)

`href` macht die gesamte Kachel zum Link. `openable` macht sie zur Schaltfläche, die `sf-tile-metric-open` auslöst. In der Kachel stehen keine weiteren Links oder Schaltflächen.

:::example {id="smart-components/tile-metric/target" label="Verlinkte Kachel" preview=sandbox log_console=true log_open=false}
:::

### Diagramm

Slot `chart`

Der Slot `chart` nimmt ein kleines Diagramm unter den Werten auf, etwa `sf-chart-sparkline` aus dem Diagrammpaket. Die Kachel verschiebt das Element selbst. Die Seite kann ihm später weitere Daten übergeben.

```html
<sf-tile-metric label="Anfragen" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

Im Beispiel steht anstelle des Diagramms eine einfache SVG-Linie.

:::example {id="smart-components/tile-metric/chart" label="Kachel mit Diagramm" preview=sandbox}
:::

## Zustände

`loading` zeigt an, dass der Wert noch lädt. Die Beschriftung bleibt sichtbar. Platzhalter für Wert, Änderung und Skala halten die Größe der Kachel stabil. Fehlt `value`, zeigt die Kachel „—“.

:::example {id="smart-components/tile-metric/states" label="Laden und fehlender Wert" preview=sandbox}
:::

## Barrierefreiheit

- Die gewöhnliche Kachel ist eine Gruppe mit dem Namen aus `label`. Ohne Wert verwendet sie die Standardbeschriftung für die Seitensprache, etwa „Metric“ auf Englisch.
- Kacheln als Link oder Schaltfläche haben jeweils einen `Tab`-Stopp. Eingabe öffnet den Link, Eingabe oder Leertaste aktiviert die Schaltfläche. Der Fokusring umgibt die ganze Kachel.
- Ein Text nennt die Änderung zusätzlich zu Pfeil und Farbe. Der Grenzwert wird als Skala vorgelesen, etwa „45 GB von 100 GB“.
- Während des Ladens meldet die Kachel, dass sie beschäftigt ist.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | leer | — | Zwei bis drei Worte zum Wert, etwa „Speicher“ oder „Besucher“. Zugleich der zugängliche Name der Kachel. Ohne Angabe gilt die Standardbeschriftung. |
| `value` | Zahl | — | — | Numerischer Wert. Ohne Angabe erscheint „—“. |
| `value-text` | Zeichenfolge | leer | — | Bereits formatierter Text wie „83 %“ oder „1,2 Mio.“ anstelle der formatierten Zahl. Änderung und Skala verwenden weiterhin `value`. |
| `format` | Zeichenfolge | `number` | — | Formatiert Wert, Änderung und Grenzwert in der Seitensprache über `SF.format.number`: `number`, `integer`, `decimal-<n>`, `percent` für einen Anteil zwischen 0 und 1, `compact`, `currency-<CODE>` oder `unit-<Intl-Einheit>`, etwa `unit-gigabyte` und `unit-percent`. Format und Genauigkeit werden mit Leerzeichen getrennt. Währungen werden standardmäßig ohne Nachkommastellen angezeigt. `currency-RUB decimal-2` zeigt zwei Nachkommastellen, `currency-RUB compact` eignet sich für schmale Kacheln der Größe `1/2` (C168 (2)). |
| `unit` | Zeichenfolge | leer | — | Eigene Einheit hinter dem Wert, etwa „Anfragen/s“. Sie erscheint kleiner und in derselben Zeile. |
| `previous` | Zahl | — | — | Wert des vorherigen Zeitraums, aus dem die Kachel die Änderung berechnet, sofern `delta` fehlt. |
| `delta` | Zahl | — | — | Bereits berechnete Änderung mit Vorrang vor `previous`. |
| `delta-format` | Zeichenfolge | `percent` | `percent`, `absolute`, `both` | Zeigt die Änderung prozentual zum vorherigen Wert, als Differenz oder in beiden Formen. Ohne vorherigen Wert erscheint nur die Differenz. |
| `period-text` | Zeichenfolge | leer | — | Bezeichnet nach dem Änderungswert den Vergleichszeitraum, etwa „zur Vorwoche“. |
| `better` | Zeichenfolge | `up` | `up`, `down`, `none` | Bedeutet ein Anstieg eine Verbesserung (`up`, etwa bei Besucherzahlen), eine Verschlechterung (`down`, etwa bei Last oder Fehlern) oder keines von beiden (`none`)? Die Änderungsfarbe folgt dieser Bewertung. |
| `max` | Zahl | — | — | Grenzwert für Skala und Anzeige, zum Beispiel Speichergrenze, Kontingent oder Lizenzplätze. |
| `limit-text` | Zeichenfolge | leer | — | Text unter der Skala anstelle von „45 GB von 100 GB“. |
| `warning-at` | Zahl | — | 0 bis 100 | Warnschwelle in Prozent von `max`. Ab diesem Wert zeigen Skala und Kachel den Warnzustand. |
| `error-at` | Zahl | — | 0 bis 100 | Fehlerschwelle in Prozent von `max`. Ab diesem Wert zeigen Skala und Kachel den Fehlerzustand. |
| `status` | Zeichenfolge | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | Bewertung der Kennzahl durch die Seite. Vor dem Hinweis steht das Statussymbol. Bei Schwellenwerten gilt der schwerwiegendere Zustand. |
| `hint` | Zeichenfolge | leer | — | Kurzer Statushinweis wie „Dem Server fehlt Arbeitsspeicher“. Ohne Hinweis erscheint bei einem nicht neutralen Status das Wort aus `status-*`, etwa „Warnung“ oder „Fehler“. |
| `href` | Zeichenfolge | leer | — | Macht aus der gesamten Kachel einen Link zu dieser Adresse. |
| `openable` | Ja/Nein | nein | — | Macht die Kachel ohne `href` zu einer Schaltfläche mit dem Ereignis `sf-tile-metric-open`. |
| `loading` | Ja/Nein | nein | — | Die Beschriftung bleibt sichtbar. Pulsierende Platzhalter halten die Höhe für den Wert, die Änderungsmarke (mit `previous`, `delta` oder `period-text` oder ohne `max`), die Skala mit Text (mit `max`) und den Status (mit `status` oder `hint`). `aria-busy` ist `true`. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | `1/2` für eine kompakte Reihe, `1` als Standard und `2` für die wichtigste Kennzahl. Bestimmt Beschriftung, Wert und Abstände. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | Eine Kachel mit `openable` wurde per Klick, Eingabe oder Leertaste aktiviert. `id` identifiziert das Element. Die Seite öffnet die Details. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tile-metric>`, Vertrag `smart.tile-metric`, Version `1.6.4` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Blockförmiger Platzhalter, den der Server mit `data-sf-skeleton="block"` ausgibt. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Gruppe gelesen. Sie benötigt eine Beschriftung oder `aria-label`. Link und Schaltfläche haben einen `Tab`-Stopp. Eingabe öffnet den Link, Eingabe oder Leertaste aktiviert die Schaltfläche. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## Siehe auch

- [Fortschrittsanzeige](/de/smart/feedback/progress-bar/) – Dieselbe Skala mit Schwellen außerhalb der Kachel.
- [Badges](/de/smart/feedback/badges/) – Kennzeichnen die Änderung in der Kachel.
- Rezepte: [„Übersicht mit Kacheln“](/de/recipes/notify/dashboard/), [„Berichtszeitraum“](/de/recipes/find/report-period/).
