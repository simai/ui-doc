---
title: "Copiar texto"
description: "SF.copyText copia texto al portapapeles y ofrece un método alternativo si el navegador impide usar la API del portapapeles."
---

# Copiar texto

Usa `SF.copyText` para copiar una clave, un enlace o un número de pedido. Si la API del portapapeles no está disponible por el contexto de seguridad, el uso de un marco incrustado o una restricción del navegador, la función intenta otro método. El resultado indica cómo se hizo la copia o por qué falló. La utilizan el [botón de copia](/es/smart/actions/copy-button/) y el [componente de portapapeles basado en clases](/es/components/actions/clipboard/).

## Uso

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' o 'legacy'
} catch (error) {
  // Selecciona el texto e indica al usuario que pulse Ctrl+C.
}
```

| Parámetro | Función |
|:---|:---|
| `text` | Texto que se copiará al portapapeles. |
| `{document}` | Documento donde se ejecutará la copia. Para un elemento de otra ventana, usa `element.ownerDocument`. |

La promesa se resuelve con `'native'` si se utilizó la API del portapapeles, o con `'legacy'` si se copió mediante un campo oculto que se elimina inmediatamente después.

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto se ejecuta `core.js`.

## Ejemplo

Pulsa el botón para copiar el número de factura. El registro indica el método utilizado. Pega el número en el campo inferior para comprobarlo.

:::example {id="guide/functions/copy-text" label="Copiar texto" preview=sandbox log_console=true}
:::

## Casos especiales

- Si ambos métodos fallan, la promesa se rechaza con el mensaje `copy_unsupported`. Si el navegador prohíbe la operación, puede devolver `NotAllowedError` o `SecurityError`. En ese caso, selecciona el texto e indica al usuario que pulse Ctrl+C, como hace el botón de copia.
- El navegador permite copiar en respuesta a una acción del usuario. Llama a la función desde el controlador del clic.
- `SF.Clipboard`, con mayúscula, es el script del componente basado en clases.

## Mostrar el resultado en un botón propio

Con `SF.copyFeedback` puedes reutilizar la respuesta del botón de copia en un control propio. Esta función copia, gestiona el estado y proporciona los mensajes que debe mostrar el control. Para un botón normal basta con `data-sf-copy` o `data-sf-copy-target`. Consulta cómo [añadir el atributo a un botón](/es/smart/actions/copy-button/#cualquier-botón-con-atributo).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending, success o error; vuelve a idle al cabo de dos segundos
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} o {outcome: 'refused', reason}
});
```

Si el navegador deniega la copia, `run()` selecciona el texto de origen y pasa a `onPhase` el aviso «Texto seleccionado. Pulsa Ctrl+C» (⌘C en Mac). Mientras hay una copia en curso, otra llamada a `run()` devuelve `{outcome: 'refused', reason: 'busy'}`.

## Véase también

- [Botón de copia](/es/smart/actions/copy-button/) incluye la confirmación «Copiado».
- [Copiar código en línea](/es/guide/functions/actions/code-copy/) explica cómo copiar un fragmento al pulsarlo.
