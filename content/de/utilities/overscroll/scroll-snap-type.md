---
title: "Einrastverhalten beim Scrollen"
description: "Aktiviert die Scroll-Verankerung für den Container: nach welcher Achse und inwieweit wird die Scrollung an Elementen gestoppt."
---

# Einrastverhalten beim Scrollen

Mit `snap-x`, `snap-y` und `snap-both` legen Sie die Einrastachse fest. `snap-mandatory` und `snap-proximity` steuern, wie verbindlich das Einrasten ist. `snap-none` schaltet es aus. Die Klassen setzen `scroll-snap-type` am Scroll-Container.

## Beispiel

### Strengeheit

Scrollen Sie die Bänder nach links und nach rechts und lassen sie zwischen den Karten los. Das Band `snap-mandatory` erreicht immer die Karte, das Band `snap-proximity` nur, wenn die Karte nahe ist, das Band `snap-none` bleibt beliebig. Die Karten haben `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Streng, sanft und deaktivierte Bindung"}
:::

### Senkrechtachse

`snap-y` bindet die vertikale Scrollung. Scrollen Sie die Liste und lösen Sie sie an der Stelle des ersten Eintrags.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Senkrecht Ausrichtung"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Container und Elemente

Der Scroll-Container legt die Art des Einrastens fest. Die Einrastpunkte werden mit den Klassen für die [Ausrichtung am Einrastpunkt](/de/utilities/overscroll/scroll-snap-align/) an seinen Kindelementen gesetzt. Ohne eine solche Ausrichtung kann die Ansicht an diesen Elementen nicht einrasten.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Wahl der Achse und der Genauigkeit

| Klasse | Wann nehmen? |
| :--- | :--- |
| `snap-x` | Horizontale Leiste; Strenge – standardmäßig Browser (weich) |
| `snap-y` | vertikaler Liste oder vollbildige Slides |
| `snap-both` | Gebiet, das in beide Richtungen scrollbarisch ist |
| `snap-mandatory` | horizontale Leiste, die sich immer an einem Element stoppt |
| `snap-proximity` | horizontale Leiste mit Bindung nur neben dem Element |
| `snap-none` | Die Bindung deaktivieren |

## Einschränkungen

- `snap-mandatory` und `snap-proximity` definieren die Achse selbst – immer `x`. Mit `snap-y` oder `snap-both` können sie nicht kombiniert werden: die Klasse ersetzt die Achse durch eine horizontale. Für eine strenge vertikale Bindung legen Sie `scroll-snap-type: y mandatory` in den Projektstilen fest.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Ausrichtung der Scroll-Verknüpfung](/de/utilities/overscroll/scroll-snap-align/)
- [Scrollbeschränkung](/de/utilities/overscroll/scroll-snap-stop/)
- [Ausrichtung der Scrollleiste](/de/utilities/overscroll/scroll-padding/)
