---
title: "Mover e inserir blocos"
description: "Mova nós na tela de edição e insira blocos da biblioteca com o mouse, por toque ou pelo teclado."
---

# Mover e inserir blocos

**Mover.** Arraste o nó pela alça na barra de ações, identificada pelo ícone `drag_indicator`. Se não houver alça, arraste pelo rótulo da moldura selecionada. Pelo teclado, use a árvore: a barra de espaço pega o nó, as setas escolhem o destino, Enter o solta e Escape cancela. A camada de edição emite `sf-editor-overlay-move` com o novo pai, o slot e a posição.

A **biblioteca de blocos** usa `<sf-sortable mode="copy">`. O cartão permanece na biblioteca e a tela de edição recebe um evento de inserção com o cartão no campo `item`. A aplicação decide se insere um nó ou um bloco do projeto (um modelo de Recipe). Uma camada com `accepts="blocks"` aceita esses cartões em seus pontos de inserção.

O exemplo a seguir mostra como a aplicação recebe as operações de movimentação e inserção:

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item — cartão da biblioteca
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

`applyAndSave` pertence à aplicação. `setDropFilter` oculta os destinos que ela rejeitaria, como o cabeçalho de um modelo compartilhado. A decisão final ocorre quando a aplicação valida o Document e o salva com a revisão esperada.
