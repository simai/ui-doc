---
title: "Estremità del tratto"
description: "Imposta la forma delle estremità di una linea SVG aperta: piatta, arrotondata o quadrata."
---

# Estremità del tratto

Le classi `linecap-*` impostano `stroke-linecap`, la forma delle estremità delle linee aperte. Per icone lineari dai bordi morbidi usa `linecap-round`.

## Esempio

### Forme

Le linee rosse indicano dove termina il tracciato.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Forme delle estremità"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere la forma

| Classe | Estremità della linea |
| :--- | :--- |
| `linecap-butt` | Piatta, termina esattamente sul limite del tracciato (predefinita) |
| `linecap-round` | Arrotondata, sporge di metà dello spessore |
| `linecap-square` | Quadrata, sporge di metà dello spessore |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La proprietà viene ereditata. La classe su `<svg>` si applica a tutte le linee al suo interno.

## Limiti

- L’effetto si vede solo sulle linee aperte, perché un tracciato chiuso è privo di estremità.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Giunzioni del tratto](/it/utilities/svg/svg-stroke-line-join/)
- [Spessore del tratto](/it/utilities/svg/svg-stroke-width/)
