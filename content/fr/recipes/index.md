---
title: "Recettes"
description: "Retrouvez les recettes d’interface de SIMAI Framework, leurs composants, leurs exemples interactifs et leurs blocs d’instructions à copier pour une IA."
---

# Recettes

Chaque recette montre comment construire un écran courant à partir des composants du Framework. Elle présente un exemple interactif, précise ses cas d’usage et renvoie à la documentation de chaque composant. Des exemples comparés illustrent les erreurs fréquentes. Un dernier bloc rassemble le balisage et les règles à copier dans la tâche d’un agent IA.

Les recettes donnent à un même écran une présentation cohérente, qu’il soit réalisé par une personne ou par un agent. Consultez les réglages dans les catalogues des [composants](/fr/components/) et des [composants Smart](/fr/smart/). Les recettes expliquent comment les associer.

## Recettes par tâche

Les recettes sont classées selon ce que fait l’utilisateur : attendre, rechercher, modifier, supprimer, s’informer ou naviguer entre les rubriques.

### Progression et attente

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Première action dans une rubrique vide](/fr/recipes/progress/empty-state/) | Présenter une rubrique encore vide ou une recherche sans résultat | État vide, bouton et liste |
| [Suivi du téléversement de fichiers](/fr/recipes/progress/file-upload-progress/) | Ajouter des fichiers et attendre la fin du transfert | Téléversement, barre et anneau de progression, notification |
| [Premier affichage d’une page](/fr/recipes/progress/first-paint/) | Afficher la structure d’une page dès le premier rendu, avant l’arrivée des données | Squelette de chargement, liste, menu et indicateur d’attente |
| [Statut d’une commande ou d’une demande](/fr/recipes/progress/order-status/) | Montrer l’étape actuelle d’une commande et l’étape suivante | Étapes et chronologie |
| [Opération de longue durée](/fr/recipes/progress/long-job/) | Suivre un traitement serveur de plusieurs minutes ou heures, son avancement et son résultat | Suivi de progression et notification |
| [Premiers pas](/fr/recipes/progress/onboarding-checklist/) | Guider les premières tâches dans un ordre libre, avec un compteur tel que « 3 sur 5 » | Liste, barre de progression et état vide |
| [Quota restant du forfait](/fr/recipes/progress/quota-usage/) | Afficher la part du quota utilisée pour le stockage, les sites ou les utilisateurs | Barre de progression, élément de liste et tableau |

### Rechercher et sélectionner

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Liste des enregistrements](/fr/recipes/find/resource-list/) | Afficher tous les enregistrements d’un type donné : sites, commandes ou utilisateurs | En-tête de page, recherche, sélecteur segmenté, liste et état vide |
| [Filtres dans un panneau latéral](/fr/recipes/find/filter-drawer/) | Filtrer selon au moins trois critères | Panneau latéral, cases à cocher, boutons radio, étiquettes et liste |
| [Barre d’outils d’une liste](/fr/recipes/find/list-toolbar/) | Regrouper la recherche, les filtres, les colonnes et les vues enregistrées au-dessus d’un tableau | Recherche, sélecteur segmenté, paramètres et vue de données |
| [Navigation en bas de liste](/fr/recipes/find/list-bottom/) | Indiquer le nombre de résultats, la position actuelle et comment poursuivre | Pagination, bouton « Afficher plus » et liste déroulante |
| [Sélection par cartes](/fr/recipes/find/choice-cards/) | Associer une description, un prix ou un délai à chaque option | Cartes de sélection, boutons radio et cases à cocher |
| [Liste des courriels et des conversations](/fr/recipes/find/mail-chat-list/) | Identifier l’expéditeur, le sujet et les éléments non lus dans une boîte de réception | Fil, avatar et squelette de chargement |
| [Période du rapport](/fr/recipes/find/report-period/) | Afficher les données d’un rapport pour une période donnée | Sélecteur de dates avec périodes prédéfinies et sélecteur segmenté |

### Modifier et enregistrer

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Fiche détaillée](/fr/recipes/edit/record-card/) | Consulter une fiche et la modifier au besoin | En-tête de page, menu contextuel, carte, liste de propriétés, chronologie |
| [Formulaire de paramètres](/fr/recipes/edit/settings-form/) | Enregistrer un ensemble de paramètres en une seule opération | Cartes, champs, boutons radio, interrupteurs, boutons d’action et notification |
| [Enregistrement du formulaire et gestion des erreurs](/fr/recipes/edit/save-and-errors/) | Indiquer l’enregistrement en cours, les erreurs et les conflits de modification | Bouton, notification, champs et onglets |
| [Parcours de commande](/fr/recipes/edit/checkout/) | Parcourir le panier, la livraison, le paiement et la confirmation | Étapes, cartes de sélection, date, téléphone et champs |
| [Formulaire dans une boîte de dialogue](/fr/recipes/edit/dialog-form/) | Ouvrir un formulaire de deux ou trois champs par-dessus la page en cours | Boîte de dialogue, champs, case à cocher et boutons |
| [Personnalisation des couleurs et du thème](/fr/recipes/edit/brand-theme/) | Choisir la couleur de marque et le thème d’un site | Sélecteur de couleur, générateur de thème et menu |

