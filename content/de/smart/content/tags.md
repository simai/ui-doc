---
title: "Tags"
description: "Kennzeichnet Kategorien, ausgewählte Werte, Filter oder Status. Tags lassen sich umschalten und entfernen."
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Ein Tag zeigt eine kurze Kennzeichnung, etwa eine Kategorie, einen ausgewählten Wert, einen Filter oder einen Status. Es kann statisch sein, sich beim Aktivieren umschalten oder eine eigene Schaltfläche zum Entfernen anbieten. Für eine nicht interaktive Kennzeichnung neben einem Element eignen sich [Badges](/de/smart/feedback/badges/).

Für statisches Markup ohne JavaScript gibt es [Tags mit CSS-Klassen](/de/components/content/tags/). Die Komponente verwendet dieselben Klassen.

## Beispiel

:::example {id="smart-components/tags/overview" label="Filter" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Markup

Ein Tag benötigt eine Beschriftung:

```html
<sf-tag text="Design"></sf-tag>
```

`text` ist die sichtbare Beschriftung. Über `leading`, `text`, `count`, `avatar` und `close` ersetzen Sie den jeweiligen Teil durch eigenes Markup. Dekorative Teile gehören nicht in die Tab-Reihenfolge. `close` nimmt genau eine native Schaltfläche mit zugänglichem Namen auf.

## Varianten

### Inhalt

`kind`, `count`, `icon` • [Referenz](#attribute)

`kind` bestimmt Inhalt und Verhalten:

- `default` zeigt eine Beschriftung mit optionalem Zähler `count`. Ein einfaches `<sf-tag>` entspricht damit einem statischen Tag mit CSS-Klassen.
- `checkbox` zeigt einen Umschalter mit Kontrollkästchen und muss ausdrücklich gesetzt werden.
- `icon` setzt ein Symbol aus `icon` vor die Beschriftung.
- `color` zeigt eine Farbmarkierung. Eine Hintergrund-Utility-Klasse in `color-class` bestimmt die Farbe.
- `avatar` zeigt das Bild aus `avatar-image-url` oder Initialen aus `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Fünf Werte von kind"}
:::

### Status

`status` • [Referenz](#attribute)

`status` verwendet die gemeinsamen Statuswerte `info`, `success`, `warning` und `error`. Ohne Wert bleibt das Tag neutral.

:::example {id="smart-components/tags/status" label="Status"}
:::

### Darstellung

`appearance` • Standardwert `default` • [Referenz](#attribute)

`appearance` bestimmt die Darstellung eines neutralen Tags auf einem beliebigen Hintergrund. `surface` zeichnet einen dezenten Hintergrund mit Rand. `ghost` zeigt den Hintergrund erst beim Überfahren. Bei einem Status-Tag vermittelt dessen Statusfarbe die Bedeutung.

:::example {id="smart-components/tags/appearance" label="Varianten default, surface und ghost"}
:::

### Größe

`size` • Standardwert `1/2` • [Referenz](#attribute)

`size` wählt `1/3`, `1/2`, `1`, `2` oder `3`. Standard ist `1/2`. Die Entfernen-Schaltfläche bleibt auf der Zeilenhöhe der Beschriftung, sodass sie das Tag nicht erhöht. Ihre Trefferfläche bleibt 24 × 24 Pixel groß. Nur das Kreuz wächst mit der Taggröße.

:::example {id="smart-components/tags/sizes" label="Größen von 1/3 bis 3"}
:::

### Dichte

`spacing` • Standardwert `normal` • [Referenz](#attribute)

`spacing` ändert die senkrechten Abstände wie bei Schaltflächen. Zulässig sind `compact`, `normal`, `comfortable` und `spacious`.

:::example {id="smart-components/tags/spacing" label="Vier Werte von spacing"}
:::

### Zähler und Entfernen

`count`, `closable`, `icon` • [Referenz](#attribute)

`count` zeigt bei `default` eine Zahl hinter der Beschriftung. `closable` ergänzt eine eigene Entfernen-Schaltfläche. Bei `icon`, `color` und `avatar` ist sie standardmäßig vorhanden und lässt sich mit `closable="false"` ausblenden. `checkbox` und `default` zeigen sie nur mit `closable`.

:::example {id="smart-components/tags/count-close" label="Zähler und Entfernen"}
:::

### In einer Textzeile

`inline`, `line` • [Referenz](#attribute)

`inline` richtet das Tag ohne senkrechten Innenabstand an der Zeile eines anderen Steuerelements aus. Für Tabellenzellen verwenden Sie `line` (`1/2`, `1`, `2`). Das Tag wird eine Stufe kleiner und passt ohne zusätzliche Tabellenhöhe in die entsprechende Textzeile.

:::example {id="smart-components/tags/inline" label="In einer Textzeile"}
:::

## Zustände

### Ausgewählt

`active`, `kind` • [Referenz](#attribute)

`active` setzt bei `kind="checkbox"` den ausgewählten Zustand.

:::example {id="smart-components/tags/state-active" label="Kontrollkästchen-Tag ohne und mit active"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` verhindert Aktivieren, Umschalten und Entfernen sowie die zugehörigen Ereignisse.

:::example {id="smart-components/tags/state-disabled" label="Deaktivierte Tags"}
:::

## Verhalten

### Auswahl

Ein Tag mit `kind="checkbox"` ist eine Umschaltfläche. Beim Aktivieren wechselt `active` und `change` steigt auf. `event.detail.active` enthält den neuen Zustand und `event.target` das Tag.

:::example {id="smart-components/tags/filter" label="Artikelfilter" preview=sandbox log="change" log_open=false}
:::

### Entfernen

Die Entfernen-Schaltfläche löst das aufsteigende Ereignis `sf-tag-close` aus. `event.detail` ist leer und `event.target` ist das Tag. Die Anwendung entfernt das Tag erst, wenn sie die Aktion annimmt.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

So arbeitet die zweite Reihe im [Beispiel](#beispiel). Das Kreuz entfernt das Tag und setzt den Fokus auf das nächste Tag mit einer Schaltfläche.

`onToggle()` und `onClose()` führen dieselben Aktionen per Skript aus. Sie schalten das Tag um oder melden den Wunsch, es zu entfernen.

### Tags mit Aktion

`interactive` macht die Beschriftung zu einer Schaltfläche und lässt die Entfernen-Schaltfläche daneben. Es gilt für alle Varianten außer `checkbox`. Bei einem Filter öffnet die Beschriftung das Menü der Bedingung, das Kreuz entfernt den Filter. Ein `click`-Listener am Tag erhält Klicks auf die Beschriftung. Das Kreuz meldet `sf-tag-close`.

## Barrierefreiheit

- Ein statisches Tag ist nicht fokussierbarer Text. In der Tab-Reihenfolge stehen nur native Schaltflächen: Umschalter, Beschriftung eines interaktiven Tags und Entfernen-Schaltfläche.
- Der Umschalter meldet seinen Zustand über `aria-pressed`. Der sichtbare Text benennt ihn. Bei abgekürzter Beschriftung präzisiert `aria-label` den Namen.
- Die Entfernen-Schaltfläche benötigt einen eindeutigen Namen wie „Kasan entfernen“. Geben Sie ihn über `close-label` an. Ohne benutzerdefinierte Übersetzung lautet die allgemeine Beschriftung auf Englisch „Remove“.
- Eingabe oder Leertaste aktiviert die fokussierte Schaltfläche. Der Tastaturfokus ist sichtbar und ändert die Taggröße nicht.
- Setzen Sie den Fokus nach dem Entfernen auf ein benachbartes Tag oder das Feld zur Auswahl eines Werts.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `kind` | Zeichenfolge | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | Bestimmt den Inhalt: einfache Beschriftung wie bei der CSS-Variante (`default`, C280), Umschalter mit Kontrollkästchen, Symbol, Farbpunkt oder Avatar. `quantity` wird aus Kompatibilitätsgründen als `default` gelesen. Bis 1. Januar 2027 kann ein Tag ohne `kind` weiterhin umschalten, wenn die Seite auf `change` hört oder es in einer auswählbaren `sf-tag-group` steht. Es erscheint dann in `SF.deprecations`. |
| `status` | Zeichenfolge | leer | leer, `info`, `success`, `warning`, `error` | Status gemäß dem gemeinsamen Vokabular. Ein interaktives oder entfernbares Tag übernimmt den Farbton eines entsprechenden Badges. Andernfalls erscheint ein tonales Status-Badge. Ohne Bedeutung bleibt der Status leer. |
| `appearance` | Zeichenfolge | `default` | `default`, `outline`, `ghost`, `surface` | Neutrale Darstellung unabhängig von `kind`. `outline` setzt dezenten Hintergrund und Rand, `ghost` bleibt transparent bis zum Überfahren. `surface` ist bis 1. Januar 2027 das alte Synonym für `outline`. Status-Tags vermitteln ihre Bedeutung über die Farbe. |
| `size` | Zeichenfolge | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Bestimmt Textgröße und Innenabstände. |
| `line` | Zeichenfolge | leer | leer, `1/2`, `1`, `2` | Passt ein um eine Stufe verkleinertes Tag in die angegebene Textzeile, ohne eine Tabellenzeile zu erhöhen. Hat Vorrang vor `size` und `inline`. |
| `height` | Zeichenfolge | `default` | `low`, `default`, `high`, `highest` | Höhe wie bei `sf-button` mit der normalen Stufe und ihren benachbarten Stufen. Die Klasse ist `sf-tag--height-<height>`; `default` braucht keine Klasse und gilt auch bei unbekannten Werten. |
| `inline` | Ja/Nein | nein | — | Tag ohne vertikalen Abstand in der Textzeile eines anderen Feldes. Die Entfernen-Schaltfläche bleibt zeilenhoch. `--sf-tag--line` setzt die Zeilenhöhe. |
| `text` | Zeichenfolge | leer | — | Sichtbare Beschriftung. |
| `href` | Zeichenfolge | leer | — | Macht das Tag zu einem gewöhnlichen Link ohne Kontrollkästchen oder Kreuz. Beim Überfahren ist die Beschriftung unterstrichen (C145 (6)). Relative Adressen bleiben erhalten. Erlaubte Schemas sind `http`, `https`, `mailto` und `tel`. |
| `key` | Zeichenfolge | leer | — | ID in der `sf-tag-group` und deren `selected` und `selected-ids`. Ohne Angabe gilt der Text. |
| `count` | Zeichenfolge | leer | — | Zählertext hinter der Beschriftung, etwa eine Zahl oder `99+`. |
| `icon` | Zeichenfolge | leer | — | Name eines dekorativen Framework-Symbols. |
| `color-class` | Zeichenfolge | leer | — | Hintergrundklasse für den Marker, etwa `bg-primary`. |
| `color` | Zeichenfolge | leer | — | Farbe für `kind="color"` als Palettenname (`red`, `teal`, `violet` usw.) oder Hexwert. Ein Hexwert wird auf die nächstliegende Palettenfarbe abgebildet. Der Punkt steht vor der Beschriftung, auf Standardstufe `1/2` mit 8 px. Das Tag bleibt neutral (C145 (7)). |
| `avatar-image-url` | Zeichenfolge | leer | — | Bild-URL des Avatars. Zugänglicher Name bleibt der sichtbare Text. |
| `avatar-text` | Zeichenfolge | leer | — | Initialen, falls kein Bild vorhanden ist. |
| `avatar-status` | Zeichenfolge | leer | — | Avatarstatus für eigene Vorlagen. Die integrierte Vorlage zeigt ihn nicht. |
| `disabled` | Ja/Nein | nein | — | Deaktiviert Umschalten und Schließen. |
| `closable` | Ja/Nein | nein | — | Ohne Attribut sind `icon`, `color` und `avatar` entfernbar, `checkbox` und `default` nicht. Mit Attribut ist jeder Typ entfernbar. |
| `interactive` | Ja/Nein | nein | — | Macht die Beschriftung zur Schaltfläche neben dem Kreuz, etwa zum Öffnen eines Filtermenüs. Bei `checkbox` ohne Wirkung. Ein interaktives Tag ohne `kind` schaltet auch mit `change`-Listener oder in einer auswählbaren `sf-tag-group` nicht um. |
| `close-label` | Zeichenfolge | — | — | Zugänglicher Name der Entfernen-Aktion. Standardmäßig kombiniert die Komponente den Namen mit `remove-named` aus dem Übersetzungsvokabular für `sf-input-lookup`, etwa „Remove Moscow“ auf Englisch. Ohne Text oder `aria-label` bleibt nur die allgemeine Beschriftung. |
| `active` | Ja/Nein | nein | — | Ausgewählter Zustand eines Kontrollkästchen-Tags. Das Tag ändert den Zustand und meldet ihn mit `change`. |
| `aria-label` | Zeichenfolge | leer | — | Optionaler abweichender zugänglicher Name für ein auswählbares Tag. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `onToggle()` | — | Schaltet ein verfügbares Kontrollkästchen-Tag um und meldet seinen neuen Zustand. |
| `onClose()` | — | Meldet den Wunsch zum Entfernen eines verfügbaren entfernbaren Tags. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ active: boolean }` | Der aktive Zustand eines Kontrollkästchen-Tags hat sich geändert. |
| `sf-tag-close` | leeres Objekt | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tag>`, Vertrag `smart.tag`, Version `1.13.2` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Wird in Produkten verwendet und kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Benötigt eine Beschriftung oder `aria-label`. Tastatur: `Tab`, Eingabe und Leertaste. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag` |

## Siehe auch

- [Tags](/de/components/content/tags/) – Tags mit CSS-Klassen.
- [Badges](/de/smart/feedback/badges/) – Nicht interaktive Kennzeichnung eines Status oder einer Zahl.
- Rezept: [„Filter in einer Seitenleiste“](/de/recipes/find/filter-drawer/).
