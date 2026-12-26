---
title: "Finalización de la compra"
description: "Organiza el carrito, la entrega, el pago y la confirmación en pasos. Muestra precio y plazo por método de envío, limita las fechas de entrega y añade el total al botón principal en el móvil."
---

# Finalización de la compra

El cliente revisa el carrito, elige cómo y cuándo recibir el pedido, introduce el teléfono y la dirección, elige el medio de pago y confirma. Muestra cuántos pasos quedan y permite volver atrás sin perder los datos. Pon el precio y el plazo en la misma fila de cada opción y permite elegir solo fechas disponibles. Mantén visible el total en la columna derecha en el escritorio y en el botón principal en el móvil.

## Ejemplo

Avanza con «Siguiente» o pulsa un paso ya completado para volver a él. Cambia el método de entrega para recalcular el total. Con el ancho de un móvil, la columna del total desaparece y el importe pasa al botón «Siguiente».

:::example {id="recipes/checkout/overview" label="Tienda de té" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| El cliente tramita su pedido en el sitio de la tienda | Esta receta |
| Hay entre dos y seis formas de entrega y pago con precios o plazos diferentes | Agrupa las opciones en un mismo marco, con el precio y el plazo en cada fila. |
| Hay días sin reparto | Calendario con fechas limitadas |
| Repetir un pedido anterior en un clic | Un botón y una confirmación |
| Un empleado tramita el pedido desde el panel de administración | [Guardado y errores de formulario](/es/recipes/edit/save-and-errors/) |
| Los pasos reflejan el estado del pedido después del pago | [Estado del pedido](/es/recipes/progress/order-status/) |

## Carrito

Cada artículo tiene una casilla a su izquierda. Añade otra por fabricante y «Seleccionar todo» encima de todos los artículos. «Eliminar seleccionados» los quita juntos. Cuando la cantidad es uno, el botón menos se convierte en una papelera. Como el carrito es personal y los cambios son reversibles, elimina sin preguntar y ofrece «Deshacer» en una notificación.

Marca un fabricante para seleccionar sus productos. Desmarca uno para poner las casillas del fabricante y «Seleccionar todo» en estado parcial. Pulsa «Eliminar seleccionados» y luego «Deshacer» en la notificación.

:::example {id="recipes/checkout/cart" label="Carrito" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/checkout/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, los pasos se resumen como «Paso 2 de 4». Los campos se disponen en una columna y el total aparece en el botón principal: «Siguiente · 50,70 €». Abre el ejemplo a pantalla completa y selecciona el ancho de un móvil.

:::example {id="recipes/checkout/phone" label="Móvil" preview=sandbox}
:::

## Densidad

La compra en el sitio público usa densidad normal. Reserva la compacta para los empleados que toman las mismas decisiones desde el panel de administración.

:::example {id="recipes/checkout/density" label="Densidad" preview=sandbox}
:::

## Redacción

- **Carrito.** Usa «Seleccionar todo» y «Eliminar seleccionados». Explica el resultado: «Se han eliminado 2 productos del carrito» o «Se ha eliminado del carrito: cuenco de 80 ml». Añade «Deshacer».
- **Método.** Describe lo que recibe el cliente, como «Mensajería», «Punto de recogida» o «Correo postal». Añade detalles como «Elige tu franja de entrega».
- **Plazo:** «2–3 días» o «mañana». **Precio:** «3,50 €» o «gratis».
- **Error.** Indica qué hacer, por ejemplo «Selecciona un método de pago» o «Introduce el número completo».
- **Botón principal.** En el último paso usa «Realizar pedido». En el móvil, muestra el importe junto a la acción: «Siguiente · 50,70 €».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Selección por producto, fabricante o carrito completo | [Casilla](/es/smart/forms/checkbox/) | `checked` y, para la selección parcial, `indeterminate` |
| Quitar todos los artículos marcados | [Botón](/es/smart/actions/buttons/) | «Eliminar seleccionados» con `appearance="ghost"`, `scheme="on-surface"` y `icon-start="delete"`. Cuando no hay selección, `disabled`. |
| Cantidad y eliminación de un artículo | [Cantidad](/es/smart/forms/quantity/) | `min="1"`, `removable` y `remove-label="Eliminar del carrito"`. La página quita la fila al recibir `sf-input-quantity-remove`. |
| «Deshacer» después de eliminar | [Notificación](/es/smart/feedback/toast/) | `SF.notify({action: {label: 'Deshacer', onSelect}})` |
| Pasos y vuelta a una etapa anterior | [Pasos](/es/smart/navigation/steps/) | `navigation="visited"` y `current`. En el móvil, `layout="count"`. |
| Opciones de entrega y pago en un marco común, con el precio y el plazo al final de la fila | [Selección mediante tarjetas](/es/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Elegir un día disponible | [Fecha](/es/smart/forms/datepicker/) | `min-date`, `max-date` |
| Festivo o día libre del almacén en el calendario | [Calendario](/es/smart/forms/datepicker/) | `holidays` es `{date, kind, name?}`: el día se marca con un punto y su nombre aparece en una línea bajo la cuadrícula |
| Teléfono con bandera y prefijo internacional | [Teléfono](/es/smart/forms/country-code/) | `iso2="es"`, `preferred` |
| Campos en una columna | Cuadrícula de la página | `max-w-g8` |
| «Atrás» al inicio y «Siguiente» al final | [Botón](/es/smart/actions/buttons/) | «Atrás» usa `appearance="ghost"` y `scheme="on-surface"`. «Siguiente» es la acción principal. |
| Resumen a la derecha y total en el botón principal en el móvil | Tarjeta de la página | Columna `bg-surface-card`. Texto del botón: «Siguiente · 50,70 €». |
| Resumen antes de realizar el pedido | [Lista de detalles](/es/smart/content/list-description/) | `items[].label`, `value` |

## Accesibilidad

- Nombra cada casilla con el producto o fabricante correspondiente. El lector de pantalla anuncia el estado «parcialmente seleccionada».
- La papelera del selector de cantidad es un botón independiente llamado «Eliminar del carrito» en la secuencia de Tab. Introducir cero y pulsar Intro también elimina el producto.
- Tras la eliminación, el foco pasa a «Seleccionar todo» y la notificación con «Deshacer» se anuncia sin interrumpir.

- Los métodos forman un grupo con etiqueta. Las flechas ↑ y ↓ cambian de opción y Tab pasa al siguiente campo.
- Presenta los pasos como una lista numerada e identifica el actual. Los completados son botones para volver atrás.
- El calendario se abre con el teclado. Los días no disponibles se anuncian como tales y no se pueden seleccionar.
- El resumen es una región llamada «Tu pedido». Anuncia el importe al confirmar, sin anunciar cada variación. En el móvil se lee con el botón: «Siguiente, 50,70 €».

## Buenas prácticas

- **Pon el precio y el plazo en la fila.** Así se pueden comparar los métodos sin abrirlos.
- **Muestra las opciones no disponibles y explica el motivo.** Conserva desactivado el método que no cubra la dirección indicada.
- **Mantén visible el total.** En pantallas estrechas, inclúyelo en el botón principal en vez de ocultarlo en un panel plegado.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Finalización de la compra», versión ui-1ed6b6c9a040.
Reglas:
1. Progreso — sf-steps navigation="visited" con items Carrito, Entrega, Pago, Confirmación; en pantallas estrechas — layout="count".
2. Métodos de entrega y pago — sf-input-choice layout="list": label, caption, price, term, badge; no disponible — disabled con el motivo en caption.
3. Día — sf-input-date con min-date y max-date; teléfono — sf-input-country iso2="es".
4. Campos en una columna con un ancho máximo de max-w-g8. «Atrás» — ghost on-surface al inicio, botón principal — al final; en el último paso «Realizar pedido».
5. Total — columna derecha; en pantallas estrechas (por debajo de 44rem) se oculta la columna, el total aparece en el texto del botón principal: «Siguiente · 50,70 €».
6. Carrito: a la izquierda del artículo sf-checkbox con el nombre del producto; sobre los artículos del fabricante — sf-checkbox del fabricante, encima de todos — «Seleccionar todo»; selección parcial — indeterminate. «Eliminar seleccionados» — sf-button ghost on-surface icon-start="delete", sin selección disabled.
7. Cantidad — sf-input-quantity min="1" removable remove-label="Eliminar del carrito"; al recibir el evento sf-input-quantity-remove la página elimina la fila.
8. Elimina del carrito sin pedir confirmación: de inmediato, después SF.notify con action «Deshacer», que devuelve los artículos a su posición original. -->
<sf-steps aria-label="Finalización de la compra" navigation="visited" current="1"
  items='[{"label":"Carrito"},{"label":"Entrega"},{"label":"Pago"},{"label":"Confirmación"}]'></sf-steps>
<sf-input-choice layout="list" label="Método de entrega" name="delivery" required items='[
  {"value":"courier","label":"Mensajería","caption":"Elige la franja de entrega que prefieras","price":"3,50 €","term":"2–3 días"},
  {"value":"pickup","label":"Punto de recogida","caption":"Más de 2 000 puntos","price":"1,50 €","term":"1–2 días","badge":"Mejor precio"}]'></sf-input-choice>
<sf-input-date label="Día de entrega" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Móvil" iso2="es" required></sf-input-country>
<sf-button id="next" text="Siguiente"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Siguiente · 50,70 €' : 'Siguiente');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Dónde se utiliza

Tiendas Larena y sitios de clientes con carrito.

## Detalles de implementación

`min-date` y `max-date` limitan las fechas disponibles. `weekend` define los días de fin de semana.

## Véase también

- [Estado de un pedido o una solicitud](/es/recipes/progress/order-status/)
- [Selección mediante tarjetas](/es/smart/forms/input-choice/), [Fecha](/es/smart/forms/datepicker/) y [Teléfono](/es/smart/forms/country-code/)
- [Pasos](/es/smart/navigation/steps/)
