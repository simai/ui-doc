---
title: "Espaçamento entre letras"
description: "Aperta ou solta o espaçamento entre letras."
---

# Espaçamento entre letras

As classes `tracking-*` definem o espaçamento de letras. Use o rastreamento mais flexível para etiquetas maiúsculas curtas e o rastreamento mais apertado para grandes títulos onde o espaçamento normal parece muito largo.

## Exemplo

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/typography/letter-spacing" label="Escala de espaçamento de letras"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Como usar

Spacing usa unidades `em`, então cresce com o tamanho da fonte.

```html
<p class="uppercase tracking-wider text-1/2">Seção</p>
<h1 class="text-12 tracking-tight">Título grande</h1>
```

O `tracking-no-tracking` define o espaçamento de letras zero, por exemplo para cancelar o rastreamento herdado de um pai.

## Limitações

- O rastreamento amplo em longos parágrafos torna as palavras inteiras mais difíceis de reconhecer. Reserve-a para etiquetas.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Formatação de texto](/pt-br/utilities/text-formatting/text-formatting-text/)
- [Tamanho do texto](/pt-br/utilities/typography/text-size/)
