---
title: "Segmentierte Auswahl"
description: "Wählt einen Wert für Ansichten, Zeiträume oder Farbschemata und wendet die Auswahl sofort an."
---

# Segmentierte Auswahl

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

Mit einer segmentierten Auswahl wählen Sie genau einen Wert, der sofort angewendet wird, etwa den Berichtszeitraum, eine Listenansicht, einen Filter oder das Farbschema. Standardmäßig liegt die Auswahlmarkierung auf einer Schiene hinter dem aktiven Segment. Die alternative Darstellung besteht aus bündigen Schaltflächen, von denen die ausgewählte gefüllt ist. Auswahlverhalten, Tastatursteuerung, Ereignisse und Formularanbindung sind bei beiden Formen gleich.

Für unabhängig voneinander ausführbare Aktionen verwenden Sie eine [Schaltflächengruppe](/de/smart/actions/buttons/#schaltflächengruppe). Für bündige Schaltflächen in statischem Markup ohne Auswahlverwaltung siehe [klassenbasierte Schaltflächengruppe](/de/components/actions/button-group/).

## Beispiel

:::example {id="smart-components/button-group/overview" label="Ansicht der Aufgabenliste" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Berichtszeitraum"}
:::

Geben Sie der Gruppe einen Namen, Optionen und einen ausgewählten Wert. Ohne `appearance` erscheint eine Schiene. Mit `appearance="buttons"` erhalten Sie bündige Schaltflächen:

```html
<sf-segmented aria-label="Berichtszeitraum" value="week"
  items="day::Tag|week::Woche|month::Monat"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Berichtszeitraum" value="week"
  items="day::Tag|week::Woche|month::Monat"></sf-segmented>
```

Ohne `value` bleibt zunächst jede Option abgewählt.

## Geeignete Einsatzfälle

- **Eine Auswahl aus zwei bis fünf Werten.** Geeignet für Zeiträume, Listenansichten, Filter und Modi, die sofort wirken.
- **Schaltflächen oder Schiene.** Verwenden Sie Schaltflächen für die wichtigste Auswahl einer Ansicht und eine dezente Schiene für eine Nebenentscheidung neben der Hauptaktion.
- **Kurze Beschriftungen.** Bei vielen oder langen Optionen eignen sich ein [Dropdown](/de/smart/navigation/dropdown/) oder [Optionsfelder](/de/smart/forms/radio/).
- **Inhaltsbereiche wechseln.** Verwenden Sie [Reiter](/de/smart/navigation/tabs/) mit zugehörigen Inhaltsbereichen.
- **Unabhängige Aktionen.** Verwenden Sie [bündige Schaltflächen](/de/smart/actions/buttons/#schaltflächengruppe).
- **Platz für eine Schaltfläche.** Eine [zyklische Schaltfläche](/de/smart/actions/buttons/#zwischen-werten-wechseln) wechselt zwischen Geschwindigkeiten, Sortierungen oder Farbschemata.

## Häufige Aufgaben

### Farbschema wechseln

`theme-switch` • [Attributreferenz](#attribute)

Die eingebaute Auswahl für das Farbschema enthält drei Symbole: System, Hell und Dunkel.

:::example {id="smart-components/segmented/theme-switch" label="Farbschema wechseln" preview=sandbox log_console=true log_open=false}
:::

Das Farbschema der Beispiele wird durch die Dokumentationsseite gesteuert. Die Auswahl in diesem Beispiel bleibt deshalb unverändert und meldet kein `change`. Auf Ihrer eigenen Seite wird die Auswahl sofort angewendet.

Lassen Sie `items` weg. Namen und zugängliche Gruppenbezeichnung stammen aus der Seitensprache. Die Auswahl setzt und speichert das Farbschema und löst anschließend `change` aus. Die Markierung zeigt die Präferenz: „System“ bleibt ausgewählt, auch wenn das System gerade die dunkle Darstellung verwendet. Änderungen an anderer Stelle der Seite werden ebenfalls übernommen.

Ist nur Platz für eine Schaltfläche, verwenden Sie `theme-cycle` auf einer [beschrifteten Schaltfläche](/de/smart/actions/buttons/#zwischen-werten-wechseln) oder einer [Symbolschaltfläche](/de/smart/actions/icon-buttons/#zwischen-werten-wechseln). Jede Aktivierung wählt die nächste Darstellung.

### Zwei Sprachen in der Kopfzeile

Für zwei Sprachen sind beide Optionen direkt sichtbar. Im Beispiel ändert eine Aktivierung die Sprache des Menüs in der Kopfzeile.

:::example {id="smart-components/segmented/language" label="DE und EN in der Kopfzeile" preview=sandbox log_console=true log_open=false}
:::

Verwenden Sie kurze, sprachunabhängige Codes wie `DE` und `EN`. Bei `change` ruft die Seite `SF.language.use(value)` auf und setzt das `lang`-Attribut des Dokuments.

### Anzahl je Option

`items` • Feld `count` • [Attributreferenz](#attribute)

Eine Anzahl nach der Beschriftung zeigt, wie viele Datensätze der jeweiligen Filteroption entsprechen.

:::example {id="smart-components/segmented/counts" label="Filter mit Anzahl" preview=sandbox log_console=true log_open=false}
:::

Die Anzahl gehört zum zugänglichen Namen der Option und steht in `event.detail.item`. Setzen Sie sie in einem Eintrag der JSON-Array-Form von `items`.

## Darstellung

Wie bei [beschrifteten Schaltflächen](/de/smart/actions/buttons/#darstellung) bestimmen getrennte Attribute Darstellungsform, Farbe, Größe und Form.

### Darstellungsformen

`appearance` • Standardwert `track` • [Attributreferenz](#attribute)

Die Darstellungsform ändert das Aussehen. Auswahlverhalten und Tastatursteuerung bleiben gleich.

:::example {id="smart-components/button-group/appearance" label="Darstellungsformen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `track` | Schiene mit einer Markierung hinter der gewählten Option. Dezente Standarddarstellung. |
| `buttons` | Bündige Schaltflächen mit Rahmen. Die ausgewählte ist gefüllt. Für eine wichtige Entscheidung neben anderen Schaltflächen. |

### Farbe

`scheme` • Standardwert `primary` • [Attributreferenz](#attribute)

Bestimmt die Füllung der ausgewählten Schaltfläche oder die Farbe der Markierung auf einer Schiene.

:::example {id="smart-components/button-group/scheme" label="Farbschemata" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `primary` | Hervorgehobene Auswahl ohne benachbarte Hauptaktion. |
| `secondary` | Dezentere Auswahl neben einer Hauptaktion. Nur mit track. |
| `on-surface` | Neutrale Auswahl unabhängig von der Akzentfarbe des Projekts. |

### Auswahlmarkierung

`plate` • Standardwert `raised` • nur bei der Schiene • [Attributreferenz](#attribute)

Die Markierung kennzeichnet das ausgewählte Segment durch eine Farbe oder eine abgehobene Fläche.

:::example {id="smart-components/segmented/plate" label="Markierung und Farbe" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `raised` | Neutrale, leicht abgehobene Fläche mit Schatten. Standard. Die Akzentfarbe bleibt für die Hauptaktion verfügbar. |
| `scheme` | Die Markierung verwendet das gewählte Farbschema. Für eine einzelne hervorgehobene Auswahl auf der Seite. |

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Stimmen Sie die Stufe auf benachbarte Felder und Schaltflächen ab. Es gilt dieselbe Größenskala.

:::example {id="smart-components/button-group/sizes" label="Größen" preview=inline}
:::

Die Schiene ist so hoch wie eine Schaltfläche derselben Stufe. Die inneren Segmente sind eine Stufe niedriger. Der Innenabstand der Schiene gleicht die Differenz aus.

:::example {id="smart-components/segmented/sizes" label="Schiene neben Schaltflächen" preview=inline}
:::

### Höhe

`height` • Standardwert `default` • [Attributreferenz](#attribute)

`height` wählt wie bei einer [Schaltfläche](/de/smart/actions/buttons/) innerhalb der Größenstufe zwischen `low`, `default`, `high` und `highest`. Schrift- und Symbolgröße bleiben erhalten. Höhe und seitlicher Innenabstand ändern sich. Die Schiene passt zu Schaltflächen derselben Größe und Höhe.

:::example {id="smart-components/segmented/height" label="Vier Höhen" preview=inline}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Setzen Sie `data-sf-density="compact"` am Wurzelelement der Ansicht oder des Panels. Die Auswahl wird gemeinsam mit Schaltflächen und Feldern eine Stufe kleiner. Ein eigenes Dichteattribut gibt es nicht.

:::example {id="smart-components/segmented/density" label="Normale und kompakte Dichte" preview=inline}
:::

### Eckenradius

`radius` • [Attributreferenz](#attribute)

Die Rundung gilt für die äußeren Ecken. Ohne Angabe gilt der Standardradius. `square` ergibt rechte Ecken, `rounded` vollständig gerundete Enden.

:::example {id="smart-components/button-group/radius" label="Ecken der Schaltflächen" preview=inline}
:::

Schiene und Markierung haben konzentrische Ecken. Bei `square` ist auch die Markierung rechteckig, bei `rounded` haben beide Kapselform.

:::example {id="smart-components/segmented/radius" label="Ecken der Schiene"}
:::

### Ausrichtung

`orientation` • Standardwert `horizontal` • [Attributreferenz](#attribute)

Die Optionen können in einer Zeile oder Spalte stehen. Pfeiltasten beider Achsen funktionieren bei beiden Ausrichtungen.

:::example {id="smart-components/button-group/options" label="Ausrichtung" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Vertikale Schiene" preview=inline}
:::

### Symbole

`items` • Felder `icon` und `icon-only` • [Attributreferenz](#attribute)

Ein Symbol kann vor der Beschriftung oder an ihrer Stelle stehen.

:::example {id="smart-components/segmented/icons" label="Symbole" preview=inline}
:::

Bei `icon-only` wird der Text visuell ausgeblendet. Geben Sie der Option einen zugänglichen Namen über `aria-label`. Verwenden Sie reine Symbole nur bei vertrauten Bedeutungen wie Listenansicht, Raster oder Farbschema.

### Gesamte Breite

`full-width` • nur bei der Schiene • [Attributreferenz](#attribute)

Die Schiene füllt den Container. Ihre Segmente teilen sich die Breite gleichmäßig, etwa unter der Überschrift einer Karte.

:::example {id="smart-components/segmented/full-width" label="Gesamte Kartenbreite" preview=inline}
:::

### Schmaler Container

Die Schiene bleibt einzeilig und verbreitert die Seite nicht. Passen die Segmente nicht hinein, lässt sich die Schiene intern scrollen.

:::example {id="smart-components/segmented/narrow" label="Fünf Optionen in einer schmalen Spalte" preview=inline}
:::

Scrollen ist eine Ausweichlösung. Bei regelmäßigem Überlauf kürzen Sie die Beschriftungen, verwenden Sie Symbole oder wählen Sie ein Dropdown.

### Eigene Farben

Setzen Sie die öffentlichen CSS-Variablen für Schiene, Segmente und Markierung am `<sf-segmented>` oder an einem Vorfahren.

:::example {id="smart-components/segmented/variables" label="Eigene Variablen"}
:::

| Variable | Wirkung |
|:---|:---|
| `--sf-button-group-background-color` | Hintergrund der Schiene. |
| `--sf-button-group-padding` | Innenabstand der Schiene und Abstand zwischen den Segmenten. |
| `--sf-button-group-radius` | Radius von Segment und Markierung. Die Schiene addiert für ihren Radius den Innenabstand. |
| `--sf-button-group-color` | Text und Symbol eines nicht ausgewählten Segments. |
| `--sf-button-group-plate-background-color` | Fläche der Markierung. |
| `--sf-button-group-plate-color` | Text, Symbol und Zähler auf der Markierung. |
| `--sf-button-group-count-color` | Zähler eines nicht ausgewählten Segments. |

Mit semantischen Rollen wie `--sf-secondary-container` und `--sf-on-secondary` bleibt die Auswahl in beiden Farbschemata lesbar. Die nicht ausgewählte Beschriftung benötigt gegenüber der Schiene mindestens 4,5:1 Kontrast. Das Attribut `radius` hat Vorrang vor `--sf-button-group-radius`.

## Zustände

Überfahren, Drücken und Fokus werden automatisch dargestellt. Weitere Zustände setzen Sie mit Attributen der Gruppe oder der Option.

### Gesperrt

`disabled` • [Attributreferenz](#attribute)

Mit `disabled` an der Gruppe sperren Sie alle Optionen. Setzen Sie das Feld `disabled` in einer einzelnen Option, um nur diese zu sperren.

:::example {id="smart-components/button-group/state-disabled" label="Gesperrte Optionen" preview=inline}
:::

Gesperrte Optionen lassen sich nicht auswählen und werden bei der Navigation mit Pfeiltasten übersprungen.

### Option wird geladen

`items` • Feld `loading` • [Attributreferenz](#attribute)

Während eine Option vorbereitet wird, zeigt sie einen Ladeindikator und ist gesperrt.

:::example {id="smart-components/button-group/loading" label="Optionen im Ladezustand" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Laden einer Option" preview=inline}
:::

Der Ladeindikator ersetzt das Symbol oder liegt über der Beschriftung, sodass die Breite erhalten bleibt. Um die Option freizugeben, übergeben Sie `items` erneut ohne `loading`.

## Mit JavaScript verwenden

Sie können die Auswahl aus JavaScript wie ein anderes Element erzeugen, beobachten und aktualisieren.

### Optionen

`items` • [Attributreferenz](#attribute)

Setzen Sie `items` in Kurzschreibweise oder als JSON-Array.

:::example {id="smart-components/button-group/items" label="Formate für Optionen" preview=inline}
:::

In der Kurzschreibweise trennen Sie Optionen mit `|` und deren Bestandteile mit `::`: Wert, Beschriftung und durch Kommas getrennte Kennzeichen. Beispiel: `day::Tag|year::Jahr::disabled`. Ergänzen Sie ein Symbol mit `icon=name`.

| JSON-Feld | Bedeutung |
|:---|:---|
| `value`, `label` | Wert und Beschriftung. |
| `icon`, `icon-only` | Symbol vor oder anstelle der Beschriftung. |
| `count` | Anzahl nach der Beschriftung. |
| `aria-label` | Zugänglicher Name einer reinen Symboloption. |
| `disabled`, `loading` | Option gesperrt oder im Ladezustand. |
| `lang` | Sprache der Beschriftung, wenn sie von der Seitensprache abweicht. So kann ein Screenreader etwa „Deutsch“ auf Deutsch aussprechen. |

Werte müssen eindeutig sein. Einträge mit bereits verwendetem Wert entfallen.

### Auswahl

`value` • [Ereignisreferenz](#ereignisse)

Klicks oder Pfeiltasten wählen eine Option und lösen ein aufsteigendes `change` aus. Mit `select({value})` oder `clear()` ändern Sie die Auswahl im Code und erhalten dasselbe Ereignis.

:::example {id="smart-components/button-group/events" label="Auswahl mit JavaScript" preview=sandbox log_console=true log_open=false}
:::

| Feld in `detail` | Inhalt |
|:---|:---|
| `previous` | Vorheriger Wert oder leere Zeichenfolge, wenn nichts gewählt war. |
| `value` | Neuer Wert oder leere Zeichenfolge nach clear(). |
| `item` | Daten der gewählten Option oder null nach clear(). |

Die Wahl einer gesperrten oder der bereits ausgewählten Option hat keine Wirkung. Die Seite speichert die Auswahl und wendet die gewünschte Ansicht an.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Berichtszeitraum',
  appearance: 'segmented',
  items: 'day::Tag|week::Woche|month::Monat',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### Im Formular

`name` • [Attributreferenz](#attribute)

Setzen Sie `name`, damit das Formular den ausgewählten Wert übermittelt.

:::example {id="smart-components/button-group/form" label="Formular" preview=sandbox log_console=true log_open=false}
:::

Der gewählte Wert wird als `name=value` übermittelt. Beim Zurücksetzen des Formulars gilt wieder der Ausgangswert aus dem Markup. Gesperrte Gruppen werden nicht übermittelt.

## Barrierefreiheit

Benennen Sie die Gruppe mit `aria-label`. Die Beschriftungen der Optionen ersetzen den Gruppennamen nicht. Der Farbschemawähler hat einen lokalen Standardnamen. Bei reinen Symboloptionen dient die eigene Beschriftung oder das eigene `aria-label` als zugänglicher Name.

Die Gruppe hat die Rolle `radiogroup` mit einem Tabstopp bei der ausgewählten Option. Pfeiltasten wählen die nächste verfügbare Option und springen am Ende zum Anfang. Pos1 und Ende wählen die erste bzw. letzte verfügbare Option.

Die Auswahl wird als `aria-checked="true"` gemeldet. Der Fokusring liegt auf der Schiene innerhalb des fokussierten Segments und überlappt keine Nachbarn.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `name` | Zeichenfolge | leer | — | Name des Formularfeldes. Der gewählte Wert wird mit dem Formular übermittelt. Zurücksetzen stellt den ursprünglichen Wert her. Gesperrte Gruppen werden nicht übertragen. |
| `theme-switch` | boolesch | nein | — | Eingebauter Schalter mit je einem Symbol für System, Hell und Dunkel, lokalisiert in der Seitensprache. Die Auswahl spiegelt die aktuelle Einstellung wider und ändert sie. Lassen Sie items weg. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe auf derselben Skala wie Schaltflächen. Die äußere Schiene entspricht der Schaltflächenhöhe und ihre Segmente sind eine Stufe niedriger. |
| `height` | Zeichenfolge | `default` | `low`, `default`, `high`, `highest` | Höhe innerhalb der Größenstufe: low, default, high oder highest. Schrift, Symbol und interne Skalierung richten sich nach size. Die Schiene entspricht einer sf-button derselben Größe und Höhe. Buttons rendert die enthaltenen Schaltflächen mit dieser Höhe. Ein ungültiger Wert fällt mit einmaliger Warnung auf default zurück. |
| `scheme` | Zeichenfolge | `primary` | `primary`, `secondary`, `on-surface` | Farbschema der ausgewählten Schaltfläche oder Markierung: primary für Akzent, secondary für eine dezente Schiene, on-surface für neutrale Darstellung. In der Schaltflächenansicht ist secondary nicht vorgesehen. |
| `appearance` | Zeichenfolge | `track` | `track`, `buttons` | track zeigt eine Markierung hinter der aktiven Option auf einer halbtransparenten Schiene. buttons zeigt bündige Schaltflächen mit Rahmen und gefüllter Auswahl. Tastatursteuerung, Formularanbindung und Ereignisse sind gleich. |
| `plate` | Zeichenfolge | `raised` | `raised`, `scheme` | Markierung der aktiven Option auf der Schiene. raised verwendet eine abgehobene neutrale Fläche mit Schatten, im hellen Schema weiß, im dunklen heller als die Schiene. scheme verwendet eine kräftige Markierung im gewählten Farbschema. |
| `backdrop` | Zeichenfolge | `surface` | `surface`, `color`, `media` | surface verwendet die Containerfläche auf einer Seite, Karte oder einem Panel. color leitet die Schienen- und Textfarben aus der Umgebung ab, etwa bei einem farbigen Kopfbereich. media legt bei Bildern oder Videos in beiden Farbschemata eine schwarze, zu 48 % deckende Fläche mit Weichzeichnung und weißer Beschriftung und Markierung darüber. |
| `full-width` | boolesch | nein | — | Füllt im Schienenmodus die gesamte Containerbreite und verteilt sie zu gleichen Teilen unter den Optionen. |
| `radius` | Zeichenfolge | leer | leer, `default`, `square`, `rounded` | Ohne Wert gilt der normale Radius für Bedienelemente. Der Radius der Schiene umfasst den Innenabstand, sodass die Ecken von Schiene und Markierung konzentrisch sind. square ergibt rechte Ecken, rounded vollständig gerundete Enden. |
| `orientation` | Zeichenfolge | `horizontal` | `horizontal`, `vertical` | horizontal ordnet Optionen nebeneinander an, vertical untereinander. Pfeiltasten folgen der jeweiligen Anordnung. |
| `disabled` | boolesch | nein | — | Sperrt die gesamte Gruppe. |
| `invalid` | boolesch | nein | — | Zeigt eine Fehlerumrandung um die Schiene oder die verbundenen Schaltflächen und setzt aria-invalid auf der Optionsgruppe. |
| `error-message` | Zeichenfolge | leer | — | Fehlertext unter der Auswahl in Fehlerfarbe, wie bei sf-input und sf-input-choice. Er beschreibt das native Bedienelement und erscheint nur bei gesetztem invalid. |
| `value` | Zeichenfolge | leer | — | Wert der ausgewählten Option. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name der Gruppe. |
| `items` | Objektliste | `[]` | z. B. `[{"value":"list","label":"Liste","icon":"list"},{"value":"grid","label":"Raster","icon":"grid_view"}]`, `[{"value":"all","label":"Alle","count":24},{"value":"light","label":"Hell","count":17},{"value":"dark","label":"Dunkel","count":7}]` | Liste mit value und label sowie optional lang, icon, count, icon-only, disabled und loading je Eintrag. |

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
| `select(args: object)` | Objekt | Wählt eine verfügbare Option anhand ihres Werts. |
| `clear()` | Objekt | Hebt die Auswahl auf. |
| `focus()` | Objekt oder leer | Fokussiert die gewählte oder, ohne Auswahl, die erste verfügbare Option. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | Die Auswahl wurde geändert, auch durch select() oder clear(). Abonnieren Sie dieses Ereignis, um die Auswahl zu verarbeiten. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-segmented>`, Vertrag `smart.segmented` in Version `1.8.4` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Optionsgruppe. Verwenden Sie ein `aria-label`. Tastatur: Tabulator, Pfeiltasten, Pos1 und Ende. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/segmented` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-segmented` |

### Hinweise zur Implementierung

**Optionen im Code.** Übergeben Sie `items` als Zeichenfolge oder als in das Attribut serialisiertes JSON-Array. Ein direkt an `SF.create` übergebenes Array wird in durch Leerzeichen getrennte Werte umgewandelt.

**Farbschema.** Der Schalter verwendet den Framework Loader (`SF.Loader.setTheme`). Ohne Loader ändert sich die Auswahl nicht.

**Klassen der Schiene.** Die Schiene verwendet den Block `sf-button-group` der [Schaltflächengruppe](/de/components/actions/button-group/). Die Komponente setzt die Klassen für Darstellungsform (`sf-button-group--segmented`), Segment (`sf-button-group-segment`), Markierung (`sf-button-group-plate`), Zähler (`sf-button-group-count`), Schema, Ecken, Größen und Zustände (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`). Steuern Sie sie mit den Attributen von `<sf-segmented>`.

**Frühere Namen.** Das frühere Element `sf-button-group` und die `appearance`-Werte `segmented` und `default` werden bis zum 1. Januar 2027 unterstützt. Verwenden Sie für neues Markup `sf-segmented`, `track` und `buttons`.

## Siehe auch

- [Schaltflächen](/de/smart/actions/buttons/) für die zugrunde liegenden Bedienelemente und bündige unabhängige Aktionen.
- [Zyklische Schaltfläche](/de/smart/actions/buttons/#zwischen-werten-wechseln) für den jeweils nächsten Wert bei Aktivierung.
- [Reiter](/de/smart/navigation/tabs/) für den Wechsel von Inhaltsbereichen.
- [Klassenbasierte Schaltflächengruppe](/de/components/actions/button-group/) für unabhängige Aktionen mit gemeinsamem Rahmen.
- [Farbschema](/de/components/tools/theme/) für CSS-Klassen und sf-theme-button.
- Rezepte (Englisch): [Markenfarben und Farbschemata](/de/recipes/edit/brand-theme/), [Werkzeugleiste über der Liste](/de/recipes/find/list-toolbar/), [Berichtszeitraum](/de/recipes/find/report-period/), [Systemleiste](/de/recipes/notify/system-bar/), [Datensatzliste](/de/recipes/find/resource-list/) und [Benachrichtigungsliste](/de/recipes/notify/notifications/).
