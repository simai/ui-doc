---
title: "Alinhamento de um item da grade no eixo em linha"
description: "Alinhar um item de grade horizontalmente dentro da sua célula."
---

# Alinhamento de um item da grade no eixo em linha

O `self-main-*` classes definidas `justify-self`, que posiciona um item de grade horizontalmente dentro da sua célula independentemente do contêiner [`items-main-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-items/) configuração. Use-os para alinhar um item de forma diferente dos seus vizinhos.

## Exemplo

### Valores

A grade tem uma coluna. O item é tão largo quanto o seu texto. O rótulo acima de cada exemplo mostra a classe do item.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:self-main-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `self-main-auto` segue a configuração de alinhamento do container. Este é o padrão. Use-o para sobrepor o `self-main-*` em uma largura da janela diferente.
- `self-main-start`, `self-main-center` e `self-main-end` colocam o item no início, no centro ou no fim da sua célula e preservam a sua largura.
- O `self-main-stretch` estende o item para preencher a largura da célula.

### Botão no final de um formulário

```html
<form class="grid gap-2">
  <label>Nome <input type="text"></label>
  <button class="self-main-end" type="submit">Enviar</button>
</form>
```

## Limitações

- A classe aplica-se apenas às grades. Os contêineres flexíveis ignoram o `justify-self`. Use uma margem `m-inline-start-auto` para empurrar um único item flex para o final de uma linha.
- O início de uma célula segue a direção de escrita. Com o `dir="rtl"`, o `self-main-start` alinha os itens na borda direita.

## Veja também

- [Alinhamento dos itens da grade no eixo em linha](/pt-br/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alinhamento de um item no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-self/)
- [Alinhamento de um item nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-self/)
