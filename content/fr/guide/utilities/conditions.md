---
title: "Conditions d’application"
description: "Appliquez un utilitaire en fonction de la largeur de la fenêtre, de l’état de l’élément ou de la largeur de son conteneur."
---

# Conditions d’application

Une condition détermine **quand** un utilitaire s’applique : elle peut porter sur la largeur de la fenêtre, l’état de l’élément ou la largeur du conteneur. Écrivez-la devant le nom de classe et séparez-les par deux-points. Sans condition, la classe s’applique à toutes les largeurs et dans tous les états, sauf si une autre règle la remplace.

## Seuils de largeur de la fenêtre

Une condition de largeur active un utilitaire **à partir du seuil indiqué**. Commencez par définir la disposition des écrans étroits sans condition, puis ajoutez les changements pour les écrans plus larges.

| Condition | Largeur minimale | Niveau de l’échelle | Fenêtre type |
|:---|---:|:---|:---|
| Aucune | 0 | — | Téléphone, disposition de base |
| `sm:` | 32rém | `--sf-g6` | Grand téléphone ou fenêtre étroite |
| `md:` | 44rém | `--sf-h1` | Comprimé |
| `lg:` | 60rem | `--sf-h5` | Ordinateur portable ou de bureau |
| `xl:` | 72rem | `--sf-h8` | Grand écran de bureau |
| `xxl:` | 80rem | `--sf-i0` | Écran très large |

Les seuils correspondent à des niveaux de l’[échelle des dimensions](/fr/guide/size-and-type/scales/). Exprimés en `rem`, ils suivent la taille de police choisie dans le navigateur. Les variables `--sf-breakpoint-sm` à `--sf-breakpoint-xxl` renvoient aux mêmes niveaux : utilisez-les pour les largeurs qui doivent coïncider avec un seuil. Dans vos propres requêtes média CSS, utilisez directement les valeurs du tableau, car ces requêtes ne peuvent pas lire les variables.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

En dessous de `md`, les blocs forment une colonne. À partir de `md`, ils passent en ligne. À partir de `lg`, l’écart augmente.

Règles d’utilisation des seuils :

