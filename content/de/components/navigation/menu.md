---
title: "Menü"
description: "Führen Sie durch die Bereiche der Website, als vertikales Menü in der Seitenleiste oder horizontal in der Kopfzeile, jeweils mit Untermenüs."
profile: reference
---

# Menü

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Ein Menü führt durch eine Website, einen Bereich oder ein Benutzerkonto und klappt Gruppen mit untergeordneten Bereichen auf. Dieselbe Komponente eignet sich für eine vertikale Seitenleiste, eine horizontale Kopfzeile oder einen Dokumentationsbaum. Für Aktionen an einem ausgewählten Objekt verwenden Sie ein [Kontextmenü](/de/components/navigation/context-menu/). Das [Smart-Menü](/de/smart/navigation/menu/) erzeugt seine Einträge aus Daten und verwaltet aktuelle Seite und Zweigzustände. Das Skript des klassenbasierten Menüs lässt das so erzeugte HTML unverändert.

## Beispiel

:::example {id="components/menu/overview" label="Vertikales Menü"}
:::

## HTML-Struktur

Die Liste `<ul class="sf-menu">` liegt innerhalb von `<nav>` mit `aria-label`. Ihre Einträge erhalten `<li class="sf-menu-item">`.

- Ein reguläres Element enthält einen `<a class="sf-menu-element">` Link.
- Ein Zweig enthält einen verschachtelten `<ul class="sf-menu">` und Label-Text direkt im `<li>`. Das Skript verwandelt das Label in eine `sf-menu-element`-Schaltfläche mit einem Chevron, fügt `aria-expanded` und `aria-controls` hinzu und versteckt das eingestürzte Untermenü. Jedes Untermenü hat ein einzigartiges `id`, das durch seinen Toggle-`aria-controls` referenziert wird.
- Bei der Initialisierung wird ein Link mit Unterabschnitten (`<a class="sf-menu-element" href>` und eine verschachtelte Liste) zu einem Link und einem separaten Chevron-Button. Der Link navigiert zur Seite und der Button erweitert den Zweig.
- Das Skript umschließt die Beschriftung mit `sf-menu-element-wrap` und `sf-menu-element-text` und kennzeichnet die Ebene mit `sf-menu-element--level-1` bis `--level-4`. Sie müssen diese Klassen nicht selbst setzen.
- Attribute des Eintrags: `icon="Name"` fügt vor der Beschriftung ein Symbol ein. `trailing-icon="Name"` ersetzt den Zweigpfeil durch ein eigenes Symbol. `text="Text"` liefert die Beschriftung, wenn sie im HTML fehlt.
- Loader fügt das Menü mit der Klasse `sf-menu` zusammen mit Ikonen und Schaltflächen mit Ikone hinzu. Der Komponente sind öffentliche Methoden und Ereignisse nicht verfügbar: das Zustandsverhalten wird durch die Struktur bestimmt.

## Varianten

