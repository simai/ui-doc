---
title: "Responsabilités du framework et de l’application"
description: "Déterminez quelles opérations relèvent du framework et lesquelles incombent à l’application."
---

# Responsabilités du framework et de l’application

Le framework assemble l'interface. Il résout la recette, valide le document, évite le texte, le type d'appels rendus et liste les actifs requis. Le produit gère l'accès aux données, les permissions, le routage, le cache, le stockage, la publication et les actions utilisateur.

| Cadre | Produit |
|:---|:---|
| Résout la recette en utilisant des intrants autorisés | Lit les données d'une base de données, d'une API ou d'un système de gestion de contenu |
| Validé le document et échappa au texte | Vérifie les autorisations d'accès |
| Type d'appels rendus et liste des actifs | Choisissez les itinéraires et les URLs |
| Affiche les états de chargement, vide et d'erreur | Caches, sauvegarde, publie et enroule des pages |
| Rapports sur les dépendances | Gestion des actions des utilisateurs |

Établissez ces responsabilités avant d'intégrer une mise en page à une application. Cela garde les mots de passe, les requêtes de base de données et la logique d'autorisation hors de JSON qu'un client pourrait voir.

Par exemple, le framework affiche un titre de catalogue, des filtres et des cartes produit. Le produit récupère les articles, cache les prix restreints, et poignées Ajouter au panier. La mise en page arrange ces éléments. Le produit détermine qui peut acheter un article et combien de stock est disponible.

Le render reçoit un document résolu avec toutes les données requises. Cela permet au serveur et au navigateur de reproduire le même résultat. Voir [Le render utilise des données résolues](/fr/guide/layouts/introduction/document-flow/#le-render-utilise-des-données-résolues).
