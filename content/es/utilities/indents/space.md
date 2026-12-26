---
title: "Separación entre elementos contiguos"
description: "Clases en retirada. Seguirán funcionando hasta el 2027-01-01. Evita usarlas en el marcado nuevo."
---

# Separación entre elementos contiguos

Las clases `space-x-*` y `space-y-*` están en proceso de retirada de SIMAI Framework (C212 (4)). Conservan su aspecto hasta el 2027-01-01. Loader registra su primer uso en cada página en `SF.deprecations`. Evita usarlas en marcado nuevo.

Para separar los elementos hijos, aplica `gap-x-N` o `gap-y-N` al contenedor flex o de cuadrícula. También se retiran `space-x-reverse` y `space-y-reverse`. Consulta [Separación entre elementos](/es/utilities/grid-and-flexbox-utilities/gap/).
## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:space-x-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.
