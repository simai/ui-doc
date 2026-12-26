---
title: "Cor do texto de exemplo"
description: "Defina a cor do texto de exemplo em um campo vazio, inclusive ao receber foco ou quando o ponteiro estiver sobre ele."
---

# Cor do texto de exemplo

As classes `placeholder-*` definem a cor do texto `::placeholder` que aparece em um campo vazio. Use-os para manter os textos de exemplo legíveis em um fundo personalizado ou para refletir o status do campo.

## Exemplo

### Papéis de cor

A legenda abaixo de cada campo mostra a sua classe de textos de exemplo. Um campo com `bg-primary` usa o papel `placeholder-on-primary` correspondente.

:::example {id="utilities/forms/placeholder-color" label="Cores do texto de exemplo por papel"}
:::

### Hover e foco

Um prefixo de estado limita a cor para esse estado. Passe o primeiro campo. Clique no segundo campo para esconder o seu marcador de lugar.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* e focus:placeholder-*"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `placeholder-{value}` | `.placeholder-{value}::-webkit-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-moz-placeholder { color: var(--sf-{value}) }; .placeholder-{value}:-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::placeholder { color: var(--sf-{value}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}` | `.placeholder-on-{value}::-webkit-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-moz-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}:-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::placeholder { color: var(--sf-on-{value}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{value}` | `.placeholder-on-surface-{value}::-webkit-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-moz-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}:-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::placeholder { color: var(--sf-on-surface-{value}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{value}-container` | `.placeholder-on-{value}-container::-webkit-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-moz-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container:-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::placeholder { color: var(--sf-on-{value}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}-container-graphic` | `.placeholder-on-{value}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-moz-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::placeholder { color: var(--sf-on-{value}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): nenhuma variante da janela. Variantes de estado: `focus:`, `hover:`. Por exemplo: `focus:placeholder-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Como usar

O texto do texto de exemplo é conteúdo secundário. Use o `placeholder-on-surface-variant` em uma superfície padrão. Escolha a função correspondente do `placeholder-on-*` para um campo ou contêiner cheio, como o `placeholder-on-primary` no `bg-primary` ou o `placeholder-on-error-container` no `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Nome completo">
```

O `focus:placeholder-transparent` oculta o marcador de localização quando o campo recebe foco. Para definir a opacidade separadamente, consulte o [Opacidade do texto de exemplo](/pt-br/utilities/forms/placeholder-opacity/).

## Limitações

- Um marcador desaparece à medida que o usuário digita, e os leitores de tela podem pulá-lo. Dê ao campo uma etiqueta com `label` ou `aria-label`.
- O texto do marcador de luz em um campo de luz pode cair abaixo de uma razão de contraste de 4.5:1. Verifique ambos os temas.
- Esta família não tem prefixos de ponto de quebra.

## Veja também

- [Opacidade do texto de exemplo](/pt-br/utilities/forms/placeholder-opacity/)
- [Cor do texto](/pt-br/utilities/text-formatting/text-color/)
- [Campos de entrada](/pt-br/components/forms/inputs/)
