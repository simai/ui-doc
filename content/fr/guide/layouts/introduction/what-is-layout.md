---
title: "Qu’est-ce qu’une mise en page ?"
description: "La mise en page décrit la structure d’une page indépendamment de son HTML."
---

# Qu’est-ce qu’une mise en page ?

Une mise en page décrit la structure d'une page indépendamment de son HTML. Le serveur, le navigateur, l'éditeur et les outils d'IA peuvent tous lire et valider la même description de page.

## Définition

Une **mise en page** décrit en JSON les parties de la page, leur imbrication et leur ordre. Une fois résolue, elle prend la forme d’un `simai.composition.document` avec `"schema_version": 1`. Le framework accepte aussi l’ancien identifiant `simai.composition.document.v1`, que l’on trouve notamment dans les documents construits à partir de recettes de l’ancien format. Voir [Noms et versions](/fr/guide/standards/map/#noms-et-versions). Le document contient les types des éléments, leurs réglages et leur contenu. Le framework le valide et produit du HTML sûr.

**Le même document représente la même page partout.** Le serveur, le navigateur, l'éditeur, le générateur de documentation et les outils d'IA suivent les mêmes règles. Un document donné produit la même forme normalisée et l'empreinte SHA-256 dans Node.js, dans le navigateur et dans la validation PHP. Vous pouvez cacher, comparer et reproduire le résultat.

## Quelles sont les mises en page possibles

- **Gérez le balisage à partir de la structure.** Stockez la structure de la page comme données source et générez HTML à la fin de la compilation.
- ** Construire des pages dans un CMS.** Un éditeur de page peut réorganiser des sections et modifier le texte directement.
- **Provider des variantes d'une page.** Par exemple, un paramètre de site peut sélectionner un en-tête compact ou élargi. Le constructeur ne développe que la branche sélectionnée.
- **Valider avant l'affichage.** Prendre un type inconnu, un emplacement non valide, un lien dangereux ou une violation de la limite de taille avant qu'un visiteur ne voie la page.
- **Générez et validez avec l'IA.** Le schéma déclare chaque champ et rejette ceux inventés.

## Exemple : un catalogue

Une page de catalogue peut contenir une section avec un titre, un paragraphe introductif et des colonnes pour les filtres et les produits. Le JSON précise ce qu'il faut afficher. Le framework valide et le rend. Le projet charge les produits et détermine ce que le visiteur peut accéder.

:::internal_preview {size="tall" title="Un catalogue construit à partir d'une mise en page JSON"}
[Ouvrez la démo](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.fr.json" lang="json" title="Catalogue"}
:::

## Ce qu'une disposition exclut

Une mise en page précise ** quoi afficher**. Elle exclut :

- HTML, JavaScript, PHP, SQL, requêtes et expressions.
- Les classes CSS arbitraires. Seules les options de présentation enregistrées sont disponibles.
- Secrets, y compris les mots de passe, jetons, cookies et en-têtes d'autorisation.
- Décisions de contrôle d'accès et règles commerciales.

La validation rejette des clés telles que `html`, `script`, `class`, `query`, `sql`, `token`, et `password` n'importe où dans le document avec le code `executable_or_secret_field_forbidden`.

## Quand utiliser une mise en page

Pour une page statique, vous pouvez écrire HTML directement avec [services publics](/fr/guide/utilities/what-is/) et [composants](/fr/guide/components/what-is/). Une mise en page devient utile lorsque vous devez stocker la structure de la page séparément, l'échanger entre les systèmes, assembler une page à partir des paramètres, l'éditer visuellement, ou la générer avec l'IA.

## Comment le Framework utilise le terme « layout »

Dans [Services publics de mise en œuvre](/fr/guide/utilities/layout/), la mise en page fait référence au positionnement CSS avec des utilitaires tels que `grid` et `flex`. Dans cette partie du guide, une mise en page est un document de composition. Il décrit l'arbre de page. Les utilitaires de mise en page arrangent les éléments dans le HTML résultant.

## Voir aussi

- [Recette, document et HTML](/fr/guide/layouts/introduction/recipe-document-html/) décrit les trois représentations d'une page.
- [Services publics de mise en œuvre](/fr/guide/utilities/layout/) couvre la mise en page CSS.
- [Qu'est-ce qu'un composant?](/fr/guide/components/what-is/) introduit des composants.
