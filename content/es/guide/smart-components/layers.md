---
title: "Ventanas y paneles"
description: "Cómo comparten las ventanas modales, los paneles laterales y emergentes, los menús, las listas desplegables y las notificaciones la pila de capas, el foco y los motivos de cierre."
---

# Ventanas y paneles

Los diálogos, paneles laterales y emergentes, menús, desplegables y notificaciones se muestran sobre la página. SIMAI Framework Core los gestiona en una sola pila. Aquí verás cómo se controla el foco, cómo saber por qué se ha cerrado una capa y cómo puede una regla pedir confirmación al usuario.

## Una sola pila de capas

Cada componente que aparece encima de la página se registra con el **stack de capas del documento** y declara su comportamiento:

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Campo | Significado |
|:---|:---|
| `kind` | `modal` para un diálogo, `panel` para un panel, `surface` para un popover, o `toast` para una notificación |
| `locks-page` | Bloquea el desplazamiento de la página |
| `traps-focus` | Mantiene el foco en el teclado dentro de la capa |

- La pila asigna a cada capa un índice z desde la misma escala de tokens, en el orden en que se abren las capas. La capa más recientemente abierta está en la cima.
- Solo la capa superior maneja Escape, los clics fuera de la capa y Tab. Las capas inferiores ignoran estas interacciones.

## Conservar el contexto del anfitrión

Cuando una capa se renderiza fuera de su anfitrión a través de un portal en el final de `body`, lleva consigo:

- El anfitrión ha resuelto `lang` y `dir`.
- El tema desde el ancestro más cercano que lo establece.
- Los valores calculados de las variables CSS públicas declaradas por el anfitrión.

Capa utiliza el mismo aspecto, idioma y dirección de escritura que tendría en la ubicación del anfitrión. Si declara `locks-page`, aún bloquea el desplazamiento de la página.

## Foco

Una capa con `traps-focus`:

- Mueve el foco dentro cuando se abre.
- Mantiene Tab y Shift+Tab dentro mientras sea la capa superior.
- Al cerrarse, restablece el enfoque en el elemento que tenía enfoque cuando se abrió la capa. Si dicho elemento ya no existe, el enfoque se dirige a la capa superior actual, luego a la marca de página más cercana o, finalmente, `body`.

Cerrar una capa por debajo de la cima de la pila mantiene el enfoque en el lugar.

## Motivos de cierre

Antes de cerrarse, una capa dispara una **solicitud cancelable**, `<tag>-close {reason, unsaved}`. Después de cerrarse, dispara `<tag>-closed {reason}`.

| `reason` | Lo que desencadenó el cierre |
|:---|:---|
| `close` | El botón de cierre de la capa |
| `escape` | La tecla Escape |
| `outside` | Un clic en el fondo o fuera del elemento |
| `cancelled` | Una acción explícita de cancelar |
| `api` | Una acción invocada por una regla o script |

- `unsaved` proviene del ajuste de la capa `unsaved`. Establecélo en la página o asócielo a una tecla que monitoree si el formulario ha cambiado.
- `dismissible: false` desactiva el cierre con Escape o un clic desde fuera. Las acciones explícitas siguen disponibles.
- En un panel, `cancel` se convierte en `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('¿Cerrar? Se perderán los cambios.')) {
    event.preventDefault();
  }
});
```

## Solicitar confirmación al usuario

El paso de la regla `ask` abre una capa y espera hasta que se cierre. Recibe una respuesta en forma de `{accepted, reason, value}`.

- `accepted` es verdadero solo cuando el usuario invoca la acción de confirmación del capa a través del rol `confirm` en su pie de página o a través de un botón con `data-sf-action="<id>.confirm"`.
- El paso almacena la respuesta en su clave y mantiene la cadena de causas. Luego, la regla puede verificar la respuesta, por ejemplo con `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="¿Eliminar el registro?">
  <p slot="content">El registro se eliminará de forma permanente.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Eliminar</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Cancelar</span>
    </button>
  </div>
</sf-modal>
```

## Véase también

- [Reglas](/es/guide/smart-components/rules/) recorre un ejemplo con `ask`.
- [En la página](/es/guide/smart-components/page/) cubre solicitudes cancelables y `data-sf-action`.
- [Accesibilidad](/es/guide/smart-components/accessibility/) describe acciones por teclado.