### Darstellung

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [Referenz](#css-klassen)

Ohne Modifikator steht das Menü vertikal, etwa in einer Seitenleiste, einem Katalog oder den Einstellungen. Es verwendet die Navigationsdarstellung (`sf-menu--navigation`, siehe unten). Die Einträge sind rahmenlos, haben untereinander 4 px Abstand und heben die aktuelle Seite mit einer Hintergrundfläche hervor. Die frühere Standarddarstellung mit 1 px Rahmen pro Eintrag, 8 px Abstand und ohne Kennzeichnung der aktuellen Seite heißt jetzt `sf-menu--framed`. Dieser Name bleibt bis zum 1. Januar 2027 verfügbar und wird vom Loader in `SF.deprecations` vermerkt. `sf-menu--horizontal` ordnet die erste Ebene als Zeile an, beispielsweise für Hauptbereiche im Seitenkopf. Setzen Sie diese Klasse nur an der Wurzelliste. `sf-menu--documentation-tree` zeigt einen kompakten, rahmenlosen Navigationsbaum mit Einrückung nach Ebene.

:::example {id="components/menu/layouts" label="Vertikales und horizontales Menü"}
:::

### Navigation im Kopfbereich

`sf-menu--navigation`, `sf-menu--horizontal` • [Referenz](#css-klassen)

Mit `sf-menu--navigation` an der Wurzelliste erscheinen die Website-Bereiche wie im Seitenkopf. Die Zeilen haben im Grundzustand weder Rahmen noch Füllung. Beim Überfahren erhalten sie den für Listen und Menüs gemeinsamen Hintergrund `--sf-surface-state-select` (8 %), beim Drücken `--sf-surface-state-active`. Einen geöffneten Zweig kennzeichnet bereits seine sichtbare Unterliste. Die aktuelle Seite erhält über `aria-current="page"` oder `"true"` am Eintrag oder Link die Fläche `--sf-primary-container-active` (Primärfarbe mit 20 % im hellen bzw. 32 % im dunklen Modus). Text und Symbol verwenden `--sf-on-primary-container`, die Beschriftung mittlere Schriftstärke. Die Hervorhebung bleibt beim Überfahren gleich. Höhe, Abstände und Schriftgröße entsprechen gewöhnlichen Menüzeilen. Die Darstellung funktioniert auch mit `sf-menu--horizontal`. Im Modus für erzwungene Farben erhält die aktuelle Seite einen Rahmen.

Die Sektionszeile bleibt auf einer Zeile. Wenn sie nicht auf einen schmalen Bildschirm passt, verwenden Sie wie im Beispiel einen horizontalen Scroll-Wrapper (`overflow-x-auto`) oder verschieben Sie die Abschnitte in das Header-Menü.

:::example {id="components/menu/navigation" label="Website-Bereiche in der Kopfzeile"}
:::

### Untermenü im horizontalen Menü

In horizontalen Menüs öffnet sich das erste Untermenü nach unten, weitere Ebenen öffnen sich seitlich. Die Einträge im Untermenü stehen immer untereinander. Der erste Pfeil zeigt nach unten und bei geöffneter Gruppe nach oben. Tiefere Ebenen tragen unabhängig von der tatsächlichen Öffnungsrichtung ein ›. Reicht der Platz am Bildschirmrand nicht aus, weicht das Panel auf die freie Seite aus. Das Panel hat einen Eckenradius von 8 px (`--sf-radius--surface`) und öffnet sich 4 px unter der Zeile bzw. 4 px neben dem übergeordneten Panel. Der Abstand des Texts zum Panelrand beträgt 16 px, im Kompaktmodus und auf dem Smartphone 12 px. Nach 300 ms mit dem Mauszeiger auf einer Zeile öffnet sich das Panel. Es schließt sich 500 ms nachdem der Zeiger Zeile und Panel verlassen hat. Einen Link mit Untermenü (`a.sf-menu-element[href]`) teilt die Initialisierung in einen Navigationslink und eine separate Pfeilschaltfläche zum Öffnen. Jedes Untermenü hat eine eigene ID (`<Das Menü>--submenu-1-2`, Positionsnummern ab der Wurzel), sodass `aria-controls` das jeweilige Panel bezeichnet. Beim Öffnen eines Hauptbereichs schließt sich der zuvor offene Nachbarbereich. Ein Klick außerhalb schließt den geöffneten Zweig. Logische Richtungen passen die Öffnungsrichtung an Rechts-nach-links-Schrift an. Horizontale Einträge brechen nicht in eine zweite Zeile um. Zeigen Sie sie auf schmalen Bildschirmen als vertikales Menü in einer ausziehbaren Seitenleiste.

:::example {id="components/menu/horizontal" label="Horizontale Ausrichtung"}
:::

### Verschachtelungsebenen

Ein Untermenü ist eine verschachtelte Liste `sf-menu`. Das Skript unterscheidet vier Ebenen. Ab der fünften Ebene bleibt die Darstellung wie auf der vierten. Verteilen Sie tiefere Strukturen besser auf mehrere Seiten oder Menüs.

:::example {id="components/menu/nesting" label="Vier Menüebenen"}
:::

### Symbole

`icon` fügt ein Symbol vor dem Element oder Zweig-Label. `trailing-icon` ersetzt den Zweig Chevron durch ein benutzerdefiniertes Symbol.

:::example {id="components/menu/icons" label="Symbole"}
:::

### Dichte

Bei kompakter Darstellung (`data-sf-density="compact"` am umgebenden Element oder an `<html>`) sinkt die Zeilenhöhe von 40 auf 32 px. Die Schrift ist 14 px groß, die Textzeilenhöhe beträgt 20 px. Für eine schmale Spalte, die ausschließlich Symbole zeigt, verwenden Sie `sf-menu--rail` (siehe unten).

:::example {id="components/menu/density" label="Normale und kompakte Abstände"}
:::

### Zähler und Leiste

`sf-menu--rail` • [Referenz](#css-klassen)

Platzieren Sie ein `.sf-badge` mit `data-count` innerhalb `sf-menu-element-wrap`, nach `sf-menu-element-text`. Der Zähler sitzt am Ende der Zeile, zeigt `99+` über der Schwelle und versteckt sich bei `0`. Seine Ankündigung wird Teil des Linknamens, wie     .Posteingang, 3 ungelesen. . .

Wenden Sie `sf-menu--rail` auf die Wurzelliste für eine schmale Spalte von oberen Abschnitten an. Nur das Symbol oder Avatar ist sichtbar. Der versteckte Text bleibt Teil des zugänglichen Linknamens. Der Zähler bewegt sich zum Symbol, wie eine Größe `1` [anchored Abzeichen](/de/components/feedback/badges/#badge-am-bezugselement), mit einem Ring. Schienenzweige bleiben zusammengebrochen. Das kompakte [Admin-Menü](/de/sets/admin/admin-menu/) bewegt auch einen Artikel-Zähler zu seinem Symbol.

:::example {id="components/menu/compact" label="Zähler und Fortschrittsleiste"}
:::

### Abschnitte gruppieren

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [Klassen](#css-klassen)

Eine Gruppe legt eine Überschrift über ihre eigenen Top-Level-Elemente, wie in einer Site Navigation oder Einstellungen Sidebar. Verwenden Sie diese Markierung:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Website</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

Gruppeneinträge sind wie Einträge der ersten Ebene nicht eingerückt. Der Überschriftentext beginnt auf derselben Linie wie der Eintragstext. In der Spaltenansicht hat die Überschrift dieselbe Höhe, Schriftgröße und Schriftstärke wie eine Zeile, verwendet aber die dezente Farbe `--sf-on-surface-variant`. Zwischen den Gruppen bleibt ein kleiner Abstand. Bei einklappbaren Gruppen ist die Überschrift eine Schaltfläche `<button class="sf-menu-group-heading">` mit `aria-expanded`. Sie erhält beim Überfahren eine dezente Füllung und beim Tastaturfokus den üblichen Fokusring. Am Zeilenende kann vor dem Zähler ein Statuspunkt `.sf-dot` stehen. Seine Textentsprechung für Screenreader steht daneben in einem ausgeblendeten `.sf-menu-element-status`.

Das klassenbasierte Menüskript behandelt ein Element mit einer verschachtelten Liste als Zweig. Um Gruppen aus Daten zu generieren und zusammenzuklappen, verwenden Sie die [menu smart component](/de/smart/navigation/menu/#bereiche-gruppieren). Diese Klassen bieten ihr Styling.

:::example {id="components/menu/groups" label="Gruppen mit CSS-Klassen"}
:::

## Zustände

### Aktueller Eintrag

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [Referenz](#css-klassen)

Geben Sie den aktuellen Seitenlink `aria-current="page"` an. In `sf-menu--documentation-tree` und `sf-menu--navigation` erhält der Artikel das Navigations-Highlight (`--sf-primary-container-active`) und ein mittelschweres Label. Vertikale und horizontale Menüs ohne diese Modifikatoren verwenden das Attribut für Bildschirmleser ohne visuelles Highlight.

Ein geschlossener Zweig auf dem Pfad zur aktuellen Seite erhält eine Beschriftung in mittlerer Schriftstärke. Das Menü erkennt den Zweig an der aktuellen Seite in seiner Unterliste oder, wenn diese noch nicht im HTML vorliegt, an `sf-menu-element--holds-current`. Hat die Spalte mit `sf-menu--bordered` an der Wurzelliste einen Rahmen, zeichnet das Menü an der betreffenden Zeile zusätzlich eine 2 px breite, zeilenhohe Linie in `--sf-primary`. Der Spaltenrahmen selbst verwendet `--sf-outline-variant` und den Eckenradius einer Oberfläche. Der Zweigpfeil bleibt neutral und verweist lediglich auf die Unterebene. In der schmalen Symbolleiste erhält der aktuelle Eintrag eine Hintergrundfläche. Für einen eingeklappten Zweig mit der aktuellen Seite erscheint die Linie am logischen Anfangsrand der Spalte.

In einem horizontalen Menü hat ein oberster Abschnitt, der die aktuelle Seite enthält, ein mittelschweres Label und eine 2 px-Linie über den unteren Rand des gesamten Elements, wie ein Tab auf der Kopfgrenze. Stellen Sie `sf-menu--indicator-fill` auf der Wurzelliste, um stattdessen ein Navigations-Highlight zu verwenden, z.B. in einem Header ohne untere Grenze. Ein offener Zweig verwendet einen neutralen Auswahlhintergrund. Innerhalb von Untermenü-Panels hat jede Zeile entlang des aktuellen Pfades ein mittelschweres Label und eine Linie auf der Vorkante des Panels.

Eine Navigations- oder Dokumentationsspalte unterstützt bis zu vier Ebenen.

In dem Beispiel liegt die aktuelle Seite „Pumpen“ in der eingerollten Unterabteilung „Katalog“: die Linie auf dem Rahmen der Spalte zeigt an, wo sie liegt.

:::example {id="components/menu/state-current" label="Aktueller Eintrag"}
:::

### Geöffneter und deaktivierter Zweig

Fügen Sie `open` zu einem Zweig hinzu, um sein Untermenü beim Laden zu erweitern. Das Skript schaltet es dann um. Ein `disabled` Attribut oder Klasse verhindert die Erweiterung und dimmt das Label. Nicht verfügbare Links aus der Navigation weglassen, wenn möglich.

:::example {id="components/menu/states" label="Geöffneter und deaktivierter Zweig"}
:::

## Barrierefreiheit

- Drehen Sie das Menü in `<nav>` mit `aria-label` oder `aria-labelledby`. Setzen Sie kein `role="menu"`: Die Navigation bleibt eine Liste mit Links.
- Ein Zweig-Schalter ist eine Schaltfläche mit `aria-expanded` und `aria-controls`. Das Skript hält sie auf dem neuesten Stand.
- Markieren Sie die aktuelle Seite mit `aria-current="page"`.

| Taste | Ergebnis |
|:---|:---|
| `Enter` oder `Verluste` am Zweig | Öffnet oder schließt das Untermenü |
| `Escape` in einem horizontalen Menü | Schließt den aktuellen Zweig und gibt Fokus auf seine Schaltfläche zurück |
| `Tab` | Bewegt sich durch Links und Filialen in der Reihenfolge |

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-menu` |
| Bestandteile | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Modifikatoren | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-menu`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-menu-background-color` | Hintergrund hinter der gesamten Liste. Standardmäßig transparent. | `transparent` |
| `--sf-menu-gap` | Leerzeichen zwischen Listenzeilen. Der Dokumentationsbaum verwendet eine kleinere Lücke. | `var(--sf-space-1/3)` (abhängig von Darstellung) |
| `--sf-menu-item-color` | Ausruhen von Zeilentext und Symbolfarbe. Deaktivierte Zeilen verwenden eine separate Farbe. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | Ausruhende Reihenfüllung. Hovered und expandierte Zweige verwenden ihre eigenen Füllungen. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Farbe der dünnen Ruhereihe Bordüre. Hovered und expandierte Zweige verwenden ihre eigenen Farben. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Reiheneckradius. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | Horizontale Untermenü-Panel füllen und Zähler Umrissfarbe im Inneren des Panels. | `var(--sf-surface-popup)` (verändert nach Ausrichtung) |
| `--sf-menu-submenu-border-color` | Horizontale Untermenü Panel Rand Farbe. | `var(--sf-outline-variant)` (verändert nach Ausrichtung) |
| `--sf-menu-submenu-radius` | Horizontales Untermenü Eckradius. | `var(--sf-radius--surface)` (verändert nach Ausrichtung) |
| `--sf-menu-sticky-top` | Top Offset für ein klebriges Menü (`sticky`). Setzen Sie es auf die Höhe des festen Headers darüber. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-menu`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-menu--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## Siehe auch

- [Kontextmenü](/de/components/navigation/context-menu/)
- [Brotkrumen](/de/components/navigation/breadcrumbs/)
- [Menü intelligente Komponente](/de/smart/navigation/menu/)
- [Admin Menü intelligente Komponente](/de/sets/admin/admin-menu/)
