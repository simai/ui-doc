---
title: "Inhalte visuell ausblenden"
description: "Versteckt den Text vom Bildschirm, lässt ihn den Screenreadern erhalten und bringt ihn wieder auf den Bildschirm."
---

# Inhalte visuell ausblenden

Mit `sr-only` blenden Sie Inhalte visuell aus, während Screenreader sie weiterhin lesen können. `not-sr-only` macht sie wieder sichtbar.

## Beispiel

Bei der ersten Schaltfläche auf dem Bildschirm erscheint nur „×“, der Text „Fenster schließen“ ist mit der Klasse `sr-only` verborgen. Bei der zweiten Schaltfläche wird der Text „Fenster schließen“ mit der Klasse `not-sr-only` wieder auf dem Bildschirm angezeigt.

:::example {id="utilities/interactivity/sr-only" label="sr-only und not-sr-only"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-px` | `1px` |

## Anwendung

`sr-only` komprimiert das Element auf einen Pixel, entfernt sein Inhalt und entfernt es aus dem Datenstrom, weshalb es keinen Platz beansprucht. Das Element bleibt im DOM und im Lesereihenfolge.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Fenster schließen</span>
</button>
```

`not-sr-only` widerruft `sr-only` auf dem gleichen Element oder auf dem Element, das `sr-only` aus dem allgemeinen Muster erhalten hat.

| Aufgabe | Klasse |
| :--- | :--- |
| Den Text den Blicken verborgen halten, dem Screenreader überlassen | `sr-only` |
| verstecken von allen | [`hidden`](/de/utilities/layout/display/) oder der Attribut `hidden` |
| Verstecken vor dem Screenreader, auf dem Bildschirm belassen | Attribut `aria-hidden="true"` |

## Einschränkungen

- Das Familienprofil besitzt keine Präfixe für Bildschirmbreite und Status: `focus:not-sr-only` nicht. Die Verlinkung „Zum Inhalt wechseln“, die beim Fokus erscheint, wird durch die Regel `:focus` definiert.
- Verstecken Sie Elemente nicht, auf die man mit der Tastenkombination Tab zugreifen kann: der Fokus landet dann auf einer unsichtbaren Stelle.
- Die Klasse `sr-only` versteckt visuell die Signatur und innerhalb von `sf-button`: Die Deklaration `position: absolute !important` hat Vorrang vor dem normalen `position: relative` im Regel `.sf-button > *`. Die Signatur bleibt als Name der Schaltfläche verfügbar. Falls der Schaltfläche keine textbasierte Beschriftung vorliegt, geben Sie den Namen über den Attribut `aria-label` an.

## Siehe auch

- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
- [Sichtbarkeit eines Elements](/de/utilities/layout/visibility/)
- [Fokus](/de/guide/size-and-type/focus/)
