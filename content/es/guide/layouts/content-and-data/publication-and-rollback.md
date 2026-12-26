---
title: "Publicación y reversión"
description: "Cómo publica el producto la página completa y cómo recupera un resultado anterior."
---

# Publicación y reversión

El producto se encarga de publicar la página. El Framework define reglas para que el visitante reciba siempre un resultado completo.

**Instantánea del resultado.** El producto construye la página completa y guarda juntos el Document final, el HTML y la lista de dependencias. Este conjunto inmutable es la **instantánea del resultado**. Un pequeño registro independiente indica qué instantánea está activa.

| Elemento | Contenido |
|:---|:---|
| Instantánea de entradas | Ajustes y contenido con los que comienza la construcción |
| Instantánea del resultado | Document, HTML y dependencias finales |
| Registro activo | Referencia a un resultado completo que puede mostrarse |

Reglas de publicación:

- **Cambio de instantánea.** Justo antes del cambio, el producto verifica que el registro activo siga igual que al iniciar la construcción. Si otro proceso ha publicado una versión más reciente, cancela la operación sin sobrescribirla. Así, una tarea antigua que termine más tarde no puede reemplazar una versión nueva.
- **Una reversión es un nuevo cambio de instantánea.** El producto vuelve a activar una instantánea completa anterior con un número de versión **nuevo**. Una petición atrasada ya no puede restablecer un estado aún más antiguo.
- **Una construcción fallida no crea una instantánea activa.** El visitante sigue viendo la página anterior mientras tenga permiso. Si se revoca el acceso, se deja de mostrar la instantánea anterior.
- **La unidad de integridad es la página.** Una cola puede actualizar las páginas del sitio de forma gradual. El estándar no exige que todo el sitio cambie a la vez.

## Ejemplo de cambio y reversión

Se ha publicado un artículo con la cabecera compacta. El registro activo tiene la revisión `7` y apunta a la instantánea que contiene esa cabecera:

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

Este registro pertenece al producto, que elige el valor de `schema`. El Framework no impone su formato.

1. El producto construye la variante con la cabecera ampliada en una instantánea nueva.
2. Antes del cambio comprueba que la revisión activa siga siendo `7`. Si otro proceso ya ha publicado la revisión `8`, cancela el cambio sin sobrescribir nada.
3. Si el cambio se completa, la revisión activa pasa a ser `8`.
4. La reversión selecciona la instantánea anterior ya validada y le asigna la revisión `9`. Las peticiones antiguas con la revisión `7` u `8` ya no pueden restaurar un estado obsoleto.

La caché se consulta por la huella de la instantánea activa. Cambiar una dependencia exige una nueva construcción. El resultado guardado permanece intacto.

## Implementaciones habituales

Dos formas habituales de aplicar estas reglas:

- Una aplicación con base de datos guarda varias instantáneas completas y un registro independiente para la activa. Vuelve a comprobar los permisos antes de leer, activar o revertir.
- En un sitio estático, la construcción completa hace de instantánea activa. El sitio se construye en un directorio temporal y solo reemplaza al anterior una vez superadas todas las comprobaciones.
