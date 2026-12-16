---
title: "Recuo do texto"
description: "Indenta a primeira linha de um parágrafo por um passo na escala de espaçamento."
---

# Recuo do texto

As classes `indent-*` definem o recuo da primeira linha. Use-as em texto corrido, como artigos, contratos ou livros que separam parágrafos com recuo.

## Exemplo

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2)` (a partir de `lg`: `var(--sf-b6)`) |
| `--sf-space-2` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-c0)`) |
| `--sf-space-3` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-space-4` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c6)`) |
| `--sf-space-5` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d0)`) |

## Como usar

Os valores vêm da escala `--sf-space-*` usada para as margens e o espaçamento interno. O `indent-0` remove a recuo, por exemplo, do primeiro parágrafo após um título.

```html
<article>
  <p class="indent-0">Primeiro parágrafo sem recuo.</p>
  <p class="indent-3">Próximo parágrafo com recuo na primeira linha.</p>
</article>
```

## Limitações

- `indent-2` e `indent-3` dão a mesma recuo porque `--sf-space-2` e `--sf-space-3` são iguais.
- A recuo segue o início da linha. Em um documento de direita a esquerda, ela começa à direita.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Margens](/pt-br/utilities/indents/margin/)
