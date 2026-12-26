---
title: "Fim da coluna na grade"
description: "Defina a linha de grade onde um item termina."
---

# Fim da coluna na grade

As classes `col-end-*` definem o `grid-column-end`, a linha de grade onde um item termina. Use-as com o [`col-start-*`](/pt-br/utilities/grid/grid-column-start/) quando for mais fácil especificar linhas de início e fim do que uma largura.

## Exemplo

### Número de linha

A grade tem seis colunas, numeradas na linha superior. A linha `7` marca a extremidade direita da sexta coluna, assim o `col-start-1 col-end-7` abrange toda a linha.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:col-end-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `col-end-1` até `col-end-13` especifica a linha onde o item termina. Sem `col-start-*`, o item ocupa a coluna imediatamente antes dessa linha.
- O `col-end-auto` permite que a grade escolha a linha final. Use-a para sobrepor o `col-end-*` em uma largura da janela diferente.

### Iniciar e terminar

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Da segunda à quinta coluna</div>
</div>
```

## Limitações

- Um número de linha além do modelo adiciona colunas à direita.
- Os números de linhas seguem a direção de escrita. Com o `dir="rtl"`, a última linha é a borda esquerda da grade.

## Veja também

- [Início da coluna na grade](/pt-br/utilities/grid/grid-column-start/)
- [Extensão em colunas da grade](/pt-br/utilities/grid/grid-column/)
- [Fim da linha na grade](/pt-br/utilities/grid/grid-row-end/)
