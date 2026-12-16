---
title: "Alinhamento do conteúdo nos dois eixos"
description: "Posicione o conteúdo horizontal e verticalmente em uma grade ou embrulhando um contêiner flex com uma classe."
---

# Alinhamento do conteúdo nos dois eixos

As classes `content-*` configuram o `place-content`, atribuindo um único valor ao `align-content` e ao `justify-content`. Em uma grade, posicionam colunas e linhas. Num contêiner flex, posicionam tanto os itens dentro de uma linha como as próprias linhas. Use o `content-center` para centrar o conteúdo em um bloco de altura fixa.

## Exemplo

### Valores

Este contêiner flex de altura fixa usa o `flex-wrap`. O rótulo acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:content-center`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O conteúdo do grupo `content-start`, `content-center` e `content-end` no início, no centro ou no fim de ambos os eixos.
- `content-between`, `content-around` e `content-evenly` distribuem espaço livre entre itens e linhas em ambos os eixos.
- O `content-stretch` estira linhas para compartilhar a altura disponível. Horizontalmente, flex itens permanecem no início.

### Centro de conteúdo em um bloco

```html
<div class="grid content-center h-f0">
  <p>Centralizado nos dois eixos</p>
</div>
```

Use as classes [`justify-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/) e [`content-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-content/) para o alinhamento de um único eixo.

## Limitações

- Sem o [`flex-wrap`](/pt-br/utilities/flex/flex-wrap/), a parte vertical da classe não tem efeito em um contêiner flex.
- O alinhamento vertical requer altura extra. Sem uma altura especificada, o bloco não tem espaço livre para distribuir verticalmente.
- O `content-*` e o `content` servem para fins diferentes. Este último configura o `display: contents` e está documentado sob o [Modo de exibição](/pt-br/utilities/layout/display/).

## Veja também

- [Alinhamento do conteúdo no eixo principal](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alinhamento do conteúdo no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-content/)
- [Alinhamento dos itens nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-items/)
