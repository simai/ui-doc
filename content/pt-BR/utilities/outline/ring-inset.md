---
title: "Anel interno"
description: "Mova o anel para dentro do elemento para mantê-lo visível quando o contêiner recortar o conteúdo excedente."
---

# Anel interno

O `ring-inset` desenhará o [anel](/pt-br/utilities/outline/ring/) dentro do elemento. Use-o para itens da lista, células e abas dentro de um contêiner `overflow-hidden` que clipe um anel externo.

## Exemplo

O item 2 tem um anel dentro de um contêiner que clipe o transbordo. O anel externo é cortado nas bordas do contêiner, enquanto o anel interno permanece totalmente visível.

:::example {id="utilities/outline/ring-inset" label="ring-2 e ring-2 ring-inset"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `focus-visible:`, `focus:`, `hover:`. Exemplo: `focus-visible:ring-inset`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

O `ring-inset` muda apenas a posição. Defina a largura e a cor com o `ring-{n}` e o `ring-{color}`. Um prefixo de estado move o anel para dentro somente nesse estado.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Item</li>
</ul>
```

## Limitações

- Um anel de inserção cobre o espaçamento interno e pode obscurecer a borda do conteúdo não acolchoado.
- Esta família suporta `hover:`, `focus:` e `focus-visible:`. Não tem prefixos de visualização.

## Veja também

- [Anel de seleção](/pt-br/utilities/outline/ring/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
