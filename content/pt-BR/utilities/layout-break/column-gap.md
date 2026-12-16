---
title: "Espaço entre colunas"
description: "Define a distância entre colunas usando a escala de espaçamento."
---

# Espaço entre colunas

As classes `col-gap-*` definem o `column-gap` para um valor da escala de espaçamento (`--sf-space-*`). Use-as para espaçar colunas em um bloco multicolon ([`layout-col-*`](/pt-br/utilities/layout-break/column/)) ou em um contêiner de grelha ou flexão.

## Exemplo

### Escala

Cada exemplo mostra três colunas com uma lacuna diferente. A linha traçada entre as colunas é para ilustração. O rótulo acima de cada exemplo mostra a classe de lacuna.

:::example {id="utilities/layout-break/column-gap" label="Escala de lacunas de colunas"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:col-gap-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir de lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir de lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir de lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir de lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir de lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir de lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir de lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir de lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir de lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir de lg: var(--sf-e0)` |

Em CSS, escape da barra no nome: `var(--sf-space-1\/4)`.

## Como usar

### Texto multicolon

```html
<div class="layout-col-2 col-gap-4">
  <!-- parágrafos -->
</div>
```

### Grid e flex

O `col-gap-*` altera apenas a distância entre as colunas. Use o `row-gap-*` ou o `gap-*` compartilhado para as linhas espaciais. Na mesma condição, o `col-gap-*` sobrepõe a porção de coluna do `gap-*`. Por exemplo, o `gap-8 col-gap-2` espaços linhas pelo passo `8` e as colunas pelo passo `2`.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- itens da grade -->
</div>
```

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- parágrafos -->
</div>
```

## Limitações

- Estes utilitários não desenham uma linha entre colunas.
- Esta família não tem prefixos de estado.

## Veja também

- [Colunas](/pt-br/utilities/layout-break/column/)
- [Colunas de modelos de grade](/pt-br/utilities/grid/grid-template-columns/)
