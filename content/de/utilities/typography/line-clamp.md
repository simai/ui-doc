---
title: "Zeilenzahl begrenzen"
description: "Begrenzt den Text auf eine vorgegebene Zeilenzahl und kennzeichnet das Ende der letzten sichtbaren Zeile mit Auslassungspunkten."
---

# Zeilenzahl begrenzen

`line-clamp-*` zeigt ein bis sechs Textzeilen an. Weiterer Text wird ausgeblendet und die letzte sichtbare Zeile endet mit Auslassungspunkten. Das eignet sich etwa für Beschreibungen in gleich hohen Karten oder Listeneinträgen.

## Beispiel

Derselbe Text erscheint mit verschiedenen Zeilenbegrenzungen. `line-clamp-none` hebt die Begrenzung auf.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Setzen Sie die Klasse auf den Textblock. Für eine einzelne Zeile eignet sich auch `truncate`. Dabei bleibt `display` des Elements erhalten.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Produktname, der möglicherweise nicht in zwei Zeilen passt</h3>
  <p class="line-clamp-3 color-on-surface-variant">Produktbeschreibung…</p>
</article>
```

## Einschränkungen

- Die Klasse setzt `display: -webkit-box` und überschreibt damit das eigene `display` des Elements. Legen Sie bei Flex- und Grid-Containern einen separaten Wrapper um den Text und geben Sie ihm die Klasse.
- `line-clamp-none` setzt `display: block`. Der ursprüngliche Wert des Elements wird dabei nicht wiederhergestellt.
- Ausgeblendeter Text bleibt im Markup erhalten. Die Seitensuche und Screenreader können ihn weiterhin erfassen. Bieten Sie auch eine Möglichkeit, den vollständigen Text zu lesen, etwa über einen Link oder eine aufklappbare Ansicht.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Text abschneiden](/de/utilities/typography/text-overflow/)
- [Textumbruch](/de/utilities/typography/text-wrap/)
