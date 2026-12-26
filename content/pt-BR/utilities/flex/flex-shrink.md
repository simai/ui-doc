---
title: "Redução dos itens flex"
description: "Controle se um item flex pode encolher quando o espaço estiver apertado."
---

# Redução dos itens flex

As classes `shrink` e `shrink-none` definem o `flex-shrink`, que determina se um item pode diminuir abaixo do tamanho base quando os itens não se encaixam. Use o `shrink-none` para ícones, avatares, botões e outros itens que precisam manter o seu tamanho.

## Exemplo

### encolher e encolher- ninguém

Os três itens têm cada um uma largura de `w-f0` e, em conjunto, excedem a largura do contêiner. Com `shrink`, todos os três encolhem igualmente. Um item com `shrink-none` mantém a sua largura, deixando seus vizinhos encolherem.

:::example {id="utilities/flex/flex-shrink" label="shrink and shrink-none"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:shrink`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `shrink` permite que o item se encolhe. Este é o padrão para os itens flex. Use a classe para restaurar o encolhemento em uma largura da janela diferente.
- O `shrink-none` impede que o item se encolhesse abaixo do tamanho base.

### Icone ao lado do texto longo

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">Nome de usuário longo que ocupa mais de uma linha</span>
</div>
```

## Limitações

- Por padrão, um item flex não pode diminuir abaixo da largura da sua palavra ou imagem mais longa. Adicione o `min-w-0` para deixá-lo diminuir abaixo da largura do conteúdo. Em `flex-col`, use o `min-h-0`.
- A classe aplica-se apenas aos filhos diretos de um contêiner flex.

## Veja também

- [Expansão dos itens flex](/pt-br/utilities/flex/flex-grow/)
- [Forma abreviada de flex](/pt-br/utilities/flex/flexibility/)
- [Tamanho base do item flex](/pt-br/utilities/flex/flex-basis/)
