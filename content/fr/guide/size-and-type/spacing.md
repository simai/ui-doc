---
title: "Espacement"
description: "Réglez la distance entre les éléments apparentés et l’espacement intérieur des conteneurs et des contrôles."
---

# Espacement

L'espacement sert deux buts. Un **gap** montre à quel point les éléments voisins sont liés. **Padding** sépare le contenu du bord de son conteneur. Cette page explique comment choisir les deux de l'échelle partagée.

## Échelle d'espacement

Tous les écarts utilisent l'échelle réactive `--sf-space-*`. Ses étapes, `0`, `1/4`, `1/3`, `1/2`, et `1` jusqu'à `8`, utilisent la même notation que le [étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels). Étape `1` fournit un écart standard proche de la taille de la police du corps de texte.

| Étape | Mobile | Bureau |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

Pour le tableau complet, voir la [Tableau des espacements](/fr/guide/size-and-type/spacing-scale/). Espacement intérieur, marge et utilitaires de gap (`p-*`, `m-*`, `gap-*`, et `space-y-*`) utiliser cette échelle. Par exemple, `gap-2` définit `gap: var(--sf-space-2)`. Voir [Noms d'utilité](/fr/guide/utilities/naming/) et [Valeurs](/fr/guide/utilities/values/) pour la syntaxe.

- Utilisez l'échelle partagée `--sf-space-*`. Ajout d'une autre échelle numérique laisse deux séries d'intervalles à maintenir.

## Définir l’espacement sur le parent

Par défaut, un composant **ne fixe pas sa propre marge extérieure**. Un écart décrit la relation entre deux voisins. La même carte peut s'asseoir plus près de ses voisins dans une barre latérale que dans un flux. Le parent contrôle cet espacement.

Choisissez le rôle d'espacement selon la relation entre les éléments voisins :

| Jeton | Rôle | Relations | En dessous de `lg` | À partir de `lg` |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | Flux de texte normal | 12px | 16px |
| `--sf-content--space-related` | `related` | Items étroitement liés dans un bloc | 16px | 20px |
| `--sf-content--space-block` | `block` | Blocs indépendants dans une seule section | 16px | 24px |
| `--sf-content--space-section` | `section` | Début d'une nouvelle section | 24px | 32px |

Choisissez un écart comme suit :

- Entre les passages adjacents du texte, utilisez `--sf-content--space-text`.
- Entre une étiquette, un contrôle ou une note dans un bloc, utilisez `--sf-content--space-related`.
- Entre les blocs indépendants tels que tables, avis, exemples ou cartes, utilisez `--sf-content--space-block`.
- Avant une nouvelle section, utilisez `--sf-content--space-section`.

Chaque rôle tire parti d'une étape de l'échelle `--sf-space-*`. Par défaut, l'utilitaire correspondant donne le même écart :

| Rôle | Échelle | Utilité des écarts |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

Par exemple, utilisez `flex flex-col gap-3` pour empiler des blocs indépendants dans une section. Si votre projet remplace un rôle, l'utilitaire lit toujours l'étape d'échelle originale. Dans ce cas, référencez le rôle dans CSS comme indiqué ci-dessous.

Réglez l'écart **une fois entre voisins**. Évitez d'ajouter la marge inférieure du premier bloc à la marge supérieure du prochain.

Dans cette mise en page de l'article, seule la marge supérieure du prochain frère établit l'écart :

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

Ces sélecteurs appartiennent au projet d'exemple. Le framework ne nécessite pas une classe d'emballage spécifique.

## Flux de texte

Le framework applique l’espacement au HTML ordinaire :

- Les paragraphes, les listes, les tableaux et les citations reçoivent une marge inférieure de `--sf-text--space-bottom`, l'écart de texte.
- Les en-têtes `h2` par `h6` reçoivent une marge supérieure de `--sf-heading--space-top`, l'écart de section, et une marge inférieure de `--sf-heading--space-bottom`, l'écart de texte.
- Un `h1` n'a pas de marge supérieure parce qu'il démarre habituellement la page.

L'écart plus important avant un en-tête marque une nouvelle section. L'écart plus petit après qu'il maintient le en-tête groupé avec son texte.

Ces variables font référence au [rôles d'espacement parentaux](#définir-l-espacement-sur-le-parent). Changer un rôle modifie également le flux de texte :

- `--sf-text--space-bottom` références `--sf-content--space-text`.
- `--sf-heading--space-top` références `--sf-content--space-section`.
- `--sf-heading--space-bottom` références `--sf-content--space-text`.
- `--sf-heading--margin` est un alias de compatibilité pour `--sf-heading--space-top`.

Utilisez les rôles `--sf-content--space-*` pour les écarts entre les blocs indépendants. Pour les styles par défaut de Core sur le texte non classé, voir [Texte par défaut](/fr/guide/size-and-type/default-text/).

## Erreurs courantes

- Application du même `margin-bottom` à chaque composant.
- Utilisation de l’espacement de cap entre chaque paire d'éléments de bloc.
- Changement d'espacement à l'intérieur d'un composant enfant afin d'ajuster l'écart entre cette composante et son voisin.

## Espacement intérieur des blocs

Choisissez une carte ou un panneau d’espacement intérieur et un rayon d'angle de la même étape. Déplacez d’un niveau à chaque niveau niché. Voir [Imbrication des blocs : accorder l’espacement intérieur au rayon](/fr/guide/size-and-type/borders-and-radii/#imbrication-des-blocs-accorder-l-espacement-intérieur-au-rayon).

## Contrôles et axes d’alignement communs

L’espacement intérieur [échelle de taille](/fr/guide/size-and-type/size-ladder/#un-même-niveau-pour-plusieurs-composants) définit le contrôle. Utilisez l’espacement intérieur `--sf-ui-S--space-x` pour l’espacement intérieur horizontal et l’espacement intérieur `--sf-ui-S--text-space-x` pour l'écart entre une image et son étiquette. L’espacement intérieur vertical dépend de la densité.

Espacement intérieur vertical **permet de laisser place à la bordure**. Soustraire la largeur de la bordure de la moitié de la différence entre la hauteur du contrôle (H) et la hauteur de ligne (L):

```text
vertical padding = (H − L) / 2 − border
```

Un contrôle de 40 px se compose donc de pixels `1 + 7 + 24 + 7 + 1` : bordure, espacement intérieur, ligne, espacement intérieur, bordure. Réduire le contenu à `L − 2` au lieu de cela rendrait chaque image 2 px plus petite que la même image ailleurs.

**Alignez les parties liées sur les axes partagés.** Alignez un champ avec sa liste ouverte, une étiquette avec son contrôle et une rangée avec son cap. Si un panneau de fermeture ajoute un espacement intérieur ou une bordure, compensez à l'intérieur de la liste : prenez l’espacement intérieur de l'élément voisin plus sa largeur de bordure, puis soustrayez l'encadré du conteneur.

```text
inner padding = neighbor padding + neighbor border − container padding
```

L'image déroulante d'un élément devrait commencer sur le même axe que l'image du champ, son étiquette devrait être alignée avec la valeur du champ, et sa marque de contrôle devrait être alignée avec la flèche du champ. Mesurer le glyphe lui-même, à l'exclusion du bouton environnant.

## Voir aussi

- [Un même niveau pour plusieurs composants](/fr/guide/size-and-type/size-ladder/#un-même-niveau-pour-plusieurs-composants) — dimensions dans une commande.
- [Imbrication des blocs : accorder l’espacement intérieur au rayon](/fr/guide/size-and-type/borders-and-radii/#imbrication-des-blocs-accorder-l-espacement-intérieur-au-rayon) — espacement intérieur et coins dans des conteneurs imbriqués.
- [Noms d'utilité](/fr/guide/utilities/naming/) et [Valeurs](/fr/guide/utilities/values/) — les utilitaires d’espacement intérieur, de marge et de gap.
- [Tableau des espacements](/fr/guide/size-and-type/spacing-scale/) — toutes les marches `--sf-space-*` sur des écrans étroits et larges.
- [Écart](/fr/utilities/grid-and-flexbox-utilities/gap/) — la référence de l'utilitaire `gap-*`.
