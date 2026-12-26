---
title: "Textumbruch"
description: "Steuert den Zeilenumbruch und ermöglicht gleichmäßig lange Überschriftenzeilen und besser lesbare Absätze."
---

# Textumbruch

Die Klassen legen fest, wie der Browser Text auf Zeilen verteilt. Mit `text-balance` erhalten mehrzeilige Überschriften ungefähr gleich lange Zeilen. `text-pretty` hilft bei Absätzen, einzelne Wörter in der letzten Zeile zu vermeiden. Mit `text-nowrap` bleibt der Text in einer Zeile.

## Beispiel

Über jedem Beispiel steht die verwendete Klasse. Die Klassen fügen keine Umbruchzeichen ein. Beim Kopieren bleibt der Text unverändert.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

| Klasse | Einsatzbereich |
| :--- | :--- |
| `text-wrap` | Normaler Umbruch entsprechend der Blockbreite |
| `text-balance` | Kurze mehrzeilige Überschriften und Vorspänne |
| `text-pretty` | Absätze |
| `text-nowrap` | Schaltflächen, Beschriftungen, Befehle und Codezeilen |

```html
<h2 class="text-balance">Lange mehrzeilige Überschrift</h2>
<p class="text-pretty">Absatz mit ausgewogener Schlusszeile…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Legen Sie bei einer Zeile mit `text-nowrap` fest, wie überlanger Text dargestellt werden soll. Verwenden Sie `overflow-auto` zum Scrollen oder `truncate` zum Abschneiden.

## Einschränkungen

- Browser wenden `text-balance` nur auf Blöcke mit wenigen Zeilen an. Bei langen Texten findet kein Ausgleich der Zeilenlängen statt.
- `text-balance` und `text-pretty` wirken in Browsern, die diese Werte unterstützen. Andernfalls gilt der normale Zeilenumbruch.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Leerraumbehandlung](/de/utilities/typography/white-space/)
- [Wortumbruch](/de/utilities/typography/word-break/)
- [Text abschneiden](/de/utilities/typography/text-overflow/)
