---
title: "Cor do cursor de inserção"
description: "Escolha a cor do cursor de inserção de texto em campos de entrada e áreas de texto."
---

# Cor do cursor de inserção

As classes `caret-*` definem `caret-color`, a cor do cursor que pisca no ponto de inserção de texto. Use-as para combinar o cursor com a cor de destaque do campo ou identificar um campo com erro.

## Exemplo

Clique em um campo para ver o cursor de inserção piscar na cor definida. O `caret-transparent` o esconde.

:::example {id="utilities/forms/caret-color" label="Cor do cursor de inserção"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Como usar

O cursor de inserção normalmente corresponde à borda do foco ou à cor do estado do campo:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

Por padrão, o cursor de inserção usa a cor do texto do campo. Defina o `caret-current` para solicitar essa cor explicitamente, por exemplo dentro de um bloco com uma cor do cursor de inserção personalizado.

## Limitações

- Esta família não tem prefixos de ponto de quebra ou estado. O cursor de inserção aparece apenas no campo focado, por isso não precisa de prefixos `focus:`.
- O `caret-transparent` oculta o ponto de inserção. Use-o apenas quando outro indicador mostrar a posição, como em um campo com um cursor de inserção personalizado.

## Veja também

- [Cor de destaque](/pt-br/utilities/forms/accent-color/)
- [Cor do texto de exemplo](/pt-br/utilities/forms/placeholder-color/)
- [Campos de entrada](/pt-br/components/forms/inputs/)
