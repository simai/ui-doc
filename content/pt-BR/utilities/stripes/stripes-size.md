---
title: "Tamanho das listras"
description: "Defina o espaçamento entre as faixas de fundo de 2 a 5 pixels."
---

# Tamanho das listras

As classes `stripe-size-{n}` definem o intervalo de repetição para [padrões de listras](/pt-br/utilities/stripes/stripes/), medido de uma linha para a seguinte. Cada linha fica 1px de largura. Use espaçamento mais amplo para uma grade proeminente e espaçamento mais estreito para uma textura densa.

## Exemplo

### Escala

Cada amostra lista a sua classe de espaçamento por baixo. As classes `stripe-1 stripe-primary` definem o padrão e a cor.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica a classe no ponto de paragem especificado e acima. Redimensione a visualização: o espaçamento da grade aumenta em `md`.

:::example {id="utilities/stripes/stripes-size-responsive" label="Espaço de listras responsivo"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:stripe-size-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; a partir de lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir de lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir de lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |

Escapa da barra no nome da variável CSS: `var(--sf-space-1\/4)`.

## Como usar

| Classe | Espaço em `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

O espaçamento usa o `rem` e cresce com o tamanho da fonte root. A classe define o `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Limitações

- Sem uma classe de espaçamento, o intervalo de repetição é igual à largura da linha 1px e as listras se fundem em um preenchimento sólido.
- Esta família não tem prefixos de estado.

## Veja também

- [Listras](/pt-br/utilities/stripes/stripes/)
- [Cor das listras](/pt-br/utilities/stripes/stripes-color/)
