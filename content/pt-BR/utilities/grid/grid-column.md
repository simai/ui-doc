---
title: "Extensão em colunas da grade"
description: "Defina o número de colunas que um item da grade abrange."
---

# Extensão em colunas da grade

As classes `col-span-*` definem o `grid-column`, o número de colunas de grade que um item abrange. Use-as para estender uma carta, campo de formulário ou região de página em várias colunas.

## Exemplo

### Número de colunas

A grade tem seis colunas. Cada item mostra a sua classe.

:::example {id="utilities/grid/grid-column" label="col-span-2 até col-span-full e col-auto"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. Cada item abrange toda a linha em telas estreitas e duas das seis colunas desde `md` para cima.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:col-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `col-span-1` até `col-span-12` especificar quantas colunas o item se estende a partir da posição que a grade lhe atribui.
- O `col-span-full` abrange a primeira até a última coluna do modelo.
- O `col-auto` redefiniu a escala para uma coluna.

Use [`col-start-*`](/pt-br/utilities/grid/grid-column-start/) e [`col-end-*`](/pt-br/utilities/grid/grid-column-end/) para definir as linhas de início e fim do item.

### Campo de forma de largura completa

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>Nome <input type="text"></label>
  <label>Sobrenome <input type="text"></label>
  <label class="md:col-span-full">Comentário <textarea></textarea></label>
</form>
```

## Limitações

- Um valor `col-span-*` maior do que o número de colunas de modelo adiciona colunas à direita e torna a grade mais ampla do que pretendida.
- O `col-span-full` abrange apenas as colunas do modelo [`grid-col-*`](/pt-br/utilities/grid/grid-template-columns/). Numa grade sem modelo, o item ocupa uma coluna.

## Veja também

- [Modelo de colunas da grade](/pt-br/utilities/grid/grid-template-columns/)
- [Início da coluna na grade](/pt-br/utilities/grid/grid-column-start/)
- [Fim da coluna na grade](/pt-br/utilities/grid/grid-column-end/)
- [Extensão em linhas da grade](/pt-br/utilities/grid/grid-row/)
