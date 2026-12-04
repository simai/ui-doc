---
title: "Carosello"
description: "Mostra un contenuto alla volta con pulsanti di navigazione, indicatori di pagina e avanzamento automatico."
profile: reference
---

# Carosello

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` è il nome precedente della [galleria di diapositive](/it/components/overlays-media/slider/). Il Framework ora usa un solo componente, `sf-slider`. Il carosello precedente funziona fino al 1º gennaio 2027 e al primo caricamento su una pagina registra l’utilizzo in `SF.deprecations`. Per il nuovo markup usa la galleria di diapositive.

## Esempio

:::example {id="components/carousel/overview" label="Carosello"}
:::

## Markup

Per passare dal carosello allo slider, sostituisci gli elementi come indicato nella tabella.

| Prima | Ora |
| :--- | :--- |
| `sf-carousel` | `sf-slider` |
| Pulsanti `sf-carousel-switch` | Frecce dello slider |
| Indicatori di pagina `sf-carousel-pagination` | Punti di navigazione e contatore dello slider |
| Pulsante `sf-carousel-rotation` | Avanzamento automatico dello slider con pausa |
| `data-delay` | `data-autoplay-delay` (lo slider riconosce anche il nome precedente) |
| Altezza `--sf-carousel--block-size` | Proporzioni `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`). La diapositiva riempie il riquadro con le proporzioni scelte |
| Aspetto dei pulsanti `sf-carousel-switch--media` | Frecce con sfondo `sf-slider-arrows--plate` |
| Aspetto degli indicatori di pagina `sf-carousel-pagination--*` | Punti con sfondo `sf-slider-dots--plate` |

Il carosello esistente usa lo stesso motore dello slider. Le etichette, i comandi da tastiera e l’aspetto delle frecce e dei punti sono quindi gli stessi.

## Accessibilità

Il carosello offre le stesse funzioni di accessibilità dello slider. L’area ha un nome, ogni diapositiva indica la posizione (ad esempio «2 di 5»), i punti occupano un’unica posizione nella sequenza di tabulazione e un pulsante mette in pausa l’avanzamento automatico. Per i dettagli vedi [Slider di contenuti](/it/components/overlays-media/slider/#accessibilità).

## Classi

| Elemento | Classi |
| :--- | :--- |
| Parti | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-carousel`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | nessun valore di base; viene impostata dai modificatori, ad esempio `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## Vedi anche

- [Motore di scorrimento delle diapositive](/it/components/tools/swiper/)
- [Slider di contenuti](/it/components/overlays-media/slider/)
