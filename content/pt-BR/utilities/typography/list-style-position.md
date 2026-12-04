---
title: "Posição dos marcadores de lista"
description: "Posicione um marcador de lista fora ou dentro da área de texto."
---

# Posição dos marcadores de lista

Use o `list-outside` para colocar o marcador fora da área de texto ou o `list-inside` para colocá-lo dentro. Escolha o `list-inside` para uma lista em um bloco estreito sem espaçamento interno à esquerda.

## Exemplo

O fundo mostra a área da lista. Com o `list-inside`, o marcador fica na primeira linha e as linhas quebradas começam abaixo do marcador.

:::example {id="utilities/typography/list-style-position" label="list-outside e list-inside"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

O marcador padrão fica fora, e o `ul` tem espaçamento interno para fazer espaço para ele. Com o `list-inside`, você pode remover esse espaçamento interno:

```html
<ul class="list-inside p-0">
  <li>Item em uma coluna estreita</li>
</ul>
```

## Limitações

- Com o `list-inside`, as linhas quebradas começam abaixo do marcador. Mantenha o `list-outside` para itens longos, assim o texto se alinha.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Tipo dos marcadores de lista](/pt-br/utilities/typography/list-style-type/)
