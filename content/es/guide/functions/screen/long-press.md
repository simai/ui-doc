---
title: "Pulsación prolongada"
description: "SF.longPress detecta una pulsación táctil de 500 ms. El desplazamiento la cancela, el menú del navegador no aparece y se ignora el clic posterior."
---

# Pulsación prolongada

`SF.longPress` llama a tu función cuando mantienes el dedo sobre un elemento durante 500 ms. Las listas, tarjetas y tableros de SIMAI Framework usan el mismo mecanismo y responden de la misma manera. Consulta las reglas en [Pantallas táctiles](/es/guide/size-and-type/touch-screens/#pulsación-prolongada).

## Uso

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // se ha levantado el dedo tras una pulsación prolongada
  openCard(card);
});

watch.stop();                      // dejar de observar
```

| Miembro | Función |
|:---|:---|
| `ms` | Tiempo que hay que mantener el dedo sobre el elemento, en milisegundos. El valor predeterminado es `500`. |
| `watch(target, {accepts, press, ms})` | Llama a `press(event)` si el contacto táctil principal se mantiene sobre `target` durante `ms` milisegundos y `accepts(event)` ha aceptado el evento inicial `pointerdown`. Por defecto, `accepts` acepta todos los inicios y `ms` vale 500. Devuelve `{swallowed(), stop()}`. |
| `swallowed()` | Devuelve `true` una sola vez, para el clic que envía el navegador después de una pulsación prolongada reconocida. Así se evita ejecutar también la acción de clic normal. |
| `stop()` | Elimina todos los controladores de eventos. |

## Comportamiento

- Solo se reconoce el contacto táctil principal (`pointerType` igual a `touch`). El ratón y el lápiz no activan la pulsación prolongada.
- Si el navegador interpreta el gesto como un desplazamiento, cancela la pulsación mediante `pointercancel` y no se llama a `press`.
- Mientras se mantiene el dedo sobre el elemento, no aparece el menú contextual del navegador.
- `press` decide la acción. En una interfaz con selección múltiple, selecciona el elemento y activa el modo de selección. Si no hay selección, abre el menú «⋯» del elemento. La pulsación prolongada siempre tiene una alternativa visible, como el botón «Seleccionar» o «⋯».

## Disponibilidad

Está disponible en el núcleo en cuanto termina de ejecutarse `core.js`. El objeto se incorporó en `core.runtime` 1.69.0. Comprueba `window.SF?.longPress` si necesitas admitir versiones anteriores.

## Ejemplo

Abre la página en un teléfono o activa la emulación táctil en las herramientas de desarrollo. Mantén el dedo sobre la tarjeta: la pulsación aparecerá en el registro. Un toque breve abre la tarjeta. Tras una pulsación prolongada se ignora el clic que genera el navegador.

:::example {id="guide/functions/long-press" label="Pulsación prolongada en una tarjeta" preview=sandbox log_console=true}
:::

## Véase también

- [Pantallas táctiles](/es/guide/size-and-type/touch-screens/) — gestos y alternativas visibles.
- [Dispositivo: disposición y puntero](/es/guide/functions/screen/device/) — `SF.device`.
