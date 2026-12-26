---
title: "Kits de composants"
description: "Les kits complètent SIMAI Framework pour un usage précis : administration, vues de données, chat, édition de pages, graphiques ou effets. Une ligne suffit pour charger un kit sur une page."
---

# Kits de composants

SIMAI Framework fournit gratuitement les éléments communs aux interfaces : utilitaires, composants, composants Smart, liste simple et tableau simple. Les **kits de composants** ajoutent les outils propres à une tâche, comme un tableau de suivi, un chat ou un éditeur de pages.

Les kits nécessitent SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) ou une version ultérieure. Chaque version de kit précise sa propre version minimale du noyau dans le catalogue ci-dessous. L’ancien paquet `pro` reste disponible jusqu’au 1er mars 2027 pour les projets qui en ont fixé la version. Voir [Pro](/fr/pro/).

## À quoi sert un kit ?

Un kit regroupe des composants Smart conçus pour la même tâche et publiés ensemble :

- Chaque kit porte un nom court, comme `effects` ou `chat`.
- Les kits réutilisent les composants de SIMAI Framework.
- Chaque kit décrit ses propres composants. Il peut en ajouter sans attendre une nouvelle version du framework.
- Le kit est publié sur npm sous le nom `@simai-studio/<kit>`, avec son propre numéro de version.

Déclarez les kits sur le script qui charge le framework :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Le chargeur récupère uniquement les composants du kit présents sur la page. Voir [Charger un kit](/fr/sets/connect/).

## Quand utiliser un kit ?

- Le framework fournit les boutons, champs, menus, listes, formulaires, fenêtres de dialogue, jetons de conception et thèmes.
- Un kit assemble les composants du framework pour répondre à un besoin précis.
- Certains kits en utilisent d’autres. Le chat, par exemple, affiche les conversations avec les composants du kit `view`. Déclarez chacun des kits requis sur la page.

La liste simple et le tableau simple restent disponibles dans le framework gratuit. Utilisez le kit `view` pour trier, filtrer ou paginer les données, ou pour changer leur présentation.

## Catalogue des kits

Le catalogue présente la dernière version de chaque kit. Il est généré à partir du registre des versions `@simai-studio/sets` et des manifestes de chaque kit, puis actualisé à chaque mise à jour de ces sources.

:::card
### Administration — `admin`

Le menu d’administration `sf-admin-menu` affiche les rubriques fournies par le port de navigation, la recherche, le menu de l’objet, le mode édition et les réglages. Le kit comprend aussi la structure de page `sf-admin-shell`, la liste des notifications `sf-admin-notifications` et l’indicateur de tâches en arrière-plan `sf-admin-activity`.

- Version : **1.3.0**, version `admin-5e9efe2d552a` du 30 novembre 2026, compilée avec SIMAI Framework `ui-23a7f858ed53` (noyau `>=1.67.0`).
- Composants : `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (en préversion), `sf-admin-notifications` 1.0.0 (en préversion), `sf-admin-activity` 1.0.0 (en préversion)
- Paquet npm : `@simai-studio/admin`, déclaration sur la page : `data-sf-sets="admin"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Documentation du kit](/fr/sets/admin/) · [Site du kit : admin.simai.io](https://admin.simai.io/)
:::

:::card
### Graphiques — `chart`

Le kit propose des courbes, diagrammes en barres et en secteurs, cartes de chaleur, entonnoirs, jauges, nuages de points, boîtes à moustaches, radars, chandeliers, cascades, cartes proportionnelles, frises chronologiques, diagrammes de Sankey, diagrammes en rayons de soleil et cartes géographiques. Chaque graphique fournit des infobulles, un curseur pilotable au clavier, une description textuelle et un tableau de données.

- Version : **1.3.0**, version `chart-105ea59b8819` du 22 novembre 2026, compilée avec SIMAI Framework `ui-078a4b4c6f6e` (noyau `>=1.38.0`)
- Composants : `sf-chart-bar` 0.6.0 (en préversion), `sf-chart-box` 0.2.0 (en préversion), `sf-chart-candlestick` 0.1.1 (en préversion), `sf-chart-funnel` 0.1.1 (en préversion), `sf-chart-gauge` 0.1.1 (en préversion), `sf-chart-heatmap` 0.1.2 (en préversion), `sf-chart-line` 0.5.0 (en préversion), `sf-chart-map` 0.1.1 (en préversion), `sf-chart-metric` 1.0.0 (en préversion), `sf-chart-parts` 0.4.0 (en préversion), `sf-chart-pie` 0.4.0 (en préversion), `sf-chart-radar` 0.2.0 (en préversion), `sf-chart-sankey` 0.1.1 (en préversion), `sf-chart-scatter` 0.2.0 (en préversion), `sf-chart-sparkline` 0.2.1 (en préversion), `sf-chart-sunburst` 0.1.1 (en préversion), `sf-chart-timeline` 0.1.1 (en préversion), `sf-chart-treemap` 0.1.1 (en préversion), `sf-chart-waterfall` 0.2.0 (en préversion)
- Paquet npm : `@simai-studio/chart`, déclaration sur la page : `data-sf-sets="chart"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Documentation du kit](/fr/sets/chart/)
:::

:::card
### Chat — `chat`

La fenêtre `sf-chat-window` réunit les conversations, les messages, le champ de saisie et les participants. Le kit fournit aussi le message `sf-chat-message`, l’éditeur de message `sf-chat-composer`, le sélecteur d’interlocuteur `sf-chat-interlocutor` et la liste des conversations `sf-chat-threads`.

- Version : **1.2.0**, version `chat-1b76c55e12c8` du 1er décembre 2026, compilée avec SIMAI Framework `ui-4f5678e8c0ed` (noyau `>=1.58.0`).
- Composants : `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Paquet npm : `@simai-studio/chat`, déclaration sur la page : `data-sf-sets="chat"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- Dépendance : `view` `>=1.3.0 <2.0.0`
- [Documentation du kit](/fr/sets/chat/)
:::

:::card
### Éditeur de pages — `editor`

L’éditeur `sf-editor` réunit mise en page et texte dans un même document. Il permet de modifier les blocs imbriqués, de parcourir le catalogue, de régler les paramètres, de lier des données, de créer des blocs et de gérer la page. L’application fournit la page, les blocs, le thème, les autorisations et les sources de données.

- Version : **1.6.3**, version `editor-bf638d73f3ea` du 28 novembre 2026, compilée avec SIMAI Framework `ui-4f5678e8c0ed` (noyau `>=1.43.0`)
- Composants : `sf-editor` 1.6.3
- Paquet npm : `@simai-studio/editor`, déclaration sur la page : `data-sf-sets="editor"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Documentation du kit](/fr/sets/editor/)
:::

