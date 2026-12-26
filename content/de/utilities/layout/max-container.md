---
title: "Maximale Containerbreite"
description: "Gibt verschachtelten Containern auf breiten Bildschirmen eine eigene maximale Breite anstelle der vorgegebenen Breitenstufen."
---

# Maximale Containerbreite

Setzen Sie `max-container-{1–8}` auf einen Vorfahren, um die maximal zulässige Breite der darin verschachtelten Elemente mit der Klasse [`container`](/de/utilities/layout/container/) zu ändern. So kann eine Seite oder ein Abschnitt auf breiten Bildschirmen schmaler oder breiter ausfallen, als die üblichen Containerstufen vorgeben.

## Beispiel

Die gestrichelte Linie markiert das Element mit `max-container-*`, die Füllung den darin verschachtelten `container m-inline-auto`. Verbreitern Sie das Vorschaufenster. Die Begrenzung greift ab `lg`. Unterhalb dieses Breakpoints sind alle drei Container gleich breit.

:::example {id="utilities/layout/max-container" label="container innerhalb von max-container-1 und max-container-8"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; ab lg: max-width: var(--sf-container-8--size-max)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-container-1--size-max` | `ab lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `ab lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `ab lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `ab lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `ab lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `ab lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `ab lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `ab lg: var(--sf-i4)` |

## Verwendung

### Funktionsweise

`max-container-{N}` verändert das Element, auf dem es gesetzt ist, nicht direkt. Die Klasse wirkt auf alle darin verschachtelten Elemente mit `container`:

- Bei jeder Bildschirmbreite setzt die Klasse für diese Elemente `width: 100%`.
- Ab `lg` gilt `max-width: var(--sf-container-{N}--size-max)` anstelle der maximalen Breite der jeweiligen Containerstufe.

Der Innenabstand des Containers bleibt erhalten. Unterhalb von `lg` gelten die üblichen Containerstufen.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Den passenden Wert wählen

Je höher die Zahl, desto größer ist die maximale Breite. Ein Wert unterhalb der üblichen Containerstufe verengt den Container, ein höherer lässt ihn darüber hinaus wachsen. `max-container-1` entspricht der Stufe `lg`, `max-container-3` der Stufe `xl` und `max-container-4` der Stufe `xxl`. Standardwerte: `1` – 60rem, `2` – 64rem, `3` – 72rem, `4` – 80rem, `5` – 88rem, `6` – 96rem, `7` – 104rem, `8` – 112rem. Die Werte stammen aus den Variablen `--sf-container-{N}--size-max` in der Tabelle oben. Passen Sie sie im Theme an, um sie für das gesamte Projekt zu ändern.

## Einschränkungen

- Die Klasse wirkt nur auf Elemente mit `container`. Container mit einem Breakpoint-Präfix wie `md:container` bleiben davon unberührt.
- Die Klasse unterstützt keine Breakpoint- oder Zustandspräfixe. `md:max-container-4` ist daher nicht verfügbar.
- Der Breakpoint `lg` richtet sich nach der Breite des Ansichtsfensters.

## Siehe auch

- [Container](/de/utilities/layout/container/)
- [Maximale Breite](/de/utilities/sizes/max-width/)
