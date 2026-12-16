---
title: "Graphiques"
description: "Graphiques interactifs avec infobulles, navigation au clavier, description textuelle et tableau de données."
---

# Graphiques

Le kit `chart` affiche courbes, barres, secteurs, cartes de chaleur, entonnoirs, jauges, nuages de points, boîtes à moustaches, radars, chandeliers, cascades, cartes proportionnelles, frises chronologiques, diagrammes de Sankey, diagrammes en rayons de soleil et cartes géographiques. Chaque graphique fournit une infobulle, un curseur pilotable au clavier, une description textuelle et les données sous forme de tableau. Pour afficher une valeur isolée, utilisez le composant `sf-tile-metric` de SIMAI Framework. Son ancien nom était `sf-chart-metric`.

## Charger le kit

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="chart"></script>
```

Une version du kit fonctionne avec la version de SIMAI Framework qui a servi à la compiler et avec les versions ultérieures. La version minimale du noyau figure ci-dessous. Voir [Versions et compatibilité](/fr/sets/versions/) pour connaître les règles de sélection du chargeur.

## Version du kit

Ces informations proviennent du catalogue des versions `@simai-studio/sets` et du manifeste du kit.

- Version : **1.3.0**, version `chart-105ea59b8819` du 22 novembre 2026, compilée avec SIMAI Framework `ui-078a4b4c6f6e` (noyau `>=1.38.0`)
- Composants : `sf-chart-bar` 0.6.0 (en préversion), `sf-chart-box` 0.2.0 (en préversion), `sf-chart-candlestick` 0.1.1 (en préversion), `sf-chart-funnel` 0.1.1 (en préversion), `sf-chart-gauge` 0.1.1 (en préversion), `sf-chart-heatmap` 0.1.2 (en préversion), `sf-chart-line` 0.5.0 (en préversion), `sf-chart-map` 0.1.1 (en préversion), `sf-chart-metric` 1.0.0 (en préversion), `sf-chart-parts` 0.4.0 (en préversion), `sf-chart-pie` 0.4.0 (en préversion), `sf-chart-radar` 0.2.0 (en préversion), `sf-chart-sankey` 0.1.1 (en préversion), `sf-chart-scatter` 0.2.0 (en préversion), `sf-chart-sparkline` 0.2.1 (en préversion), `sf-chart-sunburst` 0.1.1 (en préversion), `sf-chart-timeline` 0.1.1 (en préversion), `sf-chart-treemap` 0.1.1 (en préversion), `sf-chart-waterfall` 0.2.0 (en préversion)
- Paquet npm : `@simai-studio/chart`, déclaration sur la page : `data-sf-sets="chart"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
