---
title: "Página"
description: "`layout.page` é o tipo raiz de um documento de interface."
---

# Página

`layout.page` é o tipo raiz de um documento de interface. Todo documento tem uma única raiz. Use uma página para uma tela completa ou um conteúdo independente publicado em sua própria URL. Para inserir parte de um layout dentro de uma página existente, use uma seção ou um [bloco](/pt-br/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

`profile` com o valor `ui-layout` indica que o documento descreve uma interface. O array `default` contém os elementos na ordem de exibição. A página integrada gera `<main>`. Se a página do projeto já tiver um `<main>`, use uma seção como raiz do documento.

A página integrada tem apenas o slot `default`. Se o modelo de Recipe declarar pontos de inserção como `header` e `main`, eles se tornam filhos normais de `default` na ordem apropriada durante a montagem.
