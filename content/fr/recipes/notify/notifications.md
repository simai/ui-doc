---
title: "Liste des notifications"
description: "Présentez les notifications sous forme de liste, distinguez les éléments non lus et proposez les actions de lecture appropriées."
---

# Liste des notifications

Une nouvelle commande, un avis ou un échec de traitement peuvent survenir en l’absence de l’utilisateur. Regroupez ces événements sous la cloche de notifications. Son compteur indique uniquement les éléments qui restent à lire.

## Exemple

Ouvrez une ligne pour effacer son nouveau label et réduire le nombre de sons. Sélectionnez Non lu pour afficher seulement les entrées non lues. Cliquez à l’extérieur pour fermer le panneau et activer la cloche pour la rouvrir.

:::example {id="recipes/notifications/overview" label="Notifications" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## Quand l’utiliser

- Les événements se produisent indépendamment de l’utilisateur, qui doit en apprendre davantage sur eux même après avoir quitté l’écran.
- Les utilisateurs doivent pouvoir les lire plus tard.

Affichez le résultat de l’action de l’utilisateur, comme « Enregistré » ou « Supprimé », dans une [Notification temporaire](/fr/smart/feedback/toast/) dans le coin. Mettez un problème qui nécessite une correction dans la liste [Éléments à traiter](/fr/recipes/notify/dashboard/) du tableau de bord.

## États

Sans notifications, utilisez un état vide pour expliquer ce qui apparaîtra ici. Sans notifications non lues, fournissez un bouton pour afficher toutes les entrées à nouveau. La cloche affiche le nombre non lue. Utilisez des lignes de squelette pendant que la liste se charge.

:::example {id="recipes/notifications/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, les notifications s’ouvrent dans une feuille plein écran. Le commutateur All / Unread s’étend sur toute la largeur. Ouvrez l’exemple en plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/notifications/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Pour les notifications admin, définissez `data-sf-density="compact"` pour réduire les lignes, le commutateur et les boutons par une étape de taille.

:::example {id="recipes/notifications/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| C’est un coup de cloche | [Bouton à icône](/fr/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"` et `scheme="on-surface"`. Utilisez `badge-count` pour le compte non lu et `badge-label` pour l’exprimer en mots. |
| Panneau | [Panneau contextuel](/fr/smart/overlays/popover/) | Placez la cloche dans `slot="trigger"` et le panneau dans `slot="content"`. Utilisez `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` et `placement="bottom-end"`. Placez la cloche en dernier dans sa rangée. Le popover ne se déplace pas automatiquement dans le port de vue, donc cet arrangement maintient le panneau à l’écran lorsqu’il est ouvert du bord sur un téléphone. |
| En-tête du panneau | Un titre du `h2` et un titre du [Bouton](/fr/smart/actions/buttons/) | Utilisez Marquer tout comme lu avec `appearance="ghost"`, `scheme="on-surface"` et `size="1/2"`. Désactiver quand rien ne reste en lecture. |
| Filtre | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Définir `size="1/2"` et `full-width`. Donner au segment non lu un `count`. |
| Lignes | [Liste](/fr/smart/content/list/) | `group-by="day"` et `size="1/2"`. Utilisez `text` pour l’événement, `supporting` pour l’élément connexe, et `date` pour son horodatage. Marquez les lignes non lues avec `badge: {text: 'Nouveau', tone: 'info'}`. |
| Déroulement | Enveloppe | `max-h-g4 overflow-auto` maintient l’en-tête du panneau en place pendant que les lignes défilent. |

## Accessibilité

- Nommer la cloche « Notifications » et inclure le nombre non lu, par exemple « 3 non lu ».
- Le panneau est un dialogue avec un en-tête. `Escape` le ferme et retourne le focus à la cloche.
- Marquez les éléments non lus avec un mot un lecteur d’écran peut annoncer ainsi qu’un point.
- Chaque ligne est une `Tab` stop. `Enter` ouvre l’élément auquel se réfère la notification.

## Bonnes pratiques

:::example {id="recipes/notifications/do-dont" label="Bonnes pratiques"}
:::

- **Comptez uniquement les éléments non lus.** Un compteur qui affiche en permanence le total finit par passer inaperçu. Une fois tout lu, il doit revenir à zéro.
- **Décrivez l’événement sur la ligne.** Nommez-le dans le titre, par exemple « Nouvelle commande 1042 », puis identifiez l’élément concerné sur la seconde ligne. Évitez les titres génériques comme « Notification ».
- La nouveauté, c’est bien plus que la simple couleur. Le signe « Nouveau » est visible, que ce soit en noir et blanc ou avec le lecteur d’écran.
- **Gardez les événements dans une liste.** Une notification temporaire dans un coin disparaît avant que l’utilisateur ait forcément eu le temps de la lire.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Liste des notifications », version ui-1ed6b6c9a040.
Règles
1. Pour la cloche, utilisez sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Notifications". Renseignez badge-count avec le nombre d’éléments non lus et badge-label avec son équivalent textuel. À zéro, le badge disparaît.
2. Utilisez sf-popover label="Notifications" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))". Placez la cloche dans slot="trigger" et le panneau dans slot="content". Alignez la cloche à l’extrémité de la ligne : le panneau ne se repositionne pas et doit tenir dans la fenêtre sur téléphone.
3. Dans l’en-tête du panneau, placez h2 class="flex-1 m-0 text-1 weight-medium" et sf-button appearance="ghost" scheme="on-surface" size="1/2" avec « Tout marquer comme lu ». Définissez disabled si tout est lu. Ajoutez en dessous sf-segmented size="1/2" full-width avec « Toutes », « Non lues » et count.
4. Placez sf-list group-by="day" size="1/2" dans un conteneur max-h-g4 overflow-auto. Renseignez text avec l’événement, supporting avec l’élément concerné et date avec une date ISO. Pour une ligne non lue, ajoutez badge {text: 'Nouvelle', tone: 'info'}.
5. À réception de sf-list-open, ouvrez l’événement, marquez-le comme lu et actualisez badge-count et count.
6. Utilisez sf-toast pour confirmer l’action de l’utilisateur. N’ajoutez pas ce retour à la liste des notifications. -->
<sf-popover label="Notifications" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 Non lus" aria-label="Notifications"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Notifications</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Lire tout."></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Quelles notifications afficher ?" value="all" items='[{"value":"all","label":"Tous"},{"value":"unread","label":"Messages non lus","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Notifications" group-by="day" size="1/2" empty-text="Aucun message non lu."></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'Nouvelle commande 1042', supporting: 'Anna Belova · 3 490 €', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'Nouveau', tone: 'info'}},
    {id: 'n2', text: 'Le commande a été réglée. 1039', supporting: 'Oleg Safin · 6 750 €', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## Voir aussi

- [Tableau de bord à tuiles](/fr/recipes/notify/dashboard/) pour les problèmes qui nécessitent une attention
- [Suppression](/fr/recipes/remove/delete/) pour une notification avec
