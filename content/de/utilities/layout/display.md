---
title: "Darstellung mit display"
description: "Legt fest, wie ein Element am Layout teilnimmt, etwa als Block, Inline-Element, Flex- oder Grid-Container oder Teil einer Tabelle. Es lässt sich auch vollständig ausblenden."
---

# Darstellung mit display

Mit diesen Klassen setzen Sie die Eigenschaft `display`. Sie können ein Element als Block, Inline-Element, Flex- oder Grid-Container oder Teil einer Tabelle darstellen und es auch ganz ausblenden. Verwenden Sie die Klassen, wenn Sie die Standarddarstellung eines HTML-Elements ändern oder seine Sichtbarkeit von der Bildschirmbreite abhängig machen möchten.

## Beispiel

### Block- und Inline-Elemente

In jedem Absatz hat das Element dieselbe Breite und dieselben Innenabstände. Darüber steht die verwendete Klasse.

:::example {id="utilities/layout/display" label="inline, inline-block und block"}
:::

### Flexbox und Grid

`flex` und `grid` ordnen die direkten Kindelemente an. Die Varianten mit `inline-` verwenden dasselbe Layout, der Container selbst bleibt jedoch im Textfluss.

:::example {id="utilities/layout/display-flex-grid" label="Flex- und Grid-Container"}
:::

### Floats und Wrapper

`flow-root` schließt einen Float ein. Mit `content` erzeugt der Wrapper keine eigene Box. Seine Kinder nehmen wie direkte Kinder seines Elternelements am Layout teil. Der rote Rahmen kennzeichnet den Wrapper, der ohne die Klasse ein einzelnes Flex-Element bleibt.

:::example {id="utilities/layout/display-flow" label="flow-root und content"}
:::

### Tabelle

Die Tabellenklassen ordnen gewöhnliche Blöcke in Zeilen und Spalten an. Die breiteste Zelle bestimmt die Breite einer Spalte.

:::example {id="utilities/layout/display-table" label="Tabellenlayout"}
:::

### Elemente je nach Bildschirmbreite ein- und ausblenden

`hidden` entfernt das Element aus dem Layout. Mit einem Breakpoint-Präfix gilt die Klasse ab der angegebenen Breite. Ändern Sie die Breite des Vorschaufensters. Ab `md` erscheinen einige Beispiele, andere verschwinden und das letzte wechselt zu einer horizontalen Anordnung.

:::example {id="utilities/layout/display-responsive" label="hidden und Breakpoint-Präfixe"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `block` | `display: block` | — |
| `inline-{Wert}` | `display: inline-{Wert}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{Wert}` | `display: table-{Wert}` | `caption`, `cell`, `column`, `row` |
| `table-{Wert}-group` | `display: table-{Wert}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:block`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Block- und Inline-Elemente

`block` beginnt in einer neuen Zeile und nutzt die verfügbare Breite. `inline` bleibt im Textfluss. Eine Breitenangabe wirkt dort nicht, und vertikale Innenabstände ändern den Zeilenabstand nicht. `inline-block` steht ebenfalls im Textfluss, übernimmt aber wie ein Block Größenangaben und Abstände. `list-item` stellt den Block als Listeneintrag mit Aufzählungszeichen dar.

```html
<span class="inline-block p-1">Inline-Element mit Innenabstand</span>
```

### Flexbox und Grid

Richtung, Umbruch, Ausrichtung und Spalten legen Sie mit den Klassen der jeweiligen Abschnitte fest. `flex` und `grid` aktivieren das jeweilige Layout.

```html
<div class="flex gap-1">
  <span class="flex-1">Element 1</span>
  <span class="flex-1">Element 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- Grid-Elemente -->
</div>
```

### Tabellenlayout

`table`, `table-row-group`, `table-row`, `table-cell` und die übrigen Tabellenklassen ordnen gewöhnliche Elemente wie eine Tabelle an. `display-table` ist ein anderer Name für `table`. Verwenden Sie für tabellarische Daten `<table>`. Die Klassen beeinflussen nur die Darstellung, die semantische Bedeutung des Markups bleibt erhalten.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Zelle 1</div>
      <div class="table-cell">Zelle 2</div>
    </div>
  </div>
</div>
```

### Wrapper ohne eigene Box

Mit `content` setzen Sie `display: contents`. Der Wrapper erzeugt keine eigene Box mehr. Seine Kinder nehmen wie direkte Kinder des übergeordneten Elements am Layout teil.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Je nach Bildschirmbreite ein- und ausblenden

Kombinieren Sie eine Basisklasse mit einer Klasse mit Breakpoint-Präfix, um ein Element je nach Bildschirmbreite anzuzeigen oder auszublenden.

```html
<nav class="hidden md:block">Sichtbar ab md</nav>
<button type="button" class="md:hidden">Sichtbar unterhalb von md</button>
```

## Einschränkungen

- Ein Element mit `content` erzeugt keine eigene Box. Hintergrund, Rahmen und Innenabstand werden daher nicht gezeichnet. Verzichten Sie bei semantisch wichtigen Elementen wie Schaltflächen, Listen oder Tabellenüberschriften auf diese Klasse, weil assistive Technologien ihre Rolle sonst möglicherweise nicht erkennen.
- `hidden` verbirgt das Element auch vor Screenreadern. Verwenden Sie für Text, der nur visuell verborgen bleiben soll, [`sr-only`](/de/utilities/interactivity/sr-only/).
- Diese Klassen unterstützen keine Zustandspräfixe. `hover:hidden` und vergleichbare Klassen sind daher nicht verfügbar.

## Siehe auch

- [Flexibles Größenverhalten](/de/utilities/flex/flexibility/)
- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Floats](/de/utilities/layout/float/)
- [Sichtbarkeit von Elementen](/de/utilities/layout/visibility/)
- [Visuell verborgene Inhalte](/de/utilities/interactivity/sr-only/)
