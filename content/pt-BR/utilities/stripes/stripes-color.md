---
title: "Cor das listras"
description: "Aplicar um papel de cor do tema às linhas de um fundo listrado."
---

# Cor das listras

As classes `stripe-{color}` definem a cor das linhas desenhadas pelas classes [padrão de listras](/pt-br/utilities/stripes/stripes/). Use cores sutis para um marcador de espaço e cores de sotaque para uma área destacada.

## Exemplo

Cada amostra lista a sua classe de cores abaixo. As classes `stripe-3 stripe-size-4` definem o padrão e o espaçamento.

:::example {id="utilities/stripes/stripes-color" label="Cores de listração"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Como usar

| Tarefa | Classes |
| :--- | :--- |
| Linhas prominentes | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Linhas sutis | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Cor do texto | `stripe-current` |
| Esconder linhas enquanto mantém a classe de padrão | `stripe-transparent` |

A classe define o `--sf-stripe--color`. Sem uma classe de cores, as linhas usam o `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Limitações

- O `stripe-inherit` tira o valor da variável .s do pai, assim como um elemento sem uma classe de cores faz.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Listras](/pt-br/utilities/stripes/stripes/)
- [Tamanho das listras](/pt-br/utilities/stripes/stripes-size/)
