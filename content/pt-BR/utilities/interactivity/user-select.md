---
title: "Seleção de texto"
description: "Desativar a seleção de texto, selecionar um bloco inteiro com um clique ou restaurar a seleção normal."
---

# Seleção de texto

As classes `select-*` definem o `user-select`, que controla se e como os usuários podem selecionar texto. Use-os para evitar a seleção acidental nos botões e elementos arrastáveis ou para permitir aos usuários selecionar um fragmento de código ou número com um clique.

## Exemplo

Tente selecionar o texto com o mouse em cada bloco. Clique no bloco `select-all` para selecionar todo o seu conteúdo. O terceiro bloco desativa a seleção, exceto no número de ordem marcado com o `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Seleção |
| :--- | :--- |
| `select-none` | Desabilitado |
| `select-text` | Activado, incluindo dentro de um bloco `select-none` |
| `select-all` | Um clique seleciona o conteúdo inteiro do elemento |
| `select-contain` | Uma seleção iniciada dentro do elemento permanece dentro do elemento |
| `select-auto` | Determinado pelo navegador e pelo elemento pai |

Um comando que os usuários podem copiar:

```html
<code class="select-all">npm install simai-framework</code>
```

Uma carta clicável com um número selecionável:

```html
<div class="select-none cursor-pointer">
  Pedido <span class="select-text">4815-1623</span>
</div>
```

## Limitações

- O `select-none` não pode evitar a cópia. O texto ainda está na fonte da página. Mantenha o texto de leitura ordinário selecionável.
- O suporte do navegador para `select-contain` varia.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Cursor](/pt-br/utilities/interactivity/cursor/)
