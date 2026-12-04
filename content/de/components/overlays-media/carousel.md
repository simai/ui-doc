---
title: "Karussell"
description: "Zeigen Sie Inhalte einzeln mit Blätterschaltflächen, Seitenauswahl und automatischem Wechsel."
profile: reference
---

# Karussell

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` ist der frühere Name des [Inhalts-Sliders](/de/components/overlays-media/slider/). Im Framework gibt es jetzt einen Slider, `sf-slider`. Das Karussell funktioniert bis zum 1. Januar 2027. Die erste Initialisierung wird einmal in `SF.deprecations` vermerkt. Verwenden Sie für neues HTML den Slider.

## Beispiel

:::example {id="components/carousel/overview" label="Karussell"}
:::

## HTML-Struktur

So stellen Sie das bisherige Karussell-HTML auf den Inhalts-Slider um:

| Bisher | Neu |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| `sf-carousel-switch` Tasten | Schlitten-Steuerung |
| `sf-carousel-pagination`-Pagination | Schiebepunkte und Zähler |
| `sf-carousel-rotation` Taste | Slider Autoplay mit Pause |
| `data-delay` | `data-autoplay-delay` (der Schieberegler akzeptiert auch den Altnamen) |
| Höhe eingestellt durch `--sf-carousel--block-size` | Aspect Ratio gesetzt durch `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1` oder `21/9`). Die Folie füllt einen Rahmen mit diesem Verhältnis. |
| `sf-carousel-switch--media` Darstellung des Knopfes | Pfeile auf Platten mit `sf-slider-arrows--plate` |
| `sf-carousel-pagination--*` Aussehen der Pagination | Punkte auf einer Platte mit `sf-slider-dots--plate` |

Solange die Seite nicht verschoben wurde, funktioniert die Karuselle über den gleichen Motor wie der Slider: Wörter, Tasten und der Ansicht der Pfeile sowie der Punkte sind identisch mit denen des Sliders.

## Barrierefreiheit

Das Karussell teilt den Schieberegler. Es hat eine benannte Region, Slide-Nummern, wie -2 von 5, - ein einziger Tab Stop für die Punkte, und eine Pause Taste für Autoplay. Siehe [Slider Accessibility](/de/components/overlays-media/slider/#barrierefreiheit).

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Bestandteile | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-carousel`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## Siehe auch

- [Schweigenmotor](/de/components/tools/swiper/)
- [Content Slider](/de/components/overlays-media/slider/)
