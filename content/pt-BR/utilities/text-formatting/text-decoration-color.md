---
title: "Cor da decoração do texto"
description: "Defina a cor de sublinhados e de outras linhas de decoração do texto com as cores semânticas do tema."
---

# Cor da decoração do texto

As classes `decoration-*` definem a cor da linha independentemente da cor do texto. Use-as para realçar a linha com um papel de acento ou status, mantendo a cor do texto normal.

## Exemplo

### Papéis

Acentuação e status dos papéis no texto sublinhado.

:::example {id="utilities/text-formatting/text-decoration-color" label="Papéis de acentuação e status"}
:::

### Valores especiais

O `decoration-current` usa a cor de texto para a linha. O `decoration-transparent` oculta a linha sem alterar o layout.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### Estados

Um prefixo muda a cor da linha apenas nesse estado. Passe o primeiro link, concentre o segundo com a Aba, em seguida, pressione e mantenha segura a terceira.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: e active:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela não estão disponíveis. Os prefixos de estado são `active:`, `focus:`, e `hover:`, como em `active:decoration-inherit`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Como usar

Aplicar a classe de cores a uma linha existente, como um link sublinhado ou um elemento com o `underline`. Estes papéis vêm do grupo `outline` para linhas e gráficos.

```html
<a class="underline decoration-primary hover:decoration-current" href="/en/">Documentação</a>
<span class="underline decoration-wavy decoration-error">erro de digitação</span>
```

Pair `decoration-transparent` com `hover:decoration-*` para revelar a linha somente no painel de pair.

## Limitações

- O `decoration-inherit` usa a cor do texto. A variável `--sf-inherit` com o valor `inherit` não passa a cor da linha pai para a propriedade.
- O `decoration-current` lê o `--sf-currentColor`, que o tema não declara. A linha ainda usa a cor do texto, o padrão da propriedade.
- Use texto ou um ícone ao lado da cor da linha para indicar um erro.

## Veja também

- [Linhas de decoração do texto](/pt-br/utilities/text-formatting/text-decoration/)
- [Cor do texto](/pt-br/utilities/text-formatting/text-color/)
- [Papéis de cor](/pt-br/guide/colour/colour-roles/)
