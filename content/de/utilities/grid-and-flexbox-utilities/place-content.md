---
title: "Inhalt auf beiden Achsen ausrichten"
description: "Eine Klasse verfügt über den Inhalt einer Gitter- oder Flex-Container mit sofortigem Umbruch sowohl horizontal als auch vertikal."
---

# Inhalt auf beiden Achsen ausrichten

Die Klassen `content-*` setzen `place-content`, die Kurzschreibweise für `align-content` und `justify-content`. Mit `content-center` zentrieren Sie den Inhalt auf beiden Achsen.

## Beispiel

### Werte

Flex-Container mit `flex-wrap` angegebener Höhe. Beschriftung über dem Beispiel – Klasseneinstellung des Containers.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:content-center`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `content-start`, `content-center`, `content-end` — Inhalt an der Anfang, Mitte oder Ende entlang beider Achsen.
- `content-between`, `content-around`, `content-evenly` — das freie Platz wird entlang beider Achsen zwischen den Elementen und Zeilen aufgeteilt.
- `content-stretch` — Zeilen teilen die Höhe; horizontal im Flex-Container stehen die Elemente am Anfang.

### Inhalt im Zentrum des Blocks

```html
<div class="grid content-center h-f0">
  <p>Im Zentrum entlang beider Achsen</p>
</div>
```

Entlang einer Achse werden die Klassen [`justify-*`](/de/utilities/grid-and-flexbox-utilities/justify-content/) und [`content-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-content/) ausgerichtet.

## Einschränkungen

- Im flexiblen Container ohne [`flex-wrap`](/de/utilities/flex/flex-wrap/) wirkt der vertikale Teil der Klasse nicht.
- Ein freier Höhenwert ist erforderlich: Bei einem Block ohne definierte Höhe in der Vertikale gibt es nichts, was man verschieben könnte.
- Verwenden Sie `content-*` nicht statt `content`: Der letzte bestimmt `display: contents` und ist auf der Seite [Element-Anzeige-Methode](/de/utilities/layout/display/) beschrieben.

## Siehe auch

- [Ausrichten des Inhalts an der Hauptachse](/de/utilities/grid-and-flexbox-utilities/justify-content/)
- [Ausrichtung des Inhalts an der Querachse](/de/utilities/grid-and-flexbox-utilities/align-content/)
- [Anordnung von Elementen entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-items/)
