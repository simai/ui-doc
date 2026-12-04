---
title: "Brotkrumennavigation"
description: "Zeigen Sie die Position einer Seite in der Website-Hierarchie und verlinken Sie ihre übergeordneten Bereiche."
profile: reference
---

# Brotkrumennavigation

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

Die Brotkrumennavigation führt von der Startseite zur aktuellen Seite. Alle übergeordneten Ebenen sind direkt erreichbar. Sie ergänzt das [Menü](/de/components/navigation/menu/) und zeigt die Struktur der Website unabhängig vom bisherigen Navigationsverlauf.

## Beispiel

:::example {id="components/breadcrumbs/overview" label="Pfad zur aktuellen Seite"}
:::

## HTML-Struktur

Das Beispiel oben zeigt den minimalen Aufbau. Die Darstellung als Liste finden Sie im Abschnitt [Liste](#liste). Bestandteile:

1. Wurzel `<nav class="sf-breadcrumbs flex items-cross-center">` mit `aria-label`. CSS des Blocks legt `display` nicht fest: die Ausrichtung wird von der Hilfsklasse `flex` bereitgestellt, Zeilenumbrüche und Abstände ergeben sich aus dem Block selbst.
2. Jeder `sf-breadcrumbs-item` muss ein direktes Kind der Wurzel sein, damit das Skript es zusammenbricht. Verwenden Sie `<a>` mit `sf-breadcrumbs-item--link` für Vorfahren und einen `<span>` mit `aria-current="page"` für die aktuelle Seite.
3. Innerhalb jedes Einheit – `sf-breadcrumbs-item-container` mit Bezeichnung und Ikone; die Hilfsklassen `flex items-cross-center` ordnen sie in eine Reihe.
4. Verwenden Sie zwischen den Elementen ein `sf-breadcrumbs-item--separator` mit einem `chevron_right` Symbol und `aria-hidden="true"`.

## Varianten

### Liste

Das Standard-Markup ist eine Liste, `nav.sf-breadcrumbs > ol > li`, mit einem `li` pro Breadcrumb. Platzieren Sie den Separator vor dem Label in jedem `li` außer dem ersten. Ein Bildschirmleser kann dann   .list, 3 items. . . . Die Stile und Skript unterstützen auch die oben gezeigte flache Markup. Wrap jedes Label in einem `<span>` innerhalb `sf-breadcrumbs-item-container`. Das Skript wickelt nackten Text automatisch. Die Liste benötigt keine Layout-Dienstprogramme.

:::example {id="components/breadcrumbs/list" label="Pfad als Liste"}
:::

### Navigationspfad über der Überschrift

Der Seitenüberschrift dient der Pfad: Er besteht ausschließlich aus Eltern. Die aktuelle Seite nennt sich selbst im Überschrift, eine Wiederholung im Pfad ist nicht nötig.

:::example {id="components/breadcrumbs/above-heading" label="Übergeordnete Seiten oberhalb der Überschrift"}
:::

### Darstellung eines Eintrags

`sf-breadcrumbs-item--link` • [Referenz](#css-klassen)

Links (`sf-breadcrumbs-item--link`) verwenden mutierten grauen Text und wechseln auf die primäre Textfarbe auf dem Hover. Verwenden Sie ein Element ohne den Modifikator für eine Ebene, die keine eigene Seite hat. Es erscheint als einfacher mutierter Text. Die aktuelle Seite, mit `aria-current="page"` markiert, verwendet die primäre Textfarbe und das mittlere Gewicht. Das `sf-breadcrumbs-item--separator` erscheint zwischen Elementen, nie zu Beginn einer Zeile, und Spiegel in rechts-nach-linken Layouts.

:::example {id="components/breadcrumbs/items" label="Darstellung eines Eintrags"}
:::

### Symbol

Das Icon wird in `sf-breadcrumbs-item-container` vor dem Label platziert und nimmt die Höhe der Menüpunktzeile an. Die Hauptseite wird oft mit einer Icon `home` dargestellt; bei dieser Link ist ein `aria-label` erforderlich.

:::example {id="components/breadcrumbs/icon" label="Symbol"}
:::

### Langer Pfad

Bei jeder Breite nimmt der Pfad eine Zeile ein und bricht nur bei Auslauf des Raumes zusammen. Die mittleren Elemente kollabieren zuerst in eine Ellipsetaste, gefolgt von der ersten Brotkrumme. Eltern- und aktuelle Seite bleiben sichtbar, mit mindestens zwei Elementen hinter der Ellipse. Wenn weniger als drei Buchstaben eines Labels sichtbar bleiben würden, kollabiert auch der Elternteil. Ein Pfad, der auch auf einem Telefon intakt bleibt.

Setzen Sie `data-max-items="4"`, um die Objektanzahl zu begrenzen. Standardmäßig gibt es keine Begrenzung. Verwenden Sie `data-expand-label`, um die Ellipsis-Taste zu benennen (die Standardeinstellung bedeutet     .Zeige versteckte breadcrumbs ). Drücken Sie die Schaltfläche öffnet ein Menü mit versteckten Elementen. Das Framework lädt das [Kontextmenü](/de/components/navigation/context-menu/) beim ersten Zusammenbruch des Pfades. Auf einer Seite ohne Loader oder Menü erweitert sich der Pfad an Ort und Stelle und Fokus bewegt sich zum ersten offenbarten breadcrumb.

:::example {id="components/breadcrumbs/long-path" label="Eingeklappte Zwischenebenen im Pfad"}
:::

### Lange Beschriftungen

Die aktuelle Seite nimmt die verbleibende Breite ein und wickelt sich an Wortgrenzen. Vorfahren schrumpfen und verschneiden mit einer Ellipse. Ein Tooltip zeigt das vollständige Ahnenlabel. Auf Bildschirmen schmaler als 60rem bleibt der Pfad auf einer Linie. Wenn zusammenfallende Gegenstände noch zu wenig Platz lassen, so wird zuerst die Länge der beiden übrigen Etiketten verkürzt.

:::example {id="components/breadcrumbs/long-labels" label="Lange Namen"}
:::

## Zustände

Mauszeiger und Klick färben den Link und seine Ikone mit dem Standardtextfarbe `--sf-on-surface`; das Zustand zeigt der Komponente selbst.

### Fokus

Beim Taste-Wechsel erhält die Link-Element ein Fokus-Kreis über `:focus-visible`. Im Beispiel wird der Fokus durch die Klasse `focus-visible` dargestellt, die vom CSS-Component gleichzeitig mit dem Pseudoklasse gelesen wird.

:::example {id="components/breadcrumbs/state-focus" label="Link mit Tastaturfokus"}
:::

## Barrierefreiheit

- Verwenden Sie eine `<nav>` Wurzel mit einem lokalisierten `aria-label`, wie z.B.       .Breadcrumbs , um sie zu den Seitenmarkierungen hinzuzufügen.
- Verwenden Sie native Links für Vorfahren. Markieren Sie die aktuelle Seite mit `aria-current="page"` im Klartext.
- Geben Sie Icon-only-Links ein `aria-label`. Verbergen Sie dekorative Symbole und Separatoren mit `aria-hidden="true"`.
- Knopf mit Ellipsis – nativer `<button>` mit `aria-expanded="false"` und Namen aus `data-expand-label`; weisen Sie ihn auf die Seite der Seite.
- Tab folgt der Pfadfolge. Die Komponente liefert den Fokusring.

## JavaScript

Das Komponenten-Skript lädt automatisch und behandelt jede `.sf-breadcrumbs`-Instanz, auch die später hinzugefügten. Es kollabiert lange Pfade und berechnet neu, wenn Elemente hinzugefügt oder entfernt werden oder wenn `data-max-items` oder `data-expand-label` sich ändert. Diese Änderungen kollabieren wieder einen erweiterten Pfad.

Durch Drücken der Ellipse wird ein sprudelndes, abkündigbares `sf-breadcrumb-click` Ereignis auf die Wurzel geschickt. Sein `detail` enthält `root`, `index` (`'ellipsis'`), `items` (Breadcrumbs ohne Separatoren), `originalEvent` und `item` mit `label`, `ellipsis: true` und `hiddenItems` (die versteckten Breadcrumbs). Rufen Sie `preventDefault()` an, um den Pfad zusammenzubrechen, zum Beispiel um versteckte Ebenen in einem benutzerdefinierten Menü anzuzeigen.

:::example {id="components/breadcrumbs/hidden-items" label="Ausgeblendete Ebenen" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-breadcrumbs` |
| Bestandteile | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-breadcrumbs`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | Abstand zwischen Brotkrumen und Separatoren. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Farbe einer Breadcrumb, die weder ein Link noch die aktuelle Seite ist. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Restfarbe einer Brotkrumme Verbindung (grau). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Farbe des Navigationslinks bei Hover oder beim Drücken. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Farbe der aktuellen Seite breadcrumb. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Farbe des Trennzeichens. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-breadcrumbs`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## Siehe auch

- [Menü](/de/components/navigation/menu/)
- [Link](/de/components/navigation/link/)
- [Breadcrumbs intelligente Komponente](/de/smart/navigation/breadcrumbs/)
