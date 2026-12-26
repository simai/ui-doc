---
title: "Cor do traçado"
description: "Defina as cores dos traços do SVG usando papéis de borda do tema."
---

# Cor do traçado

As classes `stroke-*` definem o `stroke`, a cor de contorno das formas SVG, usando papéis de borda do tema. Use-os para ícones de linha, diagramas e gráficos.

## Exemplo

### Papéis

:::example {id="utilities/svg/svg-stroke-color" label="Cores de arrasto"}
:::

### No pairamento

Passe sobre o círculo para mudar o seu traço para a cor `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:stroke-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Como usar

### Escolha um papel

| Classe | Papel |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | Fronteira sutil: `--sf-outline-variant` |
| `stroke-outline` | Fronteira prominente: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | Borda de papel acentuado, como `--sf-primary-outline` |
| `stroke-error`, `stroke-warning`, `stroke-success` | Borda de status do papel |
| `stroke-current` | Cor do texto |
| `stroke-transparent` | Nenhum traço visível |

As cores do curso usam papéis de borda (`--sf-outline-*`). Por exemplo, o `stroke-primary` corresponde à borda de um campo de sotaque, que pode diferir do `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitações

- Esta família não tem prefixos de visualização.

## Veja também

- [Largura do traçado](/pt-br/utilities/svg/svg-stroke-width/)
- [Cor de preenchimento](/pt-br/utilities/svg/svg-fill-color/)
- [Cor da borda](/pt-br/utilities/border/border-color/)
