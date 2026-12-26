---
title: "Alinhamento de um item no eixo transversal"
description: "Substitua o alinhamento no eixo transversal para um único item flex ou da grade."
---

# Alinhamento de um item no eixo transversal

O `self-cross-*` classes definidas `align-self`, que posiciona um item ao longo do eixo cruzado independentemente do contêiner [`items-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-items/) configuração. Use-os para posicionar um item de forma diferente, como um botão na parte inferior de uma carta ou um ícone em uma esquina superior.

## Exemplo

### Valores

O contêiner usa o `items-cross-stretch`. Os itens externos alongam-se até a altura completa, enquanto o item médio usa a sua própria classe de alinhamento.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:self-cross-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `self-cross-auto` segue a configuração de alinhamento do container. Este é o padrão. Use-o para sobrepor o `self-cross-*` em uma largura da janela diferente.
- `self-cross-start`, `self-cross-center` e `self-cross-end` colocam o item no início, no centro ou no fim e preservam a sua altura.
- O `self-cross-stretch` estende o item para preencher a altura da linha.
- O `self-cross-baseline` alinha o texto do item .

### Botão que mantém o seu tamanho

```html
<div class="flex gap-2">
  <p>Descrição longa que ocupa várias linhas.</p>
  <button class="self-cross-start" type="button">Saiba mais</button>
</div>
```

## Limitações

- A classe aplica-se a um filho direto de um contêiner flex ou de uma grade.
- Com o [`flex-col`](/pt-br/utilities/flex/flex-direction/), o eixo transversal é horizontal e a classe alinha o item através da largura.

## Veja também

- [Alinhamento dos itens no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-items/)
- [Alinhamento de um item da grade no eixo em linha](/pt-br/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alinhamento de um item nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-self/)
