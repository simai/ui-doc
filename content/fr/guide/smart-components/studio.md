---
title: "Studio"
description: "Découvrez l’éditeur visuel d’assemblages, ses parties, ses données et ses règles. Voyez comment Studio conserve les manifestes lors de la modification ou du renommage de leurs membres."
---

# Studio

Studio est un éditeur visuel d’assemblages. Ses commandes nommées représentent le modèle JSON stocké dans le manifeste. Cette référence indique où retrouver chaque concept de la norme dans l’interface de Studio.

## Trois concepts

Studio présente le modèle en trois parties:

| Concept | Ce qu'il représente |
|:---|:---|
| **Parties** | Les rôles remplis par les composants et l'interface de l'assemblage propre |
| **Données** | Les clés d'assemblage. Studio appelle les clés utilisées par les variables de règles. |
| **Règles** | Quand/ Seulement si/ Faire |

## Écrans et éditeur

- **Screens.** Ouvrez un assemblage de **Mes assemblages** pour travailler dans l'éditeur de l’assemblage.
- **Disposition de l'éditeur**
  - Sur la gauche, l'arbre de la partie montre la structure de l'assemblage.
  - Dans le centre, basculer entre les onglets **View**, **Diagram** et **Rules**.
  - À droite, l'inspecteur montre les paramètres, valeurs, événements et actions de la partie sélectionnée.
  - En bas, le panneau de test comprend un journal et un bouton **Reset**. Les tests sont exécutés contre une copie des données de démonstration.

## Boîtes de dialogue

- **La boîte de dialogue Règles.** Sous **Quand / Seulement si / Faire**, choisissez le déclencheur, l'état et les étapes des listes que Studio construit à partir des interfaces des parties.
- **La boîte de dialogue de l'interface de l'assemblage.** Modifier les paramètres, les valeurs, les événements et les actions que l'assemblage expose.

## Interface d'assemblage

- Pour créer un événement d'assemblage, ajoutez une étape **Emit event** ou utilisez le raccourci **Emit event...** sur un événement part.
- Une action d'assemblage apparaît à l'intérieur de l'assemblage comme une **Requête externe: ...** déclencheur.
- Le diagramme montre l'assemblage comme un cadre, avec des actions et des réglages sur son bord gauche et des valeurs et des événements sur sa droite. De l'extérieur, le framework s'effondre en une seule partie.
- Une règle apparaît comme deux points de connexion rejoints par une ligne. La sortie est sur la partie qui émet l'événement déclencheur. L'entrée est sur la partie qui reçoit la requête de la première étape.

## Emplacements dans l’arbre des parties

| Point | Comment ça apparaît |
|:---|:---|
| Emplacement simple | Un nœud en pointillés intitulé « Emplacement du contenu de la page », sans point de connexion |
| Emplacement avec `accepts` | Un conteneur étiqueté avec le nom de l'interface. Les parties à l'intérieur ont les points de connexion habituels. |
| Contenu refusé | Affiché en rouge avec la raison |
| Emplacement avec `accepts` sur le diagramme | Un point d'entrée unique sur le bord du cadre |

## Étiquettes et assortiments

- Studio lit les étiquettes des pièces, paramètres, événements et clés des fichiers linguistiques.
- Studio remplit un paramètre étape à partir d'un champ de charge utile d'un événement avec le même terme de glossaire et le marque comme **Matched**.
- Les noms entrés dans Studio sont enregistrés dans le fichier de langue de l'assemblage.
- Les reliures établies par les connecteurs apparaissent en gris et sont marquées **Auto**.

## Ouvrir, modifier et enregistrer

Studio ouvre le manifeste, son fichier de langue et les mises en page, puis les enregistre dans le format défini par la norme. Voir [Répertoire et manifeste d’un composant](/fr/guide/smart-components/folder/#format-du-fichier-manifeste). Le contenu non touché reste octet-pour-octet identique. Ceci inclut les champs `x-` (les positions des canvas sont dans `x-studio`), `$comment`, ordre des règles, `id`, `version`, `family`, noms de rôles, et le marqueur **Auto** sur les connecteurs. Studio écrit des chaînes d'assemblage dans le fichier de langue de l'assemblage.

## Renaming

- Renaming un membre de l'interface change l'interface. Cela inclut un paramètre (son `parent` -propriétaire), une valeur, un événement, une action ou un paramètre. Studio bosse le composant principal `version`.
- D'autres renoms préservent l'interface.
- Studio met à jour chaque lien, étape, lecture, déclencheur `data.<key>`, fichier de langue et mise en page concernés. La règle conserve son `id`.

Les outils AI conservent également le contenu intact en appliquant un patch au manifeste. Voir [Outils d’IA](/fr/guide/smart-components/ai/#partagez-un-manifeste).

## Options avancées

Utiliser **Avancé** pour accéder à ces caractéristiques moins courantes :

- Ajout de points de connexion manuellement
- Connecteurs
- Clés optimistes

## Voir aussi

- [Assemblages](/fr/guide/smart-components/assemblies/) décrit les parties, les données et les reliures.
- [Règles](/fr/guide/smart-components/rules/) explique le modèle derrière la boîte de dialogue des règles.
- [Langue](/fr/guide/smart-components/language/) décrit les fichiers qui fournissent les étiquettes Studio.
