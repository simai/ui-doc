---
title: "Superficies y accesibilidad"
description: "Los componentes comparten roles de borde, pares de elevación y roles de color para los iconos."
---

# Superficies y accesibilidad

Esta página describe qué roles de borde, elevación y color de icono utiliza cada componente. También explica qué requisitos de accesibilidad resuelve el componente y cuáles debes atender al escribir el marcado.

## Superficies, elevación y bordes

Los componentes comparten roles de borde, pares de elevación y roles de color para los iconos. Elige el rol según la función de cada parte.

### Bordes de controles y regiones

Los componentes utilizan dos [roles neutros de borde](/es/guide/colour/colour-roles/#bordes). `--sf-outline` dibuja el **borde de un control**, como un campo, una lista desplegable, una casilla, un interruptor o un botón con contorno. El usuario debe poder localizar un campo antes de pasar el puntero o darle foco, también en pantallas táctiles sin puntero. Por eso el borde en reposo mantiene un [contraste](/es/guide/colour/contrast/) mínimo de 3:1 en ambos temas. `--sf-outline-variant` dibuja el **borde de una región**, como un separador, el marco de una tarjeta o el borde de un panel. Resulta demasiado tenue para un control. El borde de un control deshabilitado (`--sf-outline-disabled`) es más tenue que el de uno activo, pero conserva su forma visible.

### La superficie y la sombra determinan la elevación

Todo lo que se eleva sobre la página, como una lista desplegable, un menú contextual o un panel emergente, utiliza **la superficie y la sombra del mismo nivel**. Un ejemplo es `--sf-surface-popup` con `--sf-shadow-overlay`. Consulta [Superficie y sombra](/es/guide/colour/elevation/) y [Fondos](/es/guide/colour/surfaces/). Los componentes eligen sombras de estos niveles. El contrato `elevation-shadow` documenta las pocas excepciones y sus motivos, por ejemplo el control deslizante, el tirador del interruptor, el icono de énfasis o la copia del elemento arrastrado.

### Color de los iconos

Cada icono de un componente utiliza uno de tres roles: `on-surface` para la intensidad del texto principal, `on-surface-variant` para un color secundario u `on-surface-disabled` para el estado deshabilitado. Consulta [Tres roles de color para los iconos](/es/guide/colour/colour-roles/#tres-roles-de-color-para-los-iconos).

**Consulta también:** [Bordes](/es/guide/colour/colour-roles/#bordes), [Superficie y sombra](/es/guide/colour/elevation/), [Elevación sobre la página](/es/guide/size-and-type/borders-and-radii/#elevación-sobre-la-página) y [Tres roles de color para los iconos](/es/guide/colour/colour-roles/#tres-roles-de-color-para-los-iconos).

## Accesibilidad y responsabilidades del autor

El componente resuelve parte de los requisitos de accesibilidad. El resto depende del marcado que escribas.

El componente proporciona:

- Un anillo de foco visible y una variante para colores forzados.
- Un contraste mínimo de 3:1 en el borde del control.
- La asociación entre el control y su etiqueta, ayuda y mensaje de error en los campos.
- Un botón con `type="button"` por defecto en el constructor para evitar envíos accidentales del formulario.
- Lados lógicos que permiten utilizar un solo marcado en ambas direcciones de escritura.
- Desactivación de la animación según las preferencias del sistema.

Al escribir el marcado, debes proporcionar:

- **Elementos nativos según su propósito.** Utiliza `<button>` para una acción, `<a>` para navegar y `<input>` para introducir datos. Evita crear botones con `<div>`. Si un enlace debe parecer un botón, utiliza sus clases y partes: `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Empezar</span></a>`. Loader detecta la clase de botón en cualquier elemento. Los colores normales del enlace no se aplican a este caso. Un enlace carece de `disabled` y de la apariencia deshabilitada. Si un destino no está disponible, evita presentarlo como enlace.
- **Nombre accesible.** Describe la acción con una etiqueta concreta, como «Guardar». En un botón sin texto, utiliza `aria-label`.
- **Iconos decorativos.** Ocúltalos a las tecnologías de asistencia con `aria-hidden="true"`.
- **Botones de alternancia.** Combina `active` con `aria-pressed` solo cuando el botón realmente alterne entre dos estados.
- **Mensaje de error.** Explica cómo corregir el problema.
- **Resultado de la acción.** Comunícalo junto al botón o en una región de estado.
- **Apariencia del botón deshabilitado.** `.sf-button` aplica los colores deshabilitados mediante `disabled`. La clase `disabled` suprime los efectos de puntero y pulsación, pero solo la variante `surface` obtiene con esa clase los colores deshabilitados. `aria-disabled="true"` conserva la apariencia. Si usas `aria-disabled` para mantener el botón en el orden de foco, aplica los roles `--sf-surface-disabled`, `--sf-on-surface-disabled` y `--sf-outline-disabled` mediante el CSS del proyecto. Consulta [Estado deshabilitado](/es/guide/colour/colour-roles/#estado-deshabilitado).

**Contador con botones de incremento y decremento.** Para introducir un número, utiliza primero el [campo de cantidad](/es/components/forms/quantity/) (`sf-quantity`) o un `<input type="number">` nativo. El `<input>` almacena el valor y el navegador aporta el rol y la interacción con teclado. Si creas un control propio con «menos, valor, más», aplica al elemento del valor `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` y `tabindex="0"`. Implementa estas teclas:

| Tecla | Acción |
|:---|:---|
| Flecha arriba | Aumentar un paso |
| Flecha abajo | Reducir un paso |
| Page Up / Page Down | Aumentar o reducir un paso grande si está definido |
| Home | Ir al mínimo |
| End | Ir al máximo |

«Menos» y «más» son botones `<button>` con nombres accesibles. Al alcanzar un límite, deshabilita el botón correspondiente. Comunica el cambio de valor confirmado con un evento `change`. Consulta [Evento `change`](/es/guide/smart-components/page/#evento-change).

Para un control propio, ten en cuenta estos detalles:

- **Nombre y valor.** Asocia el grupo y el elemento del valor con la etiqueta visible mediante `aria-labelledby`. Si el número requiere una unidad, añade `aria-valuetext`, por ejemplo «3 entradas». Crea identificadores únicos por instancia para `aria-labelledby`, por ejemplo con un contador de módulo (`project-counter-${++sequence}`). La clase base no proporciona una función para esto.
- **Foco en un límite.** Si deshabilitas el botón que tiene el foco, el navegador puede devolver el foco a `<body>` y el usuario de teclado perderá su posición. Mueve el foco al elemento del valor antes de deshabilitar el botón.
- **Anuncios.** Un lector de pantalla anuncia el cambio realizado con teclado mediante `aria-valuenow`. Evita repetirlo en la región de estado. Cuando se pulse un botón, anuncia «etiqueta: valor» en una única región con `role="status"` dentro del control. Usa `sr-only` para ocultar esa región visualmente. El valor ya aparece en pantalla.
- **Pulsación sostenida.** La repetición automática es opcional. `sf-quantity` cambia un paso por pulsación.
- **Aspecto del valor.** El framework no ofrece una clase de campo para un elemento de valor independiente. `sf-quantity` ya presenta el valor con borde. En un control propio utiliza `border-1 border-solid border-outline`.
- **Flechas izquierda y derecha.** Son opcionales. Si las implementas, invierte sus acciones en RTL. Consulta [Dirección del texto](/es/guide/size-and-type/directions/). Lee la dirección en el momento de la pulsación mediante `element.matches(':dir(rtl)')`. El framework no proporciona una función específica.
- **Paso grande.** Page Up y Page Down solo tienen efecto si el proyecto define un paso grande.
- **Sin límite superior.** Omite `aria-valuemax` y deja End sin efecto. Aplica la misma regla al límite inferior, `aria-valuemin` y Home.
- **Control deshabilitado.** Deshabilita ambos botones con `disabled`. Asigna `aria-disabled="true"` al elemento del valor e impide que cambie mediante el teclado. Conserva `tabindex="0"` y el anillo de foco para que pueda consultarse el valor.

En el proyecto, prueba el teclado (Tab, Enter y espacio), el foco visible, los estados de deshabilitado y carga, los temas claro y oscuro, una pantalla estrecha y ambas direcciones de escritura.

**Consulta también:** [Foco](/es/guide/size-and-type/focus/), [Estados](/es/guide/components/states/) y [Nombre, etiqueta y ayuda](/es/guide/components/form-fields/#nombre-etiqueta-y-ayuda).
