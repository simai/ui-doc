---
title: "Funcionamento e tela de edição"
description: "O editor comunica mudanças no Document por meio de intenções. O Framework exibe as ferramentas de edição, e a aplicação aplica, valida e salva as alterações."
---

# Funcionamento e tela de edição

Esta página explica como funcionam o editor de páginas, sua tela e a camada de edição.

## O editor comunica intenções

O editor visual **não mantém uma cópia própria da página nem altera seu HTML**. Um Document descreve a página. O editor mostra o que pode ser selecionado, movido, inserido ou editado e transforma cada ação do usuário em uma **intenção**, um evento com dados que descrevem a operação.

O ciclo é sempre o mesmo:

1. O usuário realiza uma ação na tela de edição.
2. O editor emite um evento de intenção.
3. A aplicação aplica a intenção à sua cópia do Document.
4. Valida o resultado com `SF.Composition.validate()` e o salva com a revisão esperada.
5. Renderiza a página novamente.

Se o Document ficar inválido ou se o servidor recusar a alteração, a página permanece como estava e o usuário vê uma mensagem explicativa.

O editor combina componentes inteligentes: a camada de edição `<sf-editor-overlay>` ([referência](/pt-br/smart/editor/composition-overlay/)), o componente de arrastar `<sf-sortable>` ([referência](/pt-br/smart/editor/sortable/)), o editor de texto `<sf-editor-inline>` ([referência](/pt-br/smart/editor/inline-editor/)) e os painéis acoplados `<sf-drawer docked>` ([referência](/pt-br/smart/overlays/drawer/)). Seu código só é carregado na página de edição. As demais páginas não recebem JavaScript extra e o HTML publicado é o mesmo com o editor aberto ou fechado.

Use o editor quando alguém precisar montar a página em um sistema de gestão de conteúdo, reordenando seções, inserindo blocos da biblioteca ou editando títulos e parágrafos. Se toda a página for gerada a partir de um Recipe e das configurações, sem edição manual, o editor é dispensável.

## Tela e camada de edição

`<sf-editor-overlay for="canvas">` desenha sobre o documento renderizado as molduras de seleção e de passagem do ponteiro, uma barra de ações sobre o bloco selecionado e um único ponto de inserção na junção entre os blocos sob o ponteiro. O bloco pode ser movido pela alça ou pelo teclado. Quando o Document muda, os blocos deslizam até as novas posições. A camada identifica os nós por `data-sf-composition-id` sem alterar a própria tela.

A aplicação fornece à camada o documento, os rótulos dos nós e a lista de ações. A camada comunica seleção, ação, inserção e movimentação pelos eventos `sf-editor-overlay-select`, `-apply`, `-insert` e `-move`.

A camada inclui uma árvore que pode ser percorrida pelo teclado. As setas navegam pelos nós, Enter leva às ações e Escape desfaz a seleção. Coloque a camada antes da tela de edição, dentro da mesma área de rolagem. Dessa forma, Tab chega primeiro à árvore e as molduras e a barra rolam junto com o conteúdo.

## Exemplo

No exemplo, a biblioteca é uma lista `sf-sortable` em modo de cópia. Um `sf-editor-overlay` cobre a tela e um clique duplo abre o editor embutido. Toda alteração passa primeiro por `SF.Composition.validate()`. Se o Document ficar inválido, a página preserva o conteúdo anterior.

:::internal_preview {size="tall" title="Exemplo interativo"}
[Abrir a demonstração](/pt-br/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.pt-BR.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.pt-BR.js" lang="javascript" title="index.js"}
:::
