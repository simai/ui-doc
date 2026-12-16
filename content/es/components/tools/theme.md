---
title: "Tema"
description: "Cambia entre los temas claro y oscuro o recupera el tema del sistema."
profile: reference
---

# Tema

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

El tema determina si toda la interfaz usa un esquema claro u oscuro. Si no hay una preferencia guardada, el framework sigue la del sistema. El botón de tema permite elegir un esquema de forma explícita.

## Ejemplo

:::example {id="components/theme/overview" label="Botón para el tema oscuro" preview=sandbox}
:::

En este sitio, el panel de ajustes de la documentación controla el tema. Por eso, los botones de la vista previa muestran el marcado sin cambiar el tema. En una página normal, funcionan en cuanto se carga Core, sin código adicional.

## Marcado

El ejemplo anterior muestra el marcado mínimo: un botón de icono sin fondo con la clase `sf-theme-button` y un icono vacío. El framework establece el nombre, el icono y la ayuda contextual.

- Puedes añadir `sf-theme-button` a cualquier botón del framework, ya sea de texto o de icono. Esta clase no tiene estilos propios.
- Un botón sin `data-theme` alterna entre los temas claro y oscuro, igual que `<sf-button-icon theme-cycle>`. Su icono indica el tema actual: una luna para el oscuro o un sol para el claro. El nombre identifica el tema («Tema oscuro») y la ayuda explica qué ocurrirá al pulsar («Tema oscuro. Pulsa para activar el tema claro»). El botón no tiene un estado pulsado persistente. El framework establece el icono, el nombre y la ayuda al iniciarse y después de cada cambio de tema. Respeta un icono personalizado: solo modifica un icono vacío o uno de los dos iconos de tema.
- Un botón con `data-theme="system"`, `"light"` o `"dark"` selecciona el modo correspondiente.
- El framework aplica la clase `theme-light` o `theme-dark` al elemento `html` para definir el tema. Los colores de los componentes y de las utilidades se ajustan a esta clase.

## Variantes

### Selección del modo

El [selector segmentado](/es/smart/actions/segmented/) `<sf-segmented theme-switch>` permite elegir entre el tema del sistema, el claro y el oscuro. Usa una pista de la altura de un botón con un indicador del modo seleccionado. Para ofrecer la misma elección con clases, usa botones `sf-theme-button` con `data-theme` y una separación de 8 (`gap-1/3`). Se selecciona el botón cuyo valor coincide con el modo actual. Sin una elección explícita, se selecciona `system`. Un botón individual sin `data-theme` funciona bien en una cabecera. Usa el selector de modo si necesitas volver al tema del sistema desde la cabecera o en la página de ajustes.

:::example {id="components/theme/preferences" label="Selección del modo" preview=sandbox}
:::

## Uso

### Selección del tema en los ajustes del perfil

Tres botones `sf-theme-button` con icono y etiqueta permiten elegir el tema en la página de ajustes. En este sitio la documentación gestiona su propio tema (`SF_BOOT_CONFIG.theme = false`), de modo que el ejemplo aplica el tema seleccionado a la tarjeta de muestra. En tu página, SIMAI Framework cambia el tema de toda la página y no necesita el código adicional del ejemplo.

:::example {id="components/theme/settings-card" label="Tema en los ajustes"}
:::

En la cabecera, usa un botón si la selección del tema es secundaria. Si también necesitas volver al modo del sistema, usa un [selector segmentado](/es/smart/actions/segmented/) con `theme-switch`. En la página de ajustes, usa un grupo con etiquetas.

## Accesibilidad

- En los botones de selección con `data-theme`, el framework asigna `role="radio"` y `aria-checked` al cargar la página y después de cada cambio de tema, también en botones añadidos posteriormente. Estos botones eligen una opción entre varias. Agrúpalos en un elemento con `role="radiogroup"` y `aria-label` («Selección de tema»).
- Junto con `aria-checked`, el framework aplica la clase `active` al botón seleccionado para que el modo activo también se distinga visualmente. En un botón Smart, la aplica al botón interno.
- Un botón sin `data-theme` recibe el nombre «Tema oscuro» o «Tema claro» en el idioma de la página. La ayuda `title` anuncia el resultado de pulsarlo. Este botón no incluye `aria-pressed`.
- Al cambiar de tema se conserva el foco.

## JavaScript

`SF.Loader.setTheme(preference)` admite `system`, `light` o `dark` y devuelve `false` para otros valores. La elección explícita se guarda durante 30 días en la cookie `sf-theme`, con la ruta `/` y sin atributo de dominio. Se aplica a todas las páginas del host actual, sin extenderse a sus subdominios. `setTheme('system')` elimina la cookie y vuelve a seguir la preferencia del sistema. El framework detecta sus cambios. `SF.Loader.changeTheme()` alterna los temas claro y oscuro, igual que un botón sin `data-theme`.

Después de cambiar el tema, `window` emite el evento `sf-theme-change`. En `detail` incluye los campos `theme` (`light` o `dark`, tema aplicado) y `preference` (`system`, `light` o `dark`, modo seleccionado).

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

Si tu página gestiona el tema de otra manera, define `SF_BOOT_CONFIG.theme = false` antes de que se inicie Core. Así el framework no cambia las clases de tema ni lee la preferencia guardada.

## Véase también

- [Tema claro y oscuro](/es/guide/colour/themes/#temas)
- [Todas las variables](/es/guide/colour/all-tokens/)
