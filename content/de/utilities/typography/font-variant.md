---
title: "Kapitälchen"
description: "Stellt Kleinbuchstaben als verkleinerte Großbuchstaben dar."
---

# Kapitälchen

`small-caps` stellt Kleinbuchstaben als Kapitälchen dar, also als Großbuchstaben in ungefährer Kleinbuchstabenhöhe. Das eignet sich für Abkürzungen im Text sowie für Bildunterschriften und Überschriften in der Buchtypografie. `small-caps-none` hebt die Kapitälchen auf.

## Beispiel

`small-caps-none` stellt innerhalb eines Textes mit Kapitälchen wieder gewöhnliche Kleinbuchstaben dar.

:::example {id="utilities/typography/font-variant" label="small-caps und small-caps-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

```html
<p>Das Dokument wurde vom <span class="small-caps">bmf</span> und vom Innenministerium genehmigt.</p>
```

Fehlen echte Kapitälchen, erzeugt der Browser sie aus verkleinerten Großbuchstaben. Diese erscheinen oft dünner als der übrige Text.

## Einschränkungen

- Neben den Kapitälchen deaktiviert `small-caps-none` auch das Kerning (`font-feature-settings: "kern" off`). Die Abstände von Buchstabenpaaren werden dann nicht mehr korrigiert.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Textgestaltung](/de/utilities/text-formatting/text-formatting-text/)
- [Ziffernvarianten](/de/utilities/typography/font-variant-numeric/)
