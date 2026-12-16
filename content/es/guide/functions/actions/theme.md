---
title: "Tema"
description: "Cómo elegir el tema claro, oscuro o del sistema con SF.Loader, consultar la preferencia del usuario y detectar cambios."
---

# Tema

Loader aplica el tema de la página y recuerda la preferencia del usuario. Un script puede usar las mismas funciones que el selector integrado para establecer esa preferencia, alternar entre claro y oscuro, consultar el tema visible y recibir los cambios.

## Uso

```js
SF.Loader.setTheme('dark');     // Guarda la elección explícita.
SF.Loader.setTheme('system');   // Vuelve a usar el tema del sistema.
SF.Loader.changeTheme();        // Alterna entre claro y oscuro.

SF.Loader.theme;                // 'light' o 'dark': el tema visible
SF.Loader.themePreference;      // 'system', 'light' o 'dark': la preferencia

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| Miembro | Función |
|:---|:---|
| `setTheme(preference)` | Guarda `'light'` o `'dark'` en la cookie `sf-theme`. Con `'system'`, elimina la cookie y vuelve a seguir el tema del dispositivo. Devuelve `true` si tiene éxito y `false` si el valor no es válido o Loader no gestiona el tema. |
| `changeTheme()` | Activa el tema opuesto al visible y devuelve el mismo resultado que `setTheme`. |
| `theme` | Tema que se muestra en la página. |
| `themePreference` | Preferencia del usuario. `system` indica que no ha elegido explícitamente un tema claro u oscuro. |

El evento `sf-theme-change` se emite en `window` al iniciarse y cada vez que cambia el tema o la preferencia.

## Disponibilidad

Las funciones de tema están disponibles con `SF.Loader`, tras el evento `sf-loader-init`. Los valores `theme` y `themePreference` se establecen cuando Loader elige el tema al iniciarse. Espera a que esté listo con [`await SF.ready`](/es/guide/functions/loading/ready/).

## Ejemplo

El sitio de documentación gestiona su propio tema. En este ejemplo, Loader controla el tema del marco. Los botones llaman a `setTheme` y `changeTheme`, la línea inferior muestra `theme` y `themePreference`, y el registro muestra `sf-theme-change`. El marco no utiliza cookies, por lo que conserva la elección solo hasta que se recarga.

:::example {id="guide/functions/theme" label="Cambiar el tema desde un script" theme_switch=true log_console=true}
:::

Este selector basado en clases funciona en cualquier página que utilice Loader:

```html
<button type="button" class="sf-theme-button" data-theme="system">Del sistema</button>
<button type="button" class="sf-theme-button" data-theme="light">Claro</button>
<button type="button" class="sf-theme-button" data-theme="dark">Oscuro</button>
```

Puedes probar un selector en la página [Temas](/es/guide/colour/themes/) y en la cabecera de esta documentación.

## Casos especiales

- Si configuras `window.SF_BOOT_CONFIG = {theme: false}`, las funciones devuelven `false` y el proyecto se encarga de aplicar la clase de tema al elemento `<html>`.
- Cuando no hay cookies, como en un marco aislado, la elección dura lo que dure la sesión de la página.
- Si eliges `system`, el tema cambia en cuanto se modifica la configuración del dispositivo.

## Véase también

- [Temas](/es/guide/colour/themes/) explica cómo elegir el tema de una página o de una parte de ella.
- [Control segmentado](/es/smart/actions/segmented/) permite ofrecer un selector de tema.
