---
title: "Ladeindikator"
description: "Zeigt einen laufenden Vorgang mit unbekannter Dauer als rotierenden Bogen mit Beschriftung an."
---

# Ladeindikator

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

Ein rotierender Bogen zeigt an, dass ein Vorgang unbekannter Dauer läuft, etwa eine Serveranfrage oder die Erstellung eines Berichts. Ist der erledigte Anteil bekannt, verwenden Sie einen [Fortschrittsbalken](/de/smart/feedback/progress-bar/). Steht das spätere Layout schon fest, bietet sich ein [Ladeplatzhalter](/de/smart/feedback/skeleton/) an. SIMAI Framework verwendet diesen Ladeindikator auch für [Schaltflächen](/de/smart/actions/buttons/#ladevorgang) und [Symbolschaltflächen](/de/smart/actions/icon-buttons/#ladevorgang) im Zustand `loading`.

Die Komponente verwendet die Klassen des [klassenbasierten Ladeindikators](/de/components/feedback/spinner/). Sie eignen sich auch für statisches HTML ohne JavaScript.

## Beispiel

:::example {id="smart-components/spinner/overview" label="Ladeindikator mit Beschriftung"}
:::

## Markup

Für einen Vorgang mit unbekannter Dauer geben Sie `infinite` und eine Beschriftung an:

```html
<sf-spinner infinite label="Liste wird aktualisiert"></sf-spinner>
```

Mit `infinite` läuft die Animation, solange der Indikator angezeigt wird. Ohne das Attribut endet sie nach einem Durchlauf.

`label` steht unter dem Bogen und benennt den Vorgang, etwa „Liste wird aktualisiert“. Bei fehlendem oder leerem Wert verwendet die Komponente eine Standardbeschriftung: auf russischen Seiten das russische Wort für „Laden“, auf anderen Seiten „Loading…“. Geben Sie für deutsche Seiten ein deutsches `label` an.

Der Bogen umfasst etwa ein Drittel des Rings und dreht sich einmal pro Sekunde mit gleichmäßiger Geschwindigkeit. Die früheren `kind`-Werte `breathing`, `comet` und `dots`, die Punktattribute `dots`, `filled` und `direction` sowie `data-sf-spinner` auf der Seite bleiben bis zum 1. Januar 2027 lesbar und zeigen denselben Bogen. Lassen Sie sie in neuem Markup weg. Der Startbildschirm mit SIMAI-Logo beim Laden der Seite ist eine eigene Funktion. Das [klassenbasierte Markup](/de/components/feedback/spinner/#html-struktur) erläutert die Komponentenreferenz.

## Varianten

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Die Größenstufen sind `1/3`, `1/2`, `1` (Standard), `2` und `3`. Durchmesser und Strichstärke entsprechen dem Symbol einer `sf-button` derselben Größe. Dadurch passt der Indikator neben die Schaltfläche oder an die Position ihres Symbols.

| `size` | Durchmesser auf schmalen Bildschirmen | Durchmesser bei einer Breite über 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Orientieren Sie sich an der Größenstufe des benachbarten Elements. Für einen ganzen Bereich eignen sich die Stufen `2` und `3`.

:::example {id="smart-components/spinner/sizes" label="Größen"}
:::

### Farbe

Ein eigenständiger Ladeindikator und seine Beschriftung verwenden die dezente Farbe `on-surface-variant`, unabhängig von der Textfarbe des übergeordneten Elements. In einer Schaltfläche, Symbolschaltfläche, einem Badge oder Dialog übernimmt er dagegen deren Farbe. Andere Farben setzen Sie per Utility am gerenderten Element (`root-class="color-primary"`) oder über `--sf-spinner-color` an `<sf-spinner>` bzw. einem übergeordneten Element. Auf einer farbigen Fläche wählen Sie deren Textfarbe, etwa `root-class="color-on-primary"`, damit der Bogen sichtbar bleibt.

:::example {id="smart-components/spinner/color" label="Farbe des Ladeindikators"}
:::

### Beschriftung nur für Screenreader

`label-hidden` • [Attributreferenz](#attribute)

`label-hidden` blendet die Beschriftung visuell aus. Der zugängliche Name bleibt erhalten: So hören Nutzer eines Screenreaders „Bestellungen werden geladen“, während auf der Seite nur der Ring erscheint. Das eignet sich etwa für eine Schaltfläche oder Tabellenzeile, die den Vorgang bereits benennt.

:::example {id="smart-components/spinner/label-hidden" label="Sichtbare und visuell ausgeblendete Beschriftung"}
:::

## Verhalten

### Anzeigeverzögerung

`delay` • Standardwert `1000` • [Attributreferenz](#attribute)

Die Anzeige beginnt nach `delay` Millisekunden, standardmäßig nach einer Sekunde. Bei einer schnelleren Antwort erscheint kein Indikator, sodass nichts aufblitzt. Mit `delay="0"` erscheint er sofort. Klicken Sie im Beispiel auf „Laden“: Der linke Indikator erscheint nach einer Sekunde, der rechte sofort.

:::example {id="smart-components/spinner/delay" label="Anzeigeverzögerung"}
:::

### Per JavaScript erstellen

Erstellen Sie den Indikator für einen wartenden Bereich im Code und entfernen Sie ihn, wenn die Daten eintreffen:

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Bericht wird erstellt',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Klicken Sie auf „Bericht vorbereiten“: Der Bereich erhält `aria-busy="true"`, der Spinner mit `announce` erhält `role="status"`, und der Screenreader sagt einmal „Bericht wird vorbereitet“. Das Protokoll zeigt Rolle und Beschriftung; nach drei Sekunden tritt der Bericht an die Stelle des Spinners.

:::example {id="smart-components/spinner/announce" label="Ansage des Wartens" preview=sandbox log_console=true log_open=false}
:::

## Barrierefreiheit

- Die Beschriftung ist als normaler Text lesbar. Soll sie beim Einblenden vorgelesen werden, setzen Sie `announce`. Der Indikator erhält `role="status"` und `aria-live="polite"`. Eine Ansage pro wartendem Bereich genügt.
- Setzen Sie am wartenden Bereich `aria-busy="true"`. Entfernen Sie nach dem Laden das Attribut und den Indikator.
- Der Indikator erhält keinen Fokus. Deaktivieren Sie während der Anfrage die Schaltfläche und zeigen Sie den Indikator darin oder daneben.
- Bei aktivierter Bewegungsreduktion zeigt die Komponente einen unbewegten vollständigen Ring mit 32 % der Indikatorfarbe. So kann ein stehender Bogen nicht als erledigter Anteil missverstanden werden.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Durchmesser und Strichstärke entsprechen dem Symbol einer Schaltfläche derselben Größe. |
| `label` | Zeichenfolge | — | — | Ohne Wert gilt die Standardbeschriftung in der Seitensprache, auf Englisch „Loading…“. |
| `delay` | Ganzzahl | `1000` | ab 0 | Wartezeit in Millisekunden bis zur Anzeige. 0 bedeutet sofort. Wird als `data-delay` ausgegeben. Ohne Attribut gilt der CSS-Standard von einer Sekunde. |
| `label-hidden` | boolesch | nein | — | Blendet die Beschriftung aus, lässt sie aber als zugänglichen Namen und für die Ansage mit `announce` stehen. Auch bei leerem `label` gilt die Standardbeschriftung. |
| `kind` | Zeichenfolge | leer | leer, `arc` | Bogen. Die alten Werte `breathing`, `comet`, `dots` und das Seitenattribut `data-sf-spinner` ergeben bis zum 1. Januar 2027 ebenfalls einen Bogen. |
| `infinite` | boolesch | nein | — | Wiederholt die Animation. |
| `announce` | boolesch | nein | — | Kündigt den Ladevorgang über eine Statusmeldung an. |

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
| `refreshSpinner()` | Objekt | Zeichnet das gebundene Wurzelelement mit der aktuellen Konfiguration neu. Vor der Bindung hat die Methode keine Wirkung. |
| `getSpinnerRoot()` | Objekt oder null | Liefert das innere Wurzelelement (`.sf-loader-container`) oder vor dem Rendern `null`. |

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-spinner>`, Vertrag `smart.spinner` in Version `1.5.4` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Statusmeldung lesbar. Eine Beschriftung oder ein `aria-label` wird empfohlen. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## Siehe auch

- [Klassenbasierter Ladeindikator](/de/components/feedback/spinner/) für statisches Markup.
- [Fortschrittsbalken](/de/smart/feedback/progress-bar/) für einen bekannten Anteil.
- [Ladeplatzhalter](/de/smart/feedback/skeleton/) für den Platz der späteren Inhalte.
- Rezept: [Erste Seitenansicht](/de/recipes/progress/first-paint/).
