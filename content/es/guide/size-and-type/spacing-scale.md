---
title: "Valores de espaciado"
description: "Valores de la escala --sf-space-* en pantallas estrechas y anchas, expresados en niveles de la escala y en píxeles."
---

# Valores de espaciado

La escala de espaciado se adapta al ancho disponible: en una pantalla estrecha, un mismo nivel ocupa menos que en una ancha. Cada valor procede de la [escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas).

En escritorio, el nivel `1` y el tamaño de letra predeterminado miden 16 px. En móvil, el espaciado es de 12 px y la letra es de 14 px. Los niveles menores se expresan como fracciones y los mayores, como enteros.

## Cuándo utilizarla

Consulta la tabla para conocer el espacio que aporta un nivel o para encontrar el nivel que corresponde a una distancia de tu diseño.

## Ejemplo

`--sf-space-1` equivale a 12 píxeles en una pantalla estrecha y a 16 en una ancha: son los niveles `b2` y `b6` de una misma escala.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Tabla

Los valores en píxeles suponen que `1rem = 16px`. El punto de interrupción `lg` (60rem) marca el cambio de columna.

| Nivel | Antes de `lg` | | Desde `lg` | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Qué evitar

Usa el nivel en vez de un número fijo de píxeles para que el espacio responda al ancho de pantalla. Si añades una segunda escala numérica, tendrás que mantener dos series de valores sincronizadas a mano.
