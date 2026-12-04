---
title: "Versions et compatibilité"
description: "Chaque version de kit est compilée avec une version précise de SIMAI Framework et inscrite dans le catalogue @simai-studio/sets. Le chargeur y sélectionne une version compatible avec le framework de la page."
---

# Versions et compatibilité

Chaque kit possède sa propre numérotation et son propre cycle de publication. Le catalogue commun recense toutes les versions et indique le framework requis pour chacune. Le chargeur s’y réfère pour sélectionner la version qui convient à la page.

## Où trouver les versions

- Chaque kit est publié sur npm sous le nom `@simai-studio/<kit>`, par exemple `@simai-studio/effects`. Ses fichiers sont disponibles sur jsDelivr à l’adresse `https://cdn.jsdelivr.net/npm/@simai-studio/<kit>@<version>/dist/smart/`.
- Le paquet npm `@simai-studio/sets` répertorie toutes les versions de tous les kits. La publication du kit ajoute automatiquement une entrée au catalogue. Le catalogue ne se modifie pas à la main et les entrées existantes sont immuables.

## Version de SIMAI Framework requise

Pour chaque version d’un kit, le catalogue indique :

- le numéro de version du kit ;
- la version de SIMAI Framework utilisée pour compiler et tester cette version ;
- la version minimale du noyau (`core.runtime`), par exemple `>=1.25.0` ;
- les autres kits nécessaires ;
- les sommes de contrôle qui permettent de vérifier l’archive publiée.

Le catalogue se trouve à l’adresse `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. Voici un exemple d’entrée :

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

L’entrée complète contient d’autres champs, dont la révision des sources et les sommes de contrôle.

Un kit fonctionne avec la version du framework pour laquelle il a été compilé et avec les versions ultérieures. Si la page demande un kit sans préciser sa version, le chargeur sélectionne la version la plus récente compatible avec le noyau de la page. Il ignore les versions qui nécessitent un noyau plus récent.

## Mettre les kits à jour

- Sans version dans `data-sf-sets`, la page peut recevoir une nouvelle version du kit dès sa publication. Ce comportement convient aux brouillons et aux démonstrations.
- En production, fixez la version du kit (`data-sf-sets="effects@1.0.0"`) et inscrivez-la dans le fichier de verrouillage du projet avec celle de SIMAI Framework. Voir [Versions](/fr/guide/connection/versions/).
- Lorsque vous mettez le framework à jour, vérifiez que les kits figés restent compatibles. Lorsque vous mettez un kit à jour, vérifiez que votre version du framework répond à ses exigences.
