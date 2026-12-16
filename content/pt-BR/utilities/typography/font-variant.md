---
title: "Versaletes"
description: "Mostra letras minúsculas como maiúsculas pequenas."
---

# Versaletes

O `small-caps` mostra letras minúsculas como maiúsculas sobre a altura de uma letra minúscula. Use-o para abreviaturas no texto, legendas ou títulos executados na tipografia de livro. O `small-caps-none` remove tampas pequenas.

## Exemplo

O `small-caps-none` restaura letras minúsculas regulares dentro do texto definido em tampas pequenas.

:::example {id="utilities/typography/font-variant" label="small-caps e small-caps-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

```html
<p>O documento foi aprovado pelo <span class="small-caps">mj</span> e pelo Ministério da Fazenda.</p>
```

Se a fonte não tiver tampas pequenas, o navegador escama letras maiúsculas. Estes podem parecer mais finos do que o texto circundante.

## Limitações

- O `small-caps-none` também desativa o kerning (`font-feature-settings: "kern" off`). Os pares de cartas não recebem ajustes de espaçamento.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Formatação de texto](/pt-br/utilities/text-formatting/text-formatting-text/)
- [Variantes numéricas](/pt-br/utilities/typography/font-variant-numeric/)
