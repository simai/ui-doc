---
title: "Altura da linha"
description: "Definir a altura da linha usando um multiplicador de tamanho de fonte ou um valor de escala."
---

# Altura da linha

As classes `line-*` definem a altura da linha. Os valores nomeados como `line-tight` e `line-relaxed` multiplicam o tamanho da fonte. Os valores numéricos de `line-1` a `line-12` selecionam um passo na escala de texto. Use espaçamento mais apertado em títulos e mais espaço em longos parágrafos.

## Exemplo

### Multiplicador

Escalas de altura da linha com tamanho da fonte. O fundo mostra a altura da linha.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Escala

Um passo em escala define uma altura de linha independente do tamanho da fonte do elemento.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Largura da tela

Redimensione a janela. Em `md` e mais ampla, as linhas se afastam mais.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Exemplo: `sm:line-1/4`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem` (a partir de `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (a partir de `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1/2` | `1rem` (a partir de `lg`: `1.25rem`) |
| `--sf-text--height-1` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d3)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d5)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-d8)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (a partir de `lg`: `var(--sf-e2)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (a partir de `lg`: `var(--sf-e3)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (a partir de `lg`: `var(--sf-e5)`) |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

Escapar da barra em CSS: `var(--sf-text--height-1\/4)`.

## Como usar

| Classe | Multiplicador | Usar o caso |
|:---|:---|:---|
| `line-none` | 1 | linhas únicas, incluindo ícones, números e botões |
| `line-tight` | 1,25 | grandes títulos |
| `line-snug` | 1,375 | subtítulos |
| `line-normal` | 1,5 | texto corporal |
| `line-relaxed` | 1,625 | longos parágrafos |
| `line-loose` | 2 | Texto e legendas espaçadas com espaço extra |

A classe de tamanho `text-*` define a altura da linha junto com o tamanho da fonte. Um passo `line-*` com o mesmo número dá a mesma altura da linha que `text-*`.

```html
<h1 class="text-10 line-tight">Título em várias linhas</h1>
<p class="line-relaxed measure">Parágrafo longo de artigo…</p>
```

## Limitações

- `text-*` e `line-*` configuram o `line-height` na mesma camada de cascata. Com igual especificidade, a regra posterior ganha. Para títulos bem espaçados, use o `title-*` ou o `text-* heading`.
- Alguns passos de escala coincidem. `line-1/3` e `line-1/2` compartilham uma altura de linha, e `line-2` e `line-3` compartilham outra.

## Veja também

- [Tamanho do texto](/pt-br/utilities/typography/text-size/)
- [Tamanho de títulos](/pt-br/utilities/typography/title-size/)
- [Tipografia](/pt-br/guide/size-and-type/typography/)
