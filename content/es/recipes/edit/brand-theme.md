---
title: "Personalización del color y el tema"
description: "Permite que quien administra el sitio elija el color de marca y el tema. La vista previa cambia de inmediato y el sitio se actualiza al guardar."
---

# Personalización del color y el tema

Elige el color de marca y un tema claro, oscuro o acorde al sistema. La vista previa refleja cada elección de inmediato. Los visitantes siguen viendo la apariencia anterior hasta que se pulsa «Guardar».

## Ejemplo

En la pantalla de diseño del panel de Larena, elige «Logotipo». La vista previa de la derecha cambia de color de inmediato y usa texto oscuro sobre un color claro. Debajo de los botones aparece un recordatorio de que el sitio aún no ha cambiado. Pulsa «Guardar» o activa «Simular error del servidor» para probar el fallo.

:::example {id="recipes/brand-theme/overview" label="Diseño del sitio" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Quien administra el sitio elige el color de marca y el tema | Esta receta combina un campo de color, un selector de tema y una vista previa. |
| Cambiar el color desde la cabecera | Muestra el selector circular `variant="theme"` sin etiqueta ni selector de tema. |
| Permitir que los visitantes elijan su propio tema y color | [Menú de preferencias](/es/smart/navigation/settings/) con las filas «Tema» y «Color» |
| Color de una etiqueta o de una serie en un gráfico | Usa un [campo de color](/es/smart/forms/color/) convencional. |

## Estados

:::example {id="recipes/brand-theme/states" label="Estados de la personalización" preview=sandbox}
:::

## En el móvil

Abre el primer ejemplo con el ancho de un móvil. El campo, el tema y los botones se apilan, con la vista previa debajo. El selector de color se abre desde la parte inferior.

## Densidad

Larena usa densidad compacta en el panel. El portal puede usar la normal para el diseño de marca.

:::example {id="recipes/brand-theme/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Usa «Color de marca» y «Tema del sitio» como etiquetas. Ofrece «Claro», «Oscuro» y «Seguir al sistema».
- Nombra las muestras, por ejemplo «Azul SIMAI» y «Logotipo».
- Antes de guardar: «Hay cambios sin guardar. El sitio todavía muestra el diseño anterior».
- Tras guardar: «Diseño guardado. El sitio se ha actualizado».
- Si falla, indica qué ven los visitantes: «El sitio conserva sus colores anteriores. Vuelve a pulsar Guardar».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Color de marca | [Campo de color](/es/smart/forms/color/) | `variant="brand"`. `swatches` contiene los colores del producto. `target` actualiza el tema de la vista previa de inmediato. `clearable` restaura el color de SIMAI. |
| Tema del sitio | [Control segmentado](/es/smart/actions/segmented/) | «Claro», «Oscuro» y «Seguir al sistema». Solo cambia la vista previa. |
| Vista previa | Marcado de la página | Cabecera con `--sf-brand` y `--sf-on-brand`. La portada y los botones usan los colores del tema. |
| Guardar | [Botón](/es/smart/actions/buttons/) | Primero la acción principal. «Restaurar color de SIMAI» usa `appearance="ghost"` y `scheme="on-surface"`. Al guardar, usa `loading`. |
| Recordatorio y resultado | Línea con `role="status"` | Debajo de los botones |
| Error | [Aviso](/es/smart/feedback/alert/) | `status="error"` |

## Accesibilidad

Recorrido con el teclado:

1. Tab lleva al campo de color e Intro abre el selector. Las flechas recorren las muestras e Intro selecciona. Esc cierra el selector y devuelve el foco.
2. El tema ocupa una sola parada de Tab. Las flechas cambian la opción.
3. «Guardar» y «Restaurar color de SIMAI». El recordatorio y el resultado se anuncian automáticamente.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Campo | «Color de marca, Azul SIMAI» | `label` con el nombre definido en `swatches` |
| Tema | «Tema del sitio, Seguir al sistema, seleccionado» | `aria-labelledby` |
| Vista previa | «Vista previa del sitio» | `aria-label` |
| Recordatorio | «Hay cambios sin guardar…» | `role="status"` |

## Buenas prácticas

:::example {id="recipes/brand-theme/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Actualiza la vista previa de inmediato y el sitio al guardar.** Mientras se prueban los colores, los visitantes conservan el diseño anterior.
- **Mantén los colores del panel de administración.** Aplica el tema solo a la vista previa para que los controles del panel sigan siendo estables.
- **Deja que Core elija el color del texto.** Usa texto oscuro sobre colores claros y blanco sobre colores oscuros.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Diseño visual: color y tema», versión ui-1ed6b6c9a040.
Reglas:
1. Color de marca — sf-input-color variant="brand" con label, swatches (colores del producto con sus nombres), target="#<vista previa>" y clearable.
2. Tema del sitio — sf-segmented «Claro / Oscuro / Seguir al sistema» con etiqueta; cambia la clase theme-dark / theme-light solo de la vista previa.
3. La vista previa cambia de inmediato; el sitio — solo al pulsar «Guardar». Mientras queden cambios sin guardar — línea role="status" «Hay cambios sin guardar: el sitio aún muestra el diseño anterior».
4. Cabecera de la vista previa — con --sf-brand y --sf-on-brand; deja que el sistema elija el color de texto sobre el color de marca.
5. Botones: «Guardar» primero (loading al guardar), «Restaurar color de SIMAI» — appearance="ghost" scheme="on-surface"; separación gap-1/3.
6. Error — sf-alert status="error": la selección se conserva, el sitio mantiene su diseño.
7. Panel de administración — data-sf-density="compact"; sus colores permanecen iguales. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Color de marca" name="brand" value="#0b57d0" swatches="#0b57d0|Azul SIMAI, #e8a33d|Logotipo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Tema del sitio" name="theme" value="system" items='[{"value":"light","label":"Claro"},{"value":"dark","label":"Oscuro"},{"value":"system","label":"Seguir al sistema"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Guardar"></sf-button>
    <sf-button text="Restaurar color de SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Vista previa del sitio">…</div>
</div>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | Diseño del sitio |
| Portal simai.io | Identidad visual de la organización |

## Véase también

- [Campo de color](/es/smart/forms/color/): modos `brand` y `theme`
- [Menú de preferencias](/es/smart/navigation/settings/): tema y color para el visitante
- [Formulario de configuración](/es/recipes/edit/settings-form/): demás ajustes del sitio
