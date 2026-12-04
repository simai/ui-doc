---
title: "Listras"
description: "Preencha um fundo de elemento com linhas finas verticais, horizontais, de grade ou diagonais."
---

# Listras

As classes `stripe-1` até `stripe-4` desenham linhas 1px no fundo do elemento como listras verticais, horizontais, em grade ou diagonais. Defina a cor com as classes [cor da listra](/pt-br/utilities/stripes/stripes-color/) e o espaçamento com as classes [tamanho da listra](/pt-br/utilities/stripes/stripes-size/). Use-as para os fundos dos textos de exemplo, zonas de queda ou grades de papel gráfico.

## Exemplo

### Padrões

Cada amostra lista a sua classe padrão abaixo. A classe `stripe-size-4` define o espaçamento. A cor é a padrão.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica a classe no ponto de paragem especificado e acima. Redimensione a visualização: as listras iniciam vertical, formam uma grade em `md` e executam diagonalmente em `xl`.

:::example {id="utilities/stripes/stripes-responsive" label="Padrão de listras responsivas"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:stripe-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Como usar

| Classe | Linhas |
| :--- | :--- |
| `stripe-1` | Vertical |
| `stripe-2` | Horizontal |
| `stripe-3` | Relha de linhas verticais e horizontais |
| `stripe-4` | Diagonal em 135° |

Emparelha uma classe de padrão com uma classe de espaçamento. Sem espaçamento, as linhas se fundem em um preenchimento sólido.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Espaço para um gráfico
</div>
```

Sem uma classe de cores, as linhas usam `surface-inverse`: escuro no tema da luz e luz no tema escuro.

## Limitações

- O intervalo padrão de repetição é igual à largura da linha (1px). Sem uma classe `stripe-size-*`, o elemento é preenchido com a cor da listra.
- A classe define o `background-image`, substituindo qualquer imagem de fundo ou gradiente no mesmo elemento. A cor de fundo permanece visível entre as linhas.
- Esta família não tem prefixos de estado.

## Veja também

- [Cor das listras](/pt-br/utilities/stripes/stripes-color/)
- [Tamanho das listras](/pt-br/utilities/stripes/stripes-size/)
- [Padrão de fundo](/pt-br/utilities/background/background-pattern/)
