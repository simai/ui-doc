---
title: "Redimensionamento"
description: "Permita ou impeça o redimensionamento de um bloco ou área de texto ao arrastar o canto."
---

# Redimensionamento

As classes `resize-*` configuram o `resize`, controlando se e em que direções os usuários podem arrastar um elemento no canto inferior direito. Use-os nas áreas de texto e nos blocos removíveis.

## Exemplo

### Área de texto

Arraste o canto inferior direito de um campo. A legenda abaixo de cada campo mostra a sua classe.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Bloqueio

Um bloco regular mostra um manequim de redimensionamento apenas se o seu `overflow` estiver definido para um valor diferente do `visible`.

:::example {id="utilities/forms/resize-block" label="resize on a block with and without overflow-auto"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Direção |
| :--- | :--- |
| `resize` | Ao longo de ambos os eixos |
| `resize-y` | Apenas verticalmente |
| `resize-x` | Só horizontalmente |
| `resize-none` | Redimensionamento desabilitado |

Uma grade formęs geralmente determina a largura do campo, assim permite que suas áreas de texto redimensionem verticalmente.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

A classe armazena o valor escolhido em `--sf-resize` no próprio elemento e o lê a partir daí.

## Limitações

- Um bloco também precisa de uma classe [`overflow-*`](/pt-br/utilities/layout/overflow/) definida para `auto`, `hidden` ou `scroll`. Um `textarea` já tem um valor de sobrecarga apropriado.
- Um usuário pode arrastar um elemento com `resize-x` ou `resize` para além da largura dos seus pais. Use o `max-w-*` para definir um limite.
- Alguns navegadores móveis não têm nenhum cabo de redimensionamento arrastável.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Transbordamento](/pt-br/utilities/layout/overflow/)
- [Campos de entrada](/pt-br/components/forms/inputs/)
