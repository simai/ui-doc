---
title: "Bordas e espaçamento da tabela"
description: "Una as bordas de células vizinhas ou mantenha-as separadas e defina o espaço entre elas."
---

# Bordas e espaçamento da tabela

Use o `border-collapse` ou o `border-separate` para escolher se as células adjacentes compartilham uma borda. Use o `border-spacing-*` para definir a lacuna na escala de espaçamento. Escolha as fronteiras compartilhadas para uma grade contínua ou fronteiras separadas para as células individualmente delineadas com lacunas.

## Exemplo

### Bordas colapsadas e separadas

Cada célula tem uma borda. Com o `border-collapse`, as fronteiras adjacentes se fundem em uma linha. Com o `border-separate`, cada célula mantém a sua própria borda.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse e border-separate"}
:::

### Escala espaçada

Cada tabela mostra um passo na escala de espaçamento. Sua classe aparece abaixo dela.

:::example {id="utilities/tables/table-border-spacing-scale" label="Escala de border-spacing"}
:::

### Espaço em um eixo

O `border-spacing-x-*` separa colunas e o `border-spacing-y-*` separa linhas.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x e border-spacing-y"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{value}` | `border-spacing: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{value}` | `border-spacing: var(--sf-space-{value}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{value}` | `border-spacing: 0 var(--sf-space-{value})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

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

Escapar da barra em CSS como em `var(--sf-space-1\/4)`.

## Como usar

O espaçamento de células requer bordas separadas. Combinar `border-spacing-*` com `border-separate`:

```html
<table class="border-separate border-spacing-2">…</table>
```

Quando uma página contém uma tabela com a classe descrita em [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/), todos os elementos `table` nessa página recebem `border-collapse: collapse`. Use o `border-separate` para mudar uma tabela para bordas separadas.

O espaçamento de células segue a mesma escala que o espaçamento interno e as margens. Os passos aumentam em telas mais amplas:

| Classe | Abaixo do `lg` | Em `lg` e acima |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

Estes valores assumem `1rem = 16px`.

## Limitações

- O `border-spacing-x-*` define o espaçamento horizontal e restabelece o espaçamento vertical para zero. O `border-spacing-y-*` faz o contrário. Se você aplicar o `border-spacing-x-4 border-spacing-y-2`, apenas uma classe produz efeito. Para definir diferentes lacunas em cada eixo, escreva uma declaração do `border-spacing`.
- Abaixo do `lg`, cada um destes pares produz o mesmo espaçamento: `1/3` e `1/2`, `2` e `3`, e `5` e `6`.
- Estas classes aplicam-se a tabelas e elementos com `display: table` ou `inline-table`.
- Estas famílias de utilitários não têm prefixos de ponto de quebra ou estado.

## Veja também

- [Bordas da tabela](/pt-br/utilities/tables/table-border/)
- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
- [Layout da tabela](/pt-br/utilities/tables/table-layout/)