- Chaque condition ne s'applique qu'à sa propre classe. Le préfixe `md:` sur une classe n'a aucun effet sur les classes adjacentes.
- Les règles sont chargées dans l’ordre croissant : styles de base, puis `sm`, `md`, `lg`, `xl` et `xxl`. Une fois le seuil supérieur atteint, sa règle l’emporte sur celle du seuil inférieur. L’ordre des noms dans l’attribut `class` ne change rien.
- Les variantes par largeur existent pour l’affichage, la disposition, les dimensions, l’espacement, l’alignement et le positionnement. Les couleurs de texte et de fond n’en proposent pas. Consultez la [Ligne « Conditions » du référentiel](#la-ligne-conditions-du-référentiel) pour connaître les variantes d’une famille.

## Modes mobile et bureau

Aux cinq seuils s’ajoutent deux modes de dimensionnement : le mode **mobile** en dessous de 60rem et le mode **bureau** à partir de 60rem, soit le seuil `lg`. Le mode change les **valeurs des variables** : les espacements, le corps du texte et la hauteur des contrôles augmentent sur ordinateur. Les noms de classes ne comportent aucun préfixe `mobile:` ou `desktop:`.

Le même balisage `p-2 gap-1 text-3` produit une mise en page plus compacte sur téléphone et plus aérée sur ordinateur. Réservez les conditions de largeur aux changements de **structure**, par exemple passer d’une colonne à une ligne ou révéler un élément masqué. Pour les dimensions, voir [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/).

## États de l’élément

Une condition d'état active un utilitaire alors que l'élément est dans un état particulier :

| Condition | Condition d’activation |
|:---|:---|
| `hover:` | Le pointeur survole l’élément. |
| `focus-visible:` | L’élément reçoit le focus au clavier. |
| `focus:` | L’élément a le focus, y compris après un clic. |
| `active:` | L’utilisateur maintient l’élément enfoncé. |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Enregistrer
</button>
```

Dans `bg-primary hover:bg-primary`, les deux classes ont des fonctions distinctes. Pour une couleur de fond, une variante d’état utilise la **variable d’état** du rôle : `hover:bg-primary` lit `var(--sf-primary-hover)`, et `active:bg-primary` lit `var(--sf-primary-active)`. Le thème fournit donc les couleurs de survol et d’appui. Les utilitaires de couleur du texte et des bordures conservent leur variable d’origine : `hover:color-primary` utilise `var(--sf-primary)`, et `hover:border-primary` utilise `var(--sf-primary-outline)`.

Les variantes d’état existent pour les couleurs du texte, du fond et des bordures, le remplissage et le trait SVG, les ombres, l’opacité, les filtres, les transformations, la graisse de police et les contours de focus. Certaines familles proposent uniquement `hover:` ; d’autres proposent aussi `focus:`, `focus-visible:` et `active:`. L’espacement, les dimensions et la disposition n’ont pas de variantes d’état : survoler un élément ne le redimensionne pas et ne déplace pas ses voisins.

**Utilisez `focus-visible:` pour les indicateurs de focus.** Les composants du framework affichent le contour lors de la navigation au clavier. La variante `focus:` s’active aussi après un clic de souris. Pour dessiner l’indicateur de focus, utilisez par exemple `focus-visible:ring-2` ou `focus-visible:outline-primary`. Voir [Indicateur de focus](/fr/guide/size-and-type/focus/).

Rendez les informations importantes accessibles sans survol, y compris sur écran tactile. Si une couleur signale un état, accompagnez-la d’un texte, d’une forme ou d’une icône.

## Largeur du conteneur

Les seuils de largeur de la fenêtre mesurent la **fenêtre du navigateur**. Or, un même bloc peut apparaître dans une large zone principale ou une barre latérale étroite. Une condition de **largeur du conteneur** l’adapte à l’espace qu’il occupe réellement.

Déclarez le conteneur avec `query-container`. Ses descendants peuvent alors utiliser `cq-sm:`, `cq-md:`, `cq-lg:` et `cq-xl:`. Leurs seuils respectifs correspondent à `sm`, `md`, `lg` et `xl`, mesurés par rapport à la largeur du conteneur.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

Si des conteneurs sont imbriqués, vous pouvez nommer celui à mesurer. Avec `query-container/sidebar`, la condition `cq-md/sidebar:flex-row` se réfère au conteneur le plus proche portant ce nom. Le contrat du framework définit les noms autorisés ; il ne prévoit actuellement que `sidebar`.

Les conditions de conteneur s’appliquent à l’affichage, à la direction et au retour à la ligne en flex, aux espacements, aux colonnes de grille, à `justify-*` et à `items-cross-*`. Écrivez `cq-sm:justify-between` dans le balisage : Loader l’associe à la classe `cq-sm:content-main-between` de la feuille de style. Ces utilitaires permettent au bloc de s’adapter à l’espace qu’il occupe.

Les requêtes de conteneur fonctionnent aussi lorsque l’utilisateur redimensionne un panneau voisin, par exemple un menu muni d’une [poignée de redimensionnement](/fr/smart/overlays/resizer/). La largeur de la fenêtre reste constante : `md:` ne détecte donc pas la perte de place du contenu. Déclarez la zone de contenu comme conteneur (`<main class="query-container">`) et utilisez les conditions `cq-*` pour sa disposition interne.

## La ligne « Conditions » du référentiel

Sur chaque page de référence de l'utilitaire, la ligne **Conditions** sous le tableau de classe énumère les conditions que la famille prend en charge :

```text
Conditions : largeur de la fenêtre — sm:, md:, lg:, xl:, xxl: ; états — aucun. Exemple : sm:svg-1/4.
Conditions : largeur de la fenêtre — aucune ; états — active:, hover:. Exemple : active:bg-surface-container.
```

- **Largeur de la fenêtre** énumère les [seuils de largeur](#seuils-de-largeur-de-la-fenêtre) pris en charge. Si la liste va de `sm:` à `xxl:`, chacun de ces préfixes peut s’appliquer à la famille, par exemple dans `md:p-2` ou `xl:hidden`. La mention « Aucun » signifie que la classe s’applique à toute largeur et qu’aucune variante adaptative telle que `md:bg-primary` n’existe.
- **États** énumère les [états de l’élément](#états-de-l-élément) pris en charge. Si seul `hover:` figure dans la liste, la famille ne propose ni `focus:` ni `active:`.
- **Exemple** montre une classe de cette famille avec une condition prise en charge.

Sur la [page de référence sur les requêtes de conteneur](/fr/utilities/layout/query-layout/), cette ligne indique les conditions de largeur de conteneur de `cq-sm:` à `cq-xl:` ainsi que leurs variantes nommées `/sidebar` (voir [Largeur du conteneur](#largeur-du-conteneur)).

Si une condition est absente de cette ligne, sa classe est absente des feuilles de style. Loader ne trouvera aucun module correspondant, et la classe n'aura aucun effet. Voir [Correspondance exacte des classes](/fr/guide/utilities/loading/#correspondance-exacte-des-classes).

## Une condition par classe

Une classe n’accepte qu’une condition. Loader ne reconnaît pas de combinaisons telles que `md:hover:bg-primary` ou `cq-sm:hover:flex-row`. Pour appliquer un style de survol uniquement sur grand écran, utilisez un composant ou du CSS propre au projet. Voir [Utilitaires et composants](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants).

## Thème et sens de l’écriture

Les thèmes et la direction d'écriture fonctionnent sans préfixes conditionnels.

**Thème.** Définissez `theme-light` ou `theme-dark` sur la racine de la page ou sur un conteneur. Les rôles de couleur y changent automatiquement : `bg-surface-container` fonctionne dans les deux thèmes, sans variante `dark:bg-…`. Voir [Thèmes](/fr/guide/colour/themes/#thèmes).

**Sens de l’écriture.** Les utilitaires de côté et d’alignement utilisent des noms logiques (`inline-start`, `inline-end`, `start`, `end`). Définissez `dir` sur le document ou le conteneur : les mêmes classes inversent alors leur disposition automatiquement. Pour les anciens navigateurs, la compilation ajoute des règles de secours utilisant des côtés physiques et tenant compte de `dir`. Aucun préfixe `rtl:…` n’est nécessaire.

Un côté physique peut compter lorsqu’on travaille avec des coordonnées ou un geste de glisser-déposer. Dans ce cas, écrivez une règle CSS propre au projet.

**Voir aussi:** [Thèmes](/fr/guide/colour/themes/#thèmes), [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/), [Indicateur de focus](/fr/guide/size-and-type/focus/), et [Utilitaires et composants](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants).
