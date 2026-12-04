---
title: "Paginação"
description: "Divida uma lista longa em páginas e permita avançar, voltar ou ir diretamente a uma página."
profile: reference
---

# Paginação

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

A paginação divide uma longa lista de resultados em páginas, identifica a página atual e fornece links para páginas adjacentes ou específicas. Coloque-a imediatamente após a lista que controla.

As classes fornecem números de página e um campo de número de página. O [componente inteligente de paginação](/pt-br/smart/navigation/pagination/) fornece layouts completos através do seu atributo `appearance`:

| Aparência | Exemplo | Usar o caso |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] of 12 › ⇥` | Mesa densa |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | Resultados do site, catálogo ou pesquisa |
| `arrows` | `‹ Back · Page 3 · Next ›` | A contagem de páginas é desconhecida ou aproximada |
| `cursor` | `Start · Next ›` | Lista sem números de página ou página final |
| `more` | `Show 20 more` | Alimentação ou seleção em uma janela |

O componente inteligente também inclui a faixa de resultados (“41–60 de 240”) e o seletor de itens por página (“20 por página ▾”).

## Exemplo

:::example {id="components/pagination/overview" label="Paginação abaixo da lista com a faixa de resultados ao lado"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<nav class="sf-pagination">` contém um `sf-pagination-list` de itens `sf-pagination-item`.

- Dê à raiz `<nav>` um `aria-label`. Reserve a região de navegação para os controles de página. A faixa de resultados (“41–60 de 96”) e o seletor de quantidade (“20 por página ▾”) pertencem à lista. Coloque-os ao lado de `<nav>`.
- Aplicar `list-none m-0 p-0` para `<ol class="sf-pagination-list">`. Cada item contém um número de página ou uma seta. Os items estão separados de 8 px, ou 4 px em densidade compacta.
- Um número de página usa o `sf-page-number` com o `flex items-cross-center content-main-center`. Ele corresponde a um controle de tamanho 1, quadrado para um número curto e mais largo para mais dígitos.
- As setas anteriores e próximas usam o `sf-icon-button` com o `sf-icon-button--ghost`, o `sf-icon-button--on-surface` e o `sf-pagination-direction` para espelhar a seta nos layouts de direita para esquerda.
- O componente não tem script. O aplicativo ou o componente inteligente fornece números, URLs e navegação.
- O componente inteligente reúne as outras partes da tabela de classes, incluindo o seletor de tamanho de página (`sf-pagination-count`), indicador de linha selecionado e intervalo.

Numa coluna estreita, como uma barra lateral ou um layout de telefone, os controles de página encolhem-se até a largura dos seus dígitos e a linha permanece em uma linha.

