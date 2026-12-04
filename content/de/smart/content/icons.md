---
title: "Symbole"
description: "Zeigt ein Symbol aus Material Symbols. Der Framework-Loader lädt nur die benötigten Schriftzeichen."
---

# Symbole

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Ein Symbol zeigt anhand seines Namens genau ein Zeichen aus Material Symbols. Der Loader lädt nur den benötigten Teil der Schrift. Attribute für Größe, Schriftfamilie, Füllung und Strichstärke verwenden die gemeinsame Skala von SIMAI Framework. Für ein Symbol mit Aktion verwenden Sie [Symbolschaltflächen](/de/smart/actions/icon-buttons/).

Die Variante für statisches Markup ohne JavaScript steht unter [Symbole](/de/components/content/icons/). Die Smart-Komponente verwendet dieselben CSS-Klassen.

## Beispiel

:::example {id="smart-components/icons/overview" label="Verschiedene Symbole"}
:::

## Markup

Für ein Symbol genügt sein Name:

```html
<sf-icon icon="home"></sf-icon>
```

`icon` gibt den Namen aus Material Symbols an, etwa `home` oder `settings`. Geben Sie einem allein stehenden Symbol, das eine Information vermittelt, ein `label`. Siehe [Barrierefreiheit](#barrierefreiheit).

## Varianten

### Strichstärke

`weight` • Standardwert `400` • [Referenz](#attribute)

`weight` legt die Strichstärke von `100` bis `700` in Schritten von 100 fest. Der Standardwert ist `400`.

:::example {id="smart-components/icons/weights" label="Strichstärke von 100 bis 700"}
:::

### Füllung

`filled` • [Referenz](#attribute)

`filled` aktiviert die Füllung, etwa für den ausgewählten Zustand.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Umriss und gefülltes Symbol"}
:::

### Farbe

`class="color-*"` • [Drei Rollen für Symbolfarben](/de/guide/colour/colour-roles/#drei-rollen-für-symbolfarben)

Das Symbol übernimmt die umgebende Textfarbe. Mit einer Utility-Klasse `color-*` am Symbol oder einem Vorfahren geben Sie ihm eine eigene Farbe. Maßgeblich ist die Rolle des benachbarten Textes:

- `color-on-surface`: Das Symbol vermittelt ebenso viel Information wie der Text, etwa in einer Überschrift oder einem Menüpunkt.
- `color-on-surface-variant`: Das Symbol unterstützt eine Bedienfunktion, etwa Ziehen, Schließen oder eine Hilfe.
- `color-on-surface-disabled`: Das Element ist deaktiviert.

In einer eingefärbten Schaltfläche oder einem eingefärbten Feld verwendet das Symbol dessen Textfarbe.

:::example {id="smart-components/icons/colour" label="Drei Rollen für Symbolfarben"}
:::

### Größe

`size` • [Referenz](#attribute)

`size` wählt eine Größenstufe: `1/4`, `1/3`, `1/2` oder `1` bis `7`. Ohne `size` gilt Stufe `3`. Neben einer Beschriftung wählen Sie die Stufe, die zur Zeilenhöhe des Textes passt.

:::example {id="smart-components/icons/sizes" label="Größen von 1/4 bis 7"}
:::

### Schriftachsen

`grade`, `optical-size` • [Referenz](#attribute)

`grade` von `-50` bis `200` und `optical-size` von `20` bis `48` verstellen die Schriftachsen fein. Werte außerhalb des Bereichs werden auf die jeweilige Grenze gesetzt.

:::example {id="smart-components/icons/axes" label="Schriftachsen"}
:::

### Zähler und Punkt

`badge-count`, `badge-dot`, `badge-cap` • [Referenz](#attribute)

- `badge-count` legt den Zähler am Symbol als positive ganze Zahl fest. `0` oder ein leerer Wert blendet das Badge aus.
- `badge-dot` zeigt einen Punkt ohne Zahl an, wenn etwas Neues vorliegt.
- `badge-cap` ist die Obergrenze, standardmäßig `99`. Größere Zahlen erscheinen als `99+`.
- `badge-label` ersetzt die Standardtexte wie „ungelesen“ oder „Neuer Inhalt“. Trennen Sie Pluralformen mit `|` und setzen Sie `{count}` als Platzhalter für die Zahl ein.

Mit einem Badge sitzt das Symbol in `sf-badge-anchor` mit derselben Größe. Das Badge folgt `size`: von `1/4` bis `2` als Punkt, in Stufe `3` oder ohne Wert als kleiner Zähler, in `4` und `5` als mittlerer und in `6` und `7` als großer Zähler. Mit `label` erhält die Hülle eine Bildrolle und einen Namen wie „Post, 3 ungelesene Nachrichten“. Ohne `label` bleibt der Text visuell ausgeblendet. Weitere Informationen unter [Badge am Bezugselement](/de/components/feedback/badges/#badge-am-bezugselement).

:::example {id="smart-components/icons/badge" label="Zähler und Punkt"}
:::

## Verhalten

### Zeichen laden

Der Framework-Loader überwacht alle `<sf-icon>`-Elemente und lädt die jeweils benötigten Schriftzeichen, auch nach einer Änderung von `icon`. Bis zum Laden hat das Symbol Breite null, damit sein Name nicht kurz als Text erscheint. Die Komponente setzt das Attribut `loaded` selbst, sobald das Zeichen verfügbar ist.

## Barrierefreiheit

- Ohne `label` ist das Symbol dekorativ und vor Screenreadern verborgen (`aria-hidden="true"`). Das ist passend, wenn der Nachbartext oder der Name der umgebenden Schaltfläche die Bedeutung vermittelt. Innerhalb einer bereits benannten Schaltfläche bleibt das Symbol ohne `label`.
- Bei einem eigenständigen Symbol mit Bedeutung setzt `label` den zugänglichen Namen und die Rolle `role="img"`.
- Das Symbol ist nicht fokussierbar und reagiert nicht auf Tasten. Verwenden Sie für Aktionen eine Schaltfläche.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `icon` | Zeichenfolge | leer | — | Name eines Zeichens in Material Symbols, etwa `home`, `mail` oder `star`. Aus der Schrift wird nur dieses Zeichen angefordert. |
| `filled` | Ja/Nein | nein | — | Rendert die gefüllte Form (Schriftachse FILL auf 1), andernfalls den Umriss. |
| `weight` | ganze Zahl | `400` | 100 bis 700 | Strichstärke der Schriftachse wght in Schritten von 100. Ohne Einstellung folgt das Symbol der Gewichtung des Umgebungstextes, etwa normal im Fließtext und mittel in einer Schaltfläche oder Registerkarte. Normal und mittel werden gemeinsam angefordert. Andere Werte ergeben 400. |
| `size` | Zeichenfolge | leer | leer, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Größenstufe. In einem Bereich oder am Symbol mit `data-sf-icon-scale="ladder"` folgt sie der Größenskala des umgebenden Elements. Die Stufen `1/3`, `1/2`, `1`, `2` und `3` ergeben auf dem Desktop 16, 20, 24, 28 und 36 px, auf dem Smartphone und in kompakten Bereichen jeweils eine Stufe weniger, wie eine entsprechende Schaltfläche, ein Feld oder eine Zeile. `4` bis `7` sind große Symbole für leere Zustände mit 28, 32, 36 und 40 px, mobil eine Stufe darunter. Andernorts gilt bis zum 1. Januar 2027 die alte Symbolskala: `1/4`, `1/3`, `1/2`, `1`, `2` und `3` ergeben 12, 12, 14, 16, 20 und 24 px. Sie erscheint unter `SF.deprecations` mit der neuen Skala und dem Eintrag `value-icon-size-ladder`. Ohne Wert gibt die Umgebung die Größe vor (`--sf-icon--font-size`), sonst 24 px, mobil 20 px, entsprechend Stufe `1`. |
| `mirror` | Zeichenfolge | `auto` | `auto`, `on`, `off` | Spiegelt ein Symbol bei `dir="rtl"`. `auto` spiegelt richtungsabhängige Symbole, darunter Pfeile, Chevrons, Senden, Antworten, Rückgängig, Wiederholen, Listen, Einzüge, Öffnen in einem neuen Tab, An- und Abmelden. `on` spiegelt alle Symbole, `off` keines. Uhren, Häkchen, Medien und Logos bleiben bei `auto` unverändert. |
| `type` | Zeichenfolge | leer | leer, `outlined` | Schriftfamilie der Symbole. Das Framework liefert nur `outlined`. Die alten Werte `rounded` und `sharp` werden bis 1. Januar 2027 ebenfalls als `outlined` gerendert. |
| `grade` | ganze Zahl | `0` | -50 bis 200 | Schriftachse GRAD. Ändert das Gewicht, ohne die Breite zu verändern. Ohne Einstellung gilt 0 im hellen Modus und -25 im dunklen, da ein helles Symbol auf dunklem Grund kräftiger wirkt. |
| `optical-size` | Zahl | `24` | 20 bis 48 | Schriftachse opsz. Passt die Zeichnung an diese Pixelgröße an. Ohne Einstellung folgt sie der Symbolgröße, mindestens 20 und höchstens 48 px. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name. Mit Wert erhält das Symbol die Bildrolle und diesen Namen. Ohne Wert ist es dekorativ und bleibt für assistive Technik verborgen. |
| `badge-count` | Zeichenfolge | leer | — | Zeigt eine positive ganze Zahl am Symbol. 0 und leere Werte blenden das Badge aus. Oberhalb von `badge-cap` erscheint die Grenze mit Pluszeichen, etwa „99+“. Der tatsächliche Wert steht im zugänglichen Namen („Post, 3 ungelesene Nachrichten“) und im Tooltip. Bei Ankergrößen von 1/3 oder 1/2 erscheint der Zähler als Punkt. |
| `badge-dot` | Ja/Nein | nein | — | Punkt ohne Zahl für neuen Inhalt, sichtbar, solange `badge-count` keinen Wert hat. Mit Zähler erscheint der Zähler als Punkt. Der standardmäßig lokalisierte Text, etwa „new“ auf Englisch, lässt sich durch `badge-label` ersetzen und gehört zum zugänglichen Namen. |
| `badge-cap` | ganze Zahl | `99` | ab 1 | Höchster angezeigter Wert. Größere Werte erhalten ein Pluszeichen, etwa „99+“. |
| `badge-label` | Zeichenfolge | leer | — | Badge-Text für Screenreader und Tooltip. Für einen Punkt geben Sie einen vollständigen Text an, etwa „Neuer Inhalt“. Für einen Zähler verwenden Sie mit `\|` getrennte Formen, die `{count}` enthalten, etwa `{count} neue Nachricht\|{count} neue Nachrichten`. |
| `loaded` | Ja/Nein | nein | — | Das exakte Teilset der Schrift für dieses Symbol ist geladen. Der Loader synchronisiert den Zustand; das Attribut dient nicht als Einstellung. |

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

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-icon>`, Vertrag `smart.icon`, Version `1.4.5` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Mit einem zugänglichen Namen wird die Komponente als Bild gelesen. Verwenden Sie eine Beschriftung oder `aria-label`. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## Siehe auch

- [Symbole](/de/components/content/icons/) – Symbole mit CSS-Klassen.
- [Symbolschaltflächen](/de/smart/actions/icon-buttons/) – Schaltflächen mit einem einzelnen Symbol.
