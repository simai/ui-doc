---
title: "Expansão dos itens flex"
description: "Controle se um item flex pode ocupar espaço livre no seu contêiner."
---

# Expansão dos itens flex

As classes `grow` e `grow-none` definem o `flex-grow`, que determina se um item flex pode crescer para preencher espaço livre ao longo do eixo principal. Use o `grow` quando um item deve preencher o espaço deixado pelos seus vizinhos.

## Exemplo

### crescer e crescer- ninguém

A etiqueta acima de cada exemplo mostra quais itens têm a classe.

:::example {id="utilities/flex/flex-grow" label="grow and grow-none"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. O item médio cresce a partir do `md`.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:grow`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `grow` permite que o item ocupe espaço livre. Quando vários itens têm o `grow`, eles compartilham o espaço extra igualmente, além das suas próprias larguras de conteúdo.
- O `grow-none` mantém o item no seu próprio tamanho. Este é o padrão. Use a classe para sobrepor o `grow` em uma largura da janela diferente.

### Campo e botão em uma linha

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Pesquisar">
  <button type="button">Buscar</button>
</div>
```

Para tornar os itens igualmente largos, independentemente do conteúdo deles, use o [`flex-1`](/pt-br/utilities/flex/flexibility/). Combina crescimento com uma base de flexão zero.

## Limitações

- A classe aplica-se apenas aos filhos diretos de um contêiner flex.
- O `grow` não define limite superior de largura. Adicione o `max-w-*` para cobrir a largura do item.

## Veja também

- [Forma abreviada de flex](/pt-br/utilities/flex/flexibility/)
- [Redução dos itens flex](/pt-br/utilities/flex/flex-shrink/)
- [Tamanho base do item flex](/pt-br/utilities/flex/flex-basis/)
