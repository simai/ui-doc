---
title: "Principios de calidad"
description: "Reglas de calidad aplicables a todas las partes de Framework: utilidades, componentes convencionales e inteligentes y diseños de página."
---

# Principios de calidad

Estos principios se aplican a todas las partes de Framework, desde una utilidad a un componente convencional, un componente inteligente o un diseño de página. Complementan los estándares para componentes compuestos y su ciclo de vida ([Mapa de estándares](/es/guide/standards/map/)). Framework comprueba su cumplimiento.

## Una prueba para cada regla

Cada regla de Framework va acompañada de una comprobación. Sin ella, el siguiente cambio podría romper la regla sin que nadie lo advirtiera.

Reglas:

- Toda regla nueva se incorpora junto con su prueba.
- Un defecto que pasó inadvertido en la batería de pruebas da lugar a una regla y una comprobación nuevas.

## Medir la geometría del resultado renderizado

El estándar de geometría evita por diseño pequeñas diferencias de tamaño y alineación. Todas las partes del componente utilizan la misma escala; el espacio vertical deja sitio al borde y las partes relacionadas comparten ejes. Consulta las reglas y fórmulas en [Una sola escala de tamaños](/es/guide/size-and-type/size-ladder/), [Espaciado interior del control y ejes comunes](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos) y [Geometría: estándar y comprobación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación).

Reglas para comprobar la geometría:

- **La prueba del contrato comprueba el mecanismo y la medición en el navegador, su resultado.** La primera confirma que la regla CSS está escrita; la segunda comprueba en un navegador real lo que ve la persona.
- Se miden todas las variantes, tamaños y estilos con anchos de escritorio y móvil, con tolerancia cero.
- Un cambio en un componente está terminado cuando se han contrastado sus tamaños con la escala y se han comparado entre sí sus partes relacionadas.

## Accesibilidad

- El indicador de foco es una línea continua de 2 px separada del elemento por 1 px. Estas medidas en píxeles permanecen constantes al cambiar el tamaño de letra raíz, y mantienen visible el foco incluso sobre un control relleno del mismo color. Véase [Foco](/es/guide/size-and-type/focus/).
- En reposo, el borde de un control debe tener un contraste de al menos 3:1 con la superficie (WCAG 1.4.11). Al pasar el puntero o recibir el foco, el contraste aumenta.
- Cada componente tiene un nombre accesible. Los widgets declaran las teclas que admiten, y los diálogos retienen el foco y lo devuelven al elemento de origen al cerrarse.

El contraste se calcula a partir de los tokens primitivos y se mide en el navegador en ambos temas. Las pruebas leen de los tokens los valores esperados. Un valor numérico fijo podría quedar obsoleto y hacer fallar una prueba aunque el resultado fuera correcto.

## Usar solo tokens

Los colores, los tamaños, los espaciados y las sombras se definen con tokens.

- Si un componente introduce un valor ajeno al sistema de tokens, cambiar el tema o el nivel de la escala no afectará a ese valor.
- La comprobación `declared-tokens` rechaza referencias a tokens que el sistema no declara.
- Para considerar que un token está en desuso hay que verificar las hojas de estilo compiladas. Buscar en el código fuente no basta: las utilidades generadas leen nombres que no aparecen en ningún archivo fuente.

Para colores y tokens, véanse [Tokens de diseño](/es/guide/colour/design-tokens/) y [Contraste](/es/guide/colour/contrast/).

## Lados lógicos y dirección de escritura

- Utiliza los lados lógicos `start`/`end` e `inline`/`block` en lugar de `left`/`right`.
- El mismo marcado debe funcionar en ambas direcciones de escritura, sin duplicar el contenido para RTL.
- CSS y el DOM determinan la dirección. El orden de los datos se mantiene.
- Los atributos de los componentes se denominan `icon-start` e `icon-end`.

Consulta [Dirección del texto](/es/guide/size-and-type/directions/).

## Idioma de la interfaz

Los textos propios del componente (nombres accesibles, etiquetas predeterminadas, ayudas y mensajes) están en inglés por defecto y en ruso en las páginas rusas. Una función común determina el idioma. El texto que suministra la aplicación se muestra sin modificar. Véase [Idioma de la interfaz](/es/guide/size-and-type/language/).

## Registrar las decisiones con sus mediciones

Documenta cada decisión visual una vez resuelta la cuestión, junto con las mediciones anteriores y posteriores y la prueba que garantiza el resultado. Así evitas reabrir decisiones ya resueltas o dejar que una prueba tome como referencia un valor incorrecto por falta de documentación.

## Véase también

- [Una sola escala de tamaños](/es/guide/size-and-type/size-ladder/) y [Geometría: estándar y comprobación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación) describen la escala y el estándar de geometría.
- De [Foco](/es/guide/size-and-type/focus/) a [Idioma de la interfaz](/es/guide/size-and-type/language/): foco, dirección de escritura y textos de la interfaz.
- [Tokens de diseño](/es/guide/colour/design-tokens/) y [Contraste](/es/guide/colour/contrast/) explican los tokens y el contraste.
- [Cómo se verifica Framework](/es/guide/standards/framework-checks/) recoge las pruebas que garantizan estos principios.
