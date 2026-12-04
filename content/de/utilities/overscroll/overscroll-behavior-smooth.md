---
title: "Sanftes Scrollen"
description: "Aktiviert oder deaktiviert die glatte Scrollung beim Übergang über einen Anchor und bei Scrollung über ein Skript."
---

# Sanftes Scrollen

Mit `scroll-smooth` und `scroll-auto` setzen Sie `scroll-behavior`. Damit legen Sie fest, ob eine per Skript oder Anker ausgelöste Scrollbewegung sanft abläuft oder direkt zur Zielposition springt. Mit `scroll-auto` gilt das normale Browserverhalten.

## Beispiel

Klicken Sie „Nach unten um 75 %“ in beiden Bereichen: Der Skript scrollt sie gleichmäßig, und der Zähler zeigt an, wie viel Scroll-Entfernung eingenommen wurde.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Schnelle und glatte Scrollung"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wann die Glättung deaktivieren?

Geschmeidige Scroll-Funktion hilft, zu erkennen, wohin eine Seite bei einem Link zum Inhaltsverzeichnis wechselt. Sofortige Scroll-Funktion ist besser dort, wo ein Skript häufig einen Bereich an die gewünschte Position verschiebt: Nachrichtenband, das sich am letzten Nachrichtenpunkt hält, Protokoll, lange Tabelle mit Übergang zu einer Zeile.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- die Leiste, die der Skript unten hält -->
</div>
```

### Ganze Seite

Um zur Übersicht der Seite zu navigieren, wird der Klasse ein Element auf dem Root-Element zugewiesen:

```html
<html class="scroll-auto">
```

`scroll-smooth` liefert Glätte dort, wo sie oben deaktiviert wurde.

## Einschränkungen

- Die Klasse ändert keine Scrollfunktionen über die Maus, Tastatur oder Gesten: Die Gleitigkeit wird vom Browser und dem System bestimmt.
- Der Skript, der `behavior` an `scrollTo` oder `scrollIntoView` übermittelt, bestimmt das Verhalten selbst, und die Klasse wirkt darauf nicht.
- Die glatte Scrollung wird bei der Systemkonfiguration der Bewegungsreduzierung (`prefers-reduced-motion`) nicht automatisch deaktiviert. Für diese Benutzer setzen Sie `scroll-behavior: auto` in den Projektstilen über den Medienabfrage-`prefers-reduced-motion: reduce` ein.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Scrollverhalten](/de/utilities/overscroll/overscroll-behavior/)
- [Ausrichtung der Scrollleiste](/de/utilities/overscroll/scroll-margin/)
