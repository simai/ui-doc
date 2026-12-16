---
title: "Controle deslizante de conteúdo"
description: "Exibe slides em sequência, com setas, indicadores de posição e miniaturas."
profile: reference
---

# Controle deslizante de conteúdo

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

O componente mostra imagens, cartões ou outros conteúdos equivalentes, um slide por vez. As setas e os indicadores permitem alternar entre eles. Use esse formato quando o usuário não precisar ver todos os itens ao mesmo tempo. Para comparar ou examinar vários itens de uma vez, mantenha a lista ou a grade.

A versão baseada em classes serve para marcação estática e templates de servidor. O [componente inteligente de slides](/pt-br/smart/content/slider/) `<sf-slider>` gera essa marcação e também oferece galeria com miniaturas. O carrossel `sf-carousel` é o [nome anterior](/pt-br/components/overlays-media/carousel/) desse componente. Use [Mecanismo de navegação entre slides](/pt-br/components/tools/swiper/) diretamente somente quando sua sequência de slides exigir controles diferentes das setas e dos indicadores existentes.

## Exemplo

:::example {id="components/slider/overview" label="Slides com setas"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. A hierarquia é `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`. Ao lado fica `sf-slider-controls`, com as setas `sf-slider-arrows` e os indicadores `sf-slider-dots`.

- O script localiza os slides por `.sf-slider` e os inicializa com o mecanismo [mecanismo de navegação entre slides](/pt-br/components/tools/swiper/) do componente `swiper`. O mecanismo requer as classes `swiper`, `swiper-wrapper` e `swiper-slide`.
- As setas são botões de ícone (`sf-icon-button`) com as classes `sf-slider-button-prev` e `sf-slider-button-next`. Dê a cada botão seu próprio `aria-label`.
- Para os indicadores, deixe `sf-slider-dots ... sf-slider-pagination` vazio. O script cria um botão `sf-slider-dots-dot` para cada slide.
- É possível arrastar os slides com mouse, dedo ou caneta. Ao soltar depois de percorrer mais de 15% da largura, ou após um gesto rápido, aparece o slide vizinho. Caso contrário, o slide volta à posição original. Um movimento vertical rola a página. Arrastar sobre um link não o aciona ao soltar. Os campos dentro do slide mantêm seus próprios comandos de teclado. `data-swiper-allow-touch-move="false"` desativa o arraste e `data-swiper-simulate-touch="false"` o desativa apenas para o mouse.
- O script torna os slides ocultos inativos (`inert`). Links e botões dentro deles ficam fora da ordem de foco.
- As miniaturas `sf-slider-thumbnail` na faixa `sf-slider-thumbnails` são botões. O nome de cada uma vem do `alt` da imagem, e a miniatura atual recebe `aria-current`. O conjunto tem uma única parada de Tab. As setas, Home e End mudam o slide. O [componente inteligente de slides](/pt-br/smart/content/slider/) gera uma galeria completa com miniaturas.
- `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1` ou `21/9`) mantém a faixa de slides com imagens na proporção escolhida.
- `data-autoplay` avança automaticamente somente se o botão de pausa `sf-slider-rotation` estiver visível. O avanço para enquanto o foco está dentro do componente e não começa quando o usuário solicita movimento reduzido. Os atributos `data-pause-label` e `data-play-label` definem os rótulos do botão.

## Variantes

### Posição da navegação

