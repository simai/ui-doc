---
title: "Standardtext"
description: "So gestaltet der Framework-Kern Text ohne zusätzliche Klassen: Schriftfamilie, Schriftgröße, Zeilenhöhe und Abstände von Absätzen und Überschriften."
---

# Standardtext

Das Kern-System formatiert den Text bereits vor dem Eintreten der Klasse: `body` zieht die Schriftart, die Größe und die Zeilenhöhe aus den Variablen, Absätze und Listen erhalten einen unteren Abstand, Überschriften `h1`–`h6` erhalten ihre Rolle. Um den Text im gesamten Projekt zu ändern, ändern Sie die Variablen, nicht die Regeln der Elemente.

## Einsatzbereich

Öffnen Sie diese Seite, wenn Text ohne Klassen nicht wie erwartet aussieht, oder wenn ein Projekt den Schriftart, den Gewicht der Überschriften oder den Abstand zwischen Absätzen sofort auf allen Seiten ändert. Die Auswahl der Textrolle nach Zweck ist im Abschnitt [„Typographie“](/de/guide/size-and-type/typography/) beschrieben.

## Variablen für Text

`body` liest sechs Variablen: Schriftstil, Schriftgröße, Zeilenhöhe, Schriftstärke, Schriftfamilie und Zeichenabstand. Untergeordnete Elemente erben diese Werte, sofern sie keine eigenen setzen.

| Variable | Standardwert | Bedeutung |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Schriftgröße des Haupttextes |
| `--sf-text--height` | `var(--sf-text--height-1)` | Die Höhe der Zeile des Haupttextes |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Familie des Haupttextes |
| `--sf-text--weight` | `400` | Gewicht des Haupttextes |
| `--sf-text--style` | `inherit` | Schriftart: schräge oder Kursiv |
| `--sf-text--tracking` | `inherit` | der interletter-Abstand |
| `--sf-heading--family` | der gleiche Schriftarten-Satz wie der Text | Familie der Header |
| `--sf-heading--weight` | `700` | Gewicht der Header |
| `--sf-display--family` | der gleiche Schriftarten-Satz wie der Text | Familie großer Beschriftungen |
| `--sf-display--weight` | `300` | Gewicht großer Schriftarten |

Familien von Überschriften und großen Beschriftungen – drei separate Variablen mit individuellen Werten, keine Verweise auf eine Textfamilie. Falls das Projekt den Schriftart ändert, legen Sie alle drei fest.

Schriftgröße und Zeilenhöhe passen sich der Bildschirmbreite an. Weil `--sf-text--size-1` und `--sf-text--height-1` ihre Werte automatisch ändern, wird sogar Text ohne Klassen auf einem breiten Bildschirm größer. Zusätzliche Bedingungen im Markup sind überflüssig.

## Abstände im Text

Abstandsvariablen regeln den Zwischenraum zwischen Absätzen, Listen, Tabellen, Zitaten und Überschriften. Die einzelnen Werte stehen unter [Abstände](/de/guide/size-and-type/spacing/).

| Elemente | Oben | Von unten |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

`--sf-text--space-bottom` und `--sf-heading--space-bottom` sind `--sf-content--space-text`, während `--sf-heading--space-top` – `--sf-content--space-section`: vor dem Abschnittsüberschrift ist der Abstand größer als zwischen den Absätzen.

## Textrollen

Die Rolle wird durch eine Klasse und die Zeilenhöhe definiert. Die Überschriften `h1`–`h6` erhalten die Rolle ohne Klasse; alle anderen Rollen werden über eine Klasse festgelegt.

| Klasse oder HTML-Element | Schriftgröße | Höhe der Zeile |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

Vollständige Klassen `.sf-…` legen ein weiteres Familien- und Gewichtsprofil fest: Überschriften – Variablenüberschriften, große Überschriften – Variablen große Überschriften, `body` und `label` – Textfamilie und Gewicht `400`. Die Klassen `body` vergeben außerdem einen Absatzabstand. Kurze Klassen – `.text-*` und `.label-*` – ändern nur die Schriftgröße und die Zeilenhöhe, die Schriftfamilie und das Gewicht werden vom Umfeld erbt.

Für große Beschriftungen besitzt das Kern eine kurze und eine lange Form: `.display1` … `.display6` und `.d1` … `.d6` sind gleich `.sf-display-1` … `.sf-display-6`.

Die Variablen der Rollen erhalten Werte aus der gemeinsamen Skala:

| Rolle | Schriftgröße | Höhe der Zeile |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([Leiter der Überschriften](/de/guide/size-and-type/typography/#größenstufen-für-überschriften)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

Bei den Rollen gibt es keine Optionen mit Präfixen für die Breite des Bildschirms und den Zuständen. Die Abhängigkeit von der Bildschirmbreite ist bereits in den Skalenswerten enthalten: Überschriften, große Texte und `body` wachsen auf breiten Bildschirmen selbst, während die Fußnoten `label` von der Breite abhängen.

## Beispiel

Text ohne Klassen und Rolle des Textes auf einem Bildschirm:

:::example {id="guide/fundamentals/default-text" label="Text ohne Klassen und Rolle"}
:::

Änderung des Schrifttyps und des Gewichts der Überschriften im gesamten Projekt – mehrere Variablen für `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Rolle auf einem Element, das kein Header ist:

```html
<p class="sf-h-4">Untertitel der Kartenkarte</p>
<span class="text-1/4">Heute aktualisiert</span>
```
