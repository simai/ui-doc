---
title: "Leerraumbehandlung"
description: "Legt fest, ob Leerzeichen und Zeilenumbrüche aus dem Markup erhalten bleiben und ob Zeilen am Rand des Blocks umbrechen."
---

# Leerraumbehandlung

Die Klassen setzen `white-space`. Die Eigenschaft bestimmt, ob aufeinanderfolgende Leerzeichen zusammengefasst werden, ob Zeilenumbrüche aus dem Markup erhalten bleiben und ob der Text an der Blockgrenze umbricht. Sie eignet sich für Adressen, Gedichte, Code und von Nutzern eingegebene Texte.

## Beispiel

Alle Beispiele enthalten denselben Text mit mehreren Leerzeichen, einem Zeilenumbruch und einer eingerückten zweiten Zeile.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

| Klasse | Leerzeichen | Zeilenumbrüche | Automatischer Umbruch |
| :--- | :--- | :--- | :--- |
| `whitespace-normal` | werden zusammengefasst | werden zu einem Leerzeichen | ja |
| `wrap-none` | werden zusammengefasst | werden zu einem Leerzeichen | nein |
| `pre` | bleiben erhalten | bleiben erhalten | nein |
| `pre-line` | werden zusammengefasst | bleiben erhalten | ja |
| `pre-wrap` | bleiben erhalten | bleiben erhalten | ja |

Verwenden Sie für Nutzereingaben wie Kommentare oder Adressen `pre-line` oder `pre-wrap`, um die eingegebenen Zeilenumbrüche zu erhalten:

```html
<p class="pre-line">{{ comment }}</p>
```

## Einschränkungen

- Bei `wrap-none` und `pre` bricht der Text nicht automatisch um. Lange Zeilen ragen über den Blockrand hinaus. Ergänzen Sie `overflow-auto` für einen scrollbaren Bereich oder `truncate` zum Abschneiden.
- `pre` und `pre-wrap` erhalten auch Einrückungen am Anfang einer Zeile im Markup. Beginnen Sie den Text direkt am Zeilenanfang.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Textumbruch](/de/utilities/typography/text-wrap/)
- [Wortumbruch](/de/utilities/typography/word-break/)
- [Text abschneiden](/de/utilities/typography/text-overflow/)
