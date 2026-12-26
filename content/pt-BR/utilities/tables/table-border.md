---
title: "Bordas da tabela"
description: "Desenhe uma borda em torno de cada célula e em torno da tabela."
---

# Bordas da tabela

O `table-border` adiciona linhas verticais entre colunas e uma borda ao redor da tabela. As linhas recebem bordas superiores e inferiores. As células recebem bordas esquerda e direita. Use-a em tabelas de dados densas onde os leitores precisam distinguir as colunas adjacentes.

## Exemplo

A tabela à esquerda usa o `table`, com linhas horizontais abaixo de cada linha. A tabela à direita adiciona o `table-border`, dando a cada célula um borda.

:::example {id="utilities/tables/table-border" label="table and table table-border"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Como usar

Aplicar a classe a um elemento `table` ao lado do `table`, que define a cor da borda e o espaçamento interno de células:

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

As linhas usam o `--sf-table-border-color` da classe `table`. O seu papel de cor padrão é o `outline-variant`. Para alterar as linhas em uma única tabela, definir o seguinte:

## Limitações

- O contorno da tabela combina bordas de linha e de célula. O contorno completo aparece apenas quando as bordas colapsam, o padrão para as tabelas em uma página que usa a classe `table`. Com o `border-separate`, os navegadores não desenhar bordas de linha.
- A classe aplica-se às elementos filhos diretas da tabela (`thead`, `tbody` e `tfoot`) e às suas linhas. O `caption` não tem fronteira.
- Não há prefixos de ponto de quebra ou estado.

## Veja também

- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
- [Bordas e espaçamento da tabela](/pt-br/utilities/tables/table-border-spacing/)
