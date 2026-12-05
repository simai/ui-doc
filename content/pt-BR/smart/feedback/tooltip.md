---
title: "Dica de contexto"
description: "Exiba uma dica curta com texto, descrição complementar e seta. O componente que aciona a dica controla quando ela aparece."
---

# Dica de contexto

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

Uma dica apresenta uma informação breve junto ao elemento, como o valor do marcador de um controle deslizante, uma explicação sobre um número ou um atalho de teclado. O componente que usa a dica, como o [Controle deslizante](/pt-br/smart/forms/range-slider/), controla quando e onde ela aparece.

Para exibir a dica quando um botão ou campo recebe foco ou quando o ponteiro passa sobre ele, use as classes de [Dica de contexto](/pt-br/components/overlays-media/tooltip/).

## Exemplo

:::example {id="smart-components/tooltip/overview" label="Superfícies da dica"}
:::

## Marcação

Forneça o texto da dica.

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Salvar alterações"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` contém o texto principal. `supporting-text` acrescenta uma explicação ou um atalho. Use uma ou duas frases curtas. Substitua cada linha com os slots `text` e `supporting-text`, todo o conteúdo com `content` ou a seta com `tail`.

## Variantes

### Estilo

`appearance` • padrão `dark` • [referência](#atributos)

`appearance` configura a superfície. `dark` (padrão) usa um fundo escuro de alto contraste. `light` usa um fundo claro sem borda, indicado para fundos escuros ou coloridos. Sobre um fundo claro, o contorno pode ficar imperceptível.

:::example {id="smart-components/tooltip/appearance" label="Superfícies clara e escura"}
:::

A dica tem tamanho fixo: texto de 12 px com altura de linha de 16 px e espaçamento interno de 4 × 8 px. A configuração anterior `size` não altera a exibição. Valores diferentes de `1/3` geram um aviso em `SF.deprecations` até 2027-01-01.

### Posição da seta

`arrow` • padrão `none` • [referência](#atributos)

`arrow` posiciona a seta para indicar onde está o elemento de origem. `bottom-center`, `bottom-inline-start` e `bottom-inline-end` ficam abaixo da superfície; `top-center` fica acima; `inline-start` e `inline-end` ficam nas extremidades da linha. O padrão `none` oculta a seta.

:::example {id="smart-components/tooltip/arrow" label="Posições da seta"}
:::

## Comportamento

### Dica ao lado do elemento

O elemento de origem controla a dica ao receber foco ou ao passar o ponteiro. [Botão Icon](/pt-br/smart/actions/icon-buttons/#atributos) pode usar o próprio nome como dica do Framework com `tooltip`. Para outros elementos, monte a superfície com `sf-tooltip`, conforme [Dica de contexto](/pt-br/components/overlays-media/tooltip/), e associe-a ao elemento usando `data-tooltip` e `aria-describedby`.

## Acessibilidade

- A dica complementa o nome acessível. Em um botão de ícone, `aria-label` fornece o nome e `aria-describedby` associa a descrição.
- O componente que exibe a dica deve associá-la ao elemento de origem. Defina `role="tooltip"` na superfície e inclua seu `id` em `aria-describedby` no elemento.
- A superfície não recebe foco. Para conteúdo interativo, como links, botões ou campos, use [Painel flutuante](/pt-br/smart/overlays/popover/) ou um diálogo.
- Evite `aria-expanded` e `aria-haspopup` no elemento de origem. A dica não funciona como um painel expansível controlado por esse elemento.
- A seta é decorativa e fica oculta para leitores de tela.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | texto | `dark` | `light`, `dark` | Tipo de dica: dark — superfície reversa (dica comum, padrão), light — superfície clara elevada. |
| `size` | texto | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Nome antigo, que não desenha nada (C160 (3), até 2027-01-01): todas as dicas têm um mesmo tamanho — texto 12/16, margens 4 × 8. Tamanho diferente de `1/3` é marcado em `SF.deprecations`. |
| `arrow` | texto | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Posição lógica do rabo. |
| `text` | texto | vazio | — | Descrição breve principal. |
| `supporting-text` | texto | vazio | — | Descrição adicional opcional. |
| `shortcut` | texto | vazio | — | Combinación de teclas del botón (mod+b, shift+/): después de la firma, se dibujan silenciosamente las teclas del componente kbd. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo. |
| `root-class` | texto | vazio | — | Seus CSS-classes para a panela. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-tooltip>`, contrato `smart.tooltip`, versão `1.5.6` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Lançado; usado nos produtos. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como dica; o nome do componente é definido pelo próprio componente; com teclado: `Esc` fecha a dica aberta, o foco permanece no local. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tooltip` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tooltip` |

## Veja também

- [Dica de contexto](/pt-br/components/overlays-media/tooltip/) apresenta a dica com classes CSS para foco e passagem do ponteiro.
- [Painel flutuante](/pt-br/smart/overlays/popover/) oferece um painel flutuante para conteúdo interativo.
