---
title: "Notifications"
description: "Utilisez SF.notify et SF.notifications pour afficher, dans la zone de notification commune, un message avec un état, un titre, une action et une durée."
---

# Notifications

Appelez `SF.notify` pour signaler un résultat, tel qu'une sauvegarde réussie, un message envoyé ou un échec. Tous les composants partagent une zone de notification au bord de la fenêtre. Les messages y font file d'attente sans chevauchement. Utilisez `SF.notifications` pour configurer la zone et lire son historique de message.

## Utilisation

```js
const handle = SF.notify({status: 'success', title: 'Enregistré', text: 'Les modifications sont visibles par tous.'});
SF.notify('Lien copié');      // chaîne contenant le texte du message
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // les 50 derniers messages, les plus récents en premier
```

| Paramètre | Comportement |
|:---|:---|
| `status` | Accepte `neutral` (par défaut), `info`, `success`, `warning`, ou `error`. Les valeurs inconnues retombent sur `neutral`. |
| `title`, `text` | Titre et organisme de notification. Fourniture d'au moins un. |
| `action` | Ajoute un bouton décrit par `{label, onSelect(record)}`. Sélectionner le bouton ferme le message. |
| `actions` | Ajoute deux boutons en utilisant un tableau, `[{label, onSelect}, …]`. |
| `duration` | Il est temps d'afficher le message en millisecondes. Utilisez `0` pour le garder ouvert jusqu'à ce qu'il soit rejeté. La valeur par défaut est de cinq secondes. Les mises en garde et les erreurs restent ouvertes jusqu'à ce qu'il soit rejeté par défaut. |
| `icon` | Remplace l’icône d’état. |
| `key` | Les messages avec la même clé partagent une notification. Répète son compteur. Sans clé, les messages sont regroupés par statut, titre et texte. |
| `source` | Identifier qui a soulevé la notification. Inclus dans son historique. |
| `silent` | Lorsque `true`, enregistre le message et envoie son événement sans l'afficher. |

`SF.notify` renvoie `{id, close()}`. Utilisez `SF.notifications.configure({placement, max})` pour choisir un coin (`top-start`, `top-end`, `bottom-start`, ou par défaut `bottom-end`) et le nombre maximum de messages visibles (quatre par défaut). Utilisez `close(id)` pour rejeter un message et `history()` pour lire des enregistrements avec `{id, status, title, text, source, time}`.

## Disponibilité

Disponible depuis Core dès que `core.js` est lancé. Le composant de notification se charge sur le premier appel.

## Exemple

Les boutons soulèvent les notifications avec trois statuts différents. Le troisième inclut une action. Le journal montre l'événement `sf-notification` envoyé avant chaque message apparaît et enregistre la sélection de l'action.

:::example {id="guide/functions/notify" label="Notifications" preview=sandbox log_console=true}
:::

## Cas particuliers

- Sans titre ou texte, `SF.notify` retourne `null`, enregistre un avertissement de console et n'affiche rien.
- Avant l'affichage, le document reçoit un événement `sf-notification` avec l'enregistrement dans `detail`. Un centre de notification peut enregistrer l'enregistrement et appeler `preventDefault()`. Le message reste alors dans l'historique sans apparaître à l'écran.
- Les lecteurs d'écran annoncent immédiatement les erreurs et d'autres statuts poliment.
- Le minuteur s'arrête alors que le pointeur ou le clavier se concentre sur la notification.

## Voir aussi

- [Notifications de toast](/fr/components/feedback/toast/#notifications-de-page) décrit l'apparence et les options d'un message.
- [Fenêtres et panneaux](/fr/guide/smart-components/layers/) explique comment la zone de notification reste au-dessus des dialogues.
