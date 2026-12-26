---
title: "Estados"
description: "Los estados de un componente indican qué está ocurriendo: el puntero pasa por encima, el usuario lo pulsa, recibe foco, está deshabilitado, está cargando o presenta un error."
---

# Estados

El estado comunica qué ocurre con el componente. Esta página explica cómo declarar cada estado y cómo se representa en la interfaz.

| Estado | Cómo se activa | Apariencia |
|:---|:---|:---|
| Puntero encima | `:hover` | El relleno o el borde suben un nivel de intensidad |
| Pulsado | `:active` o, en un interruptor, la clase `active` | La intensidad sube otro nivel |
| Foco de teclado | `:focus-visible` | Anillo de foco |
| Deshabilitado | Atributo nativo `disabled` o clase `disabled` en elementos que no son controles | Relleno, borde y texto atenuados. No responde a interacciones |
| Solo lectura | Atributo nativo `readonly` | Admite foco y selección. No responde al puntero |
| Cargando | Clase `loading`, `aria-busy="true"` y `disabled` | Aspecto deshabilitado e indicador de carga en lugar del icono o sobre la etiqueta |
| Error | Clase `error` en la raíz y el control, `aria-invalid="true"` | Borde y mensaje con el color de error |

Reglas de los estados:

- **Empieza por el atributo nativo.** `disabled` deshabilita un control y permite que el navegador impida la interacción. La clase solo representa el estado visual. El botón muestra su aspecto deshabilitado con `:disabled`. El atributo `aria-disabled="true"` comunica el estado a las tecnologías de asistencia y conserva la apariencia. La clase `disabled` suprime las reacciones al pasar el puntero o pulsar. Por sí sola, solo muestra el aspecto deshabilitado en la variante `surface`. Consulta [Accesibilidad y responsabilidades del autor](/es/guide/components/surfaces-and-accessibility/#accesibilidad-y-responsabilidades-del-autor).
- **Un elemento deshabilitado no responde.** Las reglas del puntero y de pulsación excluyen ese estado. Un botón deshabilitado no se resalta.
- **Deshabilita el botón durante la carga.** Añade `disabled` para evitar que un segundo clic repita la acción. Cualquier variante del botón adopta temporalmente el aspecto deshabilitado. El [indicador de carga](/es/components/feedback/spinner/) es el único indicador de la operación. Tiene el tamaño de un icono y ocupa su lugar o se superpone a la etiqueta. Esta permanece en su sitio para conservar el ancho. La aplicación retira el estado de carga cuando termina la petición.
- **Acompaña los errores con un mensaje.** Junto al contorno rojo, incluye un texto que explique cómo corregir el valor. Consulta [Campos de formulario](/es/guide/components/form-fields/).
- **Utiliza un solo anillo de foco por componente.** Rodea la parte visible, por ejemplo `sf-input-field` en un campo, en lugar del `<input>` interior. Se dibuja con `outline` y los tokens `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color` y `--sf-focus--offset`, lo que conserva la sombra de un elemento elevado. Un botón relleno añade una línea interior del color de la etiqueta para que el anillo se distinga del relleno en el tema oscuro.
- **Respeta las preferencias del sistema.** En el modo de colores forzados, el anillo utiliza un color del sistema. Cuando el usuario solicita reducir el movimiento, se desactivan las transiciones y el indicador de carga muestra un fotograma estático de su variante.

Para declarar estados de componentes inteligentes y estados de datos, como carga, vacío o error, consulta [Siete estados de los datos](/es/guide/smart-components/data/#siete-estados-de-los-datos).

**Consulta también:** [Foco](/es/guide/size-and-type/focus/), [Error](/es/guide/components/form-fields/#error) y [Siete estados de los datos](/es/guide/smart-components/data/#siete-estados-de-los-datos).
