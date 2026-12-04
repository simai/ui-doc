---
title: "Cor do contorno"
description: "Escolha a cor do contorno com um token do tema, inclusive nos estados de foco, acionamento e passagem do ponteiro."
---

# Cor do contorno

As classes `outline-{color}` configuram o `outline-color`. O contorno desenhar fora da borda sem ocupar espaço de layout. Emparelhe uma cor do contorno com a largura e as classes de estilo para destacar um elemento sem mudar os seus vizinhos.

## Exemplo

### Papéis

Cada amostra lista a sua classe de cores abaixo. As classes `outline outline-2` habilitam o contorno e `outline-offset-2` move-o para longe da borda.

:::example {id="utilities/outline/outline-color" label="Resumo dos papéis de cor"}
:::

### Estados

Um prefixo aplica a cor apenas no estado correspondente. Passe sobre o primeiro botão, pressione Aba para focar o segundo e pressione e mantenha segurado o terceiro.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: e active:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `active:`, `focus-visible:`, `focus:`, `hover:`. Exemplo: `active:outline-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Como usar

| Usar o caso | Classe |
| :--- | :--- |
| Esboço sutil | `outline-outline-variant` |
| Contorno neutro proeminente | `outline-outline` |
| Destaque ou seleção | `outline-primary` |
| Estado | `outline-error`, `outline-warning`, `outline-success` |
| Cor do texto | `outline-current` |
| Contorno invisível | `outline-transparent` |

Um estilo padrão de contorno do elemento é `none`. A classe central `outline` permite um contorno sólido 1px `outline-variant`. Use uma classe de cores para sobrepor a sua cor e uma classe [largura](/pt-br/utilities/outline/outline-width/) para alterar a sua largura.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Cartão selecionado</div>
```

### Foco

O núcleo desenhar o foco do teclado (`:focus-visible`) com um contorno baseado nos símbolos `--sf-focus--*`. Use o `focus-visible:outline-*` para alterar esta cor em um elemento. Mude os símbolos para um ajuste em todo o projeto.

## Limitações

- O `focus:` também responde aos cliques do mouse. Use o `focus-visible:` para o foco do teclado.
- Esta família não tem prefixos da janela- width.
- Nos navegadores modernos, o contorno segue os cantos arredondados do elemento. Nos navegadores mais antigos, ele permanece retangular.

## Veja também

- [Largura do contorno](/pt-br/utilities/outline/outline-width/)
- [Estilo do contorno](/pt-br/utilities/outline/outline-style/)
- [Afastamento do contorno](/pt-br/utilities/outline/outline-offset/)
- [Foco](/pt-br/guide/size-and-type/focus/)
