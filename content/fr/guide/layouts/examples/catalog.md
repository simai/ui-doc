---
title: "Catalogue de produits"
description: "Construisez un catalogue à partir des types intégrés et d’une référence à un jeu de données externe."
---

# Catalogue de produits

Cet exemple combine les types intégrés à une référence de données externe. **Aucun type de catalogue personnalisé n'est requis.** La mise en page contient :

- Une section avec un titre et un paragraphe introductif.
- Deux colonnes, une pour les filtres et une pour les cartes produit.
- Une obligation de la section à la révision `42` de l'ensemble de données `products` détenu par `project/catalog`.

La démonstration montre la structure et sa référence de données sans faire une demande réseau. Le projet récupère les produits et vérifie les autorisations. Si le projet enregistre ce catalogue comme un modèle réutilisable [bloc](/fr/guide/layouts/building/block/) dans un modèle de recette, le Document résultant conserve la même référence externe.

Utilisez ce modèle pour intégrer un catalogue avec un CMS ou une application. Vous pouvez définir la structure de l'interface indépendamment de la manière dont le projet récupère ses produits.

## Essayez-le dans le navigateur

Choisissez le catalogue dans le sélecteur d'exemple. La première colonne marque l'espace pour les filtres et la seconde marque l'espace pour les cartes. L'inspecteur montre la disposition à deux colonnes et sa référence de données sans charger les produits. Comparez le champ `bindings` dans le Document avec son homologue dans le rapport.

:::internal_preview {size="tall" title="Inspecteur de mise en page en direct"}
[Ouvrez la démo](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.fr.js" lang="javascript" title="index.js"}
:::
