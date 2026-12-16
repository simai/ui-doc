---
title: "Publication et retour à une version antérieure"
description: "Publiez une page complète et restaurez une version antérieure à partir d’un instantané immuable."
---

# Publication et retour à une version antérieure

Le produit publie des pages. Le framework définit les règles qui empêchent les visiteurs de voir une construction incomplète.

**Snapshot de sortie.** Après avoir construit la page entière, le produit stocke la liste de documents, HTML et dépendances résolus ensemble comme un instantané de sortie immuable. **Snapshot de sortie**. Un enregistrement séparé pointe vers l'instantané actif.

| Point | Sommaire |
|:---|:---|
| Snapshot d'entrée | Paramètres et contenu utilisés pour démarrer la compilation |
| Snapshot de sortie | Document, HTML et dépendances résolus |
| Enregistrement actif | Référence à un résultat complet à afficher |

Appliquer ces règles lors de la publication :

- **Switching snapshots.** Avant de changer de mode, vérifiez que l'enregistrement actif correspond toujours à celui du début de la compilation. Si un autre processus a publié une version plus récente, arrêtez-vous sans la surécrire. Une ancienne tâche qui termine plus tard ne peut remplacer une version plus récente.
- **Rollback est un nouveau commutateur.** Activer un précédent instantané complet sous un numéro de révision **nouveau**. Une requête impasse ne peut alors pas revenir la page à un état encore plus ancien.
- **Une compilation échouée n'active pas un instantané.** Les visiteurs continuent de voir la page précédente alors que l'accès reste autorisé. Si l'accès est révoqué, arrêtez de servir l'instantané précédent.
- **Une page est l'unité de publication.** Une file d'attente peut mettre à jour les pages de façon incrémentale. La norme exige la publication atomique de chaque page et permet de procéder par étapes à des mises à jour à l'échelle du site.

## Exemple : commutation et retour

Supposons que l'article publié ait un en-tête compact. L'enregistrement actif a la révision `7` et pointe vers l'instantané compact-en-tête:

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

Le produit définit ce format d'enregistrement et choisit son nom `schema`.

1. Le produit construit l'article avec l'en-tête élargi et enregistre un nouveau instantané.
2. Avant de changer de mode, il vérifie que la révision active est encore `7`. Si un autre processus a déjà publié la révision `8`, il s'arrête sans changer l'enregistrement actif.
3. Après un commutateur réussi, la révision active est `8`.
4. Pour faire reculer, le produit sélectionne l'instantané précédemment vérifié et définit la révision `9`. Une ancienne requête en attente de révision `7` ou `8` ne peut pas restaurer l'état stale.

Lisez dans le cache en utilisant l'empreinte de l'instantané actif. Lorsqu'une dépendance change, créez un nouveau instantané et conservez le résultat stocké.

## Options d'exécution

Deux approches communes sont les suivantes :

- Une application appuyée sur une base de données stocke plusieurs instantanés complets et un enregistrement actif séparé. Il vérifie de nouveau les permissions avant de lire, de changer ou de retourner.
- Un site statique peut traiter la compilation entière comme l'instantané actif. Construire dans un répertoire temporaire, valider le site complet, puis remplacer la compilation précédente dans une opération.
