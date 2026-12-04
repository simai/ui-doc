---
title: "Estilo do contorno"
description: "Defina um contorno sólido, traçado, pontilhado ou duplo, ou remova o contorno."
---

# Estilo do contorno

As classes `outline-{style}` configuram o `outline-style`. Use-as para ativar o estilo de linha que você precisa ou para remover o contorno.

## Exemplo

Cada amostra lista a sua classe de estilo abaixo. As classes `outline-primary outline-offset-2` definem a cor e o desvio.

:::example {id="utilities/outline/outline-style" label="Estilos de linha"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Linha |
| :--- | :--- |
| `outline-solid` | Sólido |
| `outline-dashed` | Desenhar |
| `outline-dotted` | Pontilhado |
| `outline-double` | Linha dupla, visível a partir do `outline-3` |
| `outline-none` | Sem contorno |

O estilo padrão de contorno é `none`. Adicione uma classe de estilo ou a classe central `outline` para desenhar um contorno.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Ponto de inserção</div>
```

## Limitações

- O `outline-hidden` não tem efeito nesta versão. Os navegadores descartam a declaração porque o `hidden` não é válido para o `outline-style`. Use o `outline-none` para remover o contorno.
- O `outline-none` em um elemento focado remove o indicador de foco visível. Forneça outro indicador claro antes de removê-lo.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Largura do contorno](/pt-br/utilities/outline/outline-width/)
- [Cor do contorno](/pt-br/utilities/outline/outline-color/)
- [Foco](/pt-br/guide/size-and-type/focus/)
