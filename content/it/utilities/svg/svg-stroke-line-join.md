---
title: "Giunzioni del tratto"
description: "Imposta la forma degli angoli nei punti in cui si incontrano segmenti di un tracciato SVG."
---

# Giunzioni del tratto

Le classi `linejoin-*` impostano `stroke-linejoin`, la forma della giunzione tra segmenti. Usa `linejoin-round` per ammorbidire le icone lineari e `linejoin-bevel` per evitare che gli angoli acuti sporgano.

## Esempio

### Forme

Lo stesso angolo acuto con un tratto spesso.

:::example {id="utilities/svg/svg-stroke-line-join" label="Forme delle giunzioni"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere la forma

| Classe | Angolo |
| :--- | :--- |
| `linejoin-miter` | Appuntito (predefinito) |
| `linejoin-round` | Arrotondato |
| `linejoin-bevel` | Smussato |
| `linejoin-miter-clip` | Appuntito, con taglio quando la punta supera il limite |
| `linejoin-arcs` | Prolunga la curvatura dei segmenti con archi |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La proprietà viene ereditata. La classe su `<svg>` si applica a tutte le figure al suo interno.

## Limiti

- Il supporto per `linejoin-miter-clip` e `linejoin-arcs` varia tra browser. Chromium usa la stessa giunzione di `linejoin-miter`.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Estremità del tratto](/it/utilities/svg/svg-stroke-line-cap/)
- [Spessore del tratto](/it/utilities/svg/svg-stroke-width/)
