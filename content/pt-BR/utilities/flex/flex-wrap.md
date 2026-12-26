---
title: "Quebra de linha no flexbox"
description: "Permita que os itens flex passem para a linha seguinte quando faltar espaço."
---

# Quebra de linha no flexbox

As classes `flex-wrap`, `flex-wrap-reverse` e `flex-nowrap` definem o `flex-wrap`, que determina se os itens flex permanecem em uma linha ou se enrolam em linhas adicionais. Use o `flex-wrap` para grupos de etiquetas, botões ou cartas com uma contagem de itens variável.

## Exemplo

### Layouts com quebra ou com linha única

Sete itens de igual largura compartilham um contêiner estreito. A etiqueta acima de cada exemplo mostra a classe do contêiner. Sem quebra de linha, os itens sobrecarregam e o contêiner rola.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. Os itens enrolam em telas estreitas e ficam em uma linha a partir do `md`.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:flex-wrap`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `flex-nowrap` mantém os itens em uma linha. Este é o contêiner flex padrão. Os itens encolhem ou transbordam se não conseguirem encolherem o suficiente.
- O `flex-wrap` adiciona linhas abaixo da primeira linha.
- O `flex-wrap-reverse` adiciona linhas acima da primeira linha.

### Grupo de etiquetas

```html
<ul class="flex flex-wrap gap-1">
  <li>Design</li>
  <li>Desenvolvimento</li>
  <li>Documentação</li>
</ul>
```

Use as classes [`gap-*`](/pt-br/utilities/grid-and-flexbox-utilities/gap/) para definir as lacunas entre itens e linhas. Use o [`content-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-content/) para alinhar linhas dentro do contêiner.

## Limitações

- As classes de alinhamento de linha `content-cross-*` requerem quebra de linha. Um contêiner sem quebra de linha tem apenas uma linha para se definir.
- `flex-wrap-reverse` altera a ordem visual. Foco do teclado e leitores de tela acompanham a ordem de marcação.

## Veja também

- [Direção do flexbox](/pt-br/utilities/flex/flex-direction/)
- [Tamanho base do item flex](/pt-br/utilities/flex/flex-basis/)
- [Espaçamento entre itens](/pt-br/utilities/grid-and-flexbox-utilities/gap/)
