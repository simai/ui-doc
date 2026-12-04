---
title: "Direção do flexbox"
description: "Distribua os itens flex em uma linha ou coluna, em ordem direta ou inversa."
---

# Direção do flexbox

As classes `flex-row` e `flex-col` definem o `flex-direction`, o eixo principal de um contêiner flex, para uma linha ou coluna. Variantes com `-reverse` revertem a ordem do item. Use-os com [`flex`](/pt-br/utilities/layout/display/) para definir a direção ou alterá-la em diferentes larguras da janela.

## Exemplo

### Linha e coluna

Os três itens têm a mesma ordem de marcação em cada exemplo. O rótulo acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. Os itens formam uma coluna em telas estreitas e uma linha a partir do `md` para cima.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:flex-row`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `flex-row` é a direção padrão para um contêiner flex. Use-o para restaurar uma linha após `flex-col` em uma largura da janela diferente.
- `flex-col` empilha itens verticalmente, como em um formulário, menu ou lista de cartas em um telefone.
- `flex-row-reverse` e `flex-col-reverse` revertem a ordem visual. A ordem de marcação permanece a mesma.

### Coluna nos telefones, linha em telas mais amplas

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filtros</aside>
  <main class="md:basis-3/4">Lista</main>
</div>
```

A direção também determina como funcionam as outras classes. Com o `flex-col`, as classes [`justify-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/) alinham os itens verticalmente e as classes [`items-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-items/) alinham-os horizontalmente.

## Limitações

- O `flex-row` segue a direção de escrita. Com o `dir="rtl"`, uma linha corre para a direita para a esquerda, e o `flex-row-reverse` corre para a esquerda para a direita.
- As variações com `-reverse` alteram a ordem visual. Foco do teclado e leitores de tela acompanham a ordem de marcação. Se a ordem afetar o significado, altere a marcação.

## Veja também

- [Modo de exibição](/pt-br/utilities/layout/display/)
- [Quebra de linha no flexbox](/pt-br/utilities/flex/flex-wrap/)
- [Pedido](/pt-br/utilities/grid-and-flexbox-utilities/order/)
- [Alinhamento do conteúdo no eixo principal](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/)
