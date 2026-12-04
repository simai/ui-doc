---
title: "Alinhamento do conteúdo no eixo transversal"
description: "Distribua as linhas de um contêiner flex ou de uma grade quando houver espaço disponível no eixo transversal."
---

# Alinhamento do conteúdo no eixo transversal

As classes `content-cross-*` definem o `align-content`, que posiciona linhas em um contêiner flex de quebra de linha ou linhas em uma grade, e distribui espaço adicional quando o contêiner é mais alto do que o seu conteúdo. Use-as para blocos de altura fixa com itens de quebra de linha.

## Exemplo

### Valores

Este contêiner flex de altura fixa usa `flex-wrap`. Cinco itens enrolam em duas linhas. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:content-cross-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- Linhas de grupo `content-cross-start`, `content-cross-center` e `content-cross-end` no início, no centro ou no fim.
- `content-cross-between`, `content-cross-around` e `content-cross-evenly` distribuem espaço entre linhas da mesma forma que [`justify-between`, `justify-around` e `justify-evenly`](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/).
- O `content-cross-stretch` estira linhas para compartilhar a altura disponível. Este é o contêiner flex padrão.

### Tags em um bloco de altura fixa

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Rótulo</span>
  <span>Rótulo</span>
  <span>Rótulo</span>
</div>
```

## Limitações

- Em um contêiner flex, a classe requer [`flex-wrap`](/pt-br/utilities/flex/flex-wrap/) ou `flex-wrap-reverse`.
- O alinhamento requer altura extra. Sem uma altura especificada, o contêiner se encaixa nas suas linhas sem espaço livre para distribuir.
- As classes `content-cross-*` movem linhas inteiras. Use as classes [`items-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-items/) para alinhar itens dentro de uma linha.

## Veja também

- [Alinhamento dos itens no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-items/)
- [Alinhamento do conteúdo nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-content/)
- [Quebra de linha no flexbox](/pt-br/utilities/flex/flex-wrap/)
