---
title: "Linhas de decoração do texto"
description: "Adicione uma linha abaixo, acima ou através do texto, ou remova a decoração, por exemplo em um link."
---

# Linhas de decoração do texto

Estas classes sublinham o texto, traçam uma linha acima dele, aplicam tachado ou removem a decoração. Use-as para retirar o sublinhado de um link, mostrá-lo ao passar o ponteiro ou riscar um valor desatualizado.

## Exemplo

### Tipos de linha

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### Estados

Um prefixo aplica a linha apenas nesse estado. Passe sobre o primeiro link, concentre o segundo com a Aba, em seguida, pressione e mantenha segura a terceira.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: e active:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela não estão disponíveis. Os prefixos de estado são `active:`, `focus:`, e `hover:`, como em `active:underline`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

A classe define o tipo de linha. Adicione classes separadas a um elemento com uma linha existente para definir a sua cor, estilo, espessura e desvio:

```html
<a class="decoration-none hover:underline" href="/en/">Documentação</a>
<p class="underline decoration-wavy decoration-error decoration-2">Palavra com erro de grafia</p>
<span class="line-through color-on-surface-variant">₽1,990</span>
```

O `decoration-none` remove a própria linha do elemento. Para remover uma linha desenhada por um ancestral, remova-a daquele ancestral.

## Limitações

- `underline`, `overline` e `line-through` cada um configuram toda a propriedade `text-decoration-line`. A última na cascata ganha.
- Um sublime ajuda os leitores a reconhecer um link. Se você removê-lo de um link inline, mantenha uma pista visível, como uma cor distinta e um sublime ao passar o ponteiro e foco.

## Veja também

- [Cor da decoração do texto](/pt-br/utilities/text-formatting/text-decoration-color/)
- [Estilo da decoração do texto](/pt-br/utilities/text-formatting/text-decoration-style/)
- [Espessura da decoração do texto](/pt-br/utilities/text-formatting/text-formatting-thickness/)
- [Afastamento do sublinhado](/pt-br/utilities/text-formatting/text-decoration-offset/)
- [Links](/pt-br/utilities/links/links-formatting/)
