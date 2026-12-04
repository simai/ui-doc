---
title: "Selección mediante tarjetas"
description: "Permite elegir una o varias opciones con precio, plazo o descripción, por ejemplo métodos de entrega y pago, planes, módulos y plantillas."
---

# Selección mediante tarjetas

Usa tarjetas cuando cada opción tenga un precio, un plazo o una explicación: entrega y pago, planes, plantillas o módulos de instalación. Muestra precio y plazo junto al nombre y permite pulsar toda la tarjeta.

## Ejemplo

En la tienda de bombas, elige un método de entrega para recalcular el total. Pulsa «Realizar pedido» sin elegir el pago. El grupo muestra un error y recibe el foco.

:::example {id="recipes/choice-cards/overview" label="Entrega y pago" preview=sandbox log="change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Disposición |
| :--- | :--- |
| De dos a seis opciones con precio, plazo o explicación | Filas `layout="list"` en un solo marco, separadas por líneas y con el selector al inicio. Útil para entrega o pago. |
| Comparar entre dos y cuatro ofertas | Tarjetas `layout="tile"` con el selector arriba a la derecha y el precio debajo de un separador. Útil para planes o módulos. |
| Elegir por la apariencia | Con imagen `layout="picture"` de borde a borde y el pie debajo. Útil para plantillas. |
| Selección múltiple | `multiple` muestra casillas en las tarjetas. |
| Más de seis opciones | Muestra las seis primeras y «Mostrar las N opciones» debajo. |
| Opciones breves sin explicación | Usa [botones de opción](/es/smart/forms/radio/), un [control segmentado](/es/smart/actions/segmented/) o una [lista desplegable](/es/smart/navigation/dropdown/). |

## Variantes

### Tarjetas e imágenes

Para un plan, usa una tarjeta con el precio debajo de un separador. Para una plantilla, muestra una imagen.

:::example {id="recipes/choice-cards/variants" label="Plan y plantilla" preview=sandbox log="change" log_console=true log_open=false}
:::

### Muchas opciones

El instalador de Larena ofrece nueve módulos. Muestra seis y añade el botón «Mostrar los 9 módulos». Mantén visibles los ya seleccionados, aunque estén entre los que se ocultarían.

:::example {id="recipes/choice-cards/variants-2" label="Módulos" preview=sandbox log="change" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/choice-cards/states" label="Estados de la selección" preview=sandbox}
:::

## En el móvil

Comprueba los ejemplos con el ancho de un móvil. Las filas siguen siendo filas, las tarjetas se apilan y las que tienen imagen pasan a una fila con la imagen a la izquierda y el texto a la derecha.

## Densidad

La tienda usa densidad normal. El instalador y el panel de Larena usan densidad compacta, con espaciado y texto un nivel menores.

:::example {id="recipes/choice-cards/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- La etiqueta del grupo indica qué se elige, por ejemplo «Entrega», «Pago» o «Plan».
- Da un nombre breve a cada opción y explica qué la distingue: «Más de 2000 puntos de recogida, con 7 días para recoger el pedido».
- Separa precio y plazo al final de la fila: «1,50 €», «1–2 días». Para un coste cero escribe «Gratis».
- Explica por qué una opción no está disponible: «Temporalmente no disponible para bombas de más de 20 kg».
- Indica cómo resolver el error: «Selecciona un método de pago».
- Incluye el total en el botón: «Mostrar las 9 opciones».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Grupo | [Selección mediante tarjetas](/es/smart/forms/input-choice/) | `label` sobre las tarjetas. `layout` puede ser `list`, `tile` o `picture`. `multiple` permite la selección múltiple. |
| Tarjeta | [Selección mediante tarjetas](/es/smart/forms/input-choice/) | Entrada `items` con `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image` y `disabled` |
| Ayuda y error | [Selección mediante tarjetas](/es/smart/forms/input-choice/) | `hint`, `required`, `invalid` y `error-message` |
| Mostrar todo | [Botón](/es/smart/actions/buttons/) | `appearance="ghost"` y `scheme="on-surface"` debajo de las tarjetas. La página muestra las seis primeras y las seleccionadas. |
| Sin opciones | [Aviso](/es/smart/feedback/alert/) | `status="warning"` con el motivo y el siguiente paso |
| Cargando | [Esqueleto de carga](/es/smart/feedback/skeleton/) | con la altura de las filas |

## Accesibilidad

Recorrido con el teclado:

1. Tab entra por la tarjeta elegida o por la primera si no hay selección. Las flechas desplazan la selección y omiten las opciones desactivadas.
2. Con `multiple`, Tab se detiene en cada tarjeta y la barra espaciadora la selecciona.
3. «Mostrar las 9 opciones» es un botón convencional. Al pulsarlo, enfoca la primera tarjeta que acaba de aparecer.
4. Al pulsar «Realizar pedido» sin método de pago, el grupo recibe el foco y el lector de pantalla anuncia el error como descripción.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Grupo | «Entrega, grupo, el plazo empieza al recibir el pago» | `label`, `hint` |
| Tarjeta | «Punto de recogida, mejor precio, 1,50 €, 1–2 días, seleccionado» | `label`, `badge`, `price`, `term` |
| Opción desactivada | «Correo postal, no disponible, temporalmente no disponible…» | `disabled`, `caption` |

## Buenas prácticas

:::example {id="recipes/choice-cards/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Permite pulsar toda la tarjeta.** Así se puede elegir con el dedo o el ratón sin apuntar al círculo.
- **Indica la selección con borde y un fondo ligero.** Conserva también el círculo de selección.
- **Limita la lista inicial a seis tarjetas.** «Mostrar las N opciones» permite explorar las demás sin alargar el formulario.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Selección mediante tarjetas», versión ui-1ed6b6c9a040.
Reglas:
1. Selección con descripción, precio o plazo — sf-input-choice con label. Filas (entrega, pago) — layout="list"; tarjetas (planes, módulos) — layout="tile"; por apariencia (plantillas) — layout="picture". Selección múltiple — multiple.
2. Tarjeta — entrada items: value, label, caption, price, term, badge, icon, image, disabled. Explica el motivo de una opción desactivada en caption.
3. Grupo obligatorio — required; error — invalid y error-message, enfoca el grupo.
4. Más de seis opciones: muestra las seis primeras y las elegidas; debajo de las tarjetas sf-button appearance="ghost" scheme="on-surface" «Mostrar las N opciones»; al pulsar, enfoca la primera tarjeta nueva.
5. Sin opciones — sf-alert status="warning" con el motivo y el siguiente paso. Cargando — sf-skeleton con la altura de las filas.
6. Opciones sin explicación — evita las tarjetas: sf-radio, sf-segmented o sf-dropdown. -->
<sf-input-choice name="delivery" label="Entrega" layout="list" value="pickup" hint="El plazo comienza al recibir el pago." items='[
  {"value":"courier","label":"Mensajería","caption":"Elige la franja de entrega que prefieras, llamaremos una hora antes","price":"3,50 €","term":"2–3 días"},
  {"value":"pickup","label":"Punto de recogida","caption":"Más de 2 000 puntos, plazo de recogida 7 días","price":"1,50 €","term":"1–2 días","badge":"Mejor precio"},
  {"value":"post","label":"Correo postal","caption":"Temporalmente no disponible para bombas de más de 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Pago" layout="list" required error-message="Selecciona un método de pago." items='[
  {"value":"card","label":"Tarjeta en línea","caption":"Tarjeta de débito, Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"Transferencia inmediata","caption":"Por QR-código de la aplicación bancaria","icon":"qr_code_2"}]'></sf-input-choice>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Tiendas Larena y Bitrix | compra: entrega y pago |
| Instalador de Larena | plantillas y módulos |
| Portal simai.io | plan |

## Detalles de implementación

La página dibuja el esqueleto de carga y controla las seis primeras tarjetas y «Mostrar las N opciones». El campo no incluye su propio esqueleto.

## Véase también

- [Selección mediante tarjetas](/es/smart/forms/input-choice/): configuración completa
- [Botones de opción](/es/smart/forms/radio/) para una elección breve sin explicaciones
- [Formulario de configuración](/es/recipes/edit/settings-form/) para una selección dentro de un formulario extenso
