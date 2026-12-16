---
title: "Sombra da caixa"
description: "Escolha a sombra apropriada ao nível de elevação do elemento, da superfície plana à janela modal."
---

# Sombra da caixa

As classes `shadow-{level}` aplicam uma sombra para um dos quatro níveis: plano na página, levantado, superposto ou modal. Use-os quando você precisar apenas de uma sombra. Se um elemento se situa acima da página, adicione o seu fundo de superfície também, por exemplo `bg-surface-popup shadow-overlay` (ver [Superfícies](/pt-br/guide/colour/surfaces/)).

## Exemplo

### Quatro papéis de superfície

Cada amostra lista a sua classe de sombra abaixo. Mude o tema do site: no tema escuro a sombra é mais curta e a cor da superfície indica elevação.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Histórico

Com o `hover:`, a sombra muda no paira. Mova o ponteiro sobre a carta para vê-la subir.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `hover:`. Exemplo: `hover:shadow-flat`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-ring-shadow` | Definido pelo tema |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Como usar

| Classe | Nível | Usar |
| :--- | :--- | :--- |
| `shadow-flat` | Plano | Remover a sombra e definir a borda com uma linha `--sf-outline-variant` |
| `shadow-raised` | Criado | Cartão ligado no painel, cabeçalho no rolagem, manipulação ou banner |
| `shadow-overlay` | Superposição | Menu, menu suspenso, popover, dica de ferramentas ou notificação |
| `shadow-modal` | Modal | Diálogo ou gaveta acima de um scrim |

Cada classe desenham uma sombra usando duas cores temáticas: `--sf-shadow-key-color` para a sombra de tecla curta e `--sf-shadow-ambient-color` para a sombra ambiente ampla. Desvio e desfoque usam passos na escala de tamanho. Para valores e colocação de componentes, consulte o [Superfície e sombras](/pt-br/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Limitações

- No tema escuro, apenas a sombra de teclas curta permanece. Para painéis elevados, par `bg-surface-popup shadow-overlay`: a superfície mais clara indica elevação no tema escuro.
- A sombra e o [anel](/pt-br/utilities/outline/ring/) configuram ambos o `box-shadow`. No mesmo elemento, a declaração CSS posterior ganha.
- Esta família não tem prefixos da janela- width.

## Veja também

- [Cor de fundo](/pt-br/utilities/background/background-color/)
- [Sombra projetada](/pt-br/utilities/shadows/drop-shadow/)
- [Superfície e sombras](/pt-br/guide/colour/elevation/)
