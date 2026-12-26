---
title: "Alinhamento de um item nos dois eixos"
description: "Alinhar um item de grade horizontal e verticalmente dentro da sua célula com uma classe."
---

# Alinhamento de um item nos dois eixos

O `self-*` classes definidas `place-self`, atribuindo um único valor para `align-self` e `justify-self` para posicionar um item de grade independentemente do contêiner [`items-*`](/pt-br/utilities/grid-and-flexbox-utilities/place-items/) configuração. Use-os para colocar um item em um canto ou no centro da sua célula.

## Exemplo

### Valores

A grade tem uma única célula de altura fixa. A etiqueta acima de cada exemplo mostra a classe de itens.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:self-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `self-auto` segue a configuração de alinhamento do container. Este é o padrão. Use-o para sobrepor o `self-*` em uma largura da janela diferente.
- `self-start`, `self-center` e `self-end` colocam o item no início, no centro ou no fim de ambos os eixos e preservam o seu tamanho.
- O `self-stretch` estende o item para preencher a sua célula.

### Marcar no canto de uma carta

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Foto">
  <span class="row-start-1 col-start-1 self-start">Novo</span>
</div>
```

## Limitações

- Num contêiner flex, só a parte `align-self` produz efeito. A classe alinha o item ao longo do eixo transversal como [`self-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-self/).
- Aplicar a classe ao item em si.

## Veja também

- [Alinhamento dos itens nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-items/)
- [Alinhamento de um item no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-self/)
- [Alinhamento de um item da grade no eixo em linha](/pt-br/utilities/grid-and-flexbox-utilities/justify-self/)
