---
title: "Texteinzug"
description: "Rückt die erste Zeile eines Absatzes um eine Stufe der Abstandsskala ein."
---

# Texteinzug

`indent-*` legt den Einzug der ersten Absatzzeile fest. Er eignet sich für Fließtext in Artikeln, Verträgen oder Büchern, in denen ein Einzug auf einen neuen Absatz hinweist.

## Beispiel

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |

## Verwendung

Die Werte stammen aus der Abstandsskala `--sf-space-*`, die auch für Außen- und Innenabstände verwendet wird. `indent-0` hebt den Einzug auf, etwa für den ersten Absatz nach einer Überschrift.

```html
<article>
  <p class="indent-0">Erster Absatz ohne Einzug.</p>
  <p class="indent-3">Nächster Absatz mit Erstzeileneinzug.</p>
</article>
```

## Einschränkungen

- `indent-2` und `indent-3` ergeben denselben Einzug, da die Tokens `--sf-space-2` und `--sf-space-3` denselben Wert haben.
- Der Einzug beginnt am logischen Zeilenanfang. In einem Dokument mit Schreibrichtung von rechts nach links liegt er also rechts.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Außenabstände](/de/utilities/indents/margin/)
