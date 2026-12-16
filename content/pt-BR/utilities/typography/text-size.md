---
title: "Tamanho do texto"
description: "Configura o tamanho da fonte e a altura da linha juntos usando a escala de texto."
---

# Tamanho do texto

As classes `text-*` estabelecem o tamanho da fonte e a altura da linha juntos em uma escala de `text-1/4` para `text-12`. O `text-1` corresponde ao texto corporal normal.

## Exemplo

### Escala de texto

A etiqueta à esquerda mostra a classe.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Rubrica

Par `heading` com `text-1` até `text-12` para usar a altura da linha de direcção mais apertada para esse passo.

:::example {id="utilities/typography/text-size-heading" label="text-6 e text-6 em um título"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem` (a partir de `lg`: `var(--sf-b0)`) |
| `--sf-text--height-1/4` | `0.75rem` (a partir de `lg`: `var(--sf-b2)`) |
| `--sf-text--size-1/3` | `0.75rem` (a partir de `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (a partir de `lg`: `var(--sf-b6)`) |
| `--sf-text--size-1/2` | `0.75rem` (a partir de `lg`: `0.875rem`) |
| `--sf-text--height-1/2` | `1rem` (a partir de `lg`: `1.25rem`) |
| `--sf-text--size-1` | `var(--sf-b4)` (a partir de `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-c0)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (a partir de `lg`: `var(--sf-c6)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d3)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d5)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-d8)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d4)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d6)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (a partir de `lg`: `var(--sf-e2)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (a partir de `lg`: `var(--sf-d8)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (a partir de `lg`: `var(--sf-e3)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (a partir de `lg`: `var(--sf-e5)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-b8)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-d9)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (a partir de `lg`: `var(--sf-e2)`) |

Escapar da barra em CSS: `var(--sf-text--size-1\/4)`.

## Como usar

Passos da escala de texto:

| Classe | Usar o caso |
|:---|:---|
| `text-1/4` … `text-1/2` | etiquetas, contadores e notas de rodapé pequenas |
| `text-1` | texto corporal |
| `text-2` … `text-4` | texto e subtítulos grandes |
| `text-5` … `text-8` | Títulos |
| `text-9` … `text-12` | grandes títulos e números nas frentes das lojas |

Defina o tamanho da fonte, a altura da linha e o peso juntos para os títulos:

```html
<h2 class="text-6 heading weight-bold">Título da seção</h2>
<p class="text-1">Texto de um parágrafo comum.</p>
<span class="text-1/2 color-on-surface-variant">Legenda</span>
```

Para alterar a escala em todo o projeto, sobrepasse `--sf-text--size-*` e `--sf-text--height-*` no tema.

## Limitações

- O `text-*` não tem prefixos de largura da tela. Não existe classe `md:text-6`.
- `text-1/3` e `text-1/2` têm tamanhos de fonte idênticos e alturas de linha.
- `text-*` e `line-*` configuram o `line-height` na mesma camada de cascata. Quando combinado, a regra posterior ganha.

## Veja também

- [Tamanho de títulos](/pt-br/utilities/typography/title-size/)
- [Altura da linha](/pt-br/utilities/typography/line-height/)
- [Tipografia](/pt-br/guide/size-and-type/typography/)
- [Escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva)
