---
title: "Ladeplatzhalter"
description: "Reserviert während des Ladens mit passenden Formen den Platz für den späteren Inhalt."
---

# Ladeplatzhalter

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Graue Formen reservieren den Platz für Textzeilen, Avatare, Bilder oder Karten. So bleibt das Layout stabil, wenn die Daten eintreffen, und Leser erkennen schon vorher den Aufbau. Ist die spätere Anordnung unbekannt, verwenden Sie einen [Ladeindikator](/de/smart/feedback/spinner/). Ist der erledigte Anteil bekannt, verwenden Sie einen [Fortschrittsbalken](/de/smart/feedback/progress-bar/).

Die Komponente verwendet die Klassen des [klassenbasierten Ladeplatzhalters](/de/components/feedback/skeleton/). Diese eignen sich auch für statisches HTML ohne JavaScript.

## Beispiel

:::example {id="smart-components/skeleton/overview" label="Autorenkarte wird geladen"}
:::

## Markup

Für eine einzelne Textzeile genügt ein Element ohne Attribute:

```html
<sf-skeleton></sf-skeleton>
```

Setzen Sie den Platzhalter dort ein, wo die Inhalte erscheinen werden. Kennzeichnen Sie den wartenden Bereich mit `aria-busy="true"` (siehe „Barrierefreiheit“).

## Varianten

### Form

`kind` • Standardwert `text` • [Attributreferenz](#attribute)

`kind` bestimmt die Form: `text` steht für eine Textzeile (Standard), `circle` für einen Kreis, `square` für eine quadratische Schaltfläche oder Miniaturansicht und `rounded` für eine Karte oder ein Bild. Textzeilen und Quadrate verwenden den Eckenradius der Bedienelemente (`--sf-radius--ui`), Blöcke den Kartenradius (`--sf-radius--surface`). Ohne explizite Breite und Höhe passen Kreis, Quadrat und Block in ein Quadrat ihrer Größenstufe. Auf Stufe `1` sind sie so hoch wie eine Schaltfläche oder ein Avatar. Ein Kreis ohne `type` eignet sich daher für einen Avatar. Mit `type="icon"` erhält die Form die Symbolgröße der gewählten Stufe.

:::example {id="smart-components/skeleton/kind" label="Formen"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

`size` legt die Höhe nach der Textskala fest, von `1/7` bis `7` mit Standardwert `1`. Wählen Sie die Stufe, die der späteren Textgröße entspricht.

:::example {id="smart-components/skeleton/sizes" label="Höhen nach Textgröße"}
:::

### Zeilen

`count`, `width`, `height` • [Attributreferenz](#attribute)

`count` gibt an, wie viele Formen ein Element erzeugt (1 bis 20). Für `width` und `height` können Sie kommagetrennte Listen angeben. Die Werte werden der Reihe nach verwendet und bei Bedarf wiederholt. So erzeugt `width="100%,80%,60%"` drei unterschiedlich lange Zeilen. Erlaubt sind Prozentangaben, Größen-Tokens wie `a8` und `b4` sowie `var(--sf-…)`. Andere Werte werden ignoriert.

:::example {id="smart-components/skeleton/lines" label="Textzeilen"}
:::

### Animation

`animation` • Standardwert `pulse` • [Attributreferenz](#attribute)

Mit `pulse` ändert sich die Deckkraft sanft (Standard). Mit `wave` wandert ein Glanzlicht über die Form. `none` deaktiviert die Animation. Ist im Betriebssystem reduzierte Bewegung eingestellt, bleiben die Formen statisch.

:::example {id="smart-components/skeleton/animation" label="Animationen"}
:::

## Verhalten

### Platzhalter durch Inhalte ersetzen

Die Anwendung steuert die Ladephase. Sobald die Daten vorliegen, ersetzt sie den Platzhalter durch den tatsächlichen Inhalt.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

Im Beispiel trifft die Antwort nach eineinhalb Sekunden ein. Die Schaltfläche zeigt den Platzhalter erneut und lädt die Autorenkarte noch einmal.

:::example {id="smart-components/skeleton/replace" label="Autorenkarte nach dem Laden" preview=sandbox}
:::

## Barrierefreiheit

- Die rein visuellen Formen sind für Screenreader verborgen und erhalten keinen Fokus.
- Der umgebende Bereich meldet den Ladevorgang mit `aria-busy="true"`. Entfernen Sie das Attribut, sobald der Inhalt bereitsteht.
- Bei längeren Wartezeiten genügt eine Textmeldung mit `role="status"` für den gesamten Bereich.
- Bei Fehlern oder leeren Ergebnissen ersetzen Sie den Platzhalter durch eine Erklärung.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | Zeichenfolge | `100%` | — | Breiten als kommagetrennte, zyklisch angewendete Liste. Erlaubt sind Prozentwerte, Größen von `a0` bis `a9` oder `b0` bis `b9` sowie `var(--sf-...)`. Andere Werte werden ignoriert. Standard: 100 %. |
| `height` | Zeichenfolge | leer | — | Höhen als kommagetrennte, zyklisch angewendete Liste mit denselben zulässigen Werten wie für die Breite. Ohne Angabe gilt die Höhe der Größenstufe. Für `type="icon"` werden Breite und Höhe ignoriert. |
| `count` | Ganzzahl | `1` | 1 bis 20 | — |
| `animation` | Zeichenfolge | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | Zeichenfolge | `text` | `text`, `circle`, `square`, `rounded` | Textzeile, Kreis, Quadrat oder abgerundeter Block. |
| `type` | Zeichenfolge | leer | leer, `icon` | `icon` reserviert Platz für ein Symbol und lässt sich mit jedem `kind` kombinieren. |
| `items` | Zeichenfolge | leer | — | — |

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
| `setState(nextState: object)` | Objekt | Schreibt jeden Schlüssel als Attribut in kebab-case. Bei `false`, `null`, `undefined` oder einer leeren Zeichenfolge wird das Attribut entfernt. Bei `true` wird es ohne Wert gesetzt, alle anderen Werte werden in Zeichenfolgen umgewandelt. |

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-skeleton>`, Vertrag `smart.skeleton` in Version `1.3.3` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Keine eigene Screenreader-Rolle. Für den umgebenden Bereich wird eine Beschriftung oder ein `aria-label` empfohlen. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/skeleton` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-skeleton` |

## Siehe auch

- [Klassenbasierter Ladeplatzhalter](/de/components/feedback/skeleton/) für statisches Markup.
- [Ladeindikator](/de/smart/feedback/spinner/) für Wartezeiten bei unbekanntem Layout.
- Rezepte: [Auswahlkarten](/de/recipes/find/choice-cards/) und [Erste Seitenansicht](/de/recipes/progress/first-paint/).
