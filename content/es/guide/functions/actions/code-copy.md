---
title: "Copiar código en línea"
description: "SF.codeCopy permite copiar código dentro de un párrafo con el ratón o el teclado y muestra una confirmación junto al texto."
---

# Copiar código en línea

Quien lee un párrafo a menudo necesita copiar el nombre de un evento, un comando o una dirección. Añade `data-sf-code-copy` al contenedor para convertir cada fragmento de código en línea marcado con `<code>` en un botón de copia. Al pulsarlo con el ratón o con Intro, aparece brevemente el mensaje «Copiado». Así funciona esta documentación. Usa `SF.codeCopy` para iniciar la copia desde un script o consultar si un fragmento admite esta interacción.

## Uso

```html
<article data-sf-code-copy>
  <p>El evento <code>sf-button-press</code> se emite al pulsar el botón.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true si se ha copiado
SF.codeCopy.isCopyable(code);     // indica si se puede copiar al pulsar
SF.codeCopy.refresh(root);        // actualiza los fragmentos dentro de root
```

| Método | Función |
|:---|:---|
| `copy(code)` | Copia el texto de un elemento `<code>` y muestra junto a él el mensaje del botón de copia. La promesa se resuelve con `true` si se ha copiado. Si el navegador lo impide, se resuelve con `false`, selecciona el texto y muestra el atajo de teclado. |
| `isCopyable(code)` | Indica si el elemento `<code>` se puede copiar al pulsarlo. |
| `refresh(root)` | Marca los fragmentos que admiten copia dentro de `root` y quita la marca a los que han dejado de admitirla. Los contenedores nuevos o modificados se detectan también de forma automática. |

## Disponibilidad

Forma parte del núcleo y está disponible en cuanto se ejecuta `core.js`. Los fragmentos se marcan cuando termina de analizarse el documento.

## Ejemplo

Pulsa el código del párrafo o enfócalo con Tab e Intro. El botón añade un párrafo con otro fragmento que también se puede copiar. El registro muestra el valor que devuelve `isCopyable`.

:::example {id="guide/functions/code-copy" label="Copiar código en línea" preview=sandbox log_console=true}
:::

## Casos especiales

- Solo se copia el código en línea. Quedan excluidos el código dentro de `<pre>`, `kbd`, `samp` o un botón, y los elementos `<code>` con una clase propia que comience por `sf-`.
- Añade `data-sf-code-copy="false"` a un descendiente para desactivar la copia en esa parte del contenedor.
- El clic que termina una selección de texto dentro del código no inicia la copia.
- La confirmación utiliza los textos de `sf-button-copy`. Si los cambias mediante `SF.language.register`, también se usarán aquí.

## Véase también

- [Copiar texto](/es/guide/functions/actions/copy-text/) describe la función que realiza la copia.
- [Tipografía](/es/guide/size-and-type/typography/) muestra cómo se presenta el código en línea.
