---
title: "Text abschneiden"
description: "Schneidet überlangen einzeiligen Text am Rand des Blocks ab oder kennzeichnet das Ende durch Auslassungspunkte."
---

# Text abschneiden

Die Klassen bestimmen, ob überlanger Text mit Auslassungspunkten endet oder am Blockrand abgeschnitten wird. Verwenden Sie `truncate` für einzeilige Namen, Adressen und Dateinamen.

## Beispiel

`truncate` kombiniert alle nötigen Einstellungen. `t-ellipsis` und `t-clip` wirken nur zusammen mit `overflow-hidden` und dem unterbundenen Zeilenumbruch `wrap-none`.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

`truncate` verhindert den Zeilenumbruch, blendet überstehenden Text aus und setzt Auslassungspunkte:

```html
<p class="truncate">Sehr langer Name der Berichtsdatei.xlsx</p>
```

`t-ellipsis` und `t-clip` setzen nur `text-overflow`. Verwenden Sie diese Klassen, wenn andere Klassen oder Komponentenstile Überlauf und Zeilenumbruch bereits regeln.

Ein Flex-Element schrumpft standardmäßig nicht unter die Mindestbreite seines Inhalts. Dadurch wird der Text nicht abgeschnitten. Setzen Sie `min-w-0` auf das Element:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">Sehr langer Name der Berichtsdatei.xlsx</span>
</div>
```

## Einschränkungen

- Auslassungspunkte erscheinen nur am Ende einer einzelnen Zeile. Verwenden Sie für mehrere Zeilen `line-clamp-*`.
- Ausgeblendeter Text bleibt im Markup erhalten. Wenn der vollständige Wert wichtig ist, bieten Sie ihn in einem Tooltip oder auf einer eigenen Seite an.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Zeilenzahl begrenzen](/de/utilities/typography/line-clamp/)
- [Leerraumbehandlung](/de/utilities/typography/white-space/)
- [Überlauf](/de/utilities/layout/overflow/)
