---
title: "Wortumbruch"
description: "Erlaubt oder verhindert Umbrüche innerhalb langer Wörter und Links, die nicht in eine Zeile passen."
---

# Wortumbruch

Die Klassen bestimmen, ob der Browser ein Wort innerhalb des Blocks umbrechen darf. Das ist vor allem in schmalen Spalten mit Links, E-Mail-Adressen, Bezeichnern und anderen langen Zeichenfolgen ohne Leerzeichen hilfreich.

## Beispiel

Alle Beispiele zeigen denselben Text mit einem langen Link in gleich breiten Blöcken.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

| Klasse | Wirkung |
| :--- | :--- |
| `text-break-word` | Bricht ein Wort nur um, wenn es als Ganzes nicht in die Zeile passt. |
| `text-break-all` | Bricht Wörter am Zeilenende bei Bedarf an jeder beliebigen Stelle um, um die Zeile zu füllen. |
| `text-break-normal` | Verhindert Umbrüche innerhalb von Wörtern. Lange Wörter können über den Blockrand hinausragen. |

In Absätzen, Listen, Tabellen und Zitaten erlauben die Framework-Basisstile bereits den Umbruch langer Wörter. `text-break-normal` hebt dieses Verhalten auf, `text-break-word` aktiviert es für andere Elemente:

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Einschränkungen

- `text-break-all` kann auch kurze Wörter teilen und dadurch die Lesbarkeit beeinträchtigen. Verwenden Sie die Klasse für Code und Bezeichner. Für gewöhnlichen Fließtext eignet sie sich weniger.
- Die Klassen fügen keine Trennstriche ein. Für Silbentrennung benötigen Sie die Eigenschaft `hyphens` und das Attribut `lang`.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Textumbruch](/de/utilities/typography/text-wrap/)
- [Leerraumbehandlung](/de/utilities/typography/white-space/)
