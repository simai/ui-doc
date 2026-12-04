---
title: "Badges"
description: "Kennzeichnet Status, Kategorie, Version oder Anzahl mit einem kurzen, nicht interaktiven Text neben einem Objekt."
---

# Badges

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Ein Badge kennzeichnet den Status eines Datensatzes, eine Kategorie, eine Version oder die Zahl neuer Ereignisse. Badges dienen als Beschriftung. Für auswählbare oder entfernbare Markierungen verwenden Sie [Tags](/de/smart/content/tags/).

Die Komponente verwendet die [Badge-Klassen](/de/components/feedback/badges/). Diese eignen sich auch für statisches HTML ohne JavaScript.

## Beispiel

:::example {id="smart-components/badges/overview" label="Status und Zähler"}
:::

## Markup

Geben Sie den Text der Beschriftung an:

```html
<sf-badge text="Entwurf"></sf-badge>
```

`text` gibt die Beschriftung vor. Mit den Slots `text`, `icon-start` und `icon-end` können Sie die jeweiligen Teile durch eigenes Markup ersetzen.

## Varianten

Darstellung (`appearance`), Farbrolle (`scheme`), Bedeutung (`status`), Größe, Zeilenhöhe, Symbole und Arbeitszustand werden getrennt konfiguriert.

### Darstellung

