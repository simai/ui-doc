---
title: "Catálogo de produtos"
description: "Um catálogo que combina tipos integrados com uma referência externa aos dados, sem criar um tipo específico para o catálogo."
---

# Catálogo de produtos

Este exemplo combina os tipos integrados com uma referência externa aos dados **sem criar um tipo específico para o catálogo**:

- Uma seção com título e parágrafo de introdução.
- Duas colunas, uma para os filtros e outra para os cartões.
- Um vínculo da seção com o conjunto `products`, do proprietário `project/catalog`, na revisão `42`.

A demonstração mostra a referência aos dados e a estrutura do catálogo sem fazer requisições de rede. Cabe ao projeto obter os produtos e verificar as permissões. Se ele salvar o catálogo como um [bloco](/pt-br/guide/layouts/building/block/), ou seja, um modelo de Recipe, o documento manterá a mesma referência externa.

O exemplo serve para integrações com um sistema de gestão de conteúdo ou uma aplicação. Ele permite definir a estrutura da interface separadamente da forma de obter os produtos.

## Exemplo no navegador

Escolha “Catálogo”. A primeira coluna representa os filtros e a segunda, os cartões. A demonstração não carrega produtos externos: mostra a referência aos dados e a estrutura das colunas. Compare o campo `bindings` do documento com o do relatório.

:::internal_preview {size="tall" title="Exemplo interativo"}
[Abrir a demonstração](/pt-br/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.js" lang="javascript" title="index.js"}
:::
