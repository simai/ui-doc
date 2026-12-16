---
title: "Mises en page et composition"
description: "Décrivez une page en JSON, validez sa structure, construisez-la sur le serveur ou dans le navigateur, modifiez-la visuellement et publiez le résultat."
---

# Mises en page et composition

Cette partie du guide montre comment décrire une **page entière** pour la stocker, la valider, la construire sur le serveur ou dans le navigateur, la modifier visuellement et la publier une fois prête.

Dans SIMAI Framework , une **layout** est une description JSON d'une page que le framework peut valider. Dans le code, le terme **composition** couvre la fonctionnalité de mise en page (`SF.Composition` et les schémas `simai.composition.*`).

Recette a le statut `experimental` dans le cycle de vie manifeste. La norme a été publiée. Son utilisation dans des projets externes est toujours en attente d'acceptation.

L'exemple en cours est un article avec deux en-têtes possibles. One Recette fournit un modèle de page partagé avec des places pour l'en-tête et le corps de l'article. Un paramètre sélectionne l'en-tête compact ou élargi. Le projet fournit le texte de l'article, et le framework assemble un seul Document et le rend en HTML.

Si vous créez des pages, commencez par [Qu’est-ce qu’une mise en page ?](/fr/guide/layouts/introduction/what-is-layout/) et lisez par [Emplacements et ordre des éléments](/fr/guide/layouts/building/slots/). Si vous intégrez des mises en page avec un produit et ses données, continuez de [Modèles, insertions et variantes](/fr/guide/layouts/building/recipe-templates-and-variants/) à [Contenu et données](/fr/guide/layouts/content-and-data/). Si vous créez des éditeurs de pages, consultez [Éditeur de pages](/fr/guide/layouts/editor/). Pour plus de détails sur des sujets individuels, consultez [Référence](/fr/guide/layouts/reference/). Pour des exemples travaillés, consultez [Exemples de mise en page](/fr/guide/layouts/examples/).

## Parties connexes du guide

Ces chapitres décrivent les caractéristiques sur lesquelles les mises en page s'appuient.

- [Qu'est-ce qu'un composant?](/fr/guide/components/what-is/) introduit des composants qui peuvent servir de types de mise en page. [Assemblées](/fr/guide/smart-components/assemblies/) et [Données du serveur](/fr/guide/smart-components/data/) couvrent des composants Smart, des composants composites, des routes et des ports hôtes.
- [Fragments d’interface](/fr/guide/layouts/building/interface-fragments/) et [Navigation entre les zones d’une page](/fr/guide/layouts/building/region-navigation/) expliquent comment assembler une page d'application à partir de fragments et remplacer sa région de contenu sans recharger complètement.
- [Services publics de mise en œuvre](/fr/guide/utilities/layout/) décrit comment définir le HTML résultant.
- [Fixer une version](/fr/guide/connection/versions/) et [Mettre à jour un projet](/fr/guide/connection/updating/) version de couverture de brochage et mises à jour.
- La recette de composition [carte des normes](/fr/guide/standards/map/#recette-simai-composition-recipe) place parmi les normes de cadre. Voir aussi [Contrôles de cadre](/fr/guide/standards/framework-checks/) et [Travailler avec l'IA](/fr/guide/standards/ai/).

## Dans cette partie

- [Introduction aux mises en page](/fr/guide/layouts/introduction/)
- [Construire une mise en page](/fr/guide/layouts/building/)
- [Contenu et données](/fr/guide/layouts/content-and-data/)
- [Éditeur de pages](/fr/guide/layouts/editor/)
- [Référence](/fr/guide/layouts/reference/)
- [Exemples de mise en page](/fr/guide/layouts/examples/)
