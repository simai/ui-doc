---
title: "Pro"
description: "Le paquet pro regroupait les composants SIMAI Pro. Les projets qui en ont fixé la version peuvent l’utiliser jusqu’au 1er mars 2027. Les composants sont désormais disponibles sous forme de kits."
---

# Pro

> Le paquet `pro` permettait d’ajouter tous les composants SIMAI Pro à SIMAI Framework en une seule fois. Les projets qui en ont déjà fixé la version peuvent continuer à l’utiliser jusqu’au 1er mars 2027. Les nouvelles pages utilisent les [kits de composants](/fr/sets/). Les exemples interactifs de ce site utilisent eux aussi les kits.

## Où trouver les composants du paquet pro

| Composants du paquet `pro` | Équivalent actuel |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | Kit [Vues de données](/fr/sets/view/) (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | Kit [Chat](/fr/sets/chat/) (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | Kit [Courrier](/fr/sets/mail/) (`mail`) |
| `sf-editor-content` | L’[éditeur de pages](/fr/sets/editor/editor/) `sf-editor` du kit `editor` ouvre aussi les documents de l’ancien éditeur. Voir [Éditeur de contenu](/fr/pro/editor/editor-content/). |
| `sf-message-log` | Le [fil](/fr/smart/content/list-feed/) `sf-list-feed` de SIMAI Framework. Voir [Fil de messages](/fr/pro/chat/message-log/). |

Sur une même page, chargez soit le paquet `pro`, soit les kits correspondants. Si vous chargez les deux, le Loader affiche une erreur dans la console. Pour migrer, consultez [Charger un kit](/fr/sets/connect/).

## Chat

Le fil de messages portait auparavant un autre nom. Les composants de chat se trouvent dans le kit [Chat](/fr/sets/chat/).

- [Fil de messages](/fr/pro/chat/message-log/)

## Éditeur de pages

L’ancien éditeur de contenu a été remplacé par l’éditeur de blocs `<sf-editor>` du kit [Éditeur de pages](/fr/sets/editor/).

- [Éditeur de contenu](/fr/pro/editor/editor-content/)

## Licence

SIMAI Framework est distribué sous licence Apache-2.0. Les composants Pro sont gratuits pour les petites entreprises (PolyForm Small Business 1.0.0) et pour les usages non commerciaux (PolyForm Noncommercial 1.0.0). Pour tout autre usage, demandez une licence commerciale à SIMAI. Dans le cadre de Larena, les composants relèvent de la licence Larena. Les mêmes conditions s’appliquent aux kits Pro. Voir [Licence des kits](/fr/sets/licence/).

## Charger une version déjà fixée dans un projet

Le paquet `pro` est construit à partir du dépôt `simai/ui-pro` pour une version précise de SIMAI Framework. Chaque version du paquet est publiée dans ce dépôt avec sa somme de contrôle. Si votre projet a déjà fixé la version du paquet, déclarez-la avant de charger Core.

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<commit du paquet>/smart'}}};
</script>
```

Pour la suite, consultez [Ajouter un composant à une page](/fr/guide/smart-components/page/#ajouter-un-composant-à-une-page).
