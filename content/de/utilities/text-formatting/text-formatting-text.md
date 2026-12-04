---
title: "Groß- und Kleinschreibung"
description: "Stellt Text in Groß- oder Kleinbuchstaben dar oder schreibt den ersten Buchstaben jedes Wortes groß."
---

# Groß- und Kleinschreibung

Diese Klassen ändern die angezeigte Groß- und Kleinschreibung. Der Text im Markup bleibt erhalten. Das eignet sich für Beschriftungen, Schaltflächen und Abschnittsüberschriften, die in Großbuchstaben erscheinen sollen.

## Beispiel

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Schreiben Sie den Text im Markup in seiner normalen Schreibweise und steuern Sie die Großschreibung mit einer Klasse. Der Text bleibt dadurch beim Kopieren und Vorlesen erhalten. `normalcase` hebt eine zugewiesene oder geerbte Transformation auf.

```html
<p class="uppercase tracking-wide text-1/2">Abschnitt</p>
<h2 class="uppercase">Überschrift <span class="normalcase">iOS</span></h2>
```

Bei Großbuchstaben wirkt das Schriftbild dichter. Für kurze Versalbeschriftungen können Sie den Zeichenabstand mit `tracking-wide` erhöhen.

## Einschränkungen

- `capitalize` schreibt den ersten Buchstaben jedes Wortes groß, auch bei Präpositionen. Die übrigen Buchstaben werden dabei nicht in Kleinbuchstaben umgewandelt.
- Das Ergebnis hängt von der Sprache ab. Setzen Sie `lang` am Dokument oder am Textblock, damit der Browser die passenden Regeln anwendet.
- Längere Texte in Großbuchstaben sind schwerer zu lesen. Verwenden Sie Versalien vor allem für kurze Beschriftungen und Überschriften.

## Siehe auch

- [Zeichenabstand](/de/utilities/typography/letter-spacing/)
- [Kapitälchen](/de/utilities/typography/font-variant/)
