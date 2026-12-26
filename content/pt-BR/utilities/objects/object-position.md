---
title: "Posição do objeto"
description: "Seleciona a parte visível de uma imagem ou vídeo quando as suas dimensões diferem da caixa do elemento."
---

# Posição do objeto

As classes `object-*` definem o `object-position`, o ponto onde uma imagem ou vídeo se alinha dentro da sua caixa. Combine-as com o `object-cover` ou o `object-none` para manter a parte desejada do quadro visível ao recortar.

## Exemplo

### Pontos de anclagem

A mesma imagem aparece no tamanho original (`object-none`) em caixas idênticas. A classe de posição seleciona a parte visível. A etiqueta acima de cada exemplo mostra a classe de posição.

:::example {id="utilities/objects/object-position" label="Nove pontos de ancoragem"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:object-bottom`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

A posição padrão é o centro da caixa, equivalente a `object-center`. A posição torna-se aparente quando a imagem excede a caixa ao longo de pelo menos um eixo. Com `object-cover`, ele seleciona qual a borda para recortar. Com `object-none`, ele seleciona a porção visível.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Retrato">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Mapa">
```

Um prefixo de ponto de quebra muda a posição a partir dessa largura para cima, como em `object-center md:object-top`.

## Limitações

- `inline-start` e `inline-end` são lados lógicos. Correspondem às bordas esquerda e direita no texto esquerdo-a- direito e interruptores com `dir="rtl"`. O `object-inline-start` alinha a imagem ao início da linha.
- Estas classes aplicam-se a elementos substituídos como `<img>` e `<video>`. Com `object-fill`, a posição não tem efeito porque a imagem preenche toda a caixa.
- Esta família não tem prefixos de estado.

## Veja também

- [Ajuste do objeto](/pt-br/utilities/objects/object-fit/)
