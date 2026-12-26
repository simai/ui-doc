---
title: "Editar texto na própria página"
description: "Edite títulos e parágrafos diretamente na página."
---

# Editar texto na própria página

Títulos e parágrafos podem ser editados diretamente na página. O editor embutido usa o mesmo modelo de [texto estruturado sem HTML](/pt-br/guide/layouts/content-and-data/structured-text/) e **retorna um array `content` pronto para ser salvo no nó**.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // modelo da aplicação
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Parágrafo'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

Para conectar o editor:

- Inclua `<sf-editor-inline>` na página de edição. O Loader usa essa tag para carregar o código do editor.
- Antes do carregamento, `startInlineEdit` lança o erro `inline_editor_not_loaded`.

O editor oferece os seguintes recursos:

- Ctrl/Cmd+B, I e E aplicam, respectivamente, negrito, itálico e código. Ctrl/Cmd+K insere um link e valida o endereço.
- Cada [componente embutido](/pt-br/guide/layouts/content-and-data/structured-text/#componentes-embutidos-no-texto) (`badge`, `kbd`, `icon` ou `button`) ocupa uma posição do cursor. As setas passam pelo componente inteiro, Backspace e Delete o removem por completo, e ele é preservado ao copiar e colar.
- Entradas desconhecidas são devolvidas sem alterações.
- O editor mantém seu próprio histórico para desfazer alterações.
- Enter e a saída do foco salvam o texto. Escape cancela a edição e restaura a marcação original.
- Ao colar do Word ou de uma página da web, somente a formatação permitida e os links seguros são mantidos.

Tanto ao salvar quanto ao cancelar, a tela de edição volta a exibir o HTML renderizado pela aplicação.
