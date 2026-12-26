---
title: "Principes de qualité"
description: "Exigences de qualité pour les utilitaires, les composants à classes CSS, les composants Smart et les mises en page."
---

# Principes de qualité

Ces principes s’appliquent à l’ensemble de SIMAI Framework, des utilitaires et composants à classes CSS aux composants Smart et aux mises en page. Ils complètent les [normes](/fr/guide/standards/map/) qui régissent les composants composites et le cycle des modifications. Les contrôles du framework vérifient leur application.

## Chaque règle a un chèque.

Une règle sans vérification peut silencieusement casser la prochaine fois que quelqu'un modifie le code.

- Introduire chaque nouvelle règle avec un essai.
- Si les tests existants laissent passer un défaut, définissez la règle qu’il enfreint et ajoutez un test pour la vérifier.

## Géométrie de la mesure rendue

La norme de géométrie évite les petits écarts de taille et d’alignement dès la conception. Les parties d’un composant partagent une échelle de taille. L’espacement intérieur vertical tient compte de la bordure et les éléments liés partagent leurs axes d’alignement. Voir [Échelle de taille](/fr/guide/size-and-type/size-ladder/), [Axes de contrôle et d'alignement partagé](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs) et [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) pour les règles et les formules.

Lors de la vérification de la géométrie :

- **Utiliser un test de contrat pour le mécanisme et une mesure par navigateur pour le résultat.** Le test confirme qu'une règle CSS existe. La mesure confirme ce qu'un utilisateur voit réellement.
- Mesurez chaque variante, taille et apparence aux largeurs de bureau et mobiles, avec une tolérance zéro.
- Avant de terminer un changement de composant, comparer ses dimensions à l'échelle de taille et vérifier l'alignement des parties connexes les unes contre les autres.

## Accessibilité

- Utiliser un contour solide de mise à l'honneur de 2 px avec un décalage de 1 px. Ces dimensions restent fixes en pixels lorsque la taille de la police de racine change. L'écart maintient l'anneau visible même sur un contrôle rempli de la même couleur. Voir [Thème](/fr/guide/size-and-type/focus/).
- Au repos, la bordure d’une commande présente un contraste d’au moins 3:1 avec sa surface (WCAG 1.4.11). Le survol et le focus renforcent ce contraste.
- Chaque composant a un nom accessible. Les widgets déclarent leurs clés supportées. Une boîte de dialogue met la focalisation en place et la renvoie à l'ouverture.

Le contraste est calculé à partir de jetons primitifs et mesuré dans les deux thèmes par des sondes de navigateur. Les sondes lisent les valeurs attendues des jetons. Le codage d'un nombre pourrait faire une attente stale rejeter un résultat correct.

## Utiliser des jetons dans tout le

Les jetons définissent les couleurs, les tailles, l'espacement et les ombres.

- Une valeur spécifique à un composant en dehors du système de jetons ne suivra pas les changements de thème ou de taille.
- La vérification `declared-tokens` rejette les références aux jetons non déclarés.
- Avant de déclarer un token inutilisé, examinez les feuilles de style compilées. Les utilitaires générés peuvent référencer des noms absents des fichiers sources.

Voir [Jetons de design](/fr/guide/colour/design-tokens/) et [Contraste](/fr/guide/colour/contrast/).

## Latitudes logiques et direction d'écriture

- Utiliser les côtés logiques et les axes: `start` / `end` et `inline` / `block` à la place de `left` / `right`.
- Partagez le même markup dans les deux directions écrites. RTL n'a pas besoin de contenu en double.
- Utilisez CSS et le DOM pour déterminer la direction, en préservant l'ordre des données sous-jacentes.
- Nom des options de composant `icon-start` et `icon-end`.

Voir [Direction textuelle](/fr/guide/size-and-type/directions/).

## Langue d'interface

Texte fourni par un composant, y compris les noms accessibles, les étiquettes par défaut, les conseils et les messages, par défaut vers l'anglais et utilise le russe sur une page en langue russe. Un assistant partagé détermine la langue. Le texte fourni par l'application est affiché tel qu'il est fourni. Voir [Langue d'interface](/fr/guide/size-and-type/language/).

## Enregistrer la décision et ses mesures

Une fois qu'un problème visuel a été entièrement examiné, consignez la décision, les mesures avant et après et la vérification qui l'oblige à faire respecter. Cela préserve la logique et empêche une mesure dépassée de devenir la base de référence des essais.

## Voir aussi

- [Échelle de taille](/fr/guide/size-and-type/size-ladder/) et [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) couvrent dimensionnement et géométrie.
- [Thème](/fr/guide/size-and-type/focus/) par [Langue d'interface](/fr/guide/size-and-type/language/) couvre la mise en page, la direction d'écriture et la localisation.
- [Jetons de design](/fr/guide/colour/design-tokens/) et [Contraste](/fr/guide/colour/contrast/) couvrent les valeurs et le contraste.
- [Comment le framework vérifie sa conformité](/fr/guide/standards/framework-checks/) décrit les vérifications qui sous-tendent ces principes.
