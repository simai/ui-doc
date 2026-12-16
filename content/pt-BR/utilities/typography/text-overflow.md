---
title: "Transbordamento de texto"
description: "Recorte o texto que não cabe em uma linha ou indique o corte com reticências."
---

# Transbordamento de texto

Estas classes controlam como uma linha termina quando o seu texto transborda. Use o `truncate` para mostrar reticências para nomes, endereços e nomes de arquivos de uma única linha.

## Exemplo

O `truncate` aplica todas as três configurações ao mesmo tempo. O `t-ellipsis` e o `t-clip` requerem tanto o `overflow-hidden` como o `wrap-none` para evitar a quebra de linha.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

O `truncate` evita embalagens, esconde sobrecarga e adiciona reticências:

```html
<p class="truncate">Nome muito longo do arquivo de relatório.xlsx</p>
```

`t-ellipsis` e `t-clip` definem apenas `text-overflow`. Use-os quando outras classes ou estilos de componentes já controlam o transbordo e a quebra de linha.

Um item flex normalmente não pode diminuir abaixo do tamanho do conteúdo, o que impede a truncação. Dê-lhe o `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">descrição</span>
  <span class="truncate min-w-0">Nome muito longo do arquivo de relatório.xlsx</span>
</div>
```

## Limitações

- A reticências aparece apenas no final de uma única linha. Use o `line-clamp-*` para várias linhas.
- O texto oculto permanece no marcador. Se os leitores necessitarem do valor completo, mostre-o em uma dica de ferramentas ou em uma página separada.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Limite de linhas](/pt-br/utilities/typography/line-clamp/)
- [Espaços em branco](/pt-br/utilities/typography/white-space/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
