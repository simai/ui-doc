---
title: "Guide"
description: "Découvrez les couches de SIMAI Framework à travers un exemple et trouvez le chapitre qui correspond à votre projet."
---

# Guide

Ce guide explique comment SIMAI Framework est organisé, à quoi sert chaque couche et comment les charger et les utiliser ensemble. Les références donnent la liste complète des classes, des tokens et des paramètres.

## Exemple

Cette fiche de commande réunit les différentes couches présentées dans le guide.

:::example {id="guide/order-card" label="Fiche de commande"}
:::

Voici comment la fiche est construite.

1. **Tokens et thème.** Le fond, la bordure, le texte et les angles arrondis de la fiche utilisent respectivement les rôles `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant` et `--sf-radius--surface`. Le thème sombre change les valeurs des rôles et conserve le même balisage ([Tokens, couleurs et thèmes](/fr/guide/colour/)).
2. **Utilitaires.** Les classes `flex`, `flex-wrap`, `gap-1` et `gap-2` règlent la disposition et les espacements. Chaque classe définit une propriété ([Utilitaires et mise en page](/fr/guide/utilities/)).
3. **Composants à base de classes.** La fiche utilise `sf-card` sur un élément `<article>` standard. Le bouton « Envoyer » utilise `sf-button` sur un élément `<button>` et conserve son comportement natif ([Composants](/fr/guide/components/)).
4. **Composants intelligents.** L’étiquette « Payée », le champ de commentaire et le bouton « Modifier la commande » utilisent les éléments personnalisés `<sf-tag>`, `<sf-input>` et `<sf-button>`. Ces éléments gèrent leur état et émettent des événements ([Composants intelligents](/fr/guide/smart-components/)).

La page charge uniquement Core. Le chargeur repère les classes et les balises présentes, puis charge les modules nécessaires. Pour créer une telle page, suivez le [démarrage rapide](/fr/guide/introduction/quick-start/).

## Par où commencer ?

| Votre objectif | Chapitre conseillé |
|:---|:---|
| Créer une première page et charger le framework depuis un CDN | [Démarrage rapide](/fr/guide/introduction/quick-start/) |
| Régler la disposition, les espacements, les couleurs et le texte avec des classes CSS | [Utilitaires et mise en page](/fr/guide/utilities/) |
| Construire une interface avec des boutons, des champs, des listes et des fenêtres | [Composants](/fr/guide/components/) |
| Créer un composant intelligent avec propriétés, modèles, événements et manifeste | [Composants intelligents](/fr/guide/smart-components/) |
| Représenter une page sous forme de données pour un CMS ou un éditeur | [Mises en page et composition](/fr/guide/layouts/) |
| Mettre à jour un projet et adopter les noms canoniques | [Mettre à jour un projet](/fr/guide/connection/updating/) |

## Plan du guide

Les chapitres progressent du plus simple au plus complexe et s’appuient les uns sur les autres.

| Chapitre | Sujets abordés |
|:---|:---|
| [Introduction](/fr/guide/introduction/) | Couches du framework, responsabilités du projet et démarrage rapide |
| [Installation et mises à jour](/fr/guide/connection/) | Chargeur, paquets, CDN, hébergement des fichiers, versions fixes et cycle des modifications |
| [Tokens, couleurs et thèmes](/fr/guide/colour/) | Primitives et rôles, palettes, transparence, contraste, thèmes et couches de cascade |
| [Dimensions, espacements, texte et formes](/fr/guide/size-and-type/) | Échelle de tailles, espacements, typographie, bordures, arrondis, focus et sens d’écriture |
| [Utilitaires et mise en page](/fr/guide/utilities/) | Syntaxe, valeurs, conditions et disposition des éléments |
| [Composants](/fr/guide/components/) | Anatomie, paramètres, tailles, états et champs de formulaire |
| [Composants intelligents](/fr/guide/smart-components/) | Balises personnalisées, propriétés, modèles, événements, états et manifeste |
| [Ensembles de composants](/fr/sets/) | Composants intelligents par usage, installation en une ligne, versions et licences |
| [Mises en page et composition](/fr/guide/layouts/) | Pages sous forme de données, documents, blocs, sources de données et éditeur |
| [Accessibilité](/fr/guide/accessibility/) | Prise en charge native, WCAG, lois applicables, liste de contrôle, réglages d’affichage et modèle de déclaration |
| [Normes, qualité et IA](/fr/guide/standards/) | Exigences, vérifications du framework et du projet, utilisation avec l’IA |
| [Glossaire](/fr/guide/glossary/) | Termes du guide |

## Comment lire ces pages

- Le guide explique le fonctionnement du framework. Les références des [utilitaires](/fr/utilities/), des [composants](/fr/components/) et des [composants intelligents](/fr/smart/) répertorient les classes, les tokens, les paramètres et les événements. Le guide omet les décomptes qui varient selon la version.
- Chaque exemple indique ce qu’il illustre et les points à observer. Les extraits de code sont complets et exécutables.
- Chaque terme est défini à sa première occurrence et repris dans le [glossaire](/fr/guide/glossary/). Les règles distinguent les obligations, les interdictions et les recommandations. Le guide emploie les noms canoniques. Le [cycle des modifications](/fr/guide/connection/change-lifecycle/) présente les anciens noms.

## Pour aller plus loin

- [Démarrage rapide](/fr/guide/introduction/quick-start/) — créer une première page sans outil de compilation.
- [Couches du framework](/fr/guide/introduction/levels/) — choisir la couche adaptée à votre besoin.
- [Référence des composants](/fr/components/) — parcourir les composants prêts à l’emploi.
- [Glossaire](/fr/guide/glossary/) — retrouver un terme du guide.
