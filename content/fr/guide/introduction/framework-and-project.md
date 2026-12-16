---
title: "Le framework et votre projet"
description: "Découvrez comment SIMAI Framework gère l’affichage et les interactions, et quelles décisions relèvent de votre projet."
---

# Le framework et votre projet

Le framework **affiche l’interface et gère les interactions**. Votre projet **récupère et enregistre les données, vérifie les droits et exécute les actions**.

| Responsabilités du framework | Responsabilités du projet |
|:---|:---|
| Apparence, thèmes, tailles et disposition | Contenu et textes de la page |
| Menu ouvert, valeur sélectionnée, onglet actif | Panier, commande et enregistrement en base |
| Affichage du chargement, d’un état vide ou d’une erreur | Requêtes serveur, autorisation et jetons d’accès |
| Navigation au clavier, focus et noms accessibles | Rôles et droits des utilisateurs |
| Émission d’un événement lors d’une sélection | Utilisation de la valeur sélectionnée |
| Structure de la mise en page | Données auxquelles la mise en page fait référence |

Prenons un catalogue de produits.

| Ce que le framework affiche | Ce que le projet prend en charge |
|:---|:---|
| Champs de filtrage et valeurs sélectionnées | Récupérer les options des filtres et exécuter la requête |
| Fiches produit, indicateur de chargement et message d’erreur | Récupérer les produits et communiquer le résultat |
| Bouton « Ajouter au panier » et ses états | Vérifier les droits et le stock, puis enregistrer le panier |

Lors d’un clic sur « Ajouter au panier », le bouton indique visuellement l’appui et émet un événement. Le projet vérifie les stocks et les droits, enregistre le panier, puis transmet son nouvel état à l’interface. C’est lui qui détermine si l’achat est possible.

Deux règles découlent de cette répartition.

- **Le framework est indépendant du backend.** Son code est indépendant du CMS et du serveur. La même distribution fonctionne dans plusieurs projets.
- **Le projet étend le framework.** Placez les styles personnalisés dans votre propre couche et les composants locaux à côté de ceux du framework. Corrigez les lacunes du framework dans `ui-source`, puis adoptez la version qui intègre la correction.
