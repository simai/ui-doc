---
title: "Componentes"
description: "Un componente normal se incorpora al diseño como tipo registrado con un manifiesto y un renderizador."
---

# Componentes

Un componente normal (consulta [Qué es un componente](/es/guide/components/what-is/)) se incorpora al diseño como **tipo registrado**. Su manifiesto indica de antemano qué datos, ajustes y variantes admite. El renderizador contiene el marcado HTML, sin duplicarlo en el JSON. Utiliza componentes para botones, tarjetas, campos o menús que no necesiten gestionar estados complejos. Para elementos con estado, consulta [Componentes inteligentes en el diseño](/es/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Sillón", "price": "129,00 €"},
  "presentation": {"preset": "catalog"}
}
```

Este nodo solo es válido tras registrar el manifiesto y el renderizador de `project.product-card` (consulta [Tipos propios](/es/guide/layouts/reference/custom-type/)). La validación rechaza las propiedades o variantes desconocidas antes de renderizar. Consulta la referencia del componente para ver sus parámetros. Aquí solo se explica cómo se incorpora al árbol.