`appearance` • Standardwert `tonal` • [Attributreferenz](#attribute)

Mit `tonal` erhält das Badge eine dezente Füllung, mit `outline` eine Kontur. Verwenden Sie die kräftige Füllung `main` nur für einen Zähler, der Aufmerksamkeit verlangt, zusammen mit `status="error"`.

:::example {id="smart-components/badges/appearance" label="Darstellungsvarianten"}
:::

Wählen Sie die Darstellung nach dem Zweck:

| Zweck | Darstellung |
|:---|:---|
| Status oder Wert, etwa Bereich, Tag oder Auswahl in einer Tabellenzelle | `tonal` mit `status` oder einer Farbrolle |
| Version oder Typ neben einem Titel | `outline` |
| Anzahl | `tonal`, grau |
| Zähler mit Handlungsbedarf | `main` mit `status="error"` |
| Arbeitszustand | `activity` |

Die Größe richtet sich nach der Umgebung. Für eigene Badges gelten dieselben Kombinationen wie in den Framework-Komponenten:

| Umgebung | Größe | Anordnung |
|:---|:---|:---|
| Listeneintrag, Tabellenzelle oder Feldzeile der Größe `1/2` oder `1` | `1/3` | Passendes `line`; in Listen und Tabellen zusätzlich `tight` |
| Zeile der Größe `2` | `1/2` | `line="2"` |
| Abschnittsüberschrift der Größe `3` | `1` | `line="text"` |
| Neben dem Seitentitel | `1/2` | `outline` für Beschriftungen, graues `tonal` für Zahlen |
| Eintrag im Inhaltsverzeichnis oder Registerkarte | — | `line="text"`. So hoch wie die Textzeile, eine einzelne Ziffer erscheint in einem Kreis. |
| Veränderung in einer Kennzahlkachel | Eine Stufe kleiner als die Kachel | `tonal` mit `status` |

### Farbe

`scheme`, `status` • [Attributreferenz](#attribute)

`scheme` wählt eine Farbrolle aus `neutral`, `primary`, `secondary`, `tertiary` und `on-surface`. Mit `status` drücken Sie eine Bedeutung aus: `info`, `success`, `warning` oder `error`. Der Status hat Vorrang vor der Farbrolle. Farbrollen eignen sich für Kategorien. Benennen Sie den Zustand zusätzlich im Text.

:::example {id="smart-components/badges/color" label="Farbrollen und Status"}
:::

### Größe

`size` • Standardwert `1/3` • [Attributreferenz](#attribute)

`size` kann `1/3` (Standard), `1/2` oder `1` sein.

:::example {id="smart-components/badges/sizes" label="Größenstufen"}
:::

Der Innenabstand folgt `--sf-space-1/2`: 12 px am Desktop, 8 px am Smartphone. Die kompakte Variante `sf-badge--tight` verwendet den eigenen Abstand der jeweiligen Größe.

:::example {id="smart-components/badges/tight" label="Innenabstand"}
:::

### In einer Textzeile

`line` • [Attributreferenz](#attribute)

In Tabellen- und Feldzeilen richtet `line` (`1/2`, `1`, `2`) das Badge an der entsprechenden Textzeile aus, damit die Zeile ihre Höhe behält.

:::example {id="smart-components/badges/line" label="Badge in einer Textzeile"}
:::

### Symbole

`icon`, `icon-position`, `icon-start` • [Attributreferenz](#attribute)

`icon` fügt vor dem Text ein Symbol ein. Mit `icon-position="end"` rückt es hinter den Text. Nutzen Sie `icon-start` und `icon-end` für zwei Symbole.

:::example {id="smart-components/badges/icons" label="Symbole im Badge"}
:::

### Arbeitszustand

`activity`, `status`, `text` • [Attributreferenz](#attribute)

`activity` gibt den Arbeitszustand an: `running`, `waiting`, `done`, `stopped` oder `failed`. Jeder Zustand hat ein Symbol und eine Beschriftung in der Seitensprache. Bei `running` erscheint ein Ladeindikator. `status` bezeichnet dagegen das Ergebnis. Sind beide angegeben, bestimmt `activity` Symbol, Text und Farbe. Mit `text` und `icon` überschreiben Sie Beschriftung und Symbol.

Mit `icon-only` bleibt nur das Symbol sichtbar. Die Beschriftung wird zum zugänglichen Namen, sodass das Badge in eine schmale Listenzeile passt. Die Liste ist keine Live-Region. Wertänderungen werden daher nicht automatisch vorgelesen. Bei reduzierter Bewegung bleibt der Indikator statisch.

:::example {id="smart-components/badges/activity" label="Arbeitszustände"}
:::

## Barrierefreiheit

- Das Badge ist Text. Es erhält keinen Fokus und verarbeitet keine Tastatureingaben.
- Screenreader lesen den sichtbaren Text vor. Erläutern Sie kontextabhängige Werte wie „3“ oder „β“ mit einem aussagekräftigen `aria-label`, etwa „3 Fehler“. Es ersetzt beim Vorlesen den sichtbaren Text.
- Fehlen Text und `aria-label`, bleibt ein Punkt oder ein einzelnes Symbol für Screenreader verborgen. Vermitteln Sie dieselbe Information als Text daneben.
- Symbole sind dekorativ.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | Zeichenfolge | leer | leer, `1/2`, `1`, `2`, `text` | Passt das Badge an die Textzeile der Formulargröße an. Bei `text` erbt es Schriftgröße und Zeilenhöhe des umgebenden Textes und erhält keinen vertikalen Innenabstand. Eine Ziffer erscheint als Kreis. |
| `appearance` | Zeichenfolge | `tonal` | `main`, `tonal`, `outline` | `tonal` für dezente Füllung, `outline` etwa für Version oder Typ. `main` nur mit `status="error"` für Zähler mit Handlungsbedarf. In anderen Kombinationen fällt `main` auf `tonal` zurück. Bis 2027-01-01 wird die Angabe in `SF.deprecations` vermerkt. |
| `scheme` | Zeichenfolge | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | Farbrolle für das Badge. |
| `status` | Zeichenfolge | leer | leer, `info`, `success`, `warning`, `error` | Semantischer Status. Hat Vorrang vor der Farbrolle. |
| `hue` | Zeichenfolge | leer | leer, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Einer von 16 statischen Farbtönen für Kategorien oder ausgewählte Werte. Die Klasse `sf-badge--<hue>` verwendet Ton 50 auf Füllstufe 24 unter Text in `--sf-on-surface`, gleich in beiden Farbschemata. Ohne Angabe gelten Farbrolle und Status. Der Status hat Vorrang vor dem Farbton. `outline` behält seine Farben. Die Variablen `--sf-badge-background-color` und `--sf-badge-color` haben weiterhin Vorrang. |
| `activity` | Zeichenfolge | leer | leer, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | Bestimmt Text, Symbol und Farbe für den Arbeitszustand. |
| `icon-only` | boolesch | nein | — | Blendet die Beschriftung visuell aus und behält sie als zugänglichen Namen. |
| `tight` | boolesch | nein | — | Verwendet den kompakten Innenabstand der Größenstufe. |
| `text` | Zeichenfolge | leer | — | Sichtbare Beschriftung. |
| `value` | Zeichenfolge | leer | — | Zweiter Text nach einem schmalen Trennstrich, etwa „sf-wizard \| 1.5.3“. Das Paar bleibt zusammen. Ein langer Name wird gekürzt, der Wert bleibt vollständig. Ohne dieses Attribut erscheint nur der Name. Der Slot `value` kann Markup enthalten. Die Eigenschaft `value` bleibt das Zustandsobjekt; der zusätzliche Text steht unter dessen Schlüssel `value`. |
| `value-label` | Zeichenfolge | — | — | Unsichtbare Bezeichnung vor dem vorgelesenen Wert, etwa „sf-wizard, Version 1.5.3“. Ohne Angabe gilt das Standardwort für „Wert“ in der Seitensprache. |
| `icon` | Zeichenfolge | leer | — | Symbolname. |
| `icon-start` | Zeichenfolge | leer | — | Symbol vor dem Text. |
| `icon-end` | Zeichenfolge | leer | — | Symbol nach dem Text. |
| `icon-position` | Zeichenfolge | `start` | `start`, `end` | Position des Symbols. |
| `aria-label` | Zeichenfolge | leer | — | — |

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

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-badge>`, Vertrag `smart.badge` in Version `1.9.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Keine eigene Screenreader-Rolle. Beschriftung oder `aria-label` empfohlen. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/badge` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-badge` |

## Siehe auch

- [Klassenbasierte Badges](/de/components/feedback/badges/) für statisches Markup.
- [Tags](/de/smart/content/tags/) können ausgewählt oder entfernt werden.
