---
title: "Couches du framework"
description: "Choisissez la couche adaptée à votre tâche, des tokens de design à la mise en page complète."
---

# Couches du framework

SIMAI Framework propose des tokens de design, des utilitaires, des composants, des composants intelligents et des mises en page. Chaque couche a un rôle précis. Cette page explique quand utiliser chacune d’elles.

## Couches du framework

Chaque couche s’appuie sur les précédentes. Vous pouvez aussi utiliser directement ces couches de base.

| Couche | Ce qu’elle fournit | Exemple | Quand l’utiliser |
|:---|:---|:---|:---|
| Tokens de design (Core) | Valeurs communes pour les couleurs, tailles, espacements, polices et thèmes | `--sf-primary`, `--sf-space-1` | Partout : ils servent de base aux autres couches. |
| Utilitaires | Une propriété CSS par classe | `p-4`, `gap-2`, `bg-surface-container` | Pour la disposition ou un réglage de style ponctuel |
| Composants | Structure HTML et styles réutilisables pour un élément | `.sf-button` | Pour donner un aspect cohérent à un élément au comportement natif |
| Composants intelligents | Élément personnalisé avec comportement, état et événements | `<sf-button>`, `<sf-tabs>` | Pour gérer la saisie, les états, les événements ou les données |
| Composants intelligents composés | Plusieurs composants intelligents qui coordonnent leurs interactions | `<sf-input-date>` ou tableau avec recherche et filtres | Pour réutiliser une interaction complète |
| Mises en page | Page complète sous forme de données vérifiables | Document de page JSON | Pour gérer la structure d’une page |

### Tokens de design et Core

**Core** est indispensable. Il fournit les styles de base, les tokens de design, les thèmes, l’ordre des couches de cascade et le chargeur.

Un **token de design** est une propriété CSS personnalisée dont le nom commence par `--sf-`. Il représente une décision de design. Il en existe deux catégories :

- Les **primitives** contiennent des valeurs brutes, par exemple les nuances d’une palette (`--sf-primary-40`, `--sf-neutral-90`) ou les échelons de l’échelle des tailles.
- Les **rôles** nomment les valeurs d’après leur usage : couleur principale (`--sf-primary`), texte sur une surface (`--sf-on-surface`), contour d’un contrôle (`--sf-outline`) ou premier échelon d’espacement (`--sf-space-1`).

Un rôle renvoie à une primitive. Par exemple, Core définit la couleur principale ainsi :

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Les thèmes clair et sombre peuvent donc attribuer des valeurs différentes au même rôle. Utilisez les rôles dans votre balisage. Core lit la classe `theme-light` ou `theme-dark` de l’élément `<html>`. Par défaut, il suit la préférence du système.

Les styles du framework suivent un ordre de cascade fixe : `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, puis `sf.states`. Entre deux couches, cet ordre prime sur la spécificité des sélecteurs. Voir [Tokens, couleurs et thèmes](/fr/guide/colour/), notamment les [tokens de design](/fr/guide/colour/design-tokens/), les [couches de cascade](/fr/guide/colour/cascade-layers/) et les [thèmes](/fr/guide/colour/themes/#thèmes). Pour personnaliser l’apparence, voir [Modifier le design](/fr/guide/colour/themes/#modification-de-la-conception). Pour les dimensions, voir l’[échelle de tailles](/fr/guide/size-and-type/size-ladder/).

### Utilitaires

Un **utilitaire** est une classe CSS courte qui règle une seule propriété, par exemple l’espacement, la couleur, le rayon des angles, l’alignement ou la taille des caractères. Sa valeur provient d’un token : `gap-2` correspond à `gap: var(--sf-space-2)` et peut donc varier au lieu de rester fixé à 16 pixels.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Titre</h1>
  <p class="color-on-surface-variant">Texte de la page.</p>
</div>
```

#### Exemple

Les utilitaires suffisent pour régler l’espacement et la disposition des éléments de ce panneau.

:::example {id="guide/utility-panel" label="Espacement et alignement"}
:::

Les noms des utilitaires omettent le préfixe `sf-` des composants. Un utilitaire peut être conditionnel : par exemple, `md:gap-2` s’applique à partir d’une largeur donnée de la fenêtre. Voir les [noms des utilitaires](/fr/guide/utilities/naming/), les [conditions](/fr/guide/utilities/conditions/) et la [mise en page](/fr/guide/utilities/layout/).

### Composants