Quando a lista está diretamente na página, um divisor abaixo da paginação marca seu fim. Em um cartão, uma superfície sombreada, um bloco `bg-surface-*`, um painel acoplado ou um popover, a borda ou o fundo já delimita a lista. O divisor fica transparente para evitar uma linha dupla, mas continua ocupando um pixel para preservar a altura da linha. A variável pública `--sf-pagination-divider-color` controla tanto esse divisor quanto o da linha “Mostrar mais”. Para usar uma borda própria fora dessas superfícies, defina a variável como `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Variantes

### Tamanho

`sf-pagination--size-1/2` • [referência](#classes)

Sem um modificador, os números e as setas são controles de tamanho 1 (40 px). Use o `sf-pagination--size-1/2` abaixo de uma tabela densa para reduzir a linha ao tamanho 1/2 (32 px, com um ícone de 20 px). Defina as setas para `sf-icon-button--size-1`. O modificador de linha também reduz o seu tamanho.

:::example {id="components/pagination/sizes" label="Tamanhos 1 e 1/2"}
:::

### Links de página

Quando cada página tem URL própria, use `<a href>` nos números e nas setas. Assim, o usuário pode abrir a página em outra aba, copiar a URL e navegar mesmo sem JavaScript. Dê às setas a aparência de botões de ícone e adicione `rel="prev"` e `rel="next"`. Na primeira ou na última página, omita a URL da seta indisponível e defina `aria-disabled="true"`. Use botões se um script trocar os resultados sem mudar a URL. No exemplo, o script atualiza apenas o indicador de página atual para manter o leitor na documentação.

:::example {id="components/pagination/links" label="Números de página com links"}
:::

### Intervalos longos

`sf-page-number--ellipsis` • [referência](#classes)

Para um longo intervalo, mostre as primeira e última páginas, a página atual e os seus vizinhos. Representa lacunas com o `sf-page-number--ellipsis`. A reticências é texto simples, não recebe foco e tem o `aria-hidden="true"` no seu item.

:::example {id="components/pagination/long-range" label="Sequência de páginas com reticências"}
:::

### Campo de número da página

Em listas longas, como tabelas, coloque entre as setas um campo com a página atual. O usuário pode digitar o número para ir diretamente a outra página. Envolva `sf-input` com `sf-pagination-page-input` em `sf-pagination-page-field`. Quando o total for conhecido, acrescente o texto discreto `sf-pagination-of`, por exemplo “de 12”. As setas de primeira página, página anterior, página seguinte e última página são botões de ícone com `sf-pagination-direction`. Seu código trata o número digitado. O [Componente inteligente `<sf-pagination>`](/pt-br/smart/navigation/pagination/) monta esse layout, calcula o número de páginas a partir de `total` e `page-size`, navega com `Enter` e dispara `sf-page-change`.

:::example {id="components/pagination/page-field" label="Campo de número da página"}
:::

## Estados

Os números de página parecem botões transparentes em repouso. O componente aplica o botão preenche no painel e pressiona.

### Página atual

A classe `selected` ou `aria-current="page"` destaca a página atual com um preenchimento suave `--sf-primary-container` e sem borda. Inclua o `aria-current="page"` para acessibilidade.

:::example {id="components/pagination/state-current" label="Página atual e demais páginas"}
:::

### Desativado

O `disabled` classe dims um número. Também defina o atributo `disabled` no botão para mantê-lo fora da ordem de foco. Desativar os botões de seta indisponíveis na primeira ou última página com `disabled`, como no exemplo principal.

:::example {id="components/pagination/state-disabled" label="Número de página desativado"}
:::

### Foco

Um número focado recebe um anel `:focus-visible`. O exemplo usa a classe `focus-visible`, que os estilos de componentes como a pseudo- classe.

:::example {id="components/pagination/state-focus" label="Número de página com foco"}
:::

## Como usar

### Nomes antigos

A classe antiga `sf-page-number--circle` exibe um quadrado até 2027-01-01, e seu uso fica registrado em `SF.deprecations`. Como o quadrado é a única forma, `sf-page-number--square` é opcional. Substitua qualquer contador “Encontrados: …” (`sf-pagination-total`) dentro de `<nav>` pela faixa de resultados ao lado da linha.

## Acessibilidade

- Use uma raiz `<nav>` com `aria-label`, como “Páginas de resultados”, e coloque os números das páginas em uma lista.
- Identifique a página atual com `selected` e `aria-current="page"`.
- Dê a cada número um `aria-label` como “Página 4”. Use “Página anterior” e “Próxima página” para as setas. Oculte os ícones com `aria-hidden="true"`.
- Mantenha as reticências fora da sequência de Tab e oculte-as dos leitores de tela.
- Enter ativa números e setas. A barra de espaço também ativa botões. O componente exibe o indicador de foco.

## Classes

**`sf-pagination`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-pagination` |
| Peças | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modificadores | `sf-pagination--footer`, `sf-pagination--more` |
| Tamanhos | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-page-number` |
| Modificadores | `sf-page-number--ellipsis`, `sf-page-number--square` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

O componente lê estas variáveis internas e os modificadores definem seus valores. Seus nomes e comportamento podem mudar. Use tokens compartilhados para estiloar um projeto e o modelo para personalizar um componente inteligente em profundidade (ver [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base (`.sf-pagination`, `.sf-page-number`). Apenas os modificadores definem variáveis sem valores padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | Desativar. Definir por modificadores como `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | Desativar. Definir por modificadores como `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | Desativar. Definir por modificadores como `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | Desativar. Definir por modificadores como `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | Desativar. Definir por modificadores como `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | Desativar. Definir por modificadores como `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | Desativar. Definir por modificadores como `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | Desativar. Definir por modificadores como `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | Desativar. Definir por modificadores como `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | Desativar. Definir por modificadores como `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## Veja também

- [Componente inteligente de paginação](/pt-br/smart/navigation/pagination/)
- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
