---
title: "Sección"
description: "`layout.section` agrupa una parte de la página en torno a un tema, por ejemplo una introducción, ventajas, resultados o datos de contacto."
---

# Sección

`layout.section` agrupa contenido relacionado: una introducción, las ventajas de un producto, resultados de un catálogo o información de contacto. Crea una sección cuando el grupo tenga su propio tema o propósito. El ejemplo contiene un título y algunas variantes de presentación:

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "Acerca de la empresa"}]}}
  ]}
}
```

`presentation` solo admite las variantes declaradas en el manifiesto del tipo. Para una sección, los preajustes son `surface` y `contrast`, y los modificadores `contained` y `spacious`. La validación rechaza cualquier otro valor. El renderizador integrado no incluye `presentation` en el marcado (consulta [Tipos integrados](/es/guide/layouts/introduction/levels/#tipos-integrados)). El documento tampoco admite clases CSS arbitrarias.

Sin parámetros, una sección ya tiene espaciado superior e inferior y margen para que el texto no quede pegado al borde. El renderizador aplica utilidades de SIMAI Framework según los valores predeterminados del tipo: ancho `normal` y `padding_y: 8`. Este es el marcado del ejemplo:

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">Acerca de la empresa</h1>
    </div>
  </div>
</section>
```

- `frame` es el contenedor centrado de la página con márgenes laterales.
- `content` contiene los bloques de la sección, distribuidos como una columna `flex flex-col` con separación uniforme `gap-y-3`: 24 px en escritorio y 16 px en móvil. Si se indica `gap` se usa el valor de cada tamaño de pantalla. Si se indica `columns`, el contenido se distribuye en cuadrícula con su propio `gap`.
- Un contenedor dentro de la sección recibe `container-flush` para evitar un segundo margen lateral. Así su texto ocupa el mismo ancho que el de la sección en móviles.

Los valores explícitos del documento sustituyen a los predeterminados. Por ejemplo, `"props": {"width": "full", "padding_y": 4}` produce `<section class="p-y-4" data-sf-composition-id="intro">` sin las partes `frame` y `content`.

La sección conserva el orden de los nodos anidados. El proyecto se ocupa de los datos y las acciones. En [Catálogo de productos](/es/guide/layouts/examples/catalog/), el título, la introducción y las columnas están en la misma sección. Puedes modificarlos en el JSON y ver el resultado inmediatamente.
