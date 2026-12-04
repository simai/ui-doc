---
title: "Alinhamento do conteúdo no eixo principal"
description: "Alinhar itens flex ou colunas de grade no início, no centro ou no fim, ou distribuir espaço livre entre eles."
---

# Alinhamento do conteúdo no eixo principal

As classes `justify-*` definem o `justify-content`, que posiciona os itens flex ao longo do eixo principal e distribui espaço livre entre eles. Numa grade, eles posicionam colunas quando as colunas são mais estreitas do que o contêiner. Use-os para barras de ferramentas, cabeçalhos e navegação.

## Exemplo

### Valores

O contêiner flex tem três itens. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. Os itens são centrados em telas estreitas e espalhados para as bordas a partir do `md` para cima.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

Para nomes de classes anteriores neste módulo e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:justify-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- Os itens do grupo `justify-start`, `justify-center` e `justify-end` no início, no centro ou no fim.
- O `justify-between` coloca os itens externos nas bordas e distribui espaço livre igualmente entre os itens.
- O `justify-around` deixa espaço igual a cada lado de cada item. Cada lacuna externa é metade do lacuna entre os itens.
- O `justify-evenly` torna as lacunas entre itens e em ambas as bordas iguais.

### Cabeçalho com um logotipo à esquerda e um menu à direita

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logotipo</a>
  <nav>Menu</nav>
</header>
```

O eixo principal segue a direção flexível. Com o [`flex-col`](/pt-br/utilities/flex/flex-direction/), estas classes alinham os itens verticalmente. Use o [`items-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-items/) para alinhar ao longo do outro eixo, ou o [`start-start` até `end-end`](/pt-br/utilities/grid-and-flexbox-utilities/flex-align/) para ambos os eixos de uma vez.

### Aliás

Cada classe tem um nome equivalente: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around` e `content-main-evenly`. Use o `justify-*` no marcador.

## Limitações

- Estas classes distribuem apenas espaço livre. Se um item crescer para preenchê-lo (`grow`, `flex-1`), o alinhamento não tem efeito visível.
- `justify-start` e `justify-end` seguem a direção de escrita. Com `dir="rtl"`, o início da linha está à direita.

## Veja também

- [Alinhamento dos itens no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-items/)
- [Alinhamento nos dois eixos do flexbox](/pt-br/utilities/grid-and-flexbox-utilities/flex-align/)
- [Alinhamento do conteúdo nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-content/)
- [Direção do flexbox](/pt-br/utilities/flex/flex-direction/)
