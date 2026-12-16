---
title: "Limite de linhas"
description: "Limite o número de linhas de texto e exiba reticências no fim da última linha visível."
---

# Limite de linhas

As classes `line-clamp-*` mostram uma a seis linhas, escondem o resto e adicionam reticências. Use-as para descrições em cartas ou listas com itens de altura igual.

## Exemplo

O mesmo texto aparece com limites de linha diferentes. O `line-clamp-none` remove o limite.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Aplicar a classe ao bloco que contém o texto. Para uma única linha, você também pode usar o `truncate`, que preserva o valor `display` do elemento.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Nome de produto que pode ultrapassar duas linhas</h3>
  <p class="line-clamp-3 color-on-surface-variant">Descrição do produto…</p>
</article>
```

## Limitações

- A classe sobrepõe o `display` do elemento com o `display: -webkit-box`. Enrole o texto quando o usar dentro de um contêiner flex ou de uma grade.
- O `line-clamp-none` define o `display: block` independentemente do valor original do elemento.
- O texto oculto permanece no marcador e permanece disponível para os leitores de pesquisa e tela na página. Forneça um link ou uma seção expansível para que os leitores possam ver o texto completo.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Transbordamento de texto](/pt-br/utilities/typography/text-overflow/)
- [Quebra de linhas do texto](/pt-br/utilities/typography/text-wrap/)
