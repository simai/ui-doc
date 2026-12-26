---
title: "Afastamento do contorno"
description: "Afaste o contorno da borda do elemento por uma distância de 1 a 4 pixels."
---

# Afastamento do contorno

As classes `outline-offset-{n}` definem o `outline-offset`, a distância entre um limite de elemento e seu contorno. Use uma lacuna para distinguir o contorno da linha ou do contorno, como em um botão focado.

## Exemplo

Compare um contorno `outline-2 outline-primary` sem desvio e com os desvios `1` até `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Como usar

| Classe | Descida no `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

O desvio padrão é 0, então o contorno toca a borda.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Link</a>
```

## Limitações

- Esta família não tem classes para desvios zero ou negativos.
- Não há prefixos da janela ou estado. Defina o desvio no elemento e mude a largura do contorno ou a cor em um estado.

## Veja também

- [Largura do contorno](/pt-br/utilities/outline/outline-width/)
- [Cor do contorno](/pt-br/utilities/outline/outline-color/)
- [Anel de seleção](/pt-br/utilities/outline/ring/)
