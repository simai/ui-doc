---
title: "Mindesthöhe"
description: "Verhindert, dass ein Element der Höhe seines Elterns, des Fensters oder seines Inhalts unterliegt und entfernt den automatischen Minimalwert in der Flex-Layout-Struktur."
---

# Mindesthöhe

Klassen der minimalen Höhe bestimmen die Eigenschaft `min-height`: Ein Element kann höher sein, aber nicht niedriger als das angegebene Wert. Verwenden Sie sie, damit der Block mindestens die Höhe des Eltern- oder Fensterelements einnimmt und sich gemeinsam mit dem Inhalt vergrößert.

## Beispiel

### Höhe des Elternknots

Punktierte Rahmenlinie – Eltern mit Höhe `h-e6`. `min-h-full` dehnt das Element an die Höhe des Elterns aus und ist höher als seine eigene Höhe `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Höhe des Inhalts

Bei allen Proben ist die Höhe `h-a8` kleiner als die erforderliche Texthöhe. Ohne Mindesthöhe übersteigt der Text den Hintergrund; `min-h-min`, `min-h-max` und `min-h-fit` dehnen das Element auf die Höhe des Inhalts aus.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max und min-h-fit"}
:::

### Scrolling in einer flexiblen Spalte

Der Flex-Element standardmäßig nicht unter seinem Inhalt, weshalb der eingebettete Liste nicht scrolle und durch eine Rahmen abgeschnitten wird. `min-h-0` entfernt diesen Mindestwert: Das Element nimmt den verbleibenden Platz ein, während die Liste innerhalb scrolle.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 in einer Flex-Spalte"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:min-h-full`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Den passenden Wert wählen

- Die Seite oder der erste Bildschirm ist nicht kleiner als das Fenster, sondern wächst mit dem Inhalt – `min-h-screen`.
- Block nicht höher als der Elternblock mit der angegebenen Höhe – `min-h-full`.
- Flex- odas Grid-Element, innerhalb dessen das Inhalt scrollbarbedingt ist – `min-h-0`.
- Element mit fester Höhe, das den Text nicht abschneiden sollte – `min-h-fit`.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Drehbare Zone</div>
  </div>
</div>
```

### Mindestbreite des Bildschirms

Ein Präfix der Klassebreite gilt ab der angegebenen Breite und größer.

```html
<section class="md:min-h-screen">Erster Bildschirm</section>
```

## Einschränkungen

- Die Schalenskala des Familienstücks besitzt keine Schritte: Die Höhe wird durch die Klassen [Höhe](/de/utilities/sizes/height/) genau festgelegt.
- `min-h-full` ist nicht aktiv, wenn die Höhe des Elternelements nicht festgelegt ist.
- `min-h-screen` — Höhe des Fensters (`100vh`). Auf mobilen Browsern kann sie größer als das sichtbare Bereich sein, solange die Adressleiste angezeigt ist.
- Die minimale Höhe ist größer als die Höhe und die maximale Höhe.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Höhe](/de/utilities/sizes/height/)
- [Maximale Höhe](/de/utilities/sizes/max-height/)
- [Minimale Breite](/de/utilities/sizes/min-width/)
- [Überschreitung des Elements](/de/utilities/layout/overflow/)
