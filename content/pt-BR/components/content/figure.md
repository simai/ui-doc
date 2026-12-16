---
title: "Figura"
description: "Exiba uma imagem, um vídeo ou uma ilustração com legenda e ajuste o conteúdo à moldura."
profile: reference
---

# Figura

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

A figura exibe uma imagem, um vídeo ou uma ilustração na proporção escolhida, com a legenda abaixo. Use-a quando a imagem exigir legenda ou quando os itens de um artigo ou galeria precisarem de molduras com a mesma proporção. Ela usa os elementos nativos `figure` e `figcaption` e dispensa JavaScript.

## Exemplo

:::example {id="components/figure/overview" label="Figura 16:9 com legenda"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<figure class="sf-figure">` contendo um quadro `<div class="sf-figure-media">` com a imagem e um `<figcaption class="sf-figure-caption">` opcional.

- O `.sf-figure` cria uma coluna com uma pequena distância entre a mídia e a legenda abaixo.
- O `.sf-figure-media` é o quadro de mídia. Ele clipe o seu conteúdo para os cantos arredondados da superfície. Um `img`, `video`, `svg`, `canvas`, `iframe`, ou `picture` preenche a sua largura.
- `.sf-figure-caption` é uma legenda opcional que usa o texto pequeno da página e a função de cor `--sf-on-surface-variant`. Para incluir o crédito da foto, acrescente-o na mesma linha depois de “ · ”, como em “Galpão após a reforma · Foto de Alex Parker”.

Defina `width` e `height` para que a página reserve espaço para a imagem. Use um `alt` vazio para imagens decorativas.

O bloco de conteúdo `content.figure` usa este componente (`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` ou `contain`). `content.media` também o usa para imagens. Veja [Blocos de conteúdo](/pt-br/guide/layouts/content-and-data/content-types/).

## Variantes

### Proporção e ajuste

`sf-figure--ratio-1x1`, `sf-figure--contain` • [Referência](#classes)

Sem relação definida, o quadro segue a relação de aspecto da mídia. Use `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9` ou `-21x9` para uma relação fixa. O suporte preenche o quadro e as culturas nas bordas. Com o `sf-figure--contain`, a imagem inteira permanece visível e a área restante leva o preenchimento do quadro (`--sf-surface-container`). Use-o para manter um logotipo ou diagrama intacto.

:::example {id="components/figure/ratios" label="Uma imagem em cinco proporções"}
:::

:::example {id="components/figure/contain" label="Preencher e ajustar"}
:::

### Sobreposição de legendas

`sf-figure--caption-over`, `sf-figure--caption-plate` • [Referência](#classes)

Por padrão, a legenda fica abaixo da imagem. Com `sf-figure--caption-over`, ela aparece em branco na borda inferior, sobre um degradê escuro que desaparece em direção ao topo. Use `sf-figure--caption-plate` para colocar uma faixa escura sólida sob legendas longas ou sobre fotos com muitos detalhes. As duas variantes mantêm contraste de 4,5:1 em fotos claras e escuras nos dois temas. Se a legenda for mais alta que a imagem, a figura se expande para acomodá-la.

:::example {id="components/figure/caption-over" label="Legenda sobreposta"}
:::

### Legenda com crédito

:::example {id="components/figure/author" label="Legenda com crédito da foto"}
:::

### Sem uma imagem

`sf-figure--expressive` • [Referência](#classes)

Uma moldura de mídia vazia usa um preenchimento sólido `--sf-surface-container` como um marcador de local. No nível decorativo (`sf-figure--expressive` na figura ou `data-sf-style="expressive"` na raiz da página ou recipiente), o marcador de local torna-se uma capa com um gradiente diagonal entre tons adjacentes. Usa o tonalidade definida pelo `sf-hue-<name>` na figura ou um ancestral, caindo de volta para a cor primária. O nível padrão, `data-sf-style="strict"`, mantém o preenchimento sólido.

:::example {id="components/figure/placeholder" label="Espaço reservado e capa sem imagem"}
:::

### Miniatura

`sf-figure--tile`, `sf-figure--ratio-auto` • [Referência](#classes)

Usar o `sf-figure--tile` para uma imagem em uma galeria, lista de carregamento ou visualização de chat. As imagens compartilham uma relação 1:1 a menos que uma classe de razão especifique outra. Usar o `sf-figure--ratio-auto` para manter cada imagem na sua própria relação. A telha reserva a sua forma, preenchimento e raio da primeira pintura, de modo que as imagens se carreguem sem mudar o layout. O `sf-figure-grid` encaixa tantas colunas como o tamanho mínimo do azulejo permite. O padrão é 160 px com pelo menos duas colunas; o `sf-figure-grid--s` usa 96 px e três colunas, e o `sf-figure-grid--l` usa 240 px e uma. O gap é 8 px.

:::example {id="components/figure/tiles" label="Miniaturas em grade"}
:::

## Acessibilidade

A marcação nativa `figure` e `figcaption` associa a legenda à imagem. No modo de cores forçadas, o limite do quadro usa o `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-figure` |
| Partes | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modificadores | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-figure`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-figure-background-color` | Preencher o bloco de mídia, visível em torno de uma imagem ou vídeo contido. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Cor da borda do quadro de mídia. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | Largura do limite de molduras de mídia. Nenhuma borda aparece até que uma largura esteja definida. | `var(--sf-0)` |
| `--sf-figure-radius` | Raio de canto do quadro de mídia. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Cor da legenda. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Lacuna entre mídia e legenda: 8 em todas as larguras, ou 4 em densidade compacta. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-figure`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-figure--on` | Sem valor padrão. Definida por modificadores, como `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | Sem valor padrão. Definida por modificadores, como `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | Sem valor padrão. Definida por modificadores, como `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | Sem valor padrão. Definida por modificadores, como `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | Sem valor padrão. Definida por modificadores, como `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | Sem valor padrão. Definida por modificadores, como `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
