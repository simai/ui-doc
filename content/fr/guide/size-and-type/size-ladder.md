---
title: "Échelle des tailles"
description: "Utilisez les niveaux communs de 1/3 à 3 pour aligner boutons, champs, étiquettes et lignes de liste."
---

# Échelle des tailles

Les boutons, les champs, les étiquettes et les lignes de liste partagent une échelle de `1/3` à `3`. À niveau égal, leur hauteur et les dimensions de leurs éléments internes correspondent : ils s’alignent sans ajustement.

**Les champs de formulaire prennent en charge trois niveaux : `1/2`, `1` et `2`.** Un champ demandé au niveau `1/3` s’affiche au niveau `1/2`, et un champ demandé au niveau `3` s’affiche au niveau `2`. Un avertissement apparaît dans la console. Placez à côté du champ un bouton de la même taille prise en charge. Voir [Tailles des champs de formulaire](#tailles-des-champs-de-formulaire).

## Règle

L’attribut `size` sélectionne **un niveau sur une échelle commune** : `1/3`, `1/2`, `1`, `2` ou `3`. À niveau égal, les boutons, champs, listes déroulantes, étiquettes et lignes de liste utilisent la même hauteur de ligne. La règle vaut pour les trois niveaux pris en charge par les champs. Un champ et un bouton de taille `1` s’alignent, et une ligne de liste de taille `1` a la même hauteur qu’un contrôle de taille `1`.

- Utilisez l'échelle partagée pour chaque composant.

## Calculer la hauteur d’un contrôle

Ajouter la hauteur de ligne et l’espacement intérieur vertical des deux côtés:

```text
control height = line height + 2 × vertical padding
```

La bordure correspond **à l'intérieur** de la hauteur résultante. Un contrôle à l'étape `S` utilise la hauteur de ligne de texte de la même étape. Un bouton taille `1`, par exemple, utilise la hauteur de ligne du texte taille `1`.

| Étape | Hauteur de la ligne (mobile / bureau) | Hauteur du contrôle (mobile / bureau) | Jeton |
|:---|---:|---:|:---|
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

Ces valeurs supposent une densité normale et [hauteur par défaut](#hauteur). Le contrat permet une différence de hauteur d'au plus 0,5 pixel CSS entre les contrôles à la même étape et la densité. [Contrôle de géométrie du navigateur](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) utilise une tolérance zéro.

## Hauteur

La taille détermine les dimensions du contenu. Le réglage `height` séparé contrôle l'espace vertical autour de lui et accepte quatre valeurs :

| `height` | Hauteur du bureau à la taille `1` |
|:---|---:|
| `low` | 32 px |
| `default` (par défaut) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

Le changement de hauteur change l’espacement intérieur vertical et donc la hauteur totale. Le texte et les icônes conservent les dimensions sélectionnées par `size`.

- **Les réglages de taille et de hauteur produisent des contrôles d'égale hauteur.** Ils s'alignent toujours.
- Pour agrandir le contenu, choisissez une taille plus grande. Utilisez `highest` uniquement lorsque vous voulez l’espacement intérieur supplémentaire.

Utilisez `height` sur une seule commande. Pour rendre toute une région ou une application plus compacte, utilisez [`data-sf-density="compact"`](/fr/guide/size-and-type/density/) pour déplacer les composants vers le bas d'une étape.

Le [bouton intelligent](/fr/smart/actions/buttons/#hauteur) accepte l'attribut `height`. Le [bouton basé sur la classe](/fr/components/actions/buttons/#hauteur) utilise `sf-button--height-low`, `sf-button--height-high` ou `sf-button--height-highest`.

## Un même niveau pour plusieurs composants

L'échelle détermine les dimensions de chaque pièce. Pour l'étape `S` :

| Partie | Taille |
|:---|:---|
| Hauteur de la ligne de texte `L` | `--sf-text--height-S` |
| Hauteur du contrôle `H` | `--sf-ui-S--control-height` |
| Icône, avatar, point couleur, case à cocher, flèche ou cocher | `L` |
| Drapeau (image rectangulaire) | `3/4 · L`, la taille optique d'un glyphe d'icône |
| Écart entre une image et son étiquette | `--sf-ui-S--text-space-x` |
| Espacement intérieur horizontal | `--sf-ui-S--space-x` |

À l'étape `1` sur le bureau, la ligne et les images sont de 24 px haut à l'intérieur d'un contrôle de 40 px.

- **Conserver chaque partie à sa taille spécifiée.** Si une image ne convient pas, vérifiez l’espacement intérieur. Réduire l'image pourrait rendre la même icône 2 px plus petite que son voisin.

## Tailles des champs de formulaire

Les champs de texte, les zones multiligne, les listes déroulantes, les sélecteurs de quantité, les champs de code de vérification ou de téléphone avec indicatif, les champs de dépôt de fichiers et les sélecteurs de date proposent trois niveaux. Sur ordinateur, `1/2` mesure 32 px, `1` mesure 40 px et `2` mesure 48 px. Au niveau `1/3`, la place manque pour les étiquettes, avatars et boutons d’effacement, et les cibles passent sous 24 px.

Un champ donné `1/3` rend à `1/2`. Un champ donné `3` rend à `2`. Le composant enregistre un avertissement une fois. Boutons, boutons d'icônes, balises, badges et lignes de liste supportent l'échelle complète parce qu'ils apparaissent également en dehors des champs.

## Voir aussi

- [Contrôles et axes d’alignement communs](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs) — espacement et alignement à l'intérieur des contrôles.
- [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) — exigences géométriques et mesures.
- [Ce qui compte comme un cadre](/fr/guide/components/settings/#comportement-attributs-html-et-réglages-propres-au-composant) — classes de densité.
- [Une échelle de tailles commune aux composants](/fr/guide/components/settings/#une-échelle-de-tailles-commune-aux-composants) — comment les composants utilisent l'échelle.
- [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) — Hauteurs de commande et de ligne à chaque étape et densité.
- [Densité](/fr/guide/size-and-type/density/) — régions compactes utilisant `data-sf-density`.
