---
title: "Mise en page"
description: "Disposez les éléments en ligne, en colonne ou en grille à l’aide des utilitaires de mise en page."
---

# Mise en page

Les utilitaires permettent de disposer les éléments en ligne, en colonne ou en grille directement dans le balisage. Cette page présente flexbox, les grilles, le conteneur de page, les espacements et la visibilité.

## Disposer les éléments d’un composant dans le balisage

**Le CSS du composant habille ses éléments ; les utilitaires de mise en page les positionnent.** Le composant fournit couleur, dimensions, bordures et rayons des angles. Pour disposer ses éléments dans un conteneur flex, ajoutez les utilitaires au balisage.

La même partie peut apparaître dans différentes compositions. La personne qui construit la page choisit l'arrangement, tandis que le composant définit son apparence.

L’oubli d’une classe ne provoque aucune erreur. Si le conteneur ou l’alignement manque, les éléments peuvent simplement se retrouver dans un angle.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

Dans la première ligne, le point du bouton radio apparaît dans un angle du cercle. Dans la deuxième, il est centré.

Les composants intelligents génèrent leur propre balisage (voir [Balisage et modèles](/fr/guide/smart-components/markup/)). Vérifiez les classes de mise en page où vous écrivez vous-même le balisage, y compris les modèles de projet, les exemples et les pages.

**Indications dans le code source.** Dans le CSS, le commentaire `utility-hint` placé au-dessus d’une règle de composant énumère les utilitaires prévus par la maquette. On peut omettre les valeurs par défaut comme `flex-row`, `flex-nowrap` et `justify-start`. En revanche, indiquez `flex` et les classes nécessaires pour la disposition en colonne, le retour à la ligne ou un alignement autre que celui de départ. Le commentaire emploie `.items-center` pour l’axe transversal. Dans le balisage, utilisez `items-cross-center` comme dans les exemples du référentiel : `items-center` applique `place-items: center` aux deux axes.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Vérifier le rendu.** La disposition peut provenir d’un utilitaire, du CSS du projet, d’un style en ligne ou d’un modificateur. Le CSS distribué imbrique aussi `@supports`, `@layer` et `:where()`. Pour examiner les valeurs effectivement calculées par le navigateur, chargez le script fourni avec la documentation :

```html
<script src="/fr/assets/tools/layout-check.js"></script>
```

Vous pouvez aussi coller le script dans la console du navigateur. Il y affiche les résultats et `sfLayoutCheck()` les renvoie dans un tableau. Passez-lui un élément racine pour limiter l’analyse à une partie de la page. Le script ne laisse aucune modification sur la page et ne transmet aucune donnée. Utilisez-le en développement et excluez-le de la version de production.

Le vérificateur signale deux cas qu'il peut établir à partir de la page rendue :

- L’élément est un conteneur, mais son alignement conserve la valeur par défaut. L’alignement prévu par la maquette ne s’applique donc pas.
- L'élément a un `gap` mais n'est pas un conteneur de mise en page, donc l'écart entre ses parties n'a aucun effet.

Un modificateur peut choisir une autre disposition : `sf-menu--horizontal` place par exemple un menu en ligne. Le script retire temporairement les modificateurs de l’élément et observe la valeur calculée. Si elle change, le modificateur est à l’origine du choix. La page peut aussi obtenir la disposition voulue via `text-align`, des marges ou la grille du parent. Le script ignore les éléments masqués et les libellés dépourvus d’enfants.

## Flex : lignes et colonnes

Utilisez un conteneur flexible pour organiser les éléments le long d'un axe.

| Tâche | Services publics |
|:---|:---|
| Activer flexbox | `flex`, `inline-flex` |
| Choisir la direction | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Autoriser le retour à la ligne | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Espacer les éléments | `gap-*`, `gap-x-*`, `gap-y-*` |
| Aligner sur l’axe principal | `justify-start`, `justify-center`, `justify-between`… |
| Aligner sur l’axe transversal | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Aligner sur les deux axes | `center-center`, `start-center`, `end-end`… |
| Régler la taille des éléments flexibles | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Aligner un élément | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Titre</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Action</span>
  </button>
