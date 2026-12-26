---
title: "Textauswahl"
description: "Verhindert das Auswählen von Text und wählt den gesamten Block mit einem Klick aus oder kehrt zum normalen Auswählen zurück."
---

# Textauswahl

Die Klassen `select-*` setzen `user-select`. Damit steuern Sie, ob und wie sich Text markieren lässt.

## Beispiel

Markieren Sie den Text mit der Maus in jedem Block. Klicken Sie auf den Block `select-all` – er wird vollständig markiert. Im dritten Block ist das Markieren verboten, außer für die Bestellnummer mit `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Auswahl |
| :--- | :--- |
| `select-none` | verboten |
| `select-text` | Erlaubt, einschließlich innerhalb des Blocks mit `select-none` |
| `select-all` | Klick markiert das gesamte Inhalt des Elements |
| `select-contain` | Die Auswahl, die innerhalb begonnen wurde, bleibt innerhalb des Elements. |
| `select-auto` | wie vom Browser und vom Eltern festgelegt |

Befehl zum Kopieren:

```html
<code class="select-all">npm install simai-framework</code>
```

Karte, auf die geklickt wird, aber deren Nummer kopiert wird:

```html
<div class="select-none cursor-pointer">
  Bestellung <span class="select-text">4815-1623</span>
</div>
```

## Einschränkungen

- `select-none` schützt den Text nicht vor Kopieren: Er bleibt im Quellcode der Seite. Verhindern Sie das Auswählen von normal lesbaren Texten nicht.
- `select-contain` werden nicht von allen Browsern unterstützt.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Cursoransicht](/de/utilities/interactivity/cursor/)
