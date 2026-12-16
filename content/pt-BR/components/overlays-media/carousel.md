---
title: "Carrossel"
description: "Mostra conteúdos em sequência, com botões de navegação, indicadores de posição e reprodução automática."
profile: reference
---

# Carrossel

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` é o nome anterior do [controle deslizante de conteúdo](/pt-br/components/overlays-media/slider/). O Framework agora usa um único componente para essa função: `sf-slider`. O carrossel continua funcionando até 2027-01-01. Na primeira inicialização, o Framework registra seu uso uma única vez em `SF.deprecations`. Em novas marcações, use o componente atual.

## Exemplo

:::example {id="components/carousel/overview" label="Carrossel"}
:::

## Marcação

Ao migrar a marcação do carrossel, faça as seguintes substituições:

| Marcação anterior | Marcação atual |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| Botões `sf-carousel-switch` | Setas do componente de slides |
| Paginação `sf-carousel-pagination` | Indicadores de posição e contador de slides |
| Botão `sf-carousel-rotation` | Reprodução automática com botão de pausa |
| `data-delay` | `data-autoplay-delay` (o componente atual também reconhece o nome anterior) |
| Altura `--sf-carousel--block-size` | Proporção `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1` ou `21/9`). O slide preenche o quadro nessa proporção. |
| Aparência dos botões `sf-carousel-switch--media` | Setas com fundo `sf-slider-arrows--plate` |
| Aparência da paginação `sf-carousel-pagination--*` | Indicadores com fundo `sf-slider-dots--plate` |

Até a migração, o carrossel usa o mesmo mecanismo do componente de slides, inclusive os textos, os comandos de teclado e a aparência das setas e dos indicadores.

## Acessibilidade

O carrossel tem os mesmos recursos de acessibilidade: região com nome, slides numerados como “2 de 5”, uma única parada de Tab para o conjunto de indicadores e botão de pausa na reprodução automática. Consulte a documentação do [componente de slides](/pt-br/components/overlays-media/slider/#acessibilidade).

## Classes

| Função | Classes |
|:---|:---|
| Partes | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis usadas pelas partes do componente. A tabela mostra como a aparência é composta. Essas variáveis são internas e seus nomes e comportamento podem mudar. Para ajustar o visual do projeto, use os tokens gerais. Para personalizar em profundidade um componente inteligente, use o template dele (consulte [Variáveis do componente](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base `.sf-carousel`. Quando não há valor padrão, somente os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | Sem valor inicial. Exemplo de regra que define o valor: `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## Veja também

- [mecanismo de navegação entre slides](/pt-br/components/tools/swiper/)
- [Controle deslizante de conteúdo](/pt-br/components/overlays-media/slider/)
