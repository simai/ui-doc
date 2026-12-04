---
title: "Espaços em branco"
description: "Controle a preservação de espaços e quebras de linha da marcação e a quebra automática do texto."
---

# Espaços em branco

Estas classes configuram o `white-space` para controlar se os espaços consecutivos são agrupados, as quebras de linha da marcação são preservadas e as envolturas de texto se ajustam ao bloco. Use-os para endereços, poesia, código ou texto inserido pelo usuário.

## Exemplo

Cada exemplo contém o mesmo texto com espaços extras, uma quebra de linha e uma segunda linha indentada.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Espaços | Quebras de linha | Enrola para caber |
|:---|:---|:---|:---|
| `whitespace-normal` | colapso | tornar-se espaços | sim |
| `wrap-none` | colapso | tornar-se espaços | não |
| `pre` | preservado | preservado | não |
| `pre-line` | colapso | preservado | sim |
| `pre-wrap` | preservado | preservado | sim |

Use o `pre-line` ou `pre-wrap` para texto inserido pelo usuário, como um comentário ou endereço para preservar as quebras de linha:

```html
<p class="pre-line">{{ comment }}</p>
```

## Limitações

- `wrap-none` e `pre` mantêm o texto em uma linha, para que uma linha longa possa se estender além do bloco. Adicione rolagem com `overflow-auto` ou truncação com `truncate`.
- `pre` e `pre-wrap` também preservam a recuo principal no marcador. Inicie o texto no início da linha.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Quebra de linhas do texto](/pt-br/utilities/typography/text-wrap/)
- [Quebra de palavras](/pt-br/utilities/typography/word-break/)
- [Transbordamento de texto](/pt-br/utilities/typography/text-overflow/)
