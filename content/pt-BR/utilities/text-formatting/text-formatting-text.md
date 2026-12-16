---
title: "Formatação de texto"
description: "Exiba o texto em maiúsculas, minúsculas ou com a inicial de cada palavra em maiúscula."
---

# Formatação de texto

Estas classes mudam o caso mostrado enquanto preservam o texto no marcador. Use-os para etiquetas, botões e títulos de seção que chamam por maiúsculas.

## Exemplo

A etiqueta acima de cada exemplo mostra a sua classe.

:::example {id="utilities/text-formatting/text-formatting-text" label="maiúsculas, minúsculas, maiúsculas, casuística, normalcasuística"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Escreva o texto no seu caso habitual no marcador e aplique maiúsculas com uma classe. Isto preserva o texto para copiar e leitor de tela. O `normalcase` cancela uma transformação aplicada por uma classe ou herdada de um pai.

```html
<p class="uppercase tracking-wide text-1/2">Seção</p>
<h2 class="uppercase">Título <span class="normalcase">iOS</span></h2>
```

As letras em maiúsculas parecem mais densas. Use o `tracking-wide` para adicionar espaçamento de letras a etiquetas curtas.

## Limitações

- `capitalize` é a primeira letra de cada palavra, incluindo preposições, e deixa as outras letras como escritas.
- Defina o `lang` no documento ou bloqueio para que o navegador possa aplicar regras de caso específicas para a língua.
- Os longos trechos de texto em maiúsculas são mais difíceis de ler. Reserve maiúsculas para etiquetas e títulos curtos.

## Veja também

- [Espaçamento entre letras](/pt-br/utilities/typography/letter-spacing/)
- [Versaletes](/pt-br/utilities/typography/font-variant/)
