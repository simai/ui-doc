---
title: "Elemente im Drucklayout anzeigen"
description: "Blendet ein Element am Bildschirm aus und zeigt es nur beim Drucken."
---

# Elemente im Drucklayout anzeigen

Die Klassen `print-{Wert}` blenden das Element auf dem Bildschirm aus (`display: none`). Beim Drucken erhält es `display` mit dem gewünschten Wert. Damit können Sie beispielsweise die Seitenadresse, Angaben zum Herausgeber oder eine Unterschriftszeile nur auf dem Papier anzeigen.

## Beispiel

### Nur auf Papier

Auf dem Bildschirm erscheinen in den Rahmen nur Erläuterungen. Öffnen Sie die Druckvorschau (`Ctrl`+`P` oder `Cmd`+`P`). Dort verschwinden die Erläuterungen mit `print-hidden`. Die Elemente mit `print-block`, `print-inline`, `print-flex` und `print-table` erscheinen.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `print-visible` | `beim Drucken: visibility: visible` | — |
| `print-hidden` | `beim Drucken: display: none` | — |
| `print-invisible` | `beim Drucken: visibility: hidden` | — |
| `print-only` | `am Bildschirm: display: none` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Anzeigetyp wählen

Der Teil nach `print-` bestimmt den Wert von `display` beim Drucken: `print-block` für einen Block, `print-inline` oder `print-inline-block` für Inhalte in einer Textzeile, `print-flex` oder `print-inline-flex` für eine Reihe von Elementen und `print-table` für eine Tabelle.

```html
<footer class="print-block">Ausdruck dieser Website example.com</footer>

<p>Seitenadresse<span class="print-inline">: https://example.com/order/42</span></p>
```

### Beim Drucken ausblenden

`print-visible`, `print-invisible` und `print-visible-none` aus derselben Familie ändern `visibility` ausschließlich beim Drucken. Wie sie wirken, erklärt [Sichtbarkeit beim Drucken](/de/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Seitennavigation</nav>
```

## Einschränkungen

- Diese Klasse blendet das Element am Bildschirm immer aus. Sie eignet sich daher nicht, wenn ein sichtbares Element erst für den Druck einen anderen `display`-Wert erhalten soll.
- Mit `print-hidden` entfernen Sie das Element aus dem Drucklayout. Mit `print-invisible` bleibt sein Platz leer.
- Am Bildschirm ausgeblendete Inhalte sind dort auch für Screenreader nicht zugänglich.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Sichtbarkeit beim Drucken](/de/utilities/print/display-visibility/)
- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
- [Umbruch vor einem Element](/de/utilities/layout-break/break-before/)
