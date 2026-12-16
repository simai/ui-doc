---
title: "Zeigerereignisse"
description: "Macht den Element transparent für Maus- und Touch-Eingaben oder gibt ihm wieder die Reaktion auf einen Zeiger."
---

# Zeigerereignisse

`pointer-events-none` und `pointer-events-auto` setzen `pointer-events`. Sie bestimmen, ob ein Element selbst auf Zeigerereignisse reagiert oder sie an dahinterliegende Elemente durchlässt.

## Beispiel

Über jeder Taste liegt ein halbdurchsichtiger Schicht. Positionieren Sie den Zeiger: die Schicht mit `pointer-events-none` lässt ihn an die Taste weiterleiten, die Schicht mit `pointer-events-auto` fängt ihn auf.

:::example {id="utilities/forms/pointer-events" label="Ebene über einer Schaltfläche"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

Der dekorative Schicht – Gradient, Spiegelung, Rahmen – macht die Schicht für den Pointer transparent, damit Links und Buttons unterhalb funktionieren:

```html
<div class="relative">
  <a href="/catalog/">Katalog</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` wird vererbt. Um innerhalb eines solchen Blocks auf ein Element mit einem Zeiger wieder zuzugreifen, stellen Sie ihm `pointer-events-auto` ein.

Die Klasse wird dem CSS-Eigenschaftsname `pointer-events-*` entsprechen. `pointer-event-none` und `pointer-event-auto` sind alte Namen; sie werden bis zum 01.01.2027 verwendet.

## Einschränkungen

- Die Klasse macht das Element nicht unsichtbar: Auf das Element kann weiterhin mit der Tastenkombination Tab wechseln und Enter drücken. Für eine unsichtbare Schaltfläche verwenden Sie den Attribut `disabled`, für einen Block `inert`.
- Bei `pointer-events-none` aktiviert sich kein `hover:`-Klassensystem und der Mauszeiger `cursor-*`.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Cursoransicht](/de/utilities/interactivity/cursor/)
- [Sensormäßige Aktion ](/de/utilities/interactivity/touch-action/)
- [Transparenz](/de/utilities/filters/opacity/)
