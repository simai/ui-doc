---
title: "Texto padrão"
description: "Veja como Core estiliza o texto sem classes, define o espaçamento entre parágrafos e títulos e associa cada papel de texto a um tamanho de fonte e uma altura de linha."
---

# Texto padrão

Core estiliza o texto antes mesmo de você adicionar classes. O elemento `body` obtém das variáveis a família da fonte, o tamanho e a altura de linha. Parágrafos e listas têm margem inferior, e cada título de `h1` a `h6` tem um papel próprio. Para mudar o texto do projeto inteiro, substitua as variáveis usadas por esses elementos.

## Quando usar

Consulte esta página para entender a aparência do texto sem classes ou alterar a fonte, o peso dos títulos e o espaçamento entre parágrafos em todo o site. Para escolher um papel de acordo com a finalidade, veja [Tipografia](/pt-br/guide/size-and-type/typography/).

## Variáveis de texto

O elemento `body` lê seis variáveis: estilo, tamanho, altura de linha, peso, família da fonte e espaçamento entre letras. Os descendentes herdam esses valores, a menos que definam valores próprios.

| Variável | Padrão | Controles |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Tamanho da fonte do corpo do texto |
| `--sf-text--height` | `var(--sf-text--height-1)` | Altura de linha do corpo do texto |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Família de fontes corpo |
| `--sf-text--weight` | `400` | Peso da fonte do corpo do texto |
| `--sf-text--style` | `inherit` | Estilo de fonte, como normal ou itálico |
| `--sf-text--tracking` | `inherit` | Espaço de cartas |
| `--sf-heading--family` | A mesma pilha de fontes que o texto do corpo | Família de fontes de cabeçalho |
| `--sf-heading--weight` | `700` | Peso da fonte de cabeça |
| `--sf-display--family` | A mesma pilha de fontes que o texto do corpo | Mostrar a família de fontes |
| `--sf-display--weight` | `300` | Exibir o peso da fonte |

As famílias de fonte dos títulos comuns e dos títulos de destaque têm valores independentes. Ao mudar a fonte do projeto, defina as três variáveis de família.

O tamanho da fonte e a altura de linha são responsivos. Os valores de `--sf-text--size-1` e `--sf-text--height-1` variam com a largura da área de visualização. Assim, o texto sem classes aumenta nas telas largas sem marcação condicional.

## Espaçamento do texto

Variáveis de espaçamento separam parágrafos, listas, tabelas, citações e títulos. Veja os valores de cada nível em [Espaçamento](/pt-br/guide/size-and-type/spacing/).

| Elementos | Margem superior | Margem inferior |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

Tanto `--sf-text--space-bottom` quanto `--sf-heading--space-bottom` usam `--sf-content--space-text`. A margem superior dos títulos, `--sf-heading--space-top`, usa `--sf-content--space-section`. Assim, antes de um título de seção há mais espaço que entre parágrafos.

## Papéis de texto

Cada papel define o tamanho da fonte e a altura de linha em conjunto. Os elementos de `h1` a `h6` recebem seus papéis automaticamente. Aplique os demais papéis por meio de classes.

| Classe ou tag | Tamanho da fonte | Altura de linha |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

As classes completas `.sf-…` também definem a família e o peso da fonte. Os títulos comuns e os de destaque usam suas respectivas variáveis. O texto corrido e os rótulos usam a família de fonte do corpo e o peso `400`. As classes de texto corrido também aplicam a margem inferior do parágrafo. As classes abreviadas `.text-*` e `.label-*` definem apenas o tamanho da fonte e a altura de linha, preservando a família e o peso herdados.

Core também fornece classes abreviadas para os títulos de destaque: de `.display1` a `.display6` e de `.d1` a `.d6` equivalem a `.sf-display-1` a `.sf-display-6`.

As variáveis de papel tomam seus valores da escala compartilhada:

| Papel | Tamanho da fonte | Altura de linha |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([Escala de títulos](/pt-br/guide/size-and-type/typography/#escala-de-títulos)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

Os papéis não possuem variantes com prefixos de largura ou de estado. As variáveis da escala já se adaptam à tela: títulos, títulos de destaque e texto corrido crescem nas telas largas, enquanto os rótulos mantêm o tamanho.

## Exemplo

Compare os papéis de texto e texto não classificados na mesma tela:

:::example {id="guide/fundamentals/default-text" label="Texto sem classes e papéis de texto"}
:::

Para alterar a fonte e o peso dos títulos em todo o projeto, defina estas variáveis em `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Aplicar um papel de cabeçalho a um elemento que não é um cabeçalho:

```html
<p class="sf-h-4">Subtítulo do cartão</p>
<span class="text-1/4">Atualizado ontem</span>
```
