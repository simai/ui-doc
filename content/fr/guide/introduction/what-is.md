---
title: "Qu’est-ce que SIMAI Framework ?"
description: "Découvrez à qui s’adresse SIMAI Framework et comment il permet de construire des interfaces cohérentes."
---

# Qu’est-ce que SIMAI Framework ?

SIMAI Framework réunit des tokens de design, des utilitaires, des composants, des composants intelligents et des mises en page. Cette page présente leurs usages et la manière dont ils fonctionnent ensemble.

## Qu’est-ce que SIMAI Framework ?

**SIMAI Framework** est un framework frontend destiné à la création d’interfaces web cohérentes et adaptatives. Ses tokens de design, ses utilitaires CSS et ses composants offrent un vocabulaire visuel commun. Un projet peut également décrire ses pages sous forme de données.

Le framework est livré prêt à l’emploi. Chargez une feuille de style et un script, puis utilisez les classes et les balises du framework dans votre HTML. Le chargeur récupère les styles et les scripts des éléments présents. Vous pouvez ainsi réutiliser le même CSS à chaque installation.

À qui s’adresse-t-il ?

- **Aux développeurs frontend**, qui assemblent des pages avec les mêmes espacements, couleurs et boutons grâce aux classes et aux éléments existants.
- **Aux développeurs backend et CMS**, qui peuvent mettre à jour l’interface indépendamment du serveur, sans modifier les modèles de chaque site.
- **Aux designers**, qui retrouvent dans le code les échelles de tailles, les couleurs et les thèmes de leurs maquettes.
- **Aux outils d’IA**, qui peuvent consulter une description structurée de chaque élément pour savoir comment l’utiliser.

Le framework fonctionne sur une page statique, dans une application web ou dans un CMS. Il suffit d’un navigateur prenant en charge HTML, CSS et JavaScript.

## Que fournit le framework ?

Le projet dispose d’une couche d’interface régie par des règles communes, distribuée depuis une même source et documentée pour les personnes comme pour les outils. Cela présente quatre avantages.

1. **Une interface cohérente.** Les utilitaires, les composants, les composants intelligents et les mises en page partagent les mêmes tokens, conventions de nommage et paramètres. Un bouton, un champ et une liste de même taille s’alignent, car leurs dimensions proviennent du même échelon de l’[échelle de tailles](/fr/guide/size-and-type/size-ladder/).
2. **Une distribution centralisée et des versions fixes.** Chaque projet fixe une [version](/fr/guide/introduction/structure/#version) de la distribution. Changer de version met à jour chaque occurrence d’un composant. Le journal des modifications indique les adaptations nécessaires. Voir le [cycle des modifications et la compatibilité](/fr/guide/connection/change-lifecycle/) et la [mise à jour d’un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).
3. **Des responsabilités distinctes.** Le projet choisit les classes, les balises, les paramètres et les données. Le framework définit l’apparence et les interactions. Le projet conserve les règles métier, les données et les droits. Voir [Le framework et votre projet](/fr/guide/introduction/framework-and-project/).
4. **Des contrats lisibles par machine.** Les composants intelligents possèdent un manifeste, les modifications un journal, la distribution une fiche de version et les mises en page un schéma JSON. Le guide et les contrats décrivent les mêmes règles pour les lecteurs, les outils d’IA et les vérifications automatisées. Voir [Utilisation avec l’IA](/fr/guide/standards/ai/#travailler-avec-des-outils-d-ia).

## Exemple

Assemblez une fiche produit avec des tokens, des utilitaires et des composants à base de classes. Si le choix d’une variante doit actualiser le prix et la disponibilité, ajoutez un composant intelligent. Le projet récupère les données et vérifie les droits.

:::internal_preview {size="tall" title="Fiches produit construites avec différentes couches du framework"}
[Ouvrir la démonstration](/fr/demos/guide/product-block/)
:::
