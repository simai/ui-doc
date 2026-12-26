---
title: "Visibilidade na impressão"
description: "Mude a visibilidade de um elemento na impressão enquanto mantém a sua aparência na tela."
---

# Visibilidade na impressão

Na impressão, `print-hidden` remove o elemento e seu espaço do layout. Use `print-invisible` para ocultá-lo preservando o espaço e `print-visible` para manter um descendente visível.

## Exemplo

### Esconder um elemento e preservar o seu espaço

Na tela, todos os elementos estão visíveis. Abra a prévia de impressão com `Ctrl`+`P` ou `Cmd`+`P`. O item 2 usa `print-invisible`: ele desaparece, mas o espaço fica reservado. No segundo exemplo, a moldura fica invisível e apenas o descendente com `print-visible` aparece.

:::example {id="utilities/print/display-visibility" label="print-invisible e print-visible"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `print-visible` | `na impressão: visibility: visible` | — |
| `print-hidden` | `na impressão: display: none` | — |
| `print-invisible` | `na impressão: visibility: hidden` | — |
| `print-only` | `na tela: display: none` | — |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Ocultar um elemento na impressão

A classe `print-hidden` oculta o elemento e todos os descendentes na impressão, sem reservar espaço. Já `print-visible-none` é outro nome de `print-invisible` e preserva o espaço.

```html
<header>
  <nav class="print-hidden">Menu do site</nav>
</header>
```

### Mostrar um descendente de um bloco oculto

Use `print-invisible` no elemento pai e `print-visible` no descendente que deve aparecer no papel. Isso funciona porque ambos alteram `visibility`. Um descendente de `print-hidden` não aparece, pois o pai usa `display: none`.

```html
<aside class="print-invisible">
  <p>Nota na tela</p>
  <p class="print-visible">Detalhes para impressão</p>
</aside>
```

## Limitações

- Um elemento oculto por `print-invisible` mantém seu espaço. A classe `print-block` oculta o elemento na tela e o exibe como bloco na impressão. Consulte [Exibição na impressão](/pt-br/utilities/print/display-print/).
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Exibição na impressão](/pt-br/utilities/print/display-print/)
- [Visibilidade](/pt-br/utilities/layout/visibility/)
