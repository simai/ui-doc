---
title: "Ejemplos y componentes del proyecto"
description: "Cada ejemplo de la referencia muestra el aspecto real y el código público de un caso de uso."
---

# Ejemplos y componentes del proyecto

Esta página explica cómo llevar un ejemplo de la referencia al proyecto y cuándo conviene crear un componente propio.

## Cómo utilizar los ejemplos

Cada ejemplo muestra el aspecto real y el código público de un caso de uso. Conserva su estructura al trasladarlo al proyecto. La vista previa y las pestañas «HTML» y «JavaScript» corresponden al mismo ejemplo.

Para utilizar un ejemplo en el proyecto:

1. Abre la página del componente en la referencia (`/es/components/…`).
2. Observa el resultado en la pestaña «Ejemplo».
3. Copia el código de la pestaña HTML o JavaScript.
4. Sustituye el texto y los datos de demostración por los tuyos.
5. Con la versión del framework fijada en el proyecto, comprueba la navegación con teclado, el foco, las pantallas estrechas y ambos temas.

Reglas:

- **Utiliza las clases y los atributos públicos** enumerados en la página del componente. Los contenedores del sitio de documentación que rodean al ejemplo pueden cambiar.
- **Conserva las utilidades en las partes del componente.** Forman parte de su estructura. Consulta [Anatomía del componente](/es/guide/components/what-is/#anatomía-del-componente).
- **Conserva la estructura completa.** Omitir una parte puede romper la apariencia o la accesibilidad. Sin `sf-input-field`, el campo pierde el borde y el anillo de foco. Sin `sf-input-text`, su nombre accesible pasa a incluir todo el texto del contenedor, incluida la ayuda y el asterisco.
- **Comprueba la compatibilidad.** El ejemplo se ejecuta con la versión que indica el sitio. Pruébalo también con la versión de tu proyecto.

**Consulta también:** [Anatomía del componente](/es/guide/components/what-is/#anatomía-del-componente) y [Accesibilidad y responsabilidades del autor](/es/guide/components/surfaces-and-accessibility/#accesibilidad-y-responsabilidades-del-autor).

## Componente de proyecto o utilidades

La repetición por sí sola no exige crear un componente. Estos criterios ayudan a decidir cuándo bastan las utilidades y cómo construir un componente del proyecto.

**Las utilidades bastan** para una disposición o un ajuste puntual, como una tarjeta con partes existentes, el espacio entre campos o la alineación de una fila. También sirven para ajustar el margen exterior, el ancho o la posición en la cuadrícula de un componente concreto.

**Crea un componente de proyecto** cuando:

- La misma estructura se repita en varios lugares del proyecto.
- Sus variantes o estados deban presentar un aspecto coherente.
- Tengas que copiar una lista larga de utilidades en cada instancia.

**Busca primero en el framework.** Si existe un componente similar, utiliza sus modificadores. Si falta una variante de interés general, propón incorporarla al framework. Evita redefinir las clases del componente en el proyecto.

Reglas para crear componentes del proyecto:

- **Nombre propio.** El prefijo `sf-` corresponde al framework y a los paquetes de componentes. Utiliza el prefijo del proyecto para sus componentes y sus etiquetas inteligentes.
- **Convención de nombres compartida.** Usa una raíz, un guion para las partes, dos guiones para los modificadores y palabras cortas para los estados.
- **Tokens.** Define colores mediante roles (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), tamaños mediante niveles de la escala y lados mediante propiedades lógicas.
- **Componentes anidados completos.** Un botón dentro de una tarjeta del proyecto sigue siendo un `.sf-button` con sus modificadores. Conserva sus estilos.
- **[Estados](/es/guide/components/states/).** Utiliza atributos nativos, anillo de foco, ausencia de reacciones en elementos deshabilitados y mensajes de error.
- **Elevación.** Aplica juntos la superficie y la sombra del nivel. Para el borde de un control, utiliza `--sf-outline`.
- **Mediciones.** Compara la altura con un campo y un botón del mismo nivel, en ambos temas y con los dos anchos de pantalla.

Para cambiar el aspecto de un componente del framework, utiliza sus modificadores, clases compartidas (`spacing-*`, `radius-*`) y tokens compartidos. Para personalizar en profundidad un componente inteligente, utiliza su plantilla externa. Consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).

**Consulta también:** [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente), [Estados](/es/guide/components/states/) y [Superficies, elevación y bordes](/es/guide/components/surfaces-and-accessibility/#superficies-elevación-y-bordes).

## Véase también

- Para cambiar la apariencia, consulta [Cómo cambiar el diseño](/es/guide/colour/themes/#cómo-cambiar-el-diseño).
- Para tokens, roles y temas, consulta [Tokens de diseño](/es/guide/colour/design-tokens/), [Roles de color](/es/guide/colour/colour-roles/) y [Temas](/es/guide/colour/themes/#temas). Para tamaños, espaciado y foco, consulta [Una escala de tamaños](/es/guide/size-and-type/size-ladder/), [Espaciado](/es/guide/size-and-type/spacing/) y [Foco](/es/guide/size-and-type/focus/).
- Para distribuir las partes y aplicar utilidades al componente, consulta [Disposición](/es/guide/utilities/layout/) y [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente).
- Para la carga y la distribución, consulta [Cómo funciona Loader](/es/guide/connection/loader/). Para actualizar una versión, consulta [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/).
- Para añadir comportamiento, eventos y estado sobre las mismas clases, consulta [Componentes inteligentes](/es/guide/smart-components/).
- Para construir páginas y bloques con componentes, consulta [Diseños y composición](/es/guide/layouts/) y [Construcción del diseño](/es/guide/layouts/building/).
- Para las pruebas de bordes de controles, pares de elevación, geometría y foco, consulta [Principios de calidad del framework](/es/guide/standards/quality-principles/) y [Cómo se comprueba el framework](/es/guide/standards/framework-checks/).
