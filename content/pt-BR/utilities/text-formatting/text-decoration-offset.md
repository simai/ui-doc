---
title: "Afastamento do sublinhado"
description: "Afaste o sublinhado do texto para preservar a legibilidade das letras que descem abaixo da linha de base."
---

# Afastamento do sublinhado

As classes `decoration-offset-*` definem a distância entre o texto e o sublinhado. Use-os para limpar os descensores ou colocar a linha de forma mais visível abaixo do texto.

## Exemplo

Compare os desvios de sublinhamento. A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Escala de desvio"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Como usar

O offset aplica-se apenas aos sublinhados. Adicione a classe a um elemento com `underline` ou a um link. O `decoration-offset-auto` restaura o offset automático do navegador.

```html
<a class="underline decoration-offset-2" href="/en/">Documentação</a>
```

Combinar desvio com uma espessura `decoration-*` para fazer um destaque, por exemplo sob o item do menu ativo.

## Limitações

- O offset deixa `overline` e `line-through` no lugar.
- A escala usa unidades `rem` e não cresce com o tamanho da fonte do elemento. O mesmo offset parece menor em texto muito grande.

## Veja também

- [Linhas de decoração do texto](/pt-br/utilities/text-formatting/text-decoration/)
- [Espessura da decoração do texto](/pt-br/utilities/text-formatting/text-formatting-thickness/)
