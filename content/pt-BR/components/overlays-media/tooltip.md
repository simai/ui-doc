---
title: "Dica de contexto"
description: "Exibe uma breve explicação quando o elemento recebe foco ou o ponteiro passa sobre ele."
profile: reference
---

# Dica de contexto

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

A dica apresenta uma explicação breve quando o ponteiro passa sobre um elemento ou quando ele recebe foco pelo teclado. Mantenha instruções essenciais à ação visíveis fora da dica: na tela sensível ao toque, ela só aparece após um toque prolongado.

## Exemplo

Passe o ponteiro sobre o botão ou use Tab para dar foco a ele. A dica permanece visível enquanto o ponteiro estiver sobre ela. Escape fecha a dica sem mover o foco.

:::example {id="components/tooltip/overview" label="Dica junto ao botão"}
:::

## Marcação

Dentro de `sf-tooltip-anchor` ficam o elemento que aciona a dica e a superfície `sf-tooltip`. Na superfície, `sf-tooltip-content` contém `sf-tooltip-wrap` com `sf-tooltip-text` e `sf-tooltip-supporting-text`. A seta `sf-tooltip-tail` vem em seguida.

- Use um elemento nativo que receba foco, como botão, link ou campo. Em um componente inteligente, por exemplo `<sf-button-icon>`, a descrição fica associada ao elemento externo, não ao botão interno. Para a dica, use o botão baseado na classe `sf-icon-button`. O atributo `data-tooltip` do acionador contém o `id` da superfície. Se `data-tooltip` estiver vazio, a superfície é localizada no mesmo contêiner.
- A superfície recebe as classes de aparência, tamanho e posição da seta. `hidden` a mantém oculta até a primeira exibição.
- `sf-tooltip-text` contém o texto principal, e `sf-tooltip-supporting-text`, a explicação complementar. Para um atalho, coloque `<kbd class="sf-kbd--group sf-tooltip-shortcut">` depois do texto dentro de `sf-tooltip-text`, com um `<kbd>` por tecla. A seta `sf-tooltip-tail` fica oculta para leitores de tela.
- O botão inteligente [`<sf-button-icon>`](/pt-br/smart/actions/icon-buttons/) já exibe seu nome. Não é necessário criar uma dica para repetir o nome do botão de ícone.
- Sem contêiner nem acionador, a superfície não é ocultada ou posicionada automaticamente. Essa forma atende componentes que controlam a visibilidade da própria dica, como o [controle deslizante de intervalo](/pt-br/components/forms/range-slider/).

## Variantes

### Aparência

