---
title: "Estilo da decoração do texto"
description: "Escolha uma linha contínua, dupla, pontilhada, tracejada ou ondulada para decorar o texto."
---

# Estilo da decoração do texto

Estas classes definem o padrão de uma linha de decoração de texto. Use um sublinhado ondulado para um erro ou um traçado para um termo com uma dica de ferramentas.

## Exemplo

Compare os estilos de sublinhamento. O rótulo acima de cada exemplo mostra a sua classe.

:::example {id="utilities/text-formatting/text-decoration-style" label="Estilos de linha"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Aplicar o estilo a um link ou elemento com um `underline`, `overline` ou `line-through`. As linhas são sólidas por padrão. Use o `decoration-solid` para restaurar esse estilo.

```html
<abbr class="underline decoration-dotted" title="Folhas de estilo em cascata">CSS</abbr>
<span class="underline decoration-wavy decoration-error">erro de digitação</span>
```

## Limitações

- As linhas pontilhadas e traçadas são difíceis de ver. Use o `decoration-2` ou mais espessas.
- Forneça outra pista ao lado do padrão de linha para transmitir significado.

## Veja também

- [Linhas de decoração do texto](/pt-br/utilities/text-formatting/text-decoration/)
- [Espessura da decoração do texto](/pt-br/utilities/text-formatting/text-formatting-thickness/)
- [Cor da decoração do texto](/pt-br/utilities/text-formatting/text-decoration-color/)
