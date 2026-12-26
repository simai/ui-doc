---
title: "Densité"
description: "La densité compacte fait descendre les composants d’un niveau et réduit ensemble la hauteur des contrôles, les espacements, les icônes et le texte."
---

# Densité

La densité détermine la quantité d’information visible à l’écran. Dans une interface d’administration, afficher davantage de lignes, d’éléments de liste ou de champs à la fois facilite le travail. Sur un site ou une page de documentation, le confort de lecture prime. Un seul réglage rend toute une zone compacte en abaissant ses composants d’un niveau sur l’[échelle de taille](/fr/guide/size-and-type/size-ladder/).

| Contexte | Densité | Texte du corps du bureau |
|:---|:---|---:|
| Interfaces d'administration et outils de travail (Larena, Pro) | `compact` | 14 px |
| Documentation et sites Web | Normal | 16 px |

Le produit sélectionne la densité pour ses pages. Le framework n'a pas d'interrupteur de densité de l'utilisateur final.

## Zones compactes

`data-sf-density` accepte `compact` et `normal`. Omettre l'attribut donne une densité normale.

Placez l’attribut sur `<html>` pour l’appliquer partout, ou sur un conteneur pour le limiter à une zone. Un bouton de taille par défaut `1` prend les dimensions d’un bouton de taille `1/2`. Les champs, les icônes et le texte, y compris le texte courant, diminuent ensemble. Par exemple, `<html lang="en" data-sf-density="compact">` rend toute l’application compacte.

:::example {id="guide/density/compact" label="Région de l’Accord" preview=inline}
:::

Dans une région compacte, chaque étape fournit la valeur de l'étape en dessous. Les composants lisent les mêmes jetons que d'habitude. Cela fonctionne pour les composants de cadre et les composants de projet qui utilisent l'échelle partagée.

Valeurs du bureau en pixels :

| Mesure | Étape | Normal | `compact` |
|:---|:---|---:|---:|
| Hauteur du contrôle | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Taille de la police / hauteur de la ligne | `1` | 16 / 24 | 14 / 20 |
| Taille de la police / hauteur de la ligne | `1/2` | 14 / 20 | 12 / 16 |
| Icône | `--sf-icon-size-3` | 24 | 20 |
| Espacement latéral des contrôles | `--sf-ui-1--space-x` | 16 | 14 |
| Espacement | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

Dans les régions compactes, l'étape `1/3` tombe de 28 px à 24 px, la hauteur minimale de commande. Voir le [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) pour la table complète.

Utilisez la densité pour garder toutes les parties en proportion. Changer la taille de la police ou `rem` séparément, régler chaque composant à `size="1/2"`, ou choisir une taille de police par oeil brise cette relation.

## Sur ordinateur uniquement

La densité compacte s’applique à partir de 60rem (960 px). Sur téléphone, l’échelle est déjà resserrée : un contrôle de taille `1` mesure 36 px de haut et le texte courant fait 14 px. Un bouton plus petit serait plus difficile à toucher. Ainsi, `compact` reste sans effet sur écran étroit. Ramenez l’exemple ci-dessus à la largeur d’un téléphone : les deux colonnes deviennent identiques.

## Priorité à la taille explicite

`size` explicite d'un composant surpasse la densité de la région.

Définissez `size` lorsque la page nécessite des dimensions spécifiques. Le composant et son contenu utilisent ensuite l'échelle normale même à l'intérieur d'une région compacte. Par exemple, un bouton `size="1"` mesure 40 px dans les deux régions sur le bureau.

Les tailles fournies à l'interne par un composant, comme celles d'un bouton clair d'un champ, des boutons de pagination ou un sous-menu, suivent la densité du composant.

Pour restaurer la densité normale pour une région entière à l'intérieur d'un parent compact, définissez `data-sf-density="normal"`. Par exemple, un article dans une interface d'administration peut conserver sa taille de texte normale.

:::example {id="guide/density/explicit-size" label="Priorité à la taille explicite" preview=inline}
:::

## Largeur et densité

Dans certains composants, `size` définit une largeur. Par exemple, `size` sur `sf-drawer` règle la largeur du panneau latéral. Celui-ci continue d’hériter de la densité compacte, et toute taille explicite sur un composant enfant garde la priorité. Une fenêtre modale (`sf-modal`) ne possède pas de réglage de taille : lui ajouter `size` ne change donc pas sa densité.

## Fenêtres et menus contextuels

Menus, listes déroulantes, boîtes de dialogue et panneaux latéraux sont souvent montés en fin de page, en dehors de leur conteneur d’origine. Ils reprennent la densité de l’élément qui les a ouverts : si un bouton est compact, son menu l’est aussi. Un panneau ouvert depuis une zone compacte reste compact.

:::example {id="guide/density/popups" label="Densité pop-up"}
:::

## Voir aussi

- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — étapes et dimensions des composants à chaque étape.
- [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) — hauteurs de commande et de ligne pour chaque marche.
- [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/) — comment les mesures changent entre mobile et bureau.