### Supprimer et annuler

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Suppression](/fr/recipes/remove/delete/) | Supprimer un élément personnel, partagé ou irrécupérable | Liste, notification avec action « Rétablir », confirmation et boîte de dialogue |
| [Sélection de lignes et actions groupées](/fr/recipes/remove/bulk-actions/) | Appliquer une action à plusieurs lignes à la fois | Vue de données, cases à cocher, confirmation et notification |

### Informer

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Tableau de bord à tuiles](/fr/recipes/notify/dashboard/) | Montrer dès l’ouverture ce qui demande une intervention et suivre l’activité | Rubrique des points à traiter, tuiles d’indicateurs et chronologie |
| [Liste des notifications](/fr/recipes/notify/notifications/) | Présenter les événements qui attendent l’utilisateur | Bouton à icône, fenêtre contextuelle, sélecteur segmenté et liste par jour |
| [Copie dans le presse-papiers](/fr/recipes/notify/copy/) | Copier une clé, une commande, un numéro ou un lien | Bouton de copie, bloc de code, champ et tableau |
| [Choisir le type de message](/fr/recipes/notify/which-message/) | Choisir où afficher une information : bandeau, notification ou boîte de dialogue | Bandeau, notification, message temporaire et confirmation |
| [Bandeau système](/fr/recipes/notify/system-bar/) | Annoncer une maintenance ou une échéance de paiement dans tout le produit | Bandeau et bouton |

### Navigation

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Structure de l’interface d’administration](/fr/recipes/navigate/admin-frame/) | Structurer une application avec un menu à gauche et un en-tête de page | Menu, en-tête de page, fil d’Ariane et panneau latéral |
| [En-tête de site](/fr/recipes/navigate/site-header/) | Réunir le logo, les rubriques, la recherche, la langue et le thème sur une ligne | En-tête du site, menu, recherche, sélection de la langue et boutons à icône |

### Présentation visuelle

| Recette | Quand l’utiliser | Composants utilisés |
|:---|:---|:---|
| [Bandeau d’accueil et offre promotionnelle](/fr/recipes/decorate/hero-and-promo/) | Présenter le site et inviter le visiteur à agir dès le premier écran | Titre, texte et boutons |

## Choix des recettes

Ces recettes couvrent les écrans et les actions courants pour lesquels les réalisations divergent souvent entre sites et interfaces d’administration.

- **Liste, fiche et formulaire.** Ces trois écrans permettent de retrouver un enregistrement, de le consulter et de le modifier.
- **Suppression et rubrique vide.** Une erreur peut faire perdre un enregistrement ou laisser l’utilisateur devant une page vide sans savoir quoi faire.
- **Filtres, tableau de bord et notifications.** Ces écrans sont souvent recomposés à partir de composants différents.
- **Copie.** Sur presque tous les écrans, on peut avoir besoin de copier une clé, une commande, un numéro ou un lien.

Chaque recette utilise uniquement les composants disponibles dans la version du Framework associée à cette documentation.

## Organisation d’une recette

- **Exemple.** Manipulez les composants et consultez leurs événements dans le journal sous l’exemple.
- **Quand l’utiliser.** Déterminez dans quels cas choisir cette recette et quand préférer une autre recette ou un autre composant.
- **Composants utilisés.** Retrouvez la documentation de chaque composant et les réglages utilisés.
- **États.** Comparez le chargement, l’absence de données, l’erreur et la lecture seule avec l’affichage habituel.
- **Sur téléphone.** Voyez ce qui passe dans un menu ou sur une deuxième ligne.
- **Densité.** Comparez les présentations normale et compacte côte à côte.
- **Accessibilité.** Suivez le parcours au clavier et les annonces du lecteur d’écran.
- **Bonnes pratiques.** Comparez une mise en œuvre recommandée, encadrée en vert, et une erreur fréquente, encadrée en rouge.
- **Exemple à copier pour une IA.** Copiez le bloc entier dans la tâche de l’agent. Les règles au début du bloc priment sur l’exemple qui les suit.
