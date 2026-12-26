---
title: "Position der Listenzeichen"
description: "Platziert das Listenzeichen innerhalb oder außerhalb der Textfläche eines Listeneintrags."
---

# Position der Listenzeichen

Die Klassen bestimmen, ob das Listenzeichen außerhalb (`list-outside`) oder innerhalb (`list-inside`) der Textfläche steht. Verwenden Sie `list-inside` für eine Liste in einem schmalen Block ohne linken Innenabstand.

## Beispiel

Die Hintergrundfarbe zeigt die Fläche der Liste. Bei `list-inside` gehört das Zeichen zur ersten Zeile. Die Folgezeile beginnt unter dem Zeichen.

:::example {id="utilities/typography/list-style-position" label="list-outside und list-inside"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

In der Standardeinstellung steht das Zeichen außerhalb der Textfläche und `ul` reserviert dafür Platz. Mit `list-inside` können Sie den Innenabstand entfernen:

```html
<ul class="list-inside p-0">
  <li>Listeneintrag in einer schmalen Spalte</li>
</ul>
```

## Einschränkungen

- Bei `list-inside` beginnen Folgezeilen unter dem Listenzeichen. Wenn bei langen Einträgen alle Textzeilen bündig beginnen sollen, behalten Sie `list-outside` bei.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Art der Listenzeichen](/de/utilities/typography/list-style-type/)
