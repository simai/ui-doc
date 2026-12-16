---
title: "Bloc"
description: "Un bloc est une mise en page réutilisable conçue pour un usage précis. Le projet l’enregistre comme modèle de recette."
---

# Bloc

Un **bloc** est une mise en page réutilisable qui répond à un besoin précis : bandeau d’accueil, liste d’avantages, résultats d’une recherche de produits ou catalogue filtrable. Le projet l’enregistre comme **modèle de recette**. Les paramètres décrivent ce qui varie d’une page à l’autre. Les points d’insertion accueillent le contenu propre à la page. Voir [Terminologie des recettes](/fr/guide/layouts/building/recipe-templates-and-variants/#terminologie-des-recettes).

Un bloc a ces propriétés :

- Un bloc est un arrangement réutilisable de nœuds. Il n'a pas de type de framework, de niveau de mise en page, de schéma ou de manifeste propre.
- Il peut contenir des nœuds ordinaires tels que `layout.section`, `layout.columns`, des nœuds de texte, des composants et des composants Smart.
- Il stocke un [référence à sa source de données](/fr/guide/layouts/content-and-data/data-sources/#lien-avec-la-source). La source contient les données.
- Après la construction, le Document ne contient que les nœuds qui composent le bloc.

Par exemple, un projet peut assembler un catalogue à partir d'une section, des colonnes pour les filtres et les cartes produit, et une référence à une collection de produits. Enregistrer l'arrangement comme un modèle de recette et l'utiliser sur les pages qui en ont besoin. Si un élément réutilisable a besoin de son propre contrat pour les données et le rendu, définir un [type de nœud personnalisé](/fr/guide/layouts/reference/custom-type/).

Créez un bloc quand une section supporte une tâche autonome, a ses propres données ou se répète sur une page. Une section suffit quand vous avez seulement besoin d'un cadre et d'espacement.

Vous pouvez également construire le même arrangement directement dans le HTML du projet avec des composants et des utilitaires. L'exemple [Catalogue de produits](/fr/guide/layouts/examples/catalog/) montre un catalogue de travail construit à partir d'une section et de colonnes.
