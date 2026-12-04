---
title: "Cálculo do tamanho da caixa"
description: "Escolha se a largura e a altura do elemento incluem a borda e o espaçamento interno."
---

# Cálculo do tamanho da caixa

As classes `box-border` e `box-content` definem `box-sizing`. A borda e o espaçamento interno podem estar incluídos nas dimensões especificadas ou ser somados a elas. Use essas classes para dimensionar com precisão a área de conteúdo ou restaurar o cálculo padrão do Framework.

## Exemplo

Ambas as amostras têm a mesma largura, altura, espaçamento interno e borda. O contorno traçado marca o tamanho especificado. O rótulo acima de cada amostra identifica a sua classe.

:::example {id="utilities/layout/box-sizing" label="box-border e box-content"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Tamanho padrão

Os estilos base Framework definem o `box-sizing: border-box` em todos os elementos e seus pseudoelementos `::before` e `::after`. A largura e altura especificadas já incluem o espaçamento interno e borda. Use o `box-border` para restaurar este comportamento após uma anulação em cascata, por exemplo dentro de um widget de terceiros.

### Tamanho da área de conteúdo

Com o `box-content`, a largura e altura aplicam-se apenas ao conteúdo. O espaçamento interno e as bordas aumentam as dimensões externas para além do tamanho especificado. Use-o quando o conteúdo em si, como uma tela ou imagem emoldurada, necessita de dimensões exatas.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  O conteúdo ocupa exatamente w-f2 × h-e6
</div>
```

## Limitações

- Esta família não tem prefixos da janela ou estado. A classe aplica-se a cada largura da janela.
- Aplicar `box-content` e `w-full` ao mesmo elemento torna-o mais amplo do que o pai pela largura da borda e do espaçamento interno.

## Veja também

- [Largura](/pt-br/utilities/sizes/width/)
- [Altura](/pt-br/utilities/sizes/height/)
- [Espaçamento interno](/pt-br/utilities/indents/padding/)
