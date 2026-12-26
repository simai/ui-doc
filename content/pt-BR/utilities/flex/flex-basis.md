---
title: "Tamanho base do item flex"
description: "Defina o tamanho de um item flex antes que o contêiner distribua espaço livre ou reduza os seus itens."
---

# Tamanho base do item flex

As classes `basis-*` definem o `flex-basis`, o tamanho inicial de um item flex ao longo do eixo principal, como uma fração do contêiner, uma percentagem ou uma palavra- chave. Use-as para dar aos itens larguras proporcionais em uma linha.

## Exemplo

### Frações

As frações são relativas à largura do contêiner. A etiqueta acima de cada exemplo mostra as classes nos itens na linha.

:::example {id="utilities/flex/flex-basis" label="Fractions: halves, thirds, quarters, and twelfths"}
:::

### Percentagens

`basis-1` até `basis-100` especifica uma porcentagem da largura do contêiner em incrementos de um por cento.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0 e px

Com o `grow`, ambos os itens ocupam espaço livre. Com o `basis-auto`, cada um começa na largura do seu texto, de modo que o item mais longo permanece mais largo. Com o `basis-0`, ambos começam em zero e recebem compartilhamentos iguais.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 e basis-px"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. Os itens aparecem uma por linha em telas estreitas, duas desde `md` para cima e quatro desde `lg` para cima no segundo exemplo.

:::example {id="utilities/flex/flex-basis-responsive" label="Flex base por largura da janela"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

Para nomes de classes anteriores neste módulo e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:basis-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- Use frações de `basis-1/2` a `basis-11/12` para layouts de coluna. As frações disponíveis incluem metades, terços, quartos, sextos e duodécimos.
- Use percentagens de `basis-1` a `basis-100` quando a fração que você precisa está fora da escala.
- O `basis-auto` toma o tamanho do `width` ou do conteúdo.
- O `basis-0` com o `grow` divide o espaço livre igualmente, independentemente do conteúdo. O [`flex-1`](/pt-br/utilities/flex/flexibility/) faz o mesmo.
- `basis-full` e `basis-1/1` usam a largura completa do contêiner. Em um contêiner de quebra de linha, o item ocupa a sua própria linha.

### Colunas de embrulhamento

Combinar base flex com `flex-wrap`. Os itens com `basis-full` ocupam uma linha cada. Com um prefixo de largura, vários itens podem compartilhar uma linha.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Cartão</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Cartão</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Cartão</div>
</div>
```

## Limitações

- A base flexível define o tamanho inicial. Quando o espaço é apertado, o `flex-shrink` pode permitir que um item se encolhe. Quando o espaço estiver disponível, o `flex-grow` pode permitir que ele cresça. As frações que totalizam a largura do contêiner não deixam espaço para o `gap`, por isso os itens com o `basis-1/2` e uma distância entre eles se encolhem.
- Num contêiner flex com `flex-col`, a base flex define a altura.
- O `basis-0` não pode reduzir um item abaixo da sua largura mínima de conteúdo. Uma palavra longa ou uma imagem pode manter o item largo.

## Veja também

- [Forma abreviada de flex](/pt-br/utilities/flex/flexibility/)
- [Expansão dos itens flex](/pt-br/utilities/flex/flex-grow/)
- [Redução dos itens flex](/pt-br/utilities/flex/flex-shrink/)
- [Quebra de linha no flexbox](/pt-br/utilities/flex/flex-wrap/)