:::card
### Effets — `effects`

L’élément `sf-effect`, son moteur et son catalogue permettent de créer des arrière-plans animés.

- Version : **1.0.0**, version `effects-ad9823f83a56` du 3 novembre 2026, compilée avec SIMAI Framework `ui-eea8c0a97cc7` (noyau `>=1.25.0`)
- Composants : `sf-effect` (en préversion)
- Paquet npm : `@simai-studio/effects`, déclaration sur la page : `data-sf-sets="effects"`
- Licence : Apache-2.0, comme SIMAI Framework
- [Documentation du kit](/fr/sets/effects/) · [Site du kit : effects.simai.io](https://effects.simai.io/)
:::

:::card
### Courrier électronique — `mail`

L’éditeur réunit la liste des messages `sf-mail-letters`, la bibliothèque de blocs `sf-mail-library`, la structure du message `sf-mail-structure`, la zone de composition `sf-mail-canvas` et le panneau des propriétés `sf-mail-inspector`. L’application fournit les messages, les blocs et la sauvegarde.

- Version : **1.0.2**, version `mail-2cc3c5454ba2` du 27 novembre 2026, compilée avec SIMAI Framework `ui-4f5678e8c0ed` (noyau `>=1.69.0`)
- Composants : `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- Paquet npm : `@simai-studio/mail`, déclaration sur la page : `data-sf-sets="mail"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Documentation du kit](/fr/sets/mail/)
:::

:::card
### Vues de données — `view`

La vue `sf-view` accède aux enregistrements par le port de données. Le tableau `sf-view-table` prend en charge la recherche, les filtres, le tri, la pagination, les colonnes et les actions par ligne. Le kit fournit aussi la fiche `sf-view-properties`, le flux `sf-view-flow`, le tableau de suivi `sf-view-board`, les cartes `sf-view-cards` et le calendrier `sf-view-calendar`.

- Version : **1.21.0**, version `view-b3726e054f88` du 30 novembre 2026, compilée avec SIMAI Framework `ui-23a7f858ed53` (noyau `>=1.69.0`).
- Composants : `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (en préversion), `sf-view-board` 1.5.2 (en préversion), `sf-view-cards` 1.5.4 (en préversion), `sf-view-calendar` 1.3.3 (en préversion)
- Paquet npm : `@simai-studio/view`, déclaration sur la page : `data-sf-sets="view"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Documentation du kit](/fr/sets/view/)
:::

## Utiliser les kits

- [Charger un kit](/fr/sets/connect/) explique comment le déclarer sur une page.
- [Versions et compatibilité](/fr/sets/versions/) permet de déterminer quelle version convient à votre projet.
- [Licences](/fr/sets/licence/) présente les conditions d’utilisation des kits.
- [Noms des composants](/fr/sets/names/) décrit comment le registre évite les conflits entre kits.
