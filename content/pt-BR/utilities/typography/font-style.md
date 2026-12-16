---
title: "Estilo da fonte"
description: "Aplique itálico ao texto ou remova o itálico de um elemento como em."
---

# Estilo da fonte

O `italic` italiza texto. O `italic-none` restaura o texto reto. Use estas classes quando os italicos são puramente visuais.

## Exemplo

O `italic-none` remove as itálicas que o navegador aplica ao `em`.

:::example {id="utilities/typography/font-style" label="italic and italic-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Use o `<em>` para ênfase semântica. Os navegadores a exibirão em cursiva, e a tecnologia de assistência poderá reconhecer a ênfase. Use classes para estilo visual:

```html
<p class="italic color-on-surface-variant">Legenda da ilustração</p>
<em class="italic-none weight-bold">Ênfase em negrito em vez de itálico</em>
```

## Limitações

- Se a fonte não tiver um rosto itálico, o navegador sintetiza um inclinando o rosto direito.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Peso da fonte](/pt-br/utilities/typography/font-weight/)
- [Família de fontes](/pt-br/utilities/typography/font-family/)
