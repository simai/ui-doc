---
title: "Cor da borda"
description: "Definir uma cor de borda do elemento com um papel semântico do tema que se adapta a temas claros e escuros."
---

# Cor da borda

As classes `border-{color}` definem o `border-color` usando papéis de cores temáticas. Use o `border-outline-variant` para bordas sutis de divisão, o `border-outline` para bordas de entrada e papéis de acento ou status para seleção, erros e sucesso.

## Exemplo

### Papéis

Cada amostra mostra um papel de cor borda, com a classe abaixo. O `border-4` define a largura.

:::example {id="utilities/border/border-color" label="Papéis de cores da borda"}
:::

### Cores sutis e de superfície

`-container` e `-transparent-overlay` produzem bordas pálidas nas suas cores de papel respectivas. As cores da superfície correspondem ao fundo da página e parecem recortes contra uma área cheia.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay e cores de superfície"}
:::

### Estados

Um prefixo aplica a cor apenas no estado correspondente. Passe sobre a entrada, e clique nele dentro. Pressione e mantenha pressionado o botão.

:::example {id="utilities/border/border-color-states" label="hover:, focus: e active:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `border-{value}` | `border-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{value}` | `border-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `border-{value}-container` | `border-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{value}-container-strong` | `border-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{value}` | `border-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

As outras classes listadas no item de mudamento `utility-c17-legacy-palette-classes` são depreciadas e funcionam até 2027-01-01. Para novo marcador, escolha o papel mais próximo em tom, como `border-on-surface` ([Como atualizar um projeto](/pt-br/guide/connection/updating/)).

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `active:`, `focus:`, `hover:`. Exemplo: `active:border-transparent`.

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
| `--sf-hue-outline` | Definido pelo tema |

## Como usar

### Escolhendo um utilitário

| Usar o caso | Classe |
| :--- | :--- |
| Borda ou divisor de cartas sutilmente | `border-outline-variant` |
| Borda de entrada ou contorno proeminente | `border-outline` |
| Elemento ou foco selecionado | `border-primary` |
| Erro, aviso, sucesso ou informação | `border-error`, `border-warning`, `border-success`, `border-info` |
| Borda correspondente ao texto | `border-current` |
| Retalho em torno de um avatar em um fundo cheio | `border-surface-area`, `border-surface-page` |
| Fronteira invisível que reserva espaço | `border-transparent` |

As classes de cores precisam de um borda com uma largura. Defina-o com uma classe [largura da borda](/pt-br/utilities/border/border-width/). A classe `border` do núcleo adiciona um borda `outline-variant`. Uma classe de cores sobrepõe a sua cor.

```html
<div class="border border-primary radius-surface p-3">Plano selecionado</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### Uma borda que preserva o layout

Para uma borda que aparece apenas em um estado particular, dê ao elemento uma borda transparente primeiro para manter o seu tamanho estável.

```html
<button class="border-2 border-transparent hover:border-primary">Planejamento</button>
```

## Limitações

- Esta família suporta os prefixos de estado `hover:`, `focus:` e `active:`. Não tem prefixos de largura da janela.
- A tecnologia de assistência não pode inferir o status de uma cor de borda. Associar um campo inválido ao texto da sua mensagem de erro.

## Veja também

- [Largura da borda](/pt-br/utilities/border/border-width/)
- [Estilo da borda](/pt-br/utilities/border/border-style/)
- [Raio dos cantos](/pt-br/utilities/border/border-radius/)
- [Fronteiras](/pt-br/guide/size-and-type/borders-and-radii/#bordas)
