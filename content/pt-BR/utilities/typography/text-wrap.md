---
title: "Quebra de linhas do texto"
description: "Controle as quebras de linha para equilibrar títulos e facilitar a leitura de parágrafos."
---

# Quebra de linhas do texto

Estas classes controlam como o navegador quebra o texto entre linhas. Use o `text-balance` para títulos com linhas de comprimento semelhante, o `text-pretty` para parágrafos para evitar uma palavra solitária na última linha e o `text-nowrap` para manter o texto em uma linha.

## Exemplo

A etiqueta acima de cada exemplo mostra a sua classe. As classes preservam o marcador e copiaram o texto sem inserir caracteres de quebra de linha.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Usar o caso |
|:---|:---|
| `text-wrap` | quebra normal na borda do bloco |
| `text-balance` | Títulos curtos e texto introdutório que abrange algumas linhas |
| `text-pretty` | parágrafos |
| `text-nowrap` | botões, etiquetas, comandos e linhas de código |

```html
<h2 class="text-balance">Título longo que ocupa várias linhas</h2>
<p class="text-pretty">Parágrafo com a última linha equilibrada…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Manejar o transbordo nas linhas com `text-nowrap` adicionando rolagem com `overflow-auto` ou truncação com `truncate`.

## Limitações

- Os navegadores aplicam o `text-balance` apenas para blocos que abrangem algumas linhas. Eles não equilibram passagens longas.
- Os navegadores que suportam `text-balance` e `text-pretty` os aplicam. Outros navegadores enrolam o texto normalmente.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Espaços em branco](/pt-br/utilities/typography/white-space/)
- [Quebra de palavras](/pt-br/utilities/typography/word-break/)
- [Transbordamento de texto](/pt-br/utilities/typography/text-overflow/)
