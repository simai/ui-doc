---
title: "Alinhamento do texto"
description: "Alinha o texto ao início, centro ou fim de uma linha, ou justifica-o."
---

# Alinhamento do texto

Estas classes alinham linhas de texto dentro de um bloco. `text-start` e `text-end` seguem a direção de escrita. Em um documento da direita para a esquerda, a linha começa à direita. Use estas classes para o alinhamento da direção- consciente.

## Exemplo

### Valores

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Direção de escrita

Compare a mesma classe em blocos de esquerda para direita e direita para esquerda.

:::example {id="utilities/typography/text-align-direction" label="text-start e text-end com dir=ltr e dir=rtl"}
:::

### Largura da tela

Redimensione a viewport. Em `md` e mais largo, o texto alinha-se ao início da linha.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Exemplo: `sm:text-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

A alinhamento afeta o conteúdo em linha dentro do bloco, incluindo texto, links, ícones e blocos em linha. Para posicionar o próprio bloco, use a disposição flex ou margens.

```html
<td class="text-end num-tabular">1,204.50</td>
<p class="text-center md:text-start">Legenda abaixo do cartão</p>
```

Números de alinhamento final nas tabelas e use `num-tabular` para que os dígitos se alinham por valor de lugar.

## Limitações

- O `text-justify` estende os espaços entre palavras. Isto pode deixar lacunas visíveis em colunas estreitas e quando as palavras não podem quebrar (`hyphens`).
- É difícil ler passagens longas de texto centrado. Reserve o `text-center` para títulos e etiquetas curtas.

## Veja também

- [Direção de escrita](/pt-br/guide/size-and-type/directions/)
- [Variantes numéricas](/pt-br/utilities/typography/font-variant-numeric/)
