---
title: "Niveaux d’une mise en page"
description: "Découvrez les rôles des pages, sections et composants, ainsi que les types de nœuds fournis avec SIMAI Framework."
---

# Niveaux d’une mise en page

Une mise en page organise une page en niveaux de responsabilité. Chaque noeud a un type qui définit son rôle et comment il rend.

## Trois niveaux de responsabilité

Lisez la mise en page de haut vers le bas.

| Niveau | Responsabilité | Contrainte |
|:---|:---|:---|
| **Page** | Définit la limite du document et son conteneur extérieur | Impossible de nicher dans une autre page |
| **Section** | Groupe une partie significative de la page, comme une introduction, des avantages, des résultats ou des coordonnées | Ne charge pas les données ou n'effectue pas d'actions |
| ** Composante** | Représente un élément individuel à l'intérieur d'une section, tel qu'un bouton, une carte ou un champ | Ne contrôle pas ses frères et sœurs |

Choisissez un niveau selon ce que la pièce doit faire :

- Utilisez une **section** pour organiser les éléments adjacents et leur donner un thème partagé.
- Si une section sur un sujet unique apparaît sur plusieurs pages, enregistrez-la comme un **block**, un modèle de recette réutilisable. Voir [Bloc](/fr/guide/layouts/building/block/).
- Pour un élément d'interface utilisateur répétable, utilisez un **component** du catalogue.
- Pour un élément avec comportement et état, utilisez un composant **smart**. Voir [Composants intelligents et composites dans une disposition](/fr/guide/layouts/building/smart-component/#contrat-déclaratif).

Envelopper chaque paragraphe dans sa propre section ajoute une nidification inutile.

Par exemple, une section de catalogue peut contenir un titre et deux colonnes, une pour les filtres et une pour les cartes produit. Le bouton qui réinitialise les filtres est un composant. Ce document montre la structure :

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.fr.json" lang="json" title="Page, section et colonnes du catalogue"}
:::

## Type de noeud

Chaque noeud a un **type**. Son contrat déclare les données et les paramètres que le nœud accepte, ses emplacements, la façon dont il rend et les ressources dont il a besoin. Chaque [type manifeste](/fr/guide/layouts/reference/type-manifest/) définit un contrat. Ensemble, les manifestes forment le registre **type**. Le framework rejette les types de nœuds inconnus.

Les noms de type combinent un espace de nom et un nom, comme dans `layout.section`, `content.paragraph`, `smart.button`, et `project.product-card`.

## Types intégrés

Le framework comprend suffisamment de types intégrés pour construire une page sans définir les types personnalisés.

| Type | Objet | Produit |
|:---|:---|:---|
| `layout.page` | Racine de document avec une fente `default` | `<main>` |
| `layout.section` | Section sémantique avec un emplacement `default` | `<section>` |
| `layout.columns` | Colonnes avec un emplacement `columns` et un réglage `columns` de 1 à 12 | Grille des colonnes |
| `layout.container` | Partie d'une section avec sa propre largeur et un emplacement `default` | Conteneur `<div>` |
| `layout.grid` | Grille de blocs (son nom dans le catalogue) : cellules égales avec un emplacement `default`. Par défaut, trois colonnes sur tous les écrans et un écart de 5. Un bloc qui n’affiche rien ne reçoit pas de cellule. | Grille `<div>` |
| `layout.spacer` | Espace vertical avec un réglage `size` de 1 à 8 | `<div>` vide |
| `layout.area` | Zone éditable par l'auteur dans une mise en page | `<div>` |
| `content.heading` | Titre de niveau 1 à 6 avec texte structuré | `<h1>`–`<h6>` |
| `content.paragraph` | Paragraphe avec texte structuré | `<p>` |
| `layout.regions`, `layout.region` | Nommé [régions de page](/fr/guide/layouts/building/slots/#régions-de-la-page) | Marques de fabrique telles que `header`, `main`, et `aside` |
| `layout.scope` | Partage de parent pour [composants de connexion avec les itinéraires](/fr/guide/layouts/building/composite-smart-component/) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Bouton (un lien de style bouton avec `href`), bouton d'icône, badge et icône | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Forme enveloppant ses blocs (`method` est `post` ou `get`) et ses champs. Un champ non marqué obtient une étiquette de son nom (`name`, `phone`, `email`, `message`) ou le mot . | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, et un `<sf-button>` qui présente le formulaire |

Dans le catalogue de l’éditeur, deux blocs n’ont jamais le même nom, et la
recherche par nom insère exactement ce bloc : `layout.grid` est « Grille de
blocs », `form.select` est « Liste déroulante », `form.textarea` est « Champ
multiligne ».

La variante `accent` de `layout.section` définit le fond `accent` avec `bg-primary color-on-primary`. Le texte dans la section utilise des rôles `on-primary`.

Voir le registre de type dans la distribution `ui` (`distr/core/contracts/composition-types.v1.json`) pour la liste complète des types et des valeurs acceptées.

Chaque noeud intégré rend avec un attribut `data-sf-composition-id` égal à son ID de noeud. L'éditeur utilise cet attribut pour trouver le nœud sur le [toile](/fr/guide/layouts/editor/overview/#toile-et-espacement-intérieur). Un composant Smart rend comme son tag de composant sans cet attribut. Si un type personnalisé doit être sélectionnable dans l'éditeur, son render doit ajouter l'attribut.

Les types intégrés suivants acceptent ces paramètres :

| Type | Champs de nœuds | Options `presentation` |
|:---|:---|:---|
| `layout.page` | Fente `default` | — |
| `layout.section` | Fente `default` | Présélections `surface`, `contrast` et modifications `contained`, `spacious` |
| `layout.columns` | `props.columns` est un nombre entier de 1 à 12. La fente `columns` accepte 1 à 12 enfants. | Modificateurs `equal`, `responsive` |
| `content.heading` | `data.level` de 1 à 6, `data.content` pour le texte structuré, et `props.align` et `props.hidden` par point d'arrêt | — |
| `content.paragraph` | `data.content` pour le texte structuré et `props.align` et `props.hidden` par point d'arrêt | Modificateurs `lead`, `muted` |

Les emplacements `default` et `columns` acceptent les nœuds dans les catégories `layout`, `content` et `smart`.

Les transformateurs intégrés produisent la sortie suivante:

- `layout.columns` (1.1.0) utilise les utilitaires de grille SIMAI Framework. Il rend `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` et enveloppe chaque enfant de la fente `columns` dans `<div class="sf-composition-column">`. Chaque enfant est une colonne. Vous pouvez définir `columns` et `gap` par point d'arrêt: `"columns": {"xs": 1, "md": 2}` produit `grid-col-1 md:grid-col-2`. Une seule valeur comme `"columns": 2` s'applique sur tous les écrans, y compris les téléphones. Pour grouper plusieurs nœuds dans une colonne, ajouter un `layout.section` à la fente `columns` et mettre les nœuds dans sa fente `default`. Cette section groupe les frères et sœurs. Le render ne vérifie pas le nombre d'enfants contre `columns`. Avec `columns: 2`, un troisième enfant devient une troisième colonne sans diagnostic.
- Le manifeste de type valide `presentation`. Les préréglages et les modifications de section et de colonne ne apparaissent pas en HTML. Les modifications de paragraphe émettent des utilitaires : `lead` produit `text-large color-on-surface-variant`, et `muted` produit `color-on-surface-variant`.
- `content.heading` et `content.paragraph` rendent `<h1>` – `<h6>` et `<p>`. Sans paramètres, ces éléments n'ont pas de classes et utilisent les styles de texte par défaut. Le réglage `align` émet `text-start`, `text-center`, ou `text-end`. Le réglage `hidden` émet `hidden` ou `block`. Les deux points d'arrêt supportent. Par exemple, `"align": {"xs": "center", "md": "start"}` produit `text-center md:text-start`. Voir [Texte structuré](/fr/guide/layouts/content-and-data/structured-text/) pour les marques et liens de rendu.
- Avec les paramètres par défaut, `layout.section` (1.2.0) espacement des pages de sorties et un conteneur: `<section class="p-y-8">` avec les pièces `frame` et `content`. Voir [Section](/fr/guide/layouts/building/section/).
- `layout.page` émet toujours `<main>`. Si la page hôte a déjà un `<main>`, utilisez `layout.section` ou un autre type pour la racine du document.
- Pour les colonnes, `render()` liste `composition/layout` dans `assets`. La feuille de style de page fournit cette ressource. Il n'y a pas de fichier séparé avec ce nom dans la distribution.

### Colonnes sur écrans étroits

Depuis `layout.columns` 1.1.0, les utilitaires framework rendent la grille de colonne sans colonne personnalisée CSS. Une valeur numérique `columns` s'applique à toutes les largeurs. Pour empiler des colonnes sur les téléphones, définir le compte de colonne par point d'arrêt:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

La grille utilise le même [Points d'arrêt en tant que services publics](/fr/guide/utilities/conditions/#seuils-de-largeur-de-la-fenêtre) et prend `gap` de la [échelle d'espacement](/fr/guide/size-and-type/spacing-scale/). Les modificateurs `equal` et `responsive` ne apparaissent pas en HTML.
