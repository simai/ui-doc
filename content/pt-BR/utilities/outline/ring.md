---
title: "Anel de seleção"
description: "Desenhe um anel em torno de um elemento com uma sombra e defina sua largura e cor sem alterar o tamanho do elemento."
---

# Anel de seleção

As classes `ring-{n}` desenham um anel sólido em torno de um elemento usando o `box-shadow`. As classes `ring-{color}` definem a sua cor. O anel não ocupa espaço e deixa os seus vizinhos no lugar. Use-o para marcar um plano, cartão ou relógio de cores selecionado.

O Framework desenhar o foco de teclado de forma consistente entre os elementos. Deixe isto para o Framework em vez de desenhar o foco com as classes de anel (ver [Foco](/pt-br/guide/size-and-type/focus/)).

## Exemplo

### Largura

Cada amostra lista a sua classe de largura por baixo. A classe `ring-primary` define a cor.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Cor

Cada amostra lista a sua classe de cores abaixo. A classe `ring-2` define a largura.

:::example {id="utilities/outline/ring-color" label="Cores do anel"}
:::

### Estados

Um anel sem prefixo marca um elemento selecionado. Use o `hover:` para mostrar o anel somente sob o ponteiro. Passe sobre a segunda carta.

:::example {id="utilities/outline/ring-states" label="Selection and hover:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `ring-{value}` | `--sf-ring-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{value}` | `--sf-ring-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-{value}-container` | `--sf-ring-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{value}-container-strong` | `--sf-ring-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{value}` | `--sf-ring-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{value}` | `--sf-ring-offset-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{value}-container` | `--sf-ring-offset-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}-container-strong` | `--sf-ring-offset-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `-- sf- ring- width: var(-- sf-line-- border); -- sf- ring- shadow:
        var(-- sf-ring- inset, ) 0 0 0
        calc(var(-- sf-ring-width) + var(-- sf-ring-offset-width, 0px))
        mistura de cores(
            em srgb,
            transparente,
            var(-- sf-ring-color, var(-- sf-focus--color, var(-- sf-focus)))
            calc(var(-- sf- ring--alpha, var(-- sf- ring-- alfa, 1)) * 100%)
        ),
        0 0 0 var(-- sf-ring-offset-width, 0px)
        var(-- sf- ring- offset- cor, transparente); caixa- sombra: var(-- sf- ring- shadow), var(-- sf- place- shadow, 0 0 transparente)`
| `ring-2` | `-- sf- ring- width: var(-- sf-line-- indicator); -- sf- ring- shadow:
        var(-- sf-ring- inset, ) 0 0 0
        calc(var(-- sf-ring-width) + var(-- sf-ring-offset-width, 0px))
        mistura de cores(
            em srgb,
            transparente,
            var(-- sf-ring-color, var(-- sf-focus--color, var(-- sf-focus)))
            calc(var(-- sf- ring--alpha, var(-- sf- ring-- alfa, 1)) * 100%)
        ),
        0 0 0 var(-- sf-ring-offset-width, 0px)
        var(-- sf- ring- offset- cor, transparente); caixa- sombra: var(-- sf- ring- shadow), var(-- sf- place- shadow, 0 0 transparente)`
| `ring-0` | `-- sf- ring- width: var(-- sf- 0); -- sf- ring- shadow:
        var(-- sf-ring- inset, ) 0 0 0
        calc(var(-- sf-ring-width) + var(-- sf-ring-offset-width, 0px))
        mistura de cores(
            em srgb,
            transparente,
            var(-- sf-ring-color, var(-- sf-focus--color, var(-- sf-focus)))
            calc(var(-- sf- ring--alpha, var(-- sf- ring-- alfa, 1)) * 100%)
        ),
        0 0 0 var(-- sf-ring-offset-width, 0px)
        var(-- sf- ring- offset- cor, transparente); caixa- sombra: var(-- sf- ring- shadow), var(-- sf- place- shadow, 0 0 transparente)`

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `focus-visible:`, `focus:`, `hover:`. Exemplo: `focus-visible:ring-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | Definido pelo tema |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | Definido pelo tema |
| `--sf-ring--alfa` | Definido pelo tema |
| `--sf-place-shadow` | Definido pelo tema |

## Como usar

### Construir um anel

| Tarefa | Classes |
| :--- | :--- |
| Largura | `ring-1` até `ring-4` desenhar um anel de 1-4px. `ring-0` remove-o |
| Cor | `ring-primary`, `ring-error`, `ring-outline` e outros papéis |
| Anel dentro do elemento | [`ring-inset`](/pt-br/utilities/outline/ring-inset/) |
| Opacidade | [`ring-opacity-*`](/pt-br/utilities/outline/ring-opacity/) |

Defina a largura e a cor juntos. Sem uma classe de cores, não aparece anel.

```html
<div class="ring-2 ring-primary radius-surface">Plano selecionado</div>
```

### Quando o anel aparecer

| Prefixo | Quando ele se aplicar |
| :--- | :--- |
| `hover:` | Quando o ponteiro passa sobre o elemento |
| `focus-visible:`, `focus:` | No foco. O Framework desenha o seu próprio indicador de foco, por isso evite adicionar um anel sobre ele |

### Combinando um anel e sombra

Um anel usa o `box-shadow`. Uma classe de anel e uma classe [sombra de elemento](/pt-br/utilities/shadows/element-shadow/) no mesmo elemento se superpõem uns aos outros. A declaração CSS mais tarde ganha. Para um cartão com uma sombra e um anel de seleção, adicione um envoltório ou destaque-o com uma classe [`outline-*`](/pt-br/utilities/outline/outline-color/).

## Limitações

- Sem uma classe de cores, a variável cor do anel central está vazia. A cor do texto não serve como um retalho, por isso o anel é invisível.
- Nesta versão, o `ring-offset-{n}` adiciona a largura de deslocamento ao anel sem criar um gap. A cor do `ring-offset-{color}` está debaixo do anel e está escondida. O `ring-offset-0` remove todo o anel. Para uma abertura visível, use um contorno com o [`outline-offset-*`](/pt-br/utilities/outline/outline-offset/).
- Esta família não tem prefixos da janela- width.

## Veja também

- [Anel interno](/pt-br/utilities/outline/ring-inset/)
- [Opacidade do anel](/pt-br/utilities/outline/ring-opacity/)
- [Cor do contorno](/pt-br/utilities/outline/outline-color/)
- [Foco](/pt-br/guide/size-and-type/focus/)