`sf-tooltip--dark`, `sf-tooltip--light` • [Referência das classes](#classes)

`sf-tooltip--dark` usa uma superfície escura de alto contraste, visível sobre diferentes fundos. `sf-tooltip--light` usa uma superfície clara e elevada, sem borda. Nos dois casos, a superfície e a seta compartilham a sombra flutuante. `.sf-tooltip` sem classe de aparência usa a variante escura.

:::example {id="components/tooltip/appearances" label="Variantes de aparência da dica"}
:::

A dica tem um tamanho único: fonte de 12 px, altura de linha de 16 px e espaçamento interno de 4 × 8 px. Ela mantém esse tamanho junto a botões, campos e ícones de qualquer dimensão. As classes antigas `sf-tooltip--size-*` não têm efeito visual e podem permanecer na marcação.

### Posição da seta

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [Referência das classes](#classes)

Por padrão, a dica não tem seta e aparece 4 px abaixo do acionador. Perto da borda inferior da janela, passa para cima. Quando há seta, a ponta fica a 4 px do acionador. A classe da seta determina o lado de abertura: com a seta embaixo (`sf-tooltip--arrow-bottom-*`), a dica fica acima; com a seta em cima (`sf-tooltip--arrow-top-*`), fica abaixo. `sf-tooltip--arrow-inline-end` a posiciona antes do acionador e `sf-tooltip--arrow-inline-start`, depois dele. Os sufixos `center`, `inline-start` e `inline-end` alinham a dica ao centro, ao início ou ao fim do acionador conforme a direção da escrita. `sf-tooltip--arrow-none` remove a seta. Se faltar espaço no lado escolhido, a dica abre do lado oposto e inverte a seta. As classes `left`, `right`, `top-left`, `top-right`, `bottom-left` e `bottom-right` usam posições físicas e não se invertem conforme a direção da escrita.

:::example {id="components/tooltip/arrows" label="Posições da seta"}
:::

### Texto longo

Uma dica curta ocupa apenas a largura do texto. Para textos longos, o limite de largura é `--sf-tooltip--max-inline-size`. Há no máximo duas linhas no total. Sozinho, o texto principal ou complementar é cortado após a segunda linha. Quando aparecem juntos, cada um ocupa uma linha. Se a dica exceder esse limite, o componente emite um aviso uma vez por página no console. Nesse caso, coloque a explicação em um botão de ajuda ([`sf-help-mark`](/pt-br/smart/feedback/help-mark/)) ao lado do elemento.

:::example {id="components/tooltip/wrapping" label="Dica com texto longo"}
:::

## Acessibilidade

- O script define `role="tooltip"` na superfície e acrescenta seu `id` a `aria-describedby` do acionador, preservando descrições existentes. A dica complementa o nome do acionador. Em botões de ícone, o nome vem de `aria-label`. Se a dica apenas repetir o nome, o script não a inclui em `aria-describedby` e o leitor de tela evita a repetição.
- A dica aparece após meio segundo sob o ponteiro e imediatamente ao receber foco pelo teclado. Depois da primeira, as dicas vizinhas abrem sem atraso. A dica permanece aberta enquanto o ponteiro estiver sobre ela. Escape a fecha e mantém o foco no acionador.
- Na tela sensível ao toque, mantenha o dedo por meio segundo para exibir a dica. Ela fica visível durante o toque e por mais 1,5 segundo depois. O toque prolongado não aciona o botão. Um toque breve o aciona normalmente.
- Evite links, botões e campos dentro da dica. Para conteúdo interativo, use um diálogo ou painel flutuante.
- Não atribua `aria-expanded` nem `aria-haspopup` ao acionador: a dica não é um painel controlado por ele.

## JavaScript

O script encontra os acionadores `[data-tooltip]` tanto na carga da página quanto em marcações inseridas depois. As dicas funcionam sem uma chamada adicional. O módulo de posicionamento do Framework acompanha o acionador ao rolar a página ou redimensionar a janela. O componente não emite eventos.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-tooltip` |
| Partes | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modificadores | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis: assim como nos atributos, mudanças de nome ou remoções exigem aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-tooltip` ou em um ancestral. Elas afetam a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade para permanecerem visíveis.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-tooltip-background-color` | Fundo da dica e da seta. | `var(--sf-surface-inverse)`, conforme a aparência |
| `--sf-tooltip-color` | Cor do texto principal e do texto complementar. | `var(--sf-on-surface-inverse)`, conforme a aparência |
| `--sf-tooltip-border-color` | Cor da borda em cada variante. A variante escura só desenha a borda quando a espessura está definida. | `var(--sf-outline-variant)`, conforme a aparência |
| `--sf-tooltip-border-width` | Espessura da borda nos quatro lados. A variante clara usa uma linha fina. Na escura não há borda até que a espessura seja definida. | `0`, conforme a aparência |
| `--sf-tooltip-radius` | Raio dos cantos. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Espaçamento interno antes e depois do texto no eixo da linha. | `var(--sf-a8)`, conforme o tamanho |
| `--sf-tooltip-padding-block` | Espaçamento interno acima e abaixo do texto. | `var(--sf-a4)`, conforme o tamanho |
| `--sf-tooltip-gap` | Espaço entre o texto principal e o complementar. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas. Os modificadores definem os valores e as partes do componente os utilizam. Como nomes e comportamento podem mudar a cada versão, evite defini-las no projeto. Os valores padrão vêm da regra base `.sf-tooltip`. Quando não há valor padrão, somente os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## Veja também

- [Componente inteligente de dica](/pt-br/smart/feedback/tooltip/)
