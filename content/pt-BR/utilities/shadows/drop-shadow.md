---
title: "Sombra projetada"
description: "Projete uma sombra que acompanhe o contorno visível de um ícone, de uma imagem transparente ou do texto."
---

# Sombra projetada

As classes `drop-shadow-{level}` aplicam uma sombra de elevação usando o filtro `drop-shadow()`. A sombra segue a forma visível do elemento. Use-a para ícones, SVGs e imagens com transparência. Para blocos, use um [sombra de elemento](/pt-br/utilities/shadows/element-shadow/).

## Exemplo

### Quatro papéis de superfície

Cada amostra lista a sua classe de sombra por baixo.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Soltar sombras e sombras de caixa

O `shadow-overlay` lança uma sombra retangular. O `drop-shadow-overlay` segue a forma.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay e drop-shadow-overlay"}
:::

### Histórico

Com o `hover:`, a sombra muda no paira. Mova o ponteiro sobre a estrela.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `hover:`. Exemplo: `hover:drop-shadow-flat`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Como usar

Estas classes usam os mesmos níveis que [sombras de elementos](/pt-br/utilities/shadows/element-shadow/). A classe `drop-shadow-flat` remove a sombra. Use `drop-shadow-raised`, `drop-shadow-overlay` e `drop-shadow-modal` para elementos elevados, sobreposições e modais. Cada camada de sombra usa um `drop-shadow()` separado com uma das duas cores temáticas, `--sf-shadow-key-color` e `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Fones de ouvido">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Limitações

- A classe remove o `box-shadow` do elemento, de modo que uma sombra de solta e uma sombra de elemento não podem ser combinadas no mesmo elemento.
- A classe define o `filter`, superando outros filtros no mesmo elemento.
- Esta família não tem prefixos da janela- width.

## Veja também

- [Sombra da caixa](/pt-br/utilities/shadows/element-shadow/)
- [Superfície e sombras](/pt-br/guide/colour/elevation/)
