---
title: "Normes et contrôles géométriques"
description: "Mesurez les composants dans le navigateur pour vérifier leur taille, leurs marges intérieures et leur alignement."
---

# Normes et contrôles géométriques

La norme de géométrie définit les tailles et l'alignement en termes que vous pouvez mesurer. Cette page explique les règles, comment les vérifier et comment elles se rapportent aux échelles de framework.

## Normes et contrôles géométriques

La norme rassemble les exigences de cette section et les vérifie avec des mesures du navigateur. Elle traite de petites différences de dimensions et d'alignement qui peuvent rendre un produit incohérent.

### Pourquoi mesurer la géométrie ?

Une image de 2 px plus petite que son voisin ou une étiquette de 3 px hors de son axe peut sembler fausse même lorsque la cause est difficile à identifier. Appliquez les règles de géométrie et vérifiez leurs résultats chaque fois qu'un composant change.

Il y a quatre exigences :

1. **Utiliser une échelle.** Chaque étape de taille fixe les dimensions de la [les parties des composants](/fr/guide/size-and-type/size-ladder/#un-même-niveau-pour-plusieurs-composants).
2. **Permettre la bordure dans l’espacement intérieur.** Espacement intérieur vertical = (H − L) / 2 − largeur de bord. Voir [Contrôles et axes d’alignement communs](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs).
3. **Alignez les parties liées sur les axes partagés.** Vérifiez un champ et sa liste, une étiquette et son contrôle, ou une ligne et son titre. Voir [Contrôles et axes d’alignement communs](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs).
4. **Mesurer le résultat rendu**

### Mesurer ce que le navigateur rend

Même lorsqu'une règle CSS est correcte, un style voisin, une police ou une bordure peuvent changer le résultat. Utilisez les deux vérifications :

- Un **contract test** vérifie la règle qui produit la géométrie.
- La **mesure dans le navigateur** consiste à ouvrir une page de test et à mesurer les éléments rendus, pour chaque type, taille et apparence, **sur ordinateur comme sur mobile**, sans marge de tolérance. Attendez le chargement des polices et la fin des transitions avant de mesurer.

Comparez un champ déroulant avec sa liste, différents types de champs dans la même colonne, boutons et balises à côté d'un champ, et les cases à cocher, boutons radio et commutateurs à côté d'un champ. Vérifiez également les onglets et la pagination, les lignes de liste et les éléments de menu.

- Un changement de composant est terminé une fois que ses dimensions correspondent à l'échelle et ses parties connexes s'alignent les unes avec les autres.

### Vérifier les calculs indépendamment de la notation des valeurs

Une règle qui effectue un calcul à partir d’une variable du projet doit accepter toutes les représentations autorisées. Soustraire un `0` sans unité à une longueur invalide toute l’expression `calc()` : le navigateur ignore alors la déclaration.

- Écrivez une longueur zéro comme `calc(var(--sf-px) * 0)`.
- Si une variable accepte un `0` nu, enregistrez-le comme une longueur avec `@property` et `syntax: '<length>'`.

### Modifier un composant

1. Énumérer les parties à chaque taille et comparer leurs dimensions avec l'échelle.
2. Vérifier que l’espacement intérieur vertical permet la bordure et la hauteur totale égale à `H`.
3. Identifier les paires liées, comme un champ et sa liste, une étiquette et un contrôle, ou un bouton et un panneau. Mesurer leurs axes partagés aux largeurs de bureau et mobiles.
4. Couvrir la règle de dimensionnement avec un test de contrat et ajouter ou étendre une mesure du navigateur.

### Voir aussi

- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — étapes de taille des composants.
- [Contrôles et axes d’alignement communs](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs) — alignement à l'intérieur et entre les contrôles.
- [Portée des vérifications](#portée-des-vérifications) — essais pour ces règles.

## Articulation des mesures

Les valeurs de cette section dépendent les unes des autres. Suite à ces dépendances, on montre ce qui va changer lorsque vous ajustez une valeur.

La chaîne commence par une valeur primitive en rem. Un niveau adaptatif détermine le corps et la hauteur de ligne, l’espacement ou le rayon d’un angle. La hauteur de ligne détermine à son tour la hauteur du contrôle et la taille de ses éléments. L’espacement intérieur d’un bloc et le rayon de ses angles définissent ensemble la règle d’imbrication :

```text
primitive (rem)
  └─ responsive scale step (mobile. / desktop.)
       ├─ font size and line height → text roles
       │     └─ line height S → control height S → control part sizes
       ├─ spacing → flow spacing roles
       │     └─ block padding N ─┐
       └─ radius N ─────────────┴→ nesting rule
```

Dans la pratique:

- La modification de la taille de la police à l'étape `1` modifie les hauteurs de contrôle, les icônes et l’espacement intérieur correspondants, préservant l'alignement.
- Changer l'échelle d'espacement met à jour le flux de texte et les blocs imbriqués.
- Changer un rôle de focus, de bordure ou de rayon atteint chaque composante qui l'utilise.

### Portée des vérifications

| Règle | Vérifier dans la source du cadre |
|:---|:---|
| Contrat de dimensionnement vertical et variables générées | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Rôles et titres de texte dans Core et utilitaires | `typography-54-contract` |
| Les étiquettes gardent leur taille à mesure que la largeur du viseur augmente | `label-role` |
| L'espacement de débit correspond à la documentation | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Trois tailles de champ | `field-sizes` |
| Deux échelles pour les icônes | `icon-size-rule` |
| Les rôles du rayon distinct sont utilisés | `radius-roles` |
| Rôles frontaliers et contraste entre les limites de contrôle | `border-roles`, `control-boundary` (contrat et navigateur) |
| L'élévation paire une surface avec une ombre | `elevation-shadow` |
| Anneau de focus et son contraste | `focus-ring-mechanism`, `focus-ring-contrast` (navigateur) |
| Fentes logiques | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Langue de page | `page-language` (contrat et navigateur) |
| La géométrie correspond à l'échelle | Mesures du navigateur `*-composition` |

### Voir aussi

- [Règles de dimensionnement vertical](/fr/guide/size-and-type/adaptive-sizing/#règles-de-dimensionnement-vertical) — la source des mesures verticales.
- [Normes et contrôles géométriques](#normes-et-contrôles-géométriques) — les exigences de géométrie.
- [Modifier le cycle de vie et la compatibilité](/fr/guide/connection/change-lifecycle/) — compatibilité des noms entre les mises à jour.
