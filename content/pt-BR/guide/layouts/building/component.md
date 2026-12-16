---
title: "Componentes"
description: "Um componente comum entra no layout como um tipo registrado com manifesto e renderizador."
---

# Componentes

Um componente comum (consulte [O que é um componente](/pt-br/guide/components/what-is/)) entra no layout como **tipo registrado**. Seu manifesto indica antecipadamente os dados, as configurações e as variantes aceitas. O renderizador contém a marcação HTML, sem duplicá-la no JSON. Para botões, cartões, campos ou menus sem estado complexo, use um componente comum. Para elementos com estado próprio, consulte [Componentes inteligentes no layout](/pt-br/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Poltrona", "price": "12 900 ₽"},
  "presentation": {"preset": "catalog"}
}
```

Esse nó só é válido após registrar o manifesto e o renderizador de `project.product-card` (consulte [Tipos personalizados](/pt-br/guide/layouts/reference/custom-type/)). A validação rejeita propriedades ou variantes desconhecidas antes da renderização. Consulte a referência do componente para seus parâmetros. Esta seção explica apenas sua participação na árvore.