Un **composant** fournit une structure HTML, des styles et des variantes réutilisables pour un bouton, un champ, une carte ou des onglets. Ses classes commencent par `sf-`. Un double trait d’union introduit le nom d’une variante :

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Enregistrer</span>
</button>
```

Votre projet fournit le balisage. Le framework définit l’apparence et, au besoin, une interaction simple comme l’ouverture ou la fermeture. Les composants partagent les tokens des utilitaires et suivent ainsi le thème actif et la même échelle de tailles. La référence de chaque composant répertorie ses classes, ses variantes et ses états.

#### Exemple

:::example {id="components/buttons/basic" label="Bouton à base de classes"}
:::

Voir l’[anatomie d’un composant : racine, parties, modificateurs et états](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états) et les [paramètres communs des composants](/fr/guide/components/settings/#réglages-communs-aux-composants).

### Composants intelligents

Un **composant intelligent** est un élément HTML personnalisé qui se charge automatiquement, lit ses paramètres, gère son état, actualise son rendu et émet des événements lors des interactions.

```html
<sf-button text="Enregistrer" scheme="primary" size="1"></sf-button>
```

Par exemple, le filtre d’un catalogue affiche les options choisies et signale chaque changement par un événement. L’application le reçoit, demande les produits correspondants et renvoie les résultats à l’interface.

:::internal_preview {size="tall" title="Bouton intelligent"}
[Ouvrir la démonstration](/fr/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.fr.html" lang="html" title="index.html"}
:::

Le composant à base de classes définit l’apparence. Le composant intelligent lui ajoute un comportement et produit le même balisage avec les mêmes classes. Un bouton intelligent a donc le même aspect que son équivalent à base de classes.

Les couches partagent les mêmes noms de paramètres : `appearance` définit l’aspect, `status` l’état communiqué, `kind` le type, `size` l’échelon de taille et `scheme` la couleur sémantique. Chaque composant intelligent possède un **manifeste**, un fichier lisible par machine qui décrit ses paramètres, événements, états et niveau de maturité. Voir les [composants intelligents](/fr/guide/smart-components/), leur [modèle](/fr/guide/smart-components/model/) et leur [dossier et manifeste](/fr/guide/smart-components/folder/).

### Composants intelligents composés

Un **composant intelligent composé** coordonne plusieurs composants pour accomplir une tâche. Un tableau peut réunir recherche, filtres, tri et pagination. Un sélecteur de date (`<sf-input-date>`) réunit un champ, des boutons et un calendrier.

Un sélecteur de produit peut réunir variantes, prix, disponibilité et bouton d’achat. Choisir une variante met à jour les autres éléments tout en préservant leur apparence et leur comportement.

:::internal_preview {size="tall" title="Composant intelligent composé"}
[Ouvrir la démonstration](/fr/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.fr.js" lang="javascript" title="index.js"}
:::

Le composant synchronise ses éléments. Le projet gère les données, les droits et les décisions. Par exemple, le composant signale une demande de suppression de lignes. L’application décide si elle est autorisée et renvoie le résultat. Voir les [assemblages](/fr/guide/smart-components/assemblies/) et les [données serveur](/fr/guide/smart-components/data/).

Le framework fournit des composants composés génériques. Chaque produit maintient et distribue ses composants spécialisés, par exemple une vue de fiche d’administration, dans un [paquet de composants du produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits). Ils accèdent aux données par un [port public du framework](/fr/guide/smart-components/data/#port).

### Mises en page et blocs

Une **mise en page** décrit une page sous forme d’un document JSON conforme au schéma `simai.composition.document`. Le document énumère les sections, colonnes et composants dans l’ordre de la page. Core transforme cet arbre en HTML via l’API navigateur `SF.Composition`. La mise en page référence les données. Le projet gère ces données, les droits et les opérations.

Utilisez HTML pour une page ordinaire. Adoptez un document de mise en page si vous devez enregistrer sa structure, l’échanger entre systèmes, la modifier avec un éditeur ou l’assembler selon les paramètres du site. Voir [Mises en page et composition](/fr/guide/layouts/).

Dans un catalogue, par exemple, le nœud racine représente la page, une section contient le titre et des colonnes séparent les filtres des fiches produit. Une référence indique au projet quels produits récupérer. Les enregistrements, les droits et les opérations restent dans le projet.

:::internal_preview {size="tall" title="Catalogue construit à partir d’une mise en page JSON"}
[Ouvrir la démonstration](/fr/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.fr.json" lang="json" title="Mise en page du catalogue en JSON"}
:::

Un **bloc** est un exemple d’agencement conçu pour un usage précis : bandeau d’accueil, liste d’avantages ou présentation de produits. Le projet peut l’enregistrer comme modèle de recette et le réutiliser. Voir les [modèles, insertions et variantes](/fr/guide/layouts/building/recipe-templates-and-variants/). Un bloc est composé des mêmes sections, colonnes et composants que toute autre mise en page. Il ne requiert ni type, ni couche, ni schéma supplémentaire.

Le bloc HTML propre au projet réunit ici un titre, une description, un prix et un bouton sans introduire de type dans le framework.

:::internal_preview {size="tall" title="Bloc produit"}
[Ouvrir la démonstration](/fr/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.fr.html" lang="html" title="index.html"}
:::

### Comment les couches s’articulent

Suivons un bouton d’une couche à l’autre.

1. Le token `--sf-primary` contient la couleur principale. Sa valeur change en mode sombre.
2. Les utilitaires et les styles des composants lisent les couleurs et les espacements dans les tokens.
3. La classe `sf-button` utilise ces styles pour afficher un bouton.
4. L’élément `<sf-button>` produit le même balisage avec la classe `sf-button` et ajoute des événements ainsi que des états de chargement et de désactivation.
5. Un composant composé place ces boutons dans une barre d’actions liée à la sélection des lignes d’un tableau.
6. La mise en page détermine la position du tableau dans la page.

**Une modification dans une couche inférieure se répercute dans les couches qui en dépendent.** Modifier un rôle actualise les utilitaires, les composants et les composants intelligents qui l’utilisent, sans modification du projet.

## Choisir une couche

**Choisissez la couche la plus simple qui couvre toute la tâche sans duplication.**

- Pour régler une propriété comme l’espacement, la couleur ou l’alignement, utilisez un utilitaire.
- Pour donner une apparence cohérente à un élément récurrent, utilisez un composant.
- Pour gérer la saisie, les états, les événements ou les données, utilisez un composant intelligent.
- Pour réutiliser une interaction qui mobilise plusieurs éléments, utilisez un composant intelligent composé.
- Pour stocker et assembler la structure d’une page sous forme de données, utilisez une mise en page.

Un libellé statique peut rester en HTML. Pour ajuster un espacement, même dans un composant, un utilitaire suffit.
