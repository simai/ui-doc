---
title: "Perfil"
description: "Organiza las preferencias personales del panel: los datos de perfil se guardan con un botón, la apariencia se aplica de inmediato y la contraseña y las sesiones tienen acciones independientes."
---

# Perfil

Divide el perfil en tres partes y haz visible cómo se aplica cada cambio. Los datos personales se guardan con «Guardar». Los cambios de apariencia se aplican de inmediato. El acceso y las sesiones tienen sus propios botones.

## Ejemplo

Modifica el correo y pulsa «Guardar». El botón muestra actividad y luego aparece «Guardado a las 14:35». El tema cambia de inmediato. «Cerrar las demás sesiones» pide confirmación en su propia fila.

:::example {id="recipes/profile/overview" label="Perfil" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## Cuándo usarlo

- Datos personales: nombre, correo de acceso y teléfono.
- Preferencias personales de apariencia: tema y densidad de las tablas.

El tema, el idioma y el tamaño de texto también están en el menú que abre el avatar al pie de la navegación. Allí también se aplican de inmediato. El perfil reúne todos los ajustes y el menú ofrece acceso rápido.

## Tres partes

- **Datos.** Usa `sf-form` con `guard`. Los cambios se aplican con «Guardar». Durante la solicitud usa `busy` y, tras la respuesta, `saved()`. El correo debe ser `propertyType: "email"` para activar la validación, el teclado adecuado y el autocompletado `autocomplete="email"`.
- **Apariencia.** Usa `sf-form apply="instant"` para aplicar cada cambio de inmediato, sin botones. Debajo, muestra «Aplicado».
- **Acceso y seguridad.** Termina cada fila con un botón. «Cambiar contraseña» abre un paso independiente. «Cerrar las demás sesiones» pide confirmación en la fila (`sf-confirm appearance="inline" status="danger"`).

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Datos | [Formulario](/es/smart/forms/form/) | `labels="start"` y `guard` con los campos `string`, `email` y `phone` |
| Apariencia | [Formulario](/es/smart/forms/form/) | `apply="instant"`. Para el tema, `choice` con `template: "buttons"`. Para la densidad, `boolean`. |
| Acceso y sesiones | [Botón](/es/smart/actions/buttons/) y [confirmación](/es/smart/actions/confirm/) | `appearance="outline"`. Para cerrar las sesiones, usa `status="danger"` y pregunta en la fila. |

## Buenas prácticas

- **Separa los cambios inmediatos de los que requieren guardar.** Mezclarlos en un formulario impide saber cuáles se han aplicado.
- **Cambia la contraseña en un paso independiente.** Pide la contraseña actual para evitar que se modifique la contraseña por accidente al guardar el nombre.
- **Usa el tipo email.** El campo aporta validación, teclado apropiado y autocompletado sin una validación específica de la página.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Perfil».
Reglas:
1. Datos — sf-form labels="start" guard; sf-form-submit: preventDefault(), form.busy = true, respuesta — form.saved().
2. Correo — propertyType "email", teléfono — "phone".
3. Apariencia — independiente sf-form apply="instant": se aplica de inmediato, sin botones.
4. Contraseña y sesiones — filas con botón; cierre de las demás sesiones — sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Datos">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Nombre", "propertyType": "string", "required": true},
       {"key": "mail", "label": "Correo", "propertyType": "email", "required": true}],
     "value": {"name": "Ana Costa", "mail": "ana@example.com"}}
  </script>
</sf-form>
```
