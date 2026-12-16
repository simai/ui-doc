---
title: "Tipo de animación"
description: "Anima la entrada de un elemento con un fundido o un desplazamiento. Puede reproducirse una vez o en bucle."
---

# Tipo de animación

La clase `animation` hace aparecer el elemento mediante un fundido al renderizarse en el navegador. Las clases de dirección añaden un desplazamiento breve hacia la izquierda, derecha o abajo al renderizado, mientras que `infinite` repite la animación sin detenerla. Utilízalas para animar la entrada de tarjetas, notificaciones y otros bloques que llegan a la página.

## Ejemplo

### Dirección

Cada ejemplo se repite en bucle para que el movimiento sea visible. La etiqueta indica la clase que define la dirección.

:::example {id="utilities/animation/animation-type" label="Mostrado y desplazamiento en tres direcciones"}
:::

### Una vez y en círculo

Sin `infinite`, la animación se ejecuta una vez — al dibujar el elemento. El botón «Repetir» quita y vuelve a aplicar la clase `animation` en el ejemplo de la izquierda.

:::example {id="utilities/animation/animation-type-repeat" label="Animación única y infinita"}
:::

### Al aparecer en la pantalla

Con la clase `animation-on-view`, la animación espera hasta que el elemento aparezca en pantalla al menos en un 15 %, y se ejecuta una vez. Desplázate por la zona: las tarjetas se revelan conforme entran en ella.

:::example {id="utilities/animation/animation-on-view" label="Animación al aparecer en la pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Uso

### Clase básica y dirección

`animation` define el nombre, duración, curva y relleno de la animación; las clases `animation-from-*` modifican solo su nombre. Por eso, la dirección siempre se establece junto con la clase base: sin ella, la duración de la animación es cero y no hay movimiento.

```html
<div class="animation">Se muestra</div>
<div class="animation animation-from-bottom">Sube desde abajo</div>
```

Desplazamiento pequeño — 10px según `1rem = 16px` (token `--sf-b0`); el elemento se posiciona en su lugar desde la transparencia.

### Duración

Por defecto, la animación dura `--sf-duration-normal` (0,3 s). Otras duraciones se definen mediante las clases de [duración de animación](/es/utilities/animation/animation-duration/):

```html
<div class="animation animation-from-left animation-duration-slow">Lentamente</div>
```

### Repetición

`infinite` repite la animación de forma infinita. Es adecuado para indicadores y ejemplos, pero no para el contenido que la persona lee: el movimiento continuo distrae.

```html
<div class="animation infinite">Se repite</div>
```

### Al aparecer en la pantalla

`animation-on-view` se colocan junto con `animation` y, si es necesario, con una clase de dirección. El núcleo del framework supervisa estos elementos y activa la animación cuando en la pantalla aparece al menos un 15 % del elemento; un bloque muy alto comienza en cuanto se muestra su borde. La animación se ejecuta una sola vez y no se repite al desplazarse hacia atrás. Los bloques añadidos después a la página también esperan su turno.

```html
<div class="animation animation-from-bottom animation-on-view">Aparece al desplazarse</div>
```

Sin JavaScript y para la persona que activó la reducción del movimiento en el sistema (`prefers-reduced-motion: reduce`), el bloque no espera nada y se muestra inmediatamente. Este clase reemplaza a `wow` de las versiones anteriores del framework.

### Inicio más tarde

La animación comienza cuando un elemento con la clase entra en el documento o cuando la clase se aplica al elemento. Para mostrar el bloque mediante una acción, agregue la clase mediante script; para repetir la animación, quítela y agréguela nuevamente.

## Limitaciones

- Sin `animation-on-view` la animación no espera hasta que el elemento esté en la zona de visibilidad: el bloque debajo del primer pantalla se muestra inmediatamente al cargar, y la persona no lo percibe.
- Direcciones físicas: `animation-from-left` llega desde la izquierda y al escribir de derecha a izquierda.
- Las clases, excepto en el caso `animation-on-view`, no tienen en cuenta la configuración del sistema para reducir el movimiento (`prefers-reduced-motion`). Si el movimiento no tiene sentido, desactívelo en los estilos del proyecto mediante el medio de consulta `prefers-reduced-motion: reduce`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Duración de la animación](/es/utilities/animation/animation-duration/)
- [Propiedad abreviada de transición](/es/utilities/animation/animation-transition-property/)
- [Traslación](/es/utilities/transform/transform-translate/)
