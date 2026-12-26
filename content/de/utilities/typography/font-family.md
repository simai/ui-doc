---
title: "Schriftfamilie"
description: "Wechselt zwischen serifenlosen Schriften, Serifenschriften und nichtproportionalen Schriften."
---

# Schriftfamilie

`sans`, `serif` und `mono` legen die Schriftfamilie über Theme-Tokens fest. Verwenden Sie `mono` für Code, Bezeichner und Zahlen, deren Stellen untereinander stehen sollen. `serif` eignet sich für Texte mit einem klassischen Buchschriftbild.

## Beispiel

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## Verwendung

Jede Klasse liest ein eigenes Token: `--sf-sans`, `--sf-serif` oder `--sf-mono`. Das Token enthält eine Liste von Schriften. Der Browser verwendet die erste installierte Schrift in der Liste.

```html
<p>Build-Befehl: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Zitat in Buchschrift.</blockquote>
```

Um an allen diesen Stellen eine Hausschrift zu verwenden, überschreiben Sie das entsprechende Token im Projekt-Theme:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Einschränkungen

- Die Standardschrift der Seite wird im Theme über `--sf-text--family` festgelegt. Die Klasse `sans` ist dafür nicht zuständig. `sans` verwendet die Systemschriften und kann daher vom übrigen Seitentext abweichen.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Typografie](/de/guide/size-and-type/typography/)
- [Alle Tokens](/de/guide/colour/all-tokens/)
