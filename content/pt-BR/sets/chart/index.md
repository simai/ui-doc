---
title: "Gráficos"
description: "O conjunto chart acrescenta gráficos e diagramas ao SIMAI Framework, com dicas, navegação pelo teclado, descrição textual e dados em tabela."
---

# Gráficos

O conjunto `chart` oferece gráficos de linhas, barras, setores, dispersão, caixa, radar, velas e cascata, além de mapas de calor, funis, medidores, mapas de árvore, linhas do tempo, diagramas de Sankey, gráficos de anéis hierárquicos e mapas geográficos. Cada gráfico tem dicas, um cursor que pode ser movido pelo teclado, uma descrição textual e uma tabela de dados. Para mostrar um único indicador, use o componente `sf-tile-metric` do SIMAI Framework. Seu nome anterior era `sf-chart-metric`.

## Como carregar o conjunto

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="chart"></script>
```

A versão do conjunto funciona com a edição do SIMAI Framework usada na compilação e com as posteriores. Veja o requisito mínimo do núcleo abaixo. Para saber como o Loader escolhe a versão, consulte [Versões e compatibilidade](/pt-br/sets/versions/).

## Versão do conjunto

Os dados abaixo vêm do catálogo de versões `@simai-studio/sets` e do manifesto do conjunto.

- Versão: **1.3.0**, identificador `chart-105ea59b8819`, de 22/11/2026. Compilada com o SIMAI Framework `ui-078a4b4c6f6e` (núcleo `>=1.38.0`).
- Componentes: `sf-chart-bar` 0.6.0 (preliminar), `sf-chart-box` 0.2.0 (preliminar), `sf-chart-candlestick` 0.1.1 (preliminar), `sf-chart-funnel` 0.1.1 (preliminar), `sf-chart-gauge` 0.1.1 (preliminar), `sf-chart-heatmap` 0.1.2 (preliminar), `sf-chart-line` 0.5.0 (preliminar), `sf-chart-map` 0.1.1 (preliminar), `sf-chart-metric` 1.0.0 (preliminar), `sf-chart-parts` 0.4.0 (preliminar), `sf-chart-pie` 0.4.0 (preliminar), `sf-chart-radar` 0.2.0 (preliminar), `sf-chart-sankey` 0.1.1 (preliminar), `sf-chart-scatter` 0.2.0 (preliminar), `sf-chart-sparkline` 0.2.1 (preliminar), `sf-chart-sunburst` 0.1.1 (preliminar), `sf-chart-timeline` 0.1.1 (preliminar), `sf-chart-treemap` 0.1.1 (preliminar), `sf-chart-waterfall` 0.2.0 (preliminar).
- Pacote npm: `@simai-studio/chart`. Na página, use `data-sf-sets="chart"`.
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
