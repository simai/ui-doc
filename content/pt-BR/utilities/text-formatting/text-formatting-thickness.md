---
title: "Espessura da decoração do texto"
description: "Define a espessura dos sublinhamentos e outras linhas de decoração de texto."
---

# Espessura da decoração do texto

As classes numéricas `decoration-*` definem a espessura da linha. Use-as para uma linha mais pesada em um item do menu ativo ou termo destacado, ou para uma linha mais fina.

## Exemplo

Compare espessuras de sublinhamento. A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Escala de espessura"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Como usar

Aplicar a classe a um link ou elemento com um `underline`, `overline` ou `line-through`. O `decoration-auto` permite que o navegador escolha a espessura. O `decoration-font` usa o valor da fonte.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/en/">Seção ativa</a>
```

## Limitações

- O `decoration-0` define uma espessura zero. Use o `decoration-none` para remover a linha inteiramente.
- A escala usa unidades `rem` e não cresce com o tamanho da fonte do elemento.

## Veja também

- [Linhas de decoração do texto](/pt-br/utilities/text-formatting/text-decoration/)
- [Estilo da decoração do texto](/pt-br/utilities/text-formatting/text-decoration-style/)
- [Afastamento do sublinhado](/pt-br/utilities/text-formatting/text-decoration-offset/)
