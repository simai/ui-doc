---
title: "Cor da sombra da caixa"
description: "As sombras coloridas de caixa serão descontinuadas em 2027-01-01. Veja como usar sombras neutras em seu lugar."
---

# Cor da sombra da caixa

O SIMAI Framework está a retirar o `shadow-{color}` após **2027-01-01** sem uma substituição. O sistema de sombras usa sombras neutras. Um brilho colorido sugere foco ou status, então use um [anel](/pt-br/utilities/outline/ring/) para foco e a própria cor do elemento para status. Até essa data, a classe ainda colorirá ambas as camadas de sombras desenhadas pelas classes [sombra de elemento](/pt-br/utilities/shadows/element-shadow/). Evite estas classes de cores em novas marcações.

## Exemplo

### Cor sobre uma sombra de superfície

Cada amostra lista a sua classe de cores abaixo. A classe `shadow-overlay` desenham a sombra.

:::example {id="utilities/shadows/element-color" label="Cores das sombras"}
:::

### Estados

Um prefixo muda a cor da sombra apenas no estado correspondente. Passe sobre o botão, em seguida, pressione e mantenha-o segurado.

:::example {id="utilities/shadows/element-color-states" label="hover: e active:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `active:`, `hover:`. Exemplo: `active:shadow-primary`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Como usar

Escolha um tratamento para o propósito da sombra colorida servida:

| Finalidade | Tratamento |
| :--- | :--- |
| Destaque uma carta selecionada | O preenchimento do `primary-container` ou uma borda em uma cor de papel |
| Indicar o foco | [Anel](/pt-br/utilities/outline/ring/) |
| Indicar status (erro ou sucesso) | Colorir o fundo do elemento, borda ou ícone |
| Levantar um botão de sotaque | Sombra neutra `shadow-raised` |

Para a tabela de migração da classe sombra, veja [Como atualizar um projeto](/pt-br/guide/connection/updating/#novos-nomes-de-sombras).

## Limitações

- Esta classe só muda `--sf-shadow-key-color` e `--sf-shadow-ambient-color` no elemento. Emparelhe-o com uma classe de sombra para desenhar a sombra.
- Esta cor não afeta o [soltar sombras](/pt-br/utilities/shadows/drop-shadow/). Suas classes de cor separadas estão sendo retiradas na mesma data.

## Veja também

- [Sombra da caixa](/pt-br/utilities/shadows/element-shadow/)
- [Superfície e sombras](/pt-br/guide/colour/elevation/)
