---
title: "Geometría: estándar y verificación"
description: "El estándar de geometría reúne las reglas de tamaño y alineación y las verifica mediante mediciones en el navegador."
---

# Geometría: estándar y verificación

La geometría establece medidas verificables de tamaño y alineación. Esta página describe el estándar, las pruebas que lo comprueban y su relación con las demás reglas.

## Geometría: estándar y verificación

El estándar reúne las reglas de esta sección y las contrasta con mediciones en el navegador. Así evita pequeñas discrepancias de tamaño y alineación que dan a los componentes un aspecto irregular.

### Para qué sirve el estándar

Una imagen 2 px más pequeña que otra o una etiqueta desplazada 3 px pueden desentonar incluso si a primera vista cuesta identificar la causa. El estándar previene esas diferencias y comprueba el resultado con mediciones cada vez que cambia un componente.

Las reglas se resumen en cuatro puntos:

1. **Una escala compartida.** Cada nivel determina el tamaño de las partes del componente (consulta [Las partes del componente siguen su nivel](/es/guide/size-and-type/size-ladder/#las-partes-del-componente-siguen-su-nivel)).
2. **El relleno deja espacio para el borde.** Relleno vertical = (H − L) / 2 − grosor del borde (consulta [Relleno de controles y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos)).
3. **Las partes relacionadas comparten ejes.** Se alinean el campo y su lista, la etiqueta y su control, la fila y su encabezado (consulta [Relleno de controles y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos)).
4. **Se comprueba el resultado renderizado.**

### Medir el resultado en el navegador

Una regla CSS correcta no garantiza las dimensiones finales: otros estilos, el tipo de letra o el borde pueden alterar la geometría. Por eso se aplican dos pruebas:

- **La prueba de contrato** verifica la regla que genera la geometría.
- **La medición en el navegador** abre una página de prueba y mide el resultado de cada variante, tamaño y estilo, tanto **en anchos de escritorio como de móvil**, con tolerancia cero. Se espera a que carguen las fuentes y terminen las transiciones.

Las mediciones comparan un campo desplegable con su lista, campos de distintos tipos en una columna, botones y etiquetas junto a un campo, casillas, botones de opción e interruptores junto a un campo, pestañas y paginación, y filas de lista y opciones de menú.

- Para **completar un cambio** en un componente, compara sus medidas con la escala y comprueba la alineación de las partes relacionadas.

### Cálculos que admiten distintas notaciones

Cuando el proyecto puede redefinir una variable utilizada en una fórmula, el cálculo debe seguir funcionando con las notaciones admitidas. Si se resta un `0` sin unidad a una longitud, la expresión `calc()` queda invalidada y el navegador descarta la declaración.

- Expresa una longitud nula como `calc(var(--sf-px) * 0)`.
- Si una variable admite un `0` sin unidad, regístrala como longitud mediante `@property` con `syntax: '<length>'`.

### Al modificar un componente

1. Enumera sus partes para cada tamaño y compáralas con la escala.
2. Comprueba que el relleno vertical deje espacio al borde y que la altura total sea `H`.
3. Identifica los pares relacionados (campo y lista, etiqueta y control, botón y panel) y mide los ejes compartidos en anchos de escritorio y móvil.
4. Añade la regla a la prueba de contrato y añade o amplía la medición correspondiente en el navegador.

### Véase también

- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe los niveles de la escala.
- [Relleno de controles y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos) explica cómo se alinean los controles.
- [Reglas y pruebas](#reglas-y-pruebas) enumera las pruebas que comprueban cada regla.

## Relación entre las medidas

Las medidas forman una cadena de dependencias. Conocerla permite prever qué se modificará al cambiar un valor y qué pruebas deben seguir pasando.

Las medidas se relacionan así:

```text
primitiva (rem)
└─ nivel de la escala adaptable (móvil / escritorio)
   ├─ tamaño de letra y altura de línea → roles de texto
   │  └─ altura de línea S → altura del control S → dimensiones de sus partes
   ├─ espaciado → roles de espaciado en el flujo
   │  └─ relleno de bloque N ─┐
   └─ radio N ────────────────┴→ regla de anidamiento
```

Consecuencias prácticas:

- Al cambiar el tamaño de letra del nivel `1`, cambian también la altura de sus controles, sus iconos y sus rellenos, manteniendo la alineación.
- Al cambiar la escala de espaciado, el flujo de texto y los bloques anidados se ajustan juntos.
- Al cambiar un rol de foco, borde o radio, el cambio llega a todos los componentes que dependen de él porque comparten la variable.

### Reglas y pruebas

| Regla | Prueba en el código fuente de Framework |
|:---|:---|
| Contrato de tamaños verticales y variables generadas | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Roles de texto y títulos en Core y las utilidades | `typography-54-contract` |
| Las etiquetas conservan su tamaño al aumentar el ancho de pantalla | `label-role` |
| Espaciado del flujo y documentación | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Tres tamaños de campos | `field-sizes` |
| Dos escalas de iconos | `icon-size-rule` |
| Los roles de radio son distintos y se utilizan | `radius-roles` |
| Roles de borde y contraste del contorno de controles | `border-roles`, `control-boundary` (contrato y navegador) |
| La elevación combina una superficie y una sombra | `elevation-shadow` |
| Anillo de foco y su contraste | `focus-ring-mechanism`, `focus-ring-contrast` (navegador) |
| Lados lógicos | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Idioma de la página | `page-language` (contrato y navegador) |
| Geometría según la escala | Mediciones `*-composition` en el navegador |

### Véase también

- [Contrato de tamaños verticales](/es/guide/size-and-type/adaptive-sizing/#contrato-de-tamaños-verticales) describe las reglas de tamaño.
- [Geometría: estándar y verificación](#geometría-estándar-y-verificación) define el estándar de geometría.
- [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/) explica la compatibilidad de los nombres al actualizar.
