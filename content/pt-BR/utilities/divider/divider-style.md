---
title: "Estilo do divisor"
description: "Aplique divisórias contínuas, tracejadas, pontilhadas ou duplas entre os elementos filhos de um contêiner."
---

# Estilo do divisor

Aplicar o `divider-{style}` a um contêiner para estiloar as linhas desenhadas pelas classes [largura do divisor](/pt-br/utilities/divider/divider-width/). Use-as para linhas traçadas, pontilhadas ou duplas entre itens. Use o `divider-none` para remover as linhas.

## Exemplo

Cada lista usa o `divider-y-3 divider-outline` e mostra a sua classe de estilo abaixo.

:::example {id="utilities/divider/divider-style" label="Estilos de divisor"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Linha |
| :--- | :--- |
| `divider-solid` | Solid, o padrão |
| `divider-dashed` | Desenhar |
| `divider-dotted` | Pontilhado |
| `divider-double` | Linha dupla, visível a partir do `divider-y-3` |
| `divider-none`, `divider-hidden` | Sem linhas |

Use o `divider-none` para remover linhas, por exemplo de uma lista aninhada que recebeu classes de divisor de um modelo compartilhado:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Cada classe também tem um nome `divide-`. Use o `divider-` no marcador.

## Limitações

- O `divider-hidden` usa o `!important` e sobrepõe qualquer outro estilo de divisor.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Largura do divisor](/pt-br/utilities/divider/divider-width/)
- [Cor do divisor](/pt-br/utilities/divider/divider-color/)
- [Estilo da borda](/pt-br/utilities/border/border-style/)
