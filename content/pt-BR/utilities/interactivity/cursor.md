---
title: "Cursor"
description: "Defina o cursor do mouse sobre um elemento para indicar ações como clicar, esperar, arrastar ou redimensionar, ou sinalizar uma ação não disponível."
---

# Cursor

As classes `cursor-*` configuram a propriedade `cursor`, que controla o cursor do mouse sobre um elemento. Use-as quando a etiqueta não sugere que um elemento é clicável, arrastável, redimensionável ou temporariamente indisponível.

## Exemplo

### Ações e estados

Passe por cima de uma telha para ver o cursor definido pela sua classe.

:::example {id="utilities/interactivity/cursor" label="Ação e cursores de estado"}
:::

### Redimensionamento

Use estes cursores nas bordas, cantos e divisores arrastáveis entre colunas ou linhas.

:::example {id="utilities/interactivity/cursor-resize" label="Redimensionar cursores"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `cursor-{value}` | `cursor: {value}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{value}-resize` | `cursor: {value}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Quando |
| :--- | :--- |
| `cursor-pointer` | Um elemento clicável, além de um link ou botão |
| `cursor-not-allowed` | A ação está atualmente indisponível |
| `cursor-wait`, `cursor-progress` | O carregamento está em andamento. Com o `progress`, a interface permanece interativa. |
| `cursor-grab`, `cursor-grabbing` | Um elemento pode ser arrastado. Use o segundo cursor enquanto arrasta. |
| `cursor-move` | Um elemento pode se mover em qualquer direção |
| `cursor-text` | O texto pode ser selecionado ou editado |
| `cursor-help` | A ajuda está disponível para o elemento |
| `cursor-zoom-in`, `cursor-zoom-out` | Clique para ampliar uma imagem dentro ou fora |
| `cursor-col-resize`, `cursor-row-resize` | Um divisor de colunas ou linhas |
| `cursor-{direction}-resize` | Uma borda ou canto arrastável: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw` ou `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Abrir cartão</div>
<img src="photo.jpg" alt="Foto do produto" class="cursor-zoom-in">
```

A camada base do Framework já define o cursor manual para os links com os botões `href` e habilitados. Um botão com uma classe `cursor-*` usa o cursor dessa classe.

## Limitações

- Apenas um mouse ou um estilo mostra um cursor. Numa tela táctil, a classe não dá feedback visível. Forneça outra pista para informações que todos os usuários precisam.
- O `cursor-not-allowed` altera o cursor, mas ainda permite clicar. Adicione o `disabled` ou um manipulador que não toma nenhuma ação.
- Um elemento que ignora o [Eventos do ponteiro](/pt-br/utilities/forms/pointer-events/) não mostra o seu próprio cursor.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Eventos do ponteiro](/pt-br/utilities/forms/pointer-events/)
- [Seleção de texto](/pt-br/utilities/interactivity/user-select/)
- [Redimensionamento](/pt-br/utilities/forms/resize/)
