---
title: "Exemples et composants du projet"
description: "Chaque exemple présente le résultat affiché et le code public d’un composant pour un cas d’usage précis."
---

# Exemples et composants du projet

Reprenez un exemple du référentiel dans votre projet et déterminez quand regrouper plusieurs utilitaires en un composant réutilisable.

## Utiliser les exemples

Chaque exemple sur une page de composant montre comment un cas d'utilisation ressemble et quel code public le produit. Les onglets HTML et JavaScript correspondent à l'exemple rendu.

Pour utiliser un exemple dans votre projet :

1. Ouvrez la page de référence du composant ( `/en/components/…`).
2. Inspecter le résultat dans l'onglet **Exemple**.
3. Copier le code de l'onglet **HTML** ou **JavaScript**.
4. Remplacez le texte et les données par le vôtre.
5. Testez l'interaction avec le clavier, la mise au point, un point de vue étroit, et les deux thèmes avec la version Framework épinglée dans votre projet.

Lors de la copie du balisage :

- **Utilisez les classes et attributs publics documentés.** Les enveloppes autour de l'exemple appartiennent au site de documentation et peuvent changer.
- **Conserver les utilitaires sur les composants.** Ils font partie de la [structure des composants](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états).
- **Incluez tous les éléments internes.** Une omission peut modifier l’apparence ou l’accessibilité. Sans `sf-input-field`, le champ perd sa bordure et son contour de focus. Sans `sf-input-text`, son nom accessible reprend tout le texte du conteneur, y compris l’aide et l’astérisque.
- **Vérifier la compatibilité avec votre projet.** L'exemple va à l'encontre de la version affichée sur le site de documentation.

**Voir aussi :** [Anatomie d’un composant](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états) et [Accessibilité des composants](/fr/guide/components/surfaces-and-accessibility/#accessibilité-des-composants).

## Composants et utilitaires du projet

Un fragment répété peut souvent rester dans le balisage. Utilisez ces lignes directrices pour décider quand créer un composant et comment le styler.

**Utiliser les utilitaires** pour la mise en page ou un ajustement unique, comme l'arrangement des pièces standard dans une carte, les champs d'espacement ou l'alignement d'une ligne. Vous pouvez également utiliser un utilitaire pour une marge, une largeur de mise en page ou un placement de grille individuelle.

**Créer un composant de projet** lorsque :

- La même structure apparaît à plusieurs endroits.
- Ses variantes ou états doivent être cohérents.
- Une longue liste d'utilités sur un élément est copiée en entier.

**Vérifiez le Framework en premier.** Si un composant similaire existe, utilisez ses modificateurs. Si d'autres projets ont aussi besoin d'une variante manquante, proposez de l'ajouter au Framework au lieu de surpasser localement ses classes.

Lors de l'écriture d'un volet de projet :

- **Utilisez un préfixe de projet.** Les composants de cadre et les paquets de composants utilisent `sf-`. Donnez aux composants de projet leur propre préfixe, tout comme vous le feriez pour les balises intelligentes propres à un projet.
- **Suivez le même motif de nom.** Commencez par le nom de la racine, ajoutez des parties avec un seul trait et des modificateurs avec deux traits, et utilisez des mots courts pour les états.
- **Utiliser des variables.** Choisissez des rôles de couleur tels que `--sf-primary`, `--sf-outline`, et `--sf-surface-page`, des étapes de taille de l'échelle pour les dimensions et des propriétés logiques pour les côtés.
- **Conserver les composants nichés intacts.** Un bouton à l'intérieur d'une carte de projet utilise toujours `.sf-button` et ses modificateurs. Laisser le bouton de ses propres règles le style.
- **Suivez le [Conventions des États](/fr/guide/components/states/).** Utilisez les attributs natifs, montrez un anneau de focus, supprimez les interactions lorsqu'elles sont désactivées et fournissez un message d'erreur.
- **Utiliser une paire de surface et d'ombre pour l'élévation.** Utiliser `--sf-outline` pour les bordures de contrôle.
- **Mesurer le résultat.** Comparer la hauteur avec un champ et un bouton à la même taille. Tester les deux thèmes aux largeurs mobile et bureau.

Utiliser des modificateurs, des classes partagées (`spacing-*`, `radius-*`) et des variables partagés pour changer l'apparence d'un composant Framework. Pour des changements plus profonds à un composant intelligent, utilisez son modèle externe. Voir [Modifier l’apparence](/fr/guide/colour/themes/#modification-de-la-conception).

**Voir aussi :** [Quand utiliser un utilitaire ou un composant](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants), [États](/fr/guide/components/states/), et [Surfaces, élévation et bordures](/fr/guide/components/surfaces-and-accessibility/#surfaces-élévation-et-bordures).

## Voir aussi

- Pour personnaliser le design, voir [Modifier l’apparence](/fr/guide/colour/themes/#modification-de-la-conception).
- Pour les variables, les rôles de couleur, et les thèmes, voir [Variables du système de design](/fr/guide/colour/design-tokens/), [Rôles de couleur](/fr/guide/colour/colour-roles/), et [Thèmes](/fr/guide/colour/themes/#thèmes). Pour les tailles, l'espacement et la mise au point, voir [Échelle des tailles](/fr/guide/size-and-type/size-ladder/), [Espacement](/fr/guide/size-and-type/spacing/), et [Indicateur de focus](/fr/guide/size-and-type/focus/).
- Pour les utilitaires qui arrangent des composants ou s'appliquent au composant lui-même, voir [Mise en page](/fr/guide/utilities/layout/) et [Quand utiliser un utilitaire ou un composant](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants).
- Pour le chargement et la distribution, voir [Comment fonctionne Loader](/fr/guide/connection/loader/). Pour la compatibilité et les mises à jour, voir [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/).
- Pour le comportement, les événements et l'état construit sur les mêmes classes CSS, voir [Composants intelligents](/fr/guide/smart-components/).
- Pour l'assemblage des pages et des blocs de composants, voir [Dispositions et composition](/fr/guide/layouts/) et [Construire une mise en page](/fr/guide/layouts/building/).
- Pour les vérifications qui couvrent les bordures de contrôle, les paires d'élévations, la géométrie et la mise au point, voir [Principes de qualité du framework](/fr/guide/standards/quality-principles/) et [Comment le framework vérifie ses composants](/fr/guide/standards/framework-checks/).
