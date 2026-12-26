---
title: "Cor do texto"
description: "Defina a cor do texto com uma cor semântica adaptável aos temas claro e escuro."
---

# Cor do texto

As classes `color-*` definem cores de texto através de papéis temáticos. Use o `color-on-surface` para texto em uma superfície, acento e papéis de status como `color-primary` e `color-error` para ênfase, e a cor correspondente para texto em um preenchimento. Os papéis adaptam-se a temas claros e escuros. Para tons individuais fora dos papéis, use o [paleta estática](/pt-br/guide/colour/palettes/#paleta-estática).

## Exemplo

### Texto em uma superfície

Compare três níveis de texto em uma superfície normal, texto em uma superfície inversa e duas cores fixas. Mude o tema do site para ver as cores das funções mudarem enquanto as cores `-fixed` permanecem as mesmas.

:::example {id="utilities/text-formatting/text-color" label="Papéis de texto em uma superfície"}
:::

### Acentuação e status

Papéis de acento e status em uma superfície regular.

:::example {id="utilities/text-formatting/text-color-accent" label="Papéis de acentuação e status"}
:::

### Texto em preenchimento

O papel `color-on-*` fornece uma cor de texto legível na sua preenchimento `bg-*` correspondente.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* sobre um preenchimento"}
:::

### Texto e ícones em um contêiner

Em um fundo `bg-*-container`, use o `color-on-*-container` para texto e o `color-on-*-container-graphic` para ícones.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container and -graphic"}
:::

### Estados

Um prefixo aplica a cor apenas nesse estado. Passe o primeiro exemplo, concentre o segundo com a Aba ou um clique, em seguida, pressione e mantenha segurado o terceiro.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: e active:"}
:::

### Valores especiais

`color-inherit` e `color-current` pegam a cor pai quando o elemento tem uma cor própria, como um botão faz. `color-transparent` torna o texto invisível.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `color-{value}` | `color: var(--sf-{value})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}` | `color: var(--sf-on-{value})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{value}` | `color: var(--sf-on-surface-{value})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{value}-container` | `color: var(--sf-on-{value}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}-container-graphic` | `color: var(--sf-on-{value}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

Outras classes listadas no digite do `utility-c17-legacy-palette-classes` são deprecadas e permanecem disponíveis até 2027-01-01. Em novo marcador, use o papel mais próximo em tom, como `color-on-surface`. Veja [Atualizar um projeto](/pt-br/guide/connection/updating/).

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela não estão disponíveis. Os prefixos de estado são `active:`, `focus:`, e `hover:`, como em `active:color-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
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
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | definido pelo tema |
| `--sf-on-hue` | definido pelo tema |
| `--sf-on-hue-container` | definido pelo tema |
| `--sf-on-hue-container-graphic` | definido pelo tema |

## Como usar

### Texto em uma superfície

O texto normal de um corpo em uma superfície tem três níveis:

| Classe | Finalidade |
|:---|:---|
| `color-on-surface` | texto corporal |
| `color-on-surface-variant` | texto de suporte, tais como explicações, legendas e metadados |
| `color-on-surface-inverse` | texto em uma superfície inversa (`bg-surface-inverse`) |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">Título e texto principal</h2>
  <p class="color-on-surface-variant">Descrição complementar ou metadados</p>
</article>
```

`color-on-surface-fixed` e `color-on-surface-inverse-fixed` permanecem os mesmos quando o tema mudar. Use-os em um fundo que também permaneça o mesmo, como uma foto.

### Acentuação e cores de status

`color-primary`, `color-secondary` e `color-tertiary` aplicam papéis de acento. `color-success`, `color-warning` e `color-error` aplicam papéis de status. `color-on-surface-disabled` cores texto em um elemento desabilitado. Use o `color-info` para mensagens de informação.

Emparelha o papel de texto com o seu fundo. Use o `color-on-primary` no `bg-primary` e o `color-on-primary-container` no `bg-primary-container`. Isto também funciona quando um elemento filho carrega o `color-on-primary`. Em um preenchimento `bg-<role>`, ele toma a cor de primeiro plano para esse preenchimento. Inline `code` em um distintivo colorido deriva automaticamente o seu texto e as cores de fundo do distintivo. Use a variante `-graphic` para ícones e gráficos em um contêiner e a variante lisa para texto.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">erro</i>
  <span class="color-on-error-container">Não foi possível salvar</span>
</div>
```

### Estados

`hover:`, `focus:` e `active:` alteram a cor ao passar o ponteiro, foco e pressionar. O `focus:` aplica-se sempre que o elemento tem foco, incluindo após um clique.

```html
<a class="color-on-surface hover:color-primary" href="/en/">Documentação</a>
```

## Limitações

- O `color-secondary` é um papel de acento. Use o `color-on-surface-variant` para suportar o texto.
- O `--sf-surface-disabled` é uma cor de preenchimento quase transparente para um elemento desabilitado. O texto usando-o é ilegível. A cor do texto desativado é o `color-on-surface-disabled`.
- Não há classe incorporada para o `--sf-on-surface-muted`. É mais subjugada do que o `--sf-on-surface-variant`. Para usar este nível, defina uma classe de projeto e verifique o seu contraste em ambos os temas:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- Esta família não tem prefixos de largura da tela. A cor do texto permanece a mesma em toda a largura.
- Aparelha cor com texto ou um ícone para transmitir erros e sucesso.

## Veja também

- [Papéis de cor](/pt-br/guide/colour/colour-roles/)
- [Cores e temas](/pt-br/guide/colour/palettes/)
- [Cor de fundo](/pt-br/utilities/background/background-color/)