`sf-slider--content` • [Referência das classes](#classes)

Sem modificador, as setas e os indicadores ficam sobre os slides, uma disposição adequada para imagens e outras mídias. Com `sf-slider--content`, ficam em uma linha abaixo dos slides, que mantêm sua altura natural para acomodar cartões com texto e ações. Uma parte do próximo cartão fica visível: aparecem 1,15 cartões ou, a partir de `sm`, 2,2 cartões. `data-slides-per-view` permite definir outra quantidade.

:::example {id="components/slider/content" label="Posição da navegação"}
:::

### Setas

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [Referência das classes](#classes)

Sem modificador, `sf-slider-arrows` exibe setas discretas e sem fundo, adequadas para cartões sobre o fundo da página. `sf-slider-arrows--plate` coloca cada seta sobre uma superfície flutuante com sombra para que ela seja legível sobre qualquer imagem. `sf-slider-arrows--light` usa círculos claros com setas escuras nos dois temas. Os estados de ponteiro e pressionamento são desenhados sobre a superfície clara. `sf-slider-arrows--dark` usa círculos escuros.

:::example {id="components/slider/arrows" label="Setas"}
:::

### Indicadores e contador

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [Referência das classes](#classes)

Os indicadores medem 8 px em todos os tamanhos. O indicador atual é uma barra de 24 × 8 px na cor primária. `sf-slider-dots--plate` coloca os indicadores sobre um fundo na imagem. `sf-slider-dots--bare` os alinha ao início da linha abaixo dos cartões. Tab para uma vez no conjunto de indicadores. As setas, Home e End selecionam o slide. A partir de oito slides, um contador como “2 / 12” (`sf-slider-dots--count`) substitui os indicadores.

:::example {id="components/slider/dots" label="Indicadores com fundo e abaixo dos cartões"}
:::

### Posição dentro da imagem

`data-indicator="inside"` • [Controle deslizante de conteúdo](/pt-br/smart/content/slider/)

Nos componentes de imagens e de destaque inicial, o atributo `data-indicator="inside"` no bloco coloca os indicadores (`sf-slider-dots--bare`) e o botão de pausa dentro da imagem, à distância `--sf-slider-dots-offset-block` da borda inferior (padrão `--sf-space-2`). Os controles ficam na mesma linha, sem fundo nem escurecimento. O contador “2 / 12” fica no canto final. Sem o atributo, os controles aparecem abaixo da imagem. Nos cartões (`sf-slider--content`) e nas galerias com miniaturas, eles ficam sempre abaixo.

O componente escolhe a cor dos indicadores quando o slide muda, a imagem termina de carregar ou a janela é redimensionada. Ele mede a faixa da imagem sob os indicadores e escolhe a cor clara `--sf-on-surface-media` ou a escura `--sf-surface-media-active` conforme o contraste. Se não for possível medir (imagem de outro site sem CORS, vídeo ou imagem de fundo), ou se a faixa tiver cores muito variadas, usa indicadores claros com contorno escuro de 1 px. `data-indicator-ink="light"`, `"dark"` ou `"outline"` definem a cor sem medição. A variável `--sf-slider-indicator-ink` prevalece sobre todas essas opções.

No [controle deslizante de conteúdo](/pt-br/smart/content/slider/), configure o mesmo comportamento com `indicator="inside"` e `indicator-ink`, como no exemplo.

:::example {id="components/slider/inside" label="Indicadores sobre a imagem"}
:::

### Repetição

Por padrão, a navegação para no primeiro e no último slide. Use `data-loop="true"` para formar um ciclo quando a sequência não precisar de um início ou fim explícito.

:::example {id="components/slider/loop" label="Navegação com extremidades e em ciclo"}
:::

### Reprodução automática, proporção e contador

Com `data-autoplay`, os slides só avançam automaticamente se `sf-slider-rotation` estiver presente em `sf-slider-rotation-place`. Sobre a imagem, o botão fica no canto superior final, com fundo próprio. `data-ratio="16/9"` mantém a proporção da faixa, e o slide preenche o quadro. A partir de oito slides, um contador como “2 / 12” substitui os indicadores.

:::example {id="components/slider/autoplay" label="Oito slides com pausa e proporção 16:9"}
:::

## Estados

O script atualiza setas e indicadores conforme a posição na sequência. O componente trata a passagem do ponteiro automaticamente.

### Nas extremidades

No primeiro slide, a seta de voltar recebe `swiper-button-disabled` e perde destaque. No último, isso acontece com a seta de avançar. Com `data-loop="true"`, a sequência não tem extremidades. O indicador do slide atual recebe `active`.

:::example {id="components/slider/state-boundary" label="Primeiro slide da sequência"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` desenha um contorno de foco nas setas e nos indicadores. O exemplo usa a classe `focus-visible` para demonstrar o estado.

:::example {id="components/slider/state-focus" label="Seta e indicador em foco"}
:::

## Acessibilidade

- Dê às setas nomes claros em `aria-label`, como “Slide anterior” e “Próximo slide”. Os indicadores recebem nomes no idioma da página, como “Ir para o slide 1”. O indicador atual recebe `aria-current="true"`.
- O componente é uma região (`role="region"`) descrita como “carrossel”. O nome vem de `aria-label` ou `aria-labelledby` na página. Na ausência deles, usa `data-label` e, em último caso, “Slides”.
- Cada slide é um grupo com a descrição “slide” e um nome que indica sua posição, como “2 de 5”. Personalize esses textos com `data-slide-label` (`{n}`, `{count}`) e `data-slide-roledescription`.
- A ordem da marcação define a ordem de leitura. Mantenha informações essenciais acessíveis também fora do componente.
- Os slides visíveis permanecem na ordem de Tab. Os ocultos ficam fora dela.
- Com `prefers-reduced-motion`, as transições não têm animação e a reprodução automática é desativada.
- Ative `data-autoplay="true"` somente com um botão de pausa visível. O script interrompe a reprodução quando o foco entra no componente ou quando a aba do navegador está oculta. O botão alterna o ícone e o nome entre “Parar reprodução” e “Iniciar reprodução”.

## JavaScript

O componente lê as configurações dos atributos `data-*` em `sf-slider` ou em `sf-slider-main`:

| Atributo | Finalidade |
|:---|:---|
| `data-loop` | Repete a sequência em ciclo. |
| `data-slides-per-view` | Quantidade de slides visíveis simultaneamente (padrão 1). |
| `data-speed` | Duração da transição em milissegundos. O padrão é `--sf-slider--duration`. |
| `data-autoplay`, `data-autoplay-delay` | Reprodução automática e intervalo entre slides (padrão 3000). |
| `data-swiper-keyboard="true"` | Permite mudar de slide com as setas do teclado quando o foco está na faixa. |
| `data-swiper-initial-slide` | Índice do slide inicial, contado a partir de zero. |
| `data-swiper-options` | Configuração do mecanismo em um objeto JSON, por exemplo, `breakpoints`. |

`SF.Slider` permite controlar os slides por código. Passe o elemento `sf-slider` como `root`:

| Função | Comportamento |
|:---|:---|
| `SF.Slider.bind(root)` | Inicializa o componente e retorna a instância do Swiper. |
| `SF.Slider.refresh(root)` | Recalcula o componente após alterações nos slides. |
| `SF.Slider.unbind(root)` | Desconecta o componente. |

`bind` retorna `null` enquanto o Swiper não estiver carregado. Assim que estiver disponível, o script inicializa o componente automaticamente. A instância emite `slideChange`, `transitionEnd`, `autoplayStart` e `autoplayStop` e oferece os métodos `slideTo(index)`, `slideNext()` e `slidePrev()`. No exemplo, a página aguarda a instância e atualiza a identificação do slide atual ao receber `slideChange`.

:::example {id="components/slider/slide-change" label="Número do slide" preview=sandbox}
:::

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-slider` |
| Partes | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modificadores | `sf-slider--content` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis: assim como nos atributos, mudanças de nome ou remoções exigem aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-slider` ou em um ancestral. Elas afetam a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade para permanecerem visíveis.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-slider-gap` | Espaçamento entre slides, controles e miniaturas. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | Distância das setas até as bordas da imagem (--sf-space-2 a partir de component.slider 2.0.0). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Distância do indicador de posição e do botão de pausa à borda inferior quando ficam dentro da imagem (data-indicator="inside", component.slider 2.2.0). Abaixo da imagem, o espaçamento é --sf-slider-gap. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Lado da miniatura. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | Raio dos cantos da miniatura. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Cor definida manualmente para o indicador dentro da imagem (data-indicator="inside"). Sem valor explícito, o componente mede a imagem e escolhe --sf-on-surface-media ou --sf-surface-media-active (component.slider 2.1.0). | `var(--sf-on-surface-media)`, conforme indicator-ink e a medição da imagem |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas. Os modificadores definem os valores e as partes do componente os utilizam. Como nomes e comportamento podem mudar a cada versão, evite defini-las no projeto. Os valores padrão vêm da regra base `.sf-slider`. Quando não há valor padrão, somente os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## Veja também

- [mecanismo de navegação entre slides](/pt-br/components/tools/swiper/)
- [Componente inteligente de slides](/pt-br/smart/content/slider/)
