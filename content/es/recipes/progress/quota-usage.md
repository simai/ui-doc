---
title: "Consumo del plan"
description: "Muestra cuánto espacio, cuántos sitios o cuántos usuarios admite el plan y cuánto se ha consumido. Reutiliza el mismo indicador en la tarjeta, los ajustes, el menú de usuario y las tablas."
---

# Consumo del plan

Un plan puede incluir cinco sitios, diez gigabytes y veinte usuarios. Indica cuánto se ha usado y cuánto queda, avisa cuando se acerque el límite y explica qué se puede hacer. El uso de la cuota no avanza por sí solo ni tiene un final, por lo que la barra funciona como medidor (`meter`).

## Ejemplo

Mueve «Espacio utilizado». A partir del 80 %, la barra y el número indican advertencia. A partir del 95 %, indican error. Debajo de la tarjeta puedes ver cuánto queda. Consulta el código en la pestaña JavaScript.

:::example {id="recipes/quota-usage/overview" label="Plan «Empresa»" preview=sandbox}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Uso de la cuota en la página del plan o del almacenamiento | Tarjeta con `sf-progress-bar meter text-position="top"` y las unidades en una línea bajo la barra |
| Uso de la cuota en ajustes, en el menú del usuario, al final de una fila o en una celda | En línea con `sf-progress-bar meter inline` |
| Cuota por unidades: «3 de 5 sitios» | Añade una barra y el texto «3 de 5» al lado |
| Sin límite | Muestra solo el número, por ejemplo, «12 sitios · sin límite» |
| El progreso aumenta por sí solo durante una operación | [Operaciones de larga duración](/es/recipes/progress/long-job/) |
| Nivel o valoración, por ejemplo, «4 de 5» | [Escala graduada](/es/components/feedback/progress-scale/) |

## En línea

En ajustes, el menú de usuario y las tablas, el indicador aparece al final de la fila (`inline`). La pista tiene un ancho de 64 y un grosor de 4. El porcentaje, como «72 %», permanece visible delante. Su espacio es independiente, por lo que las barras forman una columna alineada. Al alcanzar un umbral cambian de color la barra y el número. Coloca el nombre y las unidades al inicio. Si falta espacio, reduce el ancho del nombre.

:::example {id="recipes/quota-usage/rows" label="Fila de ajustes, menú del usuario y tabla de sitios" preview=sandbox}
:::

## Redacción

| Dónde | Solución | Evita |
| :--- | :--- | :--- |
| Porcentaje | «72 %» con espacio de no separación | «72%» |
| Unidades | «7,4 de 10 GB» o «3 de 5» debajo de la barra o en la fila | Solo «74 %» |
| Cerca del límite | Indica cuánto queda, por ejemplo, «1,4 GB disponibles» | «¡Atención!», «Casi se ha superado el límite» |
| Límite | Explica qué dejará de funcionar: «Sin espacio. Los archivos nuevos no se guardarán» | «Error de cuota» |
| Botón | «Ampliar espacio», «Cambiar de plan» | «Comprar», «Más información» |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Uso de cuota en una tarjeta | [Barra de progreso](/es/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label` y `value-text` con unidades |
| Uso de cuota en línea | [Barra de progreso](/es/smart/feedback/progress-bar/) | `meter` y `inline`. El ancho de la pista se define con `--sf-progress-bar-track-size` |
| Umbrales | [Barra de progreso](/es/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| Elemento de menú | [Elemento de lista](/es/smart/content/list-item/) | Barra en el slot `trailing` |
| Tabla | [Tablas](/es/utilities/tables/) | Clase `table` |
| Botón del plan | [Botón](/es/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` `size="1/2"` |

## Accesibilidad

- `meter` asigna la función de medidor para expresar la parte consumida de la cuota.
- Con `value-text` «74 %, 7,4 de 10 GB», el lector anuncia el porcentaje y las unidades. `label` da nombre a la barra. En una tabla incluye el sitio y la columna.
- Expresa el umbral también con texto. El número siempre está visible y debajo de la barra aparece «1,4 GB disponibles» o «Sin espacio».
- La barra queda fuera del recorrido del foco. No se anuncia cada cambio de valor.

## Buenas prácticas

- **Acompaña el porcentaje con unidades.** «7,4 de 10 GB» indica el volumen real que representa «74 %».
- **La página define los umbrales y la barra aplica el color.** `warning-at` y `error-at` comparan el uso con los umbrales y seleccionan el color del estado automáticamente.
- **Omite la barra si no hay límite.** Una barra al 0 % para un plan ilimitado comunicaría un valor engañoso.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Consumo del plan».
Reglas:
1. Uso de la cuota — sf-progress-bar meter (función meter, evita progressbar); value — porcentaje, label — nombre, value-text — «74 %, 7,4 de 10 GB».
2. Umbrales — warning-at="80" error-at="95"; omite el color explícito.
3. Tarjeta — text-position="top", unidades en una línea bajo la barra: «7,4 de 10 GB · disponible 2,6 GB».
4. Fila de ajustes, menú del usuario (sf-list-item slot="trailing"), celda de la tabla — inline: pista 64 × 4, número delante; text-position se omite.
5. Sin límite — total expresado en palabras, sin barra. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Ubicación" value-text="74 %, 7,4 de 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Ubicación</span><span class="text-1/2 color-on-surface-variant">7,4 de 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Ubicación" value-text="74 %, 7,4 de 10 GB"></sf-progress-bar>
</div>
```

## Véase también

- [Barra de progreso](/es/smart/feedback/progress-bar/): variantes de la barra.
- [Operación prolongada](/es/recipes/progress/long-job/): progreso que aumenta por sí solo.
