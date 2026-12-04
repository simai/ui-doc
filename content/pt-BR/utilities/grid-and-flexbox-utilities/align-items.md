---
title: "Alinhamento dos itens no eixo transversal"
description: "Alinhe os itens flex ou da grade no início, no centro, no fim ou pela linha de base do eixo transversal. Você também pode esticá-los."
---

# Alinhamento dos itens no eixo transversal

As classes `items-cross-*` definem o `align-items`, que alinha os itens ao longo do eixo cruzado. Numa linha flexível, os itens alinham-se verticalmente. Numa grade, os itens alinham verticalmente dentro das suas células. Use estas classes para centrar um ícone ao lado da sua etiqueta ou impedir que as cartas se estirem até a altura dos seus vizinhos.

## Exemplo

### Valores

Este contêiner flex tem uma altura fixa. O segundo item contém duas linhas de texto. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Linha de base

O texto tem tamanhos de fonte diferentes. O alinhamento central alinha os centros dos itens. O alinhamento basal alinha o texto dentro deles.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center e items-cross-baseline"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:items-cross-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `items-cross-stretch` estende os itens para preencher a altura da linha. Este é o padrão. Use a classe para restaurá-la em uma largura da janela diferente.
- `items-cross-start`, `items-cross-center` e `items-cross-end` colocam os itens no início, no centro ou no fim e preservam as suas alturas.
- O `items-cross-baseline` alinha linhas de base do texto. Use-o para uma etiqueta ao lado de um grande número ou campos de formulário cujos rótulos usam tamanhos de fonte diferentes.

### Icone e rótulo

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Perfil
</a>
```

Use as classes [`self-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-self/) para alinhar um item. Use as classes [`items-*`](/pt-br/utilities/grid-and-flexbox-utilities/place-items/) para definir o alinhamento em ambos os eixos de uma vez.

## Limitações

- Com o [`flex-col`](/pt-br/utilities/flex/flex-direction/), o eixo transversal é horizontal e estas classes alinham itens através da largura.
- O `items-cross-stretch` não pode esticar um item com uma altura explícita.

## Veja também

- [Alinhamento de um item no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-self/)
- [Alinhamento do conteúdo no eixo principal](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alinhamento dos itens nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-items/)
