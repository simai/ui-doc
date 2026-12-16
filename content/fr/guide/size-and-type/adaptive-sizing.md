---
title: "Dimensionnement adaptatif"
description: "Adaptez les contrôles aux écrans mobiles et de bureau avec les variables communes, sans écrire de requête média pour chaque composant."
---

# Dimensionnement adaptatif

Une dimension adaptative possède deux valeurs, l’une pour mobile, l’autre pour ordinateur. La variable passe automatiquement de l’une à l’autre : une seule règle suffit donc à chaque composant.

## Deux modes

Le framework a les modes **mobile** et **desktop**. Le point d'arrêt de la vue est `60rem`, le même que le [Préfixe `lg`](/fr/guide/utilities/conditions/#seuils-de-largeur-de-la-fenêtre). Sizes switch une fois à ce point d'arrêt, sans valeurs intermédiaires.

Chaque étape réactive stocke un mobile et une valeur de bureau. Le composant lit la variable de rôle :

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

Lorsque le mode change, le jeton change de valeur et la règle du composant reste la même.

- Évitez les règles de dimensionnement spécifiques aux composants dans `@media`. Un point d'arrêt séparé peut mettre le composant hors d'alignement avec ses voisins.

## Ce qui change

| Famille | Étape | Mobile | Bureau |
|:---|:---|---:|---:|
| Taille des polices | `--sf-text--size-1` | 14 px | 16 px |
| Hauteur de ligne | `--sf-text--height-1` | 20 px | 24 px |
| Espacement | `--sf-space-1` | 12 px | 16 px |
| Espacement | `--sf-space-4` | 24 px | 32 px |
| Hauteur du contrôle | `--sf-ui-1--control-height` | 36 px | 40 px |
| Rayon des angles | `--sf-radius-3` | 16 px | 24 px |

Les petites étapes ont souvent la même valeur dans les deux modes : `--sf-space-1/4` est de 4 px et `--sf-text--size-1/3` est de 12 px. Les étapes plus grandes tendent à différer davantage. Un cap peut se rétrécir sur un téléphone, tandis qu'une étiquette de contrôle peut déjà être à la plus petite taille lisible.

Consultez le [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) pour chaque paire mobile et de bureau, et le [Tableau des espacements](/fr/guide/size-and-type/spacing-scale/) pour l’espacement des étapes.

## Règles de dimensionnement vertical

Le contrat lisible par machine `simai.vertical-sizing` définit les valeurs de texte, d'espacement et de hauteur de contrôle dans `src/core/contracts/adaptive-sizing.v1.json` dans la source de framework. La compilation génère des variables à partir de ce fichier. La vérification `npm run adaptive-sizing:check` vérifie qu'elles correspondent au contrat.

- Modifiez le contrat : la compilation écrase les modifications apportées à la main aux fichiers générés.

Le contrat couvre:

- La taille de la police racine : `rem` du navigateur reste la même dans les deux modes.
- Le seuil de largeur de la fenêtre.
- Taille de la police et hauteur de ligne.
- La hauteur des contrôles et leur espacement intérieur vertical.
- Espacement vertical et rythme.

Les mesures suivantes peuvent varier d'un composant à l'autre :

- Le retrait des niveaux de menu imbriqués.
- L’espacement intérieur horizontal.
- Largeur du conteneur et marges de page.

Ces mesures proviennent également d'échelles. Lorsqu'une correspondance précise est requise, comme pour un champ et sa liste déroulante, le [standard de géométrie](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) le définit.

## Deux échelles pour les icônes

La taille d'une icône dépend de l'endroit où elle apparaît :

- Une icône **standalone** utilise l'échelle `--sf-icon-size-*` fixe. Sa taille reste la même dans les deux modes.
- Un **icon à l'intérieur d'un contrôle** utilise le [la hauteur de ligne de commande](/fr/guide/size-and-type/size-ladder/#un-même-niveau-pour-plusieurs-composants), donc il se rétrécit avec le texte sur des écrans étroits. Voir [Taille des icônes](/fr/guide/colour/design-tokens/#taille-des-icônes) pour la règle et un exemple.

L’échelle fixe des icônes suit les corps de texte sur ordinateur. Par exemple, `--sf-icon-size-1` et `--sf-text--size-1` valent tous deux 16 px. À l’intérieur d’un contrôle, l’icône suit la hauteur de ligne : elle est donc plus grande qu’une icône isolée de même niveau. Au niveau `1` sur ordinateur, l’icône du contrôle mesure 24 px.

## Voir aussi

- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — hauteur du contrôle à chaque étape.
- [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) — exigences de géométrie.
- [Seuils de largeur de la fenêtre](/fr/guide/utilities/conditions/#seuils-de-largeur-de-la-fenêtre) — préfixes de largeur de la vue.
- [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) — valeurs mobiles et bureau pour chaque étape.
