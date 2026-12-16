---
title: "Movimiento"
description: "Variables de duración y curvas de movimiento, clases que las utilizan y cómo ajustar la velocidad de todo el proyecto o de un bloque."
---

# Movimiento

SIMAI Framework define tres duraciones y cuatro curvas de movimiento mediante variables en `:root`. Los componentes y las clases de transición y animación leen estas variables, de modo que puedes ajustar la velocidad en un solo lugar.

## Cuándo utilizarla

Consulta esta página para añadir una transición suave a un elemento, acelerar o ralentizar toda la interfaz o aplicar a un componente propio las mismas curvas que utiliza Framework.

## Variables

| Variable | Valor | Uso |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | Respuestas breves, como un cambio de color al pasar el puntero |
| `--sf-duration-normal` | `0.3s` | Transición habitual y duración predeterminada de las clases |
| `--sf-duration-slow` | `0.5s` | Desplazamientos amplios o superficies grandes |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Curva de la clase `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Movimiento de un elemento ya presente. La utilizan las clases de transición |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Entrada con inicio rápido y final suave |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Salida inmediata, sin pausa inicial |

La entrada y la salida utilizan curvas distintas. Una capa que sale con la misma curva con la que entró puede dar la impresión de moverse más despacio de lo que realmente lo hace.

## Cómo activar una transición

El núcleo permite que las propiedades cambien inmediatamente por defecto. Para activar una transición, añade una clase:

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform` y las demás clases de [propiedad de transición](/es/utilities/animation/animation-transition-property/) usan `--sf-duration-normal` y `--sf-ease-move`.
- `duration-fast`, `duration-normal` y `duration-slow` seleccionan una variable de duración. Si no especificas una propiedad, se aplica a todas. Evita combinarlas con `transition-*` en el mismo elemento: ambas clases establecen la duración y el resultado depende del orden de las hojas de estilo. En ese caso, cambia la variable como en el ejemplo siguiente.
- `animation` inicia una animación de aparición gradual con `--sf-duration-normal` y `--sf-animation`. Ajusta su duración con `animation-duration-fast`, `animation-duration-normal` o `animation-duration-slow`.

Las curvas `--sf-ease-enter` y `--sf-ease-exit` se utilizan directamente en componentes con entrada y salida, como notificaciones y paneles laterales. Puedes utilizarlas igual en tu CSS, sin clases específicas.

Si el proyecto debe respetar la preferencia del sistema de reducir el movimiento, añade una regla como la del último ejemplo. El núcleo no desactiva el movimiento automáticamente.

## Ejemplo

Pasa el puntero por los bloques y compara cuánto tarda en cambiar el color.

:::example {id="guide/fundamentals/motion" label="Duración"}
:::

Utiliza las mismas variables para una transición en tu CSS:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Para ajustar la velocidad en todo el proyecto o dentro de un bloque, redefine la variable correspondiente. En este ejemplo, las transiciones que utilizan `--sf-duration-normal` dentro del bloque se vuelven más lentas:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

Para respetar la preferencia de movimiento del sistema:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
