---
title: "Motor de diapositivas"
description: "Motor de diapositivas y galerías que permite avanzar y retroceder con botones, teclas o gestos de arrastre."
profile: reference
---

# Motor de diapositivas

Swiper es el motor propio de SIMAI Framework para desplazar una serie de diapositivas mediante botones, teclado, gestos de arrastre o llamadas desde un script. Es el motor que usa el deslizador del framework. El proyecto determina el aspecto de las diapositivas y el comportamiento que necesita. Si quieres flechas, puntos y avance automático listos para usar, elige el [deslizador de contenido](/es/components/overlays-media/slider/).

## Ejemplo

:::example {id="components/swiper/overview" label="Diapositivas"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: raíz `swiper` → pista `swiper-wrapper` → diapositivas `swiper-slide`.

- `swiper` recorta la pista según su ancho. `swiper-wrapper` coloca las diapositivas en una fila y se desplaza cuando cambia la diapositiva. Cada `swiper-slide` ocupa por defecto todo el ancho de la raíz.
- Los botones de navegación son botones normales del framework. Pueden estar en cualquier parte de la página y se entregan al motor mediante sus parámetros. Cuando un botón no tiene una diapositiva de destino, reciby `disabled` y la clase `swiper-button-disabled`, sale del orden de tabulación y adopta su aspecto deshabilitado. Si tenía el foco, lo transfiere al otro botón.
- `spaceBetween` define en píxeles el espacio entre diapositivas. No utilices el espaciado interior de la diapositiva para este fin.
- Inicializa cada raíz de forma explícita mediante `new Swiper(root, options)` para habilitar la navegación.

## Variantes

### Número de diapositivas visibles

`slidesPerView` determina cuántas diapositivas se muestran a la vez. Un valor fraccionario, como 2.2, deja visible el borde de la siguiente. `breakpoints` permite cambiar los parámetros según el ancho. Las claves indican el ancho mínimo en píxeles. De forma predeterminada se mide la pista (`breakpointsBase: 'container'`), por lo que el componente responde al espacio disponible. `breakpointsBase: 'window'` utiliza el ancho de la ventana. Cuando cambia el ancho, el motor vuelve a leer `breakpoints` y emite `breakpoint` y `resize`.

:::example {id="components/swiper/responsive" label="Según el ancho"}
:::

## Accesibilidad

- Asigna a la raíz `role="region"` y un nombre accesible mediante `aria-label`. Añade `tabindex="0"` si habilitas la navegación por teclado.
- El motor asigna a las diapositivas `role="group"` y un nombre como «1 / 3». Para personalizar el texto, usa `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage` y `a11y.slideRole`. `update()` vuelve a calcular los nombres: una tercera diapositiva añadida a la pista recibe «3 / 3». Si la página ya ha proporcionado un nombre, se conserva.
- El motor aplica `inert` a las diapositivas que quedan fuera de la zona visible. Sus enlaces y botones dejan de participar en el orden de foco. Con `a11y: false`, el código que inicializa el motor se encarga de este comportamiento.
- Asigna nombres accesibles a los botones de navegación, por ejemplo «Diapositiva anterior» y «Diapositiva siguiente».
- Con `keyboard: true`, las flechas izquierda y derecha cambian de diapositiva en el elemento donde `keyboard.el` escucha el teclado (la pista de forma predeterminada). Se respeta la dirección de escritura. Cuando el foco está en un campo, este conserva el control de las teclas.
- Arrastra con el ratón, el dedo o el lápiz. Si superas el 15 % del ancho de la diapositiva o haces un gesto rápido, se muestra la diapositiva contigua. En caso contrario, la pista vuelve al punto de partida. Un gesto vertical desplaza la página. Se ignora el clic posterior al arrastre y los campos y `.swiper-no-swiping` no inician el arrastre.
- Si el sistema tiene activada la reducción de movimiento, la pista adopta su posición sin animación y el avance automático no se inicia.

## JavaScript

`window.Swiper` es el constructor del motor y está disponible cuando se ha ejecutado el script del componente. El carrusel del framework espera a que se cargue.

Parámetros:

| Parámetro | Qué controla |
| :--- | :--- |
| `slidesPerView` | número de diapositivas visibles (1 por defecto). Una fracción permite ver el borde de la siguiente. |
| `spaceBetween` | espacio entre diapositivas en píxeles |
| `breakpoints` | parámetros según el ancho mínimo de la pista o, con `breakpointsBase: 'window'`, de la ventana |
| `breakpointsBase` | `container` (valor predeterminado) o `window` |
| `allowTouchMove` | `false` desactiva el arrastre |
| `simulateTouch` | `false` desactiva el arrastre con el ratón pero lo permite con el dedo y el lápiz |
| `initialSlide` | índice de la primera diapositiva visible, a partir de cero |
| `speed` | duración del desplazamiento en milisegundos, 300 de forma predeterminada |
| `loop` | pasar a la primera diapositiva después de la última |
| `keyboard` | `true` habilita las flechas para cambiar de diapositiva. `{el}` indica dónde se escucha el teclado. |
| `a11y` | texto de los nombres de las diapositivas. Con `false`, el motor no modifica la accesibilidad. |
| `navigation` | `prevEl`, `nextEl` (elemento o selector), `disabledClass` |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass` y `bulletActiveClass` generan un punto por diapositiva. Las clases definen su aspecto. `type: 'fraction'` muestra un contador como «2 / 12». `keyboard: true` agrupa los puntos en una sola parada de tabulación que se recorre con las flechas. También admite `Home` y `End`. |
| `autoplay` | `{delay}` permite avanzar automáticamente cada `delay` milisegundos |

Métodos de la instancia: `slideNext()`, `slidePrev()`, `slideTo(index)`, `update()` (después de añadir o eliminar diapositivas), `enable()` y `disable()`, `autoplay.start()` y `autoplay.stop()`, y `destroy()` para retirar los controladores y los estilos. `activeIndex` y `slides` proporcionan la diapositiva actual y la lista de diapositivas. `previousIndex` indica cuál se mostraba antes del último cambio. Usa `on(name, listener)` para registrar los eventos `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update` y `destroy`. El controlador recibe la instancia.

Si cambia el conjunto de diapositivas, llama a `update()` en la instancia existente. Evita inicializar una segunda instancia sobre la primera.

:::example {id="components/swiper/lifecycle" label="Añadir elementos"}
:::

Crear el motor con botones, separación entre diapositivas y un número de diapositivas que se ajuste al ancho de la pista:

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `swiper` |
| Partes | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Véase también

- [Carrusel](/es/components/overlays-media/carousel/)
- [Deslizador de contenido](/es/components/overlays-media/slider/)
