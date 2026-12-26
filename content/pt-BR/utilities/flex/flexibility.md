---
title: "Forma abreviada de flex"
description: "Controle o crescimento, a redução e o tamanho inicial com uma classe."
---

# Forma abreviada de flex

As classes `flex-*` definem o atalho `flex`, que controla um crescimento flexível, redução e tamanho da base juntos. Use-os no lugar das classes separadas `grow`, `shrink` e `basis-*` para combinações comuns.

## Exemplo

### Crescimento

Cada um dos três itens tem um comprimento de texto diferente e usa a mesma classe. Com o `flex-1`, os itens têm larguras iguais. Com o `flex-auto`, o item com texto mais longo permanece mais largo. Com o `flex-initial`, os itens mantêm os seus tamanhos e deixam espaço livre.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto e flex-initial"}
:::

### Redução

Os itens juntos são mais largos do que o contêiner. Um item com `flex-none` ou `flex-content` mantém a largura do seu texto. Um item com `flex-initial` encolhe e o seu envoltório de texto.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content e flex-initial in a narrow container"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:flex-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

| Classe | Cresce | Reduções | Tamanho inicial |
| :--- | :--- | :--- | :--- |
| `flex-1` | Sim | Sim | Zero, portanto os itens compartilham espaço de forma igual |
| `flex-auto` | Sim | Sim | Tamanho próprio |
| `flex-content` | Sim | Não | Tamanho próprio |
| `flex-initial` | Não | Sim | Tamanho próprio |
| `flex-none` | Não | Não | Tamanho próprio |

O `flex-initial` restaura o padrão para um item flex. Use-o para reiniciar o item em uma largura da janela diferente.

### Colunas de largura igual

```html
<div class="flex gap-2">
  <div class="flex-1">Coluna</div>
  <div class="flex-1">Coluna com texto longo</div>
  <div class="flex-1">Coluna</div>
</div>
```

### Barra lateral e conteúdo principal

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Painel de largura fixa</aside>
  <main class="flex-1 min-w-0">Área principal</main>
</div>
```

## Limitações

- Estas classes aplicam-se apenas aos filhos diretos de um contêiner flex.
- O `flex-1` não pode encolher um item abaixo da largura da sua palavra ou imagem mais longa. Adicione o `min-w-0` para permitir isso.
- Nesta página, o `flex` é um valor de propriedade em um item. A classe `flex` que cria um contêiner flex está documentada sob o [Modo de exibição](/pt-br/utilities/layout/display/).

## Veja também

- [Expansão dos itens flex](/pt-br/utilities/flex/flex-grow/)
- [Redução dos itens flex](/pt-br/utilities/flex/flex-shrink/)
- [Tamanho base do item flex](/pt-br/utilities/flex/flex-basis/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
