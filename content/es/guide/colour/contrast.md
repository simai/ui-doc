---
title: "Contraste"
description: "El contraste determina si se puede leer un texto o localizar un control."
---

# Contraste

El contraste determina si se puede leer un texto o localizar un control. El framework selecciona los colores según umbrales WCAG medibles y comprueba esos umbrales mediante pruebas de contrato.

## Umbrales

| Elemento | Umbral | Criterio |
|:---|:---|:---|
| Texto de lectura | 4,5 : 1 | WCAG 1.4.3 |
| Borde de un control, icono informativo o indicador de foco | 3 : 1 | WCAG 1.4.11 |
| Borde de una región o separador | Sin umbral | No sirve para localizar un elemento |
| Elemento deshabilitado | Sin umbral | Sigue siendo visible ([Estado deshabilitado](/es/guide/colour/colour-roles/#estado-deshabilitado)) |

## Contraste de los roles neutros

Valores de los roles neutros sobre el fondo de página `--sf-surface-page`, calculados a partir de los tokens primitivos.

| Rol | Tema claro | Tema oscuro | Uso |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17,2 : 1 | 14,7 : 1 | Texto principal |
| `--sf-on-surface-variant` | 6,5 : 1 | 5,9 : 1 | Texto secundario |
| `--sf-on-surface-muted` | 3,2 : 1 | 2,9 : 1 | Solo elementos deshabilitados y decorativos |
| `--sf-outline` | 3,1 : 1 | 4,1 : 1 | Borde de un control |
| `--sf-outline-variant` | 1,3 : 1 | 1,9 : 1 | Borde de una región |
| `--sf-outline-disabled` | 1,9 : 1 | 2,3 : 1 | Borde de un elemento deshabilitado |

**El borde del control se mantiene cerca del umbral.** Un borde de alto contraste (4,5 : 1 y 6 : 1) pesa demasiado visualmente. Con el borde de una región (1,3 : 1), cuesta localizar el campo, sobre todo en pantallas táctiles, donde no se puede pasar el puntero para resaltarlo. El borde del control se acerca, por tanto, al umbral de 3 : 1. Llega a 3,1 : 1 en el tema claro y a 4,1 : 1 en el oscuro.

**El color del texto secundario cambia según la elevación del panel.** En el tema oscuro, la superficie se aclara conforme aumenta la elevación. Un único color de texto secundario dejaría de alcanzar 4,5 : 1. Por eso cada nivel por encima de la página tiene un rol propio (`--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant` y `--sf-on-surface-popup-nested-variant`). La clase de fondo correspondiente, como `bg-surface-popup`, lo aplica automáticamente ([Elevación, superficie y sombra](/es/guide/colour/elevation/)).

**El texto secundario sobre un contenedor también tiene su propio rol.** La superficie `--sf-surface-container` es translúcida. Oscurece el fondo en el tema claro y lo aclara en el oscuro. En el tema oscuro, `--sf-on-surface-variant` sobre esta superficie alcanza 4 : 1 sobre la página y 3,5 : 1 sobre una región. En el claro alcanza 4,3 : 1 sobre `--sf-surface-3`. El rol `--sf-on-surface-container-variant` (`neutral-35` en el tema claro y `neutral-85` en el oscuro) mantiene al menos 4,5 : 1 sobre cualquier superficie desde la página hasta `--sf-surface-3`.

| Superficie bajo el contenedor | Tema claro | Tema oscuro |
|:---|---:|---:|
| Página `--sf-surface-page` | 6,4 : 1 | 8,6 : 1 |
| Región `--sf-surface-area` | 6,2 : 1 | 7,6 : 1 |
| `--sf-surface-2` (tarjeta en el tema oscuro) | 5,7 : 1 | 6,6 : 1 |
| `--sf-surface-3` (superficie elevada en el tema oscuro) | 5,1 : 1 | 5,7 : 1 |

Los componentes que colocan un contenedor bajo el contenido y la utilidad `bg-surface-container` aplican este rol en lugar de `--sf-on-surface-variant`. Las pistas de las barras de progreso y los controles deslizantes no contienen texto y conservan su rol ([Superficies y contenido](/es/guide/colour/colour-roles/#superficies-y-contenido)).

## Comprobar el contraste

Las siguientes pruebas de contrato comprueban los umbrales.

- `control-boundary` calcula el contraste del borde a partir de los tokens primitivos.
- `elevation-text` mide el contraste del texto en cada nivel de elevación y sobre `--sf-surface-container`.
- `muted-role` e `icon-colour-roles` impiden que se usen roles de bajo contraste para el contenido de lectura.

Estas pruebas forman parte del código fuente del framework. El paquete de distribución las omite. Cuando ajustes la paleta de un proyecto, comprueba los mismos pares con un medidor de contraste WCAG. Consulta los pares y umbrales en [Contraste de la nueva paleta](/es/guide/colour/palettes/#contraste-de-la-nueva-paleta).

## Véase también

- [Bordes](/es/guide/colour/colour-roles/#bordes) describe los roles de los bordes.
- [Tres familias](/es/guide/colour/transparency/#tres-familias) explica los niveles de trazo.
- [Elevación, superficie y sombra](/es/guide/colour/elevation/) describe la elevación y el texto secundario.
- [Principios de calidad del framework](/es/guide/standards/quality-principles/) y [Cómo se comprueba el framework](/es/guide/standards/framework-checks/) describen las pruebas y los estándares.
