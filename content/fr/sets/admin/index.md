---
title: "Administration"
description: "Menu d’administration, structure de page, notifications et suivi des tâches en arrière-plan."
---

# Administration

Le kit `admin` fournit la structure de l’interface d’administration. Le menu `<sf-admin-menu>` interroge le port de navigation de l’application pour afficher la barre des rubriques, le volet de la rubrique sélectionnée, la recherche, les favoris, les notifications et le profil. Le site [admin.simai.io](https://admin.simai.io/) décrit aussi la structure de page `<sf-admin-shell>`, la liste des notifications `<sf-admin-notifications>` et l’indicateur de tâches de fond `<sf-admin-activity>`.

## Charger le kit

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Les tableaux et les fiches utilisent le kit `view`. Sur les pages concernées, déclarez les deux kits avec `data-sf-sets="admin view"`.

## Pages du kit

- [Menu d’administration](/fr/sets/admin/admin-menu/). Présenter les rubriques et les réponses du port de navigation : barre latérale, volet de rubrique, recherche, favoris, notifications et profil.

## Version du kit

Ces informations proviennent du catalogue des versions `@simai-studio/sets` et du manifeste du kit.

- Version : **1.3.0**, version `admin-5e9efe2d552a` du 30 novembre 2026, compilée avec SIMAI Framework `ui-23a7f858ed53` (noyau `>=1.67.0`).
- Composants : `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (en préversion), `sf-admin-notifications` 1.0.0 (en préversion), `sf-admin-activity` 1.0.0 (en préversion)
- Paquet npm : `@simai-studio/admin`, déclaration sur la page : `data-sf-sets="admin"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
- [Site du kit admin.simai.io](https://admin.simai.io/)
