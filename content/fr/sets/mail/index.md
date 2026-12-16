---
title: "Éditeur de courriels"
description: "Composez un éditeur de courriels avec la liste des messages, la bibliothèque de blocs, la structure, la zone de composition et le panneau des propriétés."
---

# Éditeur de courriels

Le kit `mail` fournit les éléments d’un éditeur de courriels. L’application peut placer la [liste des messages](/fr/sets/mail/mail-letters/), la bibliothèque et la structure à gauche, le courriel composé au centre, et les propriétés du bloc sélectionné à droite. Les composants affichent les données de l’application et signalent les choix par des événements. L’application conserve et modifie les messages.

## Charger le kit

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Pages du kit

- [Liste des messages](/fr/sets/mail/mail-letters/). Rechercher par nom, régler l’ordre et ouvrir, dupliquer, renommer ou supprimer un message.
- [Bibliothèque de blocs](/fr/sets/mail/mail-library/). Parcourir les blocs par groupe, filtrer par catégorie, rechercher un bloc et choisir un en-tête ou un pied de page.
- [Structure du message](/fr/sets/mail/mail-structure/). Afficher les paramètres et les blocs dans l’ordre du message, et proposer l’ajout d’un bloc. L’application applique la modification.
- [Zone de composition](/fr/sets/mail/mail-canvas/). Prévisualiser le courriel dans un cadre sans exécution de scripts, changer la largeur, lire les notes et sélectionner les blocs.
- [Panneau des propriétés](/fr/sets/mail/mail-inspector/). Construire l’en-tête, les actions, le fil d’Ariane, les onglets, les sections et les champs à partir des données de l’application.

## Version du kit

Ces informations proviennent du catalogue des versions `@simai-studio/sets` et du manifeste du kit.

- Version : **1.0.2**, version `mail-2cc3c5454ba2` du 27 novembre 2026, compilée avec SIMAI Framework `ui-4f5678e8c0ed` (noyau `>=1.69.0`)
- Composants : `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- Paquet npm : `@simai-studio/mail`, déclaration sur la page : `data-sf-sets="mail"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
