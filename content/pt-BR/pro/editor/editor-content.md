---
title: "Editor de conteúdo"
description: "Como abrir documentos do antigo sf-editor-content no editor de blocos sf-editor do conjunto editor."
---

# Editor de conteúdo

O `<sf-editor-content>`, do pacote `pro`, editava cada página do SIMAI como um único fluxo de texto. Em 3 de novembro de 2026, a SIMAI escolheu como substituto o [editor de páginas](/pt-br/sets/editor/editor/) `<sf-editor>`, do [conjunto editor](/pt-br/sets/editor/). Esse editor de blocos permite editar tanto o layout quanto o texto. Ele abre diretamente os documentos do editor anterior (Composition Document com o perfil `structured-content`). Para migrar, basta trocar a tag:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // Reutilize o mesmo documento structured-content.
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Como antes, o componente emite o evento `change` com o documento atualizado a cada alteração. Cabe à aplicação salvá-lo.

Projetos que já fixaram uma versão do pacote `pro` podem continuar usando `<sf-editor-content>` até 1º de março de 2027 (veja [Pro](/pt-br/pro/)). Este site carrega os componentes dos conjuntos, por isso não há uma demonstração interativa do editor antigo.

## Veja também

- [Editor de páginas](/pt-br/sets/editor/editor/) traz um exemplo e a referência de `<sf-editor>`.
- [Blocos personalizados](/pt-br/sets/editor/blocks/) explica como incluir no catálogo do editor os blocos fornecidos pela aplicação.
