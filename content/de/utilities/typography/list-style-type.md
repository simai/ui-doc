---
title: "Art der Listenzeichen"
description: "Verwendet Punkte oder Zahlen als Listenzeichen oder blendet die Zeichen aus."
---

# Art der Listenzeichen

Die Klassen wählen Punkte (`list-disc`), eine Nummerierung (`list-decimal`) oder keine Listenzeichen (`list-none`). `list-none` eignet sich für Listen, die als Menü, Tags oder Karten gestaltet sind.

## Beispiel

Die Klasse ändert das Listenzeichen unabhängig vom HTML-Element. Das Beispiel zeigt `ol` mit Punkten und `ul` mit Zahlen.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Wählen Sie das HTML-Element nach der Bedeutung. Mit `ol` drücken Sie eine feste Reihenfolge aus, mit `ul` eine ungeordnete Liste. Die Klasse ändert nur die Gestaltung der Listenzeichen.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Startseite</li>
  <li>Katalog</li>
</ul>
```

`list-none` entfernt den für das Listenzeichen vorgesehenen Innenabstand nicht. Verwenden Sie dazu `p-0`.

## Einschränkungen

- Safari mit VoiceOver kündigt eine Liste mit `list-style-type: none` unter Umständen nicht als Liste an. Ergänzen Sie bei Bedarf `role="list"` auf `ul` oder `ol`.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Position der Listenzeichen](/de/utilities/typography/list-style-position/)
