---
title: "Hilfesymbol"
description: "Öffnet neben einer Beschriftung eine kurze Erläuterung. Das Fragezeichen funktioniert auf Touchscreens und kann auf weiterführende Informationen verweisen."
---

# Hilfesymbol

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Ein Fragezeichen neben einer Beschriftung erklärt auf Wunsch, was ein Feld oder eine Einstellung bedeutet. Soll beim Überfahren einer Symbolschaltfläche ein Name erscheinen, verwenden Sie den [klassenbasierten Tooltip](/de/components/overlays-media/tooltip/).

## Beispiel

:::example {id="smart-components/help-mark/overview" label="Hilfetexte zu Feldern"}
:::

## Markup

Geben Sie dem Hilfesymbol eine Erläuterung und einen zugänglichen Namen:

```html
<sf-help-mark label="Mehr zum Lösungscode"
  text="Eindeutiger Modulname in lateinischer Schrift, etwa simai.billing."></sf-help-mark>
```

- `text` enthält die Erläuterung. Über den Slot `content` können Sie stattdessen Links oder Listen einfügen.
- `heading` steht als kurze Überschrift über der Erläuterung.
- `label` gibt der Schaltfläche ihren zugänglichen Namen, standardmäßig sinngemäß „Mehr erfahren“.

```html
<sf-help-mark label="Mehr zu den Zugriffsstufen">
  <div slot="content">Rollen bestimmen die Zugriffsrechte. Mehr dazu im <a class="sf-link" href="/help/access">Leitfaden zu Zugriffsrechten</a>.</div>
</sf-help-mark>
```

Die Erläuterung ist höchstens 20rem breit.

## Varianten

### Darstellung

Das Fragezeichen hat weder Rahmen noch Hintergrund. Seine Farbe ist etwas dezenter als die der Feldbeschriftung. Beim Überfahren nimmt das Symbol die Textfarbe an. Ein Ring kennzeichnet den Tastaturfokus.

:::example {id="smart-components/help-mark/look" label="Hilfesymbol neben Feldbeschriftung und Textzeile"}
:::

### Größe

`size` • Standardwert `1/2` • [Attributreferenz](#attribute)

Für `size` stehen `1/3`, `1/2` (Standard) und `1` zur Verfügung. Die Schaltfläche sitzt mittig auf der Textzeile und kann darüber hinausragen, ohne die Zeilenhöhe zu vergrößern. Neben einer Feldbeschriftung eignet sich `1/3`.

:::example {id="smart-components/help-mark/sizes" label="Symbolgrößen"}
:::

### Position

`placement` • Standardwert `auto` • [Attributreferenz](#attribute)

Mit `auto` öffnet sich die Erläuterung standardmäßig unten und wechselt bei Platzmangel die Seite. Alternativ wählen Sie `top`, `bottom`, `start` oder `end`.

:::example {id="smart-components/help-mark/placement" label="Positionen"}
:::

## Verhalten

### Hilfesymbol oder Tooltip

| | [Tooltip](/de/smart/feedback/tooltip/) | Hilfesymbol |
|:---|:---|:---|
| Zweck | Kurzer Name einer Symbolschaltfläche, etwa „Löschen“ oder „Kopieren“ | Erklärung eines Felds oder einer Einstellung |
| Öffnen | Beim Überfahren oder Fokussieren, verschwindet von selbst | Durch Aktivieren, bleibt bis zum Schließen offen |
| Touchscreen | Keine Hover-Bedienung | Per Antippen |
| Links im Inhalt | Nein | Ja |

### Öffnen und schließen

Öffnen Sie die Erläuterung per Klick, Antippen, Eingabe- oder Leertaste. Überfahren allein öffnet sie nicht. Erneutes Aktivieren, Escape oder ein Klick außerhalb schließt sie. Im Skript verwenden Sie `open()` und `close()`. Das Element meldet die Änderungen über `sf-help-mark-opened` und `sf-help-mark-closed`.

### Neben einer Feldbeschriftung

```html
<label for="solution-code">Lösungscode</label>
<sf-help-mark label="Mehr zum Lösungscode" heading="Lösungscode" size="1/3"
              text="Eindeutiger Modulname in lateinischer Schrift, etwa simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Setzen Sie das Hilfesymbol neben das `<label>`. Innerhalb der Beschriftung könnte es deren zugeordnetes Bedienelement werden: Ein Klick auf den Text würde die Erläuterung öffnen, obwohl das Eingabefeld den Fokus erhalten soll. Das vollständige Markup finden Sie unter [Feld mit Erläuterung zur Beschriftung](/de/components/forms/inputs/#feld-mit-erläuterung-zur-beschriftung).

## Barrierefreiheit

- `label` benennt die Schaltfläche. Wählen Sie einen aussagekräftigen Namen wie „Mehr zum Lösungscode“. Der Name steht nur in `aria-label`. Ohne zusätzliches `title` liest der Screenreader ihn nicht als Beschreibung ein zweites Mal vor.
- Die Schaltfläche gibt ihren Zustand über `aria-expanded` an. Beim Öffnen wird der Hilfetext über eine höfliche Live-Ansage vorgelesen. Der Fokus bleibt auf der Schaltfläche.
- Enthält die Erläuterung einen Link oder ein anderes Bedienelement, führt die Tabulatortaste dorthin. Verlässt der Fokus sowohl den Auslöser als auch die Erläuterung, schließt sie sich. Ohne bedienbare Inhalte führt Tab direkt zum nächsten Element. In diesem Fall bleibt die Erläuterung bis zum Drücken von Escape, zum erneuten Aktivieren oder zum Klick außerhalb offen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `text` | Zeichenfolge | leer | — | Erläuterung. Der Slot `content` kann an ihrer Stelle Links oder Listen enthalten. |
| `heading` | Zeichenfolge | leer | — | Optionale Überschrift. Sie wird beim Öffnen zuerst vorgelesen. Der frühere Name `title` galt bis 2026-12-01. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name der Schaltfläche. Benennen Sie möglichst das Thema, etwa „Mehr zum Lösungscode“. |
| `size` | Zeichenfolge | `1/2` | `1/3`, `1/2`, `1` | Größenstufe des Symbols. Der Klickbereich misst mindestens 24 px, bei `1/3` auf dem Desktop 28 px. |
| `placement` | Zeichenfolge | `auto` | `auto`, `top`, `bottom`, `start`, `end` | Position relativ zum Symbol. `auto` beginnt unten und wechselt die Seite bei Platzmangel. |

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
| `open()` | Objekt | Öffnet die Erläuterung. |
| `close()` | Objekt | Schließt die Erläuterung. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Zeitpunkt |
|:---|:---|:---|
| `sf-help-mark-opened` | leeres Objekt | — |
| `sf-help-mark-closed` | leeres Objekt | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-help-mark>`, Vertrag `smart.help-mark` in Version `1.7.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: im Studio im Einsatz, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Schaltfläche erkennbar. Beschriftung oder `aria-label` empfohlen. Tastatur: Eingabe, Leertaste, Escape, Tabulator. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## Siehe auch

- [Tooltip](/de/smart/feedback/tooltip/)
- [Popover](/de/smart/overlays/popover/)
