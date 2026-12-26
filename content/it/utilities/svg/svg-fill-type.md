---
title: "Regola di riempimento"
description: "Determina come riempire tracciati SVG annidati o che si intersecano."
---

# Regola di riempimento

Le classi `fill-nonzero` e `fill-evenodd` impostano `fill-rule`, la regola con cui il browser identifica l’interno di una figura. Usa `fill-evenodd` per lasciare un foro in corrispondenza del contorno interno.

## Esempio

### Regole

Un quadrato con un quadrato al suo interno e una stella a cinque punte disegnata con un solo tracciato.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero e fill-evenodd"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere la regola

| Classe | Aree riempite |
| :--- | :--- |
| `fill-nonzero` | Le aree racchiuse dal contorno, tenendo conto del verso del tracciato (impostazione predefinita) |
| `fill-evenodd` | Le aree racchiuse da un numero dispari di contorni. Un contorno annidato crea un foro. |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

La proprietà viene ereditata. La classe su `<svg>` si applica a tutte le figure al suo interno.

## Limiti

- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Colore di riempimento](/it/utilities/svg/svg-fill-color/)
