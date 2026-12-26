---
title: "Cómo se cargan las utilidades en la página"
description: "Loader detecta las clases del marcado y carga automáticamente los módulos de utilidades que necesita la página."
---

# Cómo se cargan las utilidades en la página

Loader detecta las clases del marcado y carga automáticamente los módulos de utilidades que necesita la página. Aquí se describe cómo trata las utilidades. Para conocer su funcionamiento general, consulta [Cómo funciona Loader](/es/guide/connection/loader/).

## Carga bajo demanda

Cada familia de utilidades se divide en **módulos** por condición. Suele haber un módulo para las clases sin condición y otro para cada punto de interrupción y estado. Por ejemplo, el relleno tiene los módulos `padding/default`, `padding/sm` … `padding/xxl`. La distribución guarda cada archivo en una ruta como `utility/padding/md/css/md.css`, junto con su versión minificada `md.min.css`. Loader utiliza el archivo minificado. Para cargar la versión legible, habilita la depuración con `SF_BOOT_CONFIG.minified = false`, el parámetro de URL `?sf-debug` o el atributo `data-sf-debug` en `<html>`. Consulta [Cómo funciona Loader](/es/guide/connection/loader/).

Loader recorre el marcado, separa las clases del atributo `class` y compara cada una con las reglas de los módulos. Si encuentra `md:p-x-4`, carga `padding/md`. Si no encuentra ninguna coincidencia, no carga ningún módulo. Sigue observando la página después de la carga inicial, por lo que también detecta las clases del marcado que añade un script.

Los módulos se cargan en un orden fijo. Primero van las clases sin condición, luego `sm`, `md`, `lg`, `xl` y `xxl`, y por último `hover`, `focus`, `focus-visible` y `active`. Así, la condición de una pantalla más ancha prevalece sobre la de una más estrecha y el estado prevalece sobre el valor base.

Todas las utilidades pertenecen a la capa de cascada `sf.utilities`. Consulta qué implica en [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente).

## Reglas exactas

La regla de cada módulo contiene una **lista cerrada** de clases. Al compilar el framework, se extraen los nombres reales de la hoja de estilos. Una errata o un valor inexistente, como `gap-999` o `flex-invalid`, no carga el módulo en vano. La clase simplemente no surte efecto.

Una clase parecida a otra válida solo funciona si existe. Comprueba los nombres en la referencia antes de utilizarlos.

## Compatibilidad

Si el marcado utiliza un nombre que ha dejado de ser canónico, seguirá funcionando durante el periodo de compatibilidad. Consulta cómo anuncia y retira el framework estos nombres en [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/).

Loader reconoce unos pocos alias de módulos. Por ejemplo, carga los antiguos módulos `column-gap/*` (de `column-gap/default` a `column-gap/xxl`) mediante los módulos canónicos `gap/*`. El alias sirve para seleccionar el archivo. Consulta la página de la utilidad para saber qué nombres de clase admite. Cuando la compilación de producción tiene un plan de recursos fijado, se utilizan los archivos que indica el plan y se omiten los alias.

Para sustituir un nombre antiguo:

1. Busca el nombre canónico en la referencia de la utilidad.
2. Sustituye el nombre anterior y comprueba que se cargue el módulo correcto.
3. Comprueba el resultado sin condiciones, con distintos anchos de pantalla y en ambas direcciones de escritura.

## Conjunto completo

La distribución también incluye todas las utilidades en `core/css/utility.full.css`. Úsalo cuando Loader no pueda ejecutarse, por ejemplo en entornos sin JavaScript. En una página convencional, Loader carga únicamente las utilidades utilizadas.

**Consulta también:** [Cómo funciona Loader](/es/guide/connection/loader/), [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/) y [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente).