</div>
```

**Axes principal et transversal.** L’axe `main` suit le sens de disposition des éléments. L’axe `cross` lui est perpendiculaire. Avec `flex-col`, l’axe principal est vertical : `justify-center` centre donc les éléments verticalement. Des noms comme `items-cross-*` et `self-cross-*` désignent explicitement l’axe transversal.

Utilisez les utilitaires `justify-*` pour l'alignement de l'axe principal.

Lisez des raccourcis à deux axes comme `center-center` dans l'ordre de l'axe principal et de l'axe transversal. Par exemple, `start-center` aligne les éléments au début de l'axe principal et au centre de l'axe transversal.

## Grid : mettre en page sur deux axes

Utiliser la grille lorsque les éléments doivent être alignés sur les deux axes.

| Tâche | Services publics |
|:---|:---|
| Activer la grille | `grid`, `inline-grid` |
| Définir le nombre de colonnes | `grid-col-1` par `grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Placer un élément | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Définir les pistes implicites et le placement automatique | `auto-cols-fr`, `auto-rows-min`, `grid-flow-*` |
| Régler les espacements | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` crée trois colonnes égales à l’aide de `repeat(3, minmax(0, 1fr))`. Le contenu ne peut pas élargir une colonne au-delà de sa part. Avec `subgrid`, une grille imbriquée peut s’aligner sur les colonnes du parent.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Conteneur de page

`container` occupe la largeur disponible et ajoute un espacement intérieur sur les côtés. Sa largeur maximale et cet espacement augmentent aux seuils successifs. Utilisez-le pour contenir le contenu principal. Ajoutez `m-inline-auto` pour le centrer : le conteneur ne définit lui-même aucune marge.

Une classe telle que `sm:container` ou `md:container` occupe toute la largeur avant le seuil indiqué. À partir de ce seuil, sa largeur est plafonnée à la valeur correspondante, même si l’écran continue de s’élargir.

Sur ordinateur, les classes de `max-container-1` à `max-container-8` placées sur un ancêtre limitent la largeur de chaque `container` qu’il contient. Ces limites suivent les niveaux `--sf-h5` à `--sf-i4` de l’échelle des dimensions : une classe sur le conteneur extérieur suffit pour fixer la largeur du contenu de toute une section.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

Pour des mises en page complètes avec en-têtes, barres latérales et régions de contenu, voir [Dispositions et composition](/fr/guide/layouts/) et [Zones de page](/fr/guide/layouts/building/slots/#régions-de-la-page). Les utilitaires de mise en page fournissent les blocs de construction.

### Exemple : en-tête, section d’accueil et cartes

Vous pouvez construire une page simple directement à partir des utilitaires et des composants existants sans document de composition :

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Nom du projet</a>
    <nav aria-label="Menu principal">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Catalogue</a></li>
        <li><a href="/contacts/">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">Titre d’accueil</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">Expliquez en une phrase ce que les visiteurs trouveront ici.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">Commencer</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">Première carte</h2>
      <p class="m-0 color-on-surface-variant">Courte description.</p>
    </li>
    <!-- cartes suivantes -->
  </ul>
</main>
```

Le contenu est centré dans le conteneur. Sur écran étroit, le menu de l’en-tête peut passer à la ligne. À partir de `md`, la section d’accueil occupe deux tiers de la largeur disponible. Les cartes se placent sur une colonne sur téléphone, deux à partir de `md` et trois à partir de `lg`. Espacements et marges intérieures suivent l’échelle et augmentent automatiquement sur ordinateur. L’appel à l’action mène à une autre page : il s’agit donc d’un lien utilisant les classes d’un bouton. Voir [Accessibilité des éléments](/fr/guide/components/surfaces-and-accessibility/).

Pour replier le menu derrière un bouton sur écran étroit, il faut gérer l’interaction. Utilisez un composant ou un script du projet, par exemple pour ouvrir un [panneau latéral](/fr/smart/overlays/drawer/) contenant le menu.

## Espacements avec `gap`, `space` et les marges

Choisissez l’utilitaire en fonction de l’élément qui doit porter l’espacement :

- ** `gap-*` ** est le choix habituel pour la flexbox et la grille. Réglez `gap-*`, `gap-x-*`, ou `gap-y-*` sur le conteneur pour espacer ses enfants.
- ** `space-x-*` et `space-y-*` ** fonctionnent en flux normal à l'extérieur de flexbox et de la grille. Ils ajoutent une marge à chaque enfant après le premier.
- ** `m-*` ** ajoute une marge à un élément individuel lorsque l'espacement appartient à cet élément.

## Visibilité et impression

`hidden` supprime un élément de la mise en page. `invisible` le cache tout en préservant son espace. Combinez les utilitaires d'affichage avec un point d'arrêt pour une visibilité réactive. Par exemple, `hidden lg:block` montre un élément uniquement sur le bureau.

`sr-only` cache visuellement un élément tout en le gardant disponible pour les lecteurs d'écran. `not-sr-only` le rend à nouveau visible. Pour l'impression, utilisez `print-hidden`, `print-block`, ou `print-flex`.

**Voir aussi :** [Anatomie des composants](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états), [Balisage et modèles](/fr/guide/smart-components/markup/), et [Zones de page](/fr/guide/layouts/building/slots/#régions-de-la-page).
