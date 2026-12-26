---
title: "Native Darstellung zurücksetzen"
description: "Entfernt die Formatierung, die der Browser an Formular-Elemente anlegt, um sie mit eigenen Klassen zu definieren."
---

# Native Darstellung zurücksetzen

Mit `appearance-none` setzen Sie `appearance: none` und entfernen die native Darstellung eines Formularelements, etwa um das Feld selbst zu gestalten.

## Beispiel

Links die Elemente des Browser-Designs, rechts – mit `appearance-none` und eigener Rahmen. Bei der Kontrollkästchen-Abbildung verschwinden der Häkchen und der Abzeichen: Die Markierung wird nur durch Ihr Design gezeichnet.

:::example {id="utilities/forms/appearance" label="Formularfelder mit appearance-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `appearance-none` | `appearance: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

Nach dem Zurücksetzen sieht das Element wie ein normaler Block aus: Rahmen, Abstände, Hintergrund und Textfarbe werden durch Klassen bestimmt.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Moskau</option>
  <option>Kazan</option>
</select>
```

Der Liste ohne Pfeil sollte das Anzeichen der Ausführung zurückgegeben werden – beispielsweise das Symbol rechts vom Feld. Der Checkbox- und dem Schalter-Element benötigen nach dem Zurücksetzen eigene Styles für den markierten, fokussierten und nicht erreichbaren Zustand.

## Einschränkungen

- Klasse eins hat keine Paar, das das Browserlayout zurückgibt, und keine Präfixe für die Bildschirmbreite oder den Zustand.
- Der Reset entfernt die sichtbaren Anzeichen des Zustands – die Kontrollkästchen, die Punkt, die Pfeile. Ohne Austausch sieht der Benutzer nicht, dass etwas ausgewählt ist.
- Die Farbe des Hinweises, die über [`accent-*`](/de/utilities/forms/accent-color/), auf das Element mit `appearance-none` festgelegt ist, wirkt nicht.

## Siehe auch

- [Hervorhebungsfarbe](/de/utilities/forms/accent-color/)
- [Eingabefelder](/de/components/forms/inputs/)
