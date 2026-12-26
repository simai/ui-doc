---
title: "Choisir le type de message"
description: "Choisissez entre une indication près du champ, une notification, un bandeau ou une boîte de dialogue selon la situation et l’action attendue."
---

# Choisir le type de message

Un message doit expliquer ce qui s’est passé et ce que l’utilisateur peut faire. Choisissez son emplacement selon la portée du problème : un champ, une page ou le produit entier. Distinguez également un retour immédiat, un événement à conserver et une décision à confirmer.

## Exemple

Choisissez un événement pour voir où son message appartient. « Enregistrement enregistré » et « Aucune connexion » montrent un toast dans un coin de la fenêtre.

:::example {id="recipes/which-message/overview" label="Que s’est-il passé ?" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## Quand l’utiliser

| Que s’est-il passé ? | Position | Composante | Quand il disparaît |
|:---|:---|:---|:---|
| Une condition de produit à l’échelle de l’ensemble nécessite une action : espace disque, licence expirante ou site non réactif | Barre au-dessus de l’en-tête | [Bandeau système](/fr/smart/feedback/alert-bar/) | Lorsque la condition s’éclaircit. Les erreurs ne peuvent être minimisées. |
| Une condition de page ou de section : mode en lecture seule, enregistrements cachés par un filtre, ou accès partiel | Début de la page ou de la section | [Alerte](/fr/smart/feedback/alert/) | Lorsque l’état s’éclaircit |
| Un résultat d’action : sauvegardé, envoyé ou échoué en raison d’un problème de connexion | Piquée dans un coin de la fenêtre | [`SF.notify`](/fr/guide/functions/actions/notify/) → [Notification temporaire](/fr/smart/feedback/toast/) | Le succès disparaît automatiquement. Résoudre une erreur avec son bouton de fermeture. |
| Erreurs de champ de formulaire après l’enregistrement | Résumé au-dessus du formulaire et du texte à côté de chaque champ | [Alerte](/fr/smart/feedback/alert/), [Champ de texte](/fr/smart/forms/inputs/) | Lorsque les erreurs sont corrigées |
| Histoire des événements et qui a effectué chaque action | Menu d’administration | Centre de notification Larena | Retenu dans l’histoire |
| Une décision est nécessaire : supprimer, écraser ou quitter sans enregistrer | A côté du bouton ou dans une boîte de dialogue | [Confirmation](/fr/smart/actions/confirm/) | Après la réponse de l’utilisateur |

Différences communes:

- Utilisez les commentaires locaux pour une action de bouton. Affichage « Sauvegardé » au-dessus de l’ensemble du produit lui donne une importance indue.
- Affichez les erreurs de champ à côté des champs pertinents et dans un résumé au-dessus du formulaire. Réservez un toast pour un sauvegarde qui a échoué parce que le serveur était inaccessible ou l’accès a été refusé.
- Les produits qui peuvent être réversibles sont enlevés sans aucune question et permettent à  la recette [Suppression](/fr/recipes/remove/delete/) de revenir.
- Pour un appel dans un article, utilisez une alerte `info` décrite sans boutons.

## Composants utilisés

Les composantes du message partagent ces conventions :

| Élément | Convention commune | Réglages |
|:---|:---|:---|
| État transmis en mots et en couleur | Même vocabulaire tout au long | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Bouton primaire tonal gris et bouton secondaire modéré | Une paire de styles de boutons cohérents | `action-text`, `secondary-action-text` |
| Actions à côté du texte, en se déplaçant en dessous de celui-ci en largeurs étroites | Une règle de mise en page | `actions-layout="auto"` ou `"under"` |
| Réservez le lien en ligne pour « En savoir plus » | Un seul endroit | Au `supporting-text` |
| Hauteur du bouton | Basse hauteur dans la barre d’alerte | Automatique |

## États

Chaque état de cette recette est représenté par le message à son emplacement approprié.

:::example {id="recipes/which-message/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur les écrans étroits, les boutons se déplacent sous le texte et s’alignent avec son démarrage. Ouvrez l’exemple en plein écran et sélectionnez un port de vue téléphonique.

:::example {id="recipes/which-message/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Dans l’interface d’administration, définissez `data-sf-density="compact"` sur la racine pour réduire le texte du message, le rembourrage et les boutons d’une seule étape.

:::example {id="recipes/which-message/density" label="Densité" preview=sandbox}
:::

## Libellés

- **Titre** – ce qui s’est passé : « Enregistrement sauvegardé », « Disque plein à 98 %».
- Explication : que signifie cela et que faire : « Les sites ne pourront plus enregistrer les fichiers ».
- **Bouton.** Utilisez un verbe qui précise l’action, par exemple « Réessayer », « Annuler » ou « Libérer de l’espace ». Évitez le libellé « OK ».
- Gardez les marques d’exclamation et les codes d’erreur hors de l’en-tête. Si le support a besoin d’un code, incluez-le dans le texte de support.

## Accessibilité

- La région de notification de page partagée annonce des toasts d’erreur immédiatement et d’autres toasts poliment. Le minuteur s’arrête pendant que le pointeur ou le clavier se concentre sur le toast.
- La barre d’alerte est une région appelée « Avis importants ». Elle reste silencieuse sur la charge initiale et annonce de nouveaux messages.
- Une alerte en ligne laisse la mise au point en place. Ses boutons sont des commandes natives accessibles avec Tab.
- Après un échec de sauvegarde, déplacez la mise au point du résumé des erreurs au-dessus du formulaire. « Allez à la première erreur » focalise le premier champ invalide.
- Dans une invitation de confirmation, focalisez la réponse sûre. L’Esc annule et Entrée ne supprime pas.

## Bonnes pratiques

- Une tâche accomplie, un nouvel endroit. Il est inutile de signaler « enregistré » ni par un message flottant, ni par une notification sur la page.
- Les erreurs de formulaire – elles apparaissent sur les champs. Le message d’alerte « Formulaire incomplet » apparaît avant même que l’utilisateur trouve le champ concerné.
- Cette ligne n’est pas destinée aux réponses. Elle est destinée à indiquer l’état général du produit.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Choisir le type de message », version ui-1ed6b6c9a040.
Règles
1. Pour un état qui affecte tout le produit et demande une action, placez sf-alert-bar au-dessus de l’en-tête jusqu’au retour à la normale.
2. Pour un état propre à une page ou une rubrique, utilisez sf-alert en haut de la page et retirez-le lorsque la situation est résolue.
3. Pour le résultat d’une action, utilisez SF.notify({status, title, text, action}). Laissez les confirmations de réussite se fermer automatiquement. Pour les erreurs, fixez duration: 0.
4. Pour des champs invalides, placez sf-alert status="error" au-dessus du formulaire avec le résumé « Enregistrement impossible : N erreurs » et l’action « Aller à la première erreur ». Appliquez invalid et error-message aux champs. Réservez SF.notify aux échecs de requête liés, par exemple, à la connexion ou aux autorisations.
5. Conservez l’historique dans le centre de notifications du produit. Évitez d’empiler les messages temporaires.
6. Pour demander une décision, utilisez sf-confirm. Pour une action destructive, utilisez status="danger" et destructive avec le focus sur « Annuler ». Exécutez immédiatement les actions personnelles réversibles et proposez « Rétablir ».
7. Décrivez l’événement dans le titre et nommez le bouton par un verbe. N’ajoutez ni point d’exclamation ni code dans le titre. -->
<sf-alert status="warning" heading="La section « Catalogue » est accessible uniquement en lecture."
  supporting-text="La relocalisation des marchandises vers un nouveau dépôt est en cours ; la maintenance reprendra approximativement à… 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Supprimer la section « Offres »»?"
  consequence="Avec lui, ils partiront. 24 Enregistrements. Il est impossible de les renvoyer.." accept-text="Supprimer la section." decline-text="Annuler"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'La sauvegarde a été effectuée.'});
      else showSummary(await answer.json()); // Résumé des problèmes liés à la forme et aux erreurs des champs.
    } catch {
      SF.notify({status: 'error', title: 'Pas de sauvegarde : pas de connexion.', text: 'Les modifications sont restées sous forme..', duration: 0,
        action: {label: 'Réessayer', onSelect: () => save(record)}});
    }
  }
</script>
```

## Cas d’utilisation

Tout au long de l’interface de Larena, le panneau serveur SIMAI Pro, le courrier, le portail et les sites clients.

## Voir aussi

- [Bandeau système](/fr/recipes/notify/system-bar/)
- [Enregistrement du formulaire et gestion des erreurs](/fr/recipes/edit/save-and-errors/)
- [Suppression](/fr/recipes/remove/delete/)
- [Notifications avec `SF.notify`](/fr/guide/functions/actions/notify/)
