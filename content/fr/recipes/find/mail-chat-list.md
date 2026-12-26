---
title: "Liste des courriels et des conversations"
description: "Affichez les courriels et les conversations avec leur auteur, leur objet et leur état de lecture."
---

# Liste des courriels et des conversations

Regroupez les courriels et les conversations par jour. Chaque ligne permet de reconnaître l’expéditeur, de lire l’objet ou un aperçu et de repérer les messages non lus. Ouvrez la conversation pour en afficher le fil complet.

## Exemple

Dans SIMAI Mail, cliquez sur une ligne pour ouvrir son message à droite et effacer le nombre non lu. Afficher plus charge la semaine précédente. Le menu de ligne ’’ offre Mark comme lue, Archive et Supprimer.

:::example {id="recipes/mail-chat-list/overview" label="Boîte de réception" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Messages, conversations ou notifications avec les expéditeurs dans l’ordre chronologique | Cette recette: un [Liste](/fr/smart/content/list/) groupé par jour |
| Messages dans une conversation | Un [Fil d’activité](/fr/smart/content/list-feed/) avec les entrées plus anciennes en haut et les messages de l’utilisateur à droite |
| Fichiers et versions sans expéditeurs | Un [Liste](/fr/smart/content/list/) avec des icônes et des groupes par clé |
| Mail avec colonnes pour campagnes ou rapports | Une table avec la recette de pied de page de liste |

## États

:::example {id="recipes/mail-chat-list/states" label="État de la liste" preview=sandbox}
:::

## Sur téléphone

Ouvrez le premier exemple à la largeur du téléphone. Seule la liste reste visible et l’ouverture d’un message se dirige vers sa propre page. Les lignes restent sur une ligne par champ de texte.

## Densité

Les messages et les conversations pro utilisent une densité compacte sur le bureau : lignes plus courtes, avatars plus petits et texte plus petit.

:::example {id="recipes/mail-chat-list/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Première ligne : nom de l’expéditeur ou de l’entreprise.
- Deuxième ligne : sujet et aperçu du message, comme « Décembre accord de fourniture — Je l’enverrai cet après-midi ».
- Étiquette les derniers jours « Aujourd’hui » et « Hier », puis montrez la date.
- Utilisez un badge « Attention » pour une réponse en attente.
- Vide : « Votre boîte de réception est vide. » Erreur : « ne peut pas charger les messages. Le serveur de messagerie n’a pas répondu. Vos messages sont toujours là. »

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Liste | [Liste](/fr/smart/content/list/) | `group-by="day"`, `sticky-headings` et `no-wrap`. Définissez `selected` au message ouvert. |
| Avatar | [Avatar](/fr/smart/content/avatar/) | Ligne `avatar`: `{text: "AB"}` pour les initiales teintées, `{icon: "smart_toy"}` pour un bot, ou `shape: "square"` pour une entreprise ou une liste de diffusion |
| Expéditeur et sujet | [Liste](/fr/smart/content/list/) | `text` pour l’expéditeur et `supporting` pour le sujet et l’aperçu |
| Messages non lus | [Liste](/fr/smart/content/list/) | `count` pour un décompte en arrière, un « Atterrissage » `badge` pour une réponse en attente, et `pinned` pour un élément épinglé |
| Actions en ligne | [Liste](/fr/smart/content/list/) | `actions`: Marquer comme lue, Archive et Supprimer (`destructive`) |
| Afficher plus | [Liste](/fr/smart/content/list/) | `has-more` et l’événement `sf-list-load-more` |
| Première peinture | [Liste](/fr/smart/content/list/) | `loading` affiche les squelettes de rangée. |
| Conversation | [Fil d’activité](/fr/smart/content/list-feed/) | Messages dans la conversation ouverte |

## Accessibilité

Navigation au clavier

1. La liste – une page de navigation Tab ; les flèches haut et bas – pour parcourir les lignes, la touche Entrée ouvre la lettre.
2. Shift+F10 ou le raccourci du menu ouvre les actions de la ligne ; «⋯» pour souris et tactile.
3. Grâce aux touches de titres « Aujourd’hui » et « Hier », il est possible de naviguer rapidement entre les titres.
4. Après le bouton « Encore », le tour ne bouge pas, de nouvelles lignes apparaissent.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Ligne | « Anna Bell, accord de fourniture de décembre — je l’enverrai cet après-midi, 3 non lu » | `text`, `supporting`, `count` |
| Ouvrir le message | « Actuel » | `selected` |
| Chargement plus | « 4 messages supplémentaires chargés » | liste |

## Bonnes pratiques

:::example {id="recipes/mail-chat-list/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- Les messages non lus – en gras, avec le nom de l’expéditeur. Le chiffre à la fin indique seulement les conversations où il y a plus d’un nouveau message ; la couleur ne suffit pas à indiquer le type de message.
- Le temps est indiqué par jour. Les titres « Aujourd’hui » et « Hier » remplacent la date dans chaque ligne.
- La première image est constituée de lignes, et non d’une barre de défilement. L’utilisation d’une préparation de la même taille ne modifie pas la liste lorsque de nouveaux messages arrivent.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Liste des courriels et des conversations », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-list group-by="day" sticky-headings no-wrap pour une liste de courriels ou de conversations. Pour les messages à l’intérieur d’une conversation, utilisez sf-list-feed.
2. Affectez l’expéditeur à text, l’objet et l’extrait à supporting, et l’horodatage de regroupement par jour à date. Utilisez avatar {text: initiales} ou, pour une entreprise ou un robot, {icon, shape: "square"}.
3. Affichez l’expéditeur en demi-gras pour un élément non lu. Renseignez count uniquement si une conversation contient plusieurs messages non lus. Signalez une réponse attendue avec badge {text: "En attente", tone: "warning"} et une entrée épinglée avec pinned.
4. Proposez « Marquer comme lu », « Archiver » et « Supprimer » (destructive: true) dans les actions de ligne.
5. Utilisez has-more et sf-list-load-more pour charger la suite. Prévoyez loading pour le premier affichage, empty-text en l’absence de résultats et sf-empty-state kind="error" en cas d’échec.
6. Sur ordinateur, appliquez data-sf-density="compact" au courrier et au chat. Sur téléphone, présentez la liste seule et ouvrez chaque message sur sa propre page. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Boîte de réception" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Anna Belova', supporting: 'Accord de livraison pour décembre – je vous enverrai après le déjeuner.', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Assistant Pro', supporting: 'Il faut obtenir une réponse concernant la demande. № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Attente.', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Lu.', icon: 'drafts'}, {id: 'archive', text: 'Archiver', icon: 'archive'}, {id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* Récupérer les anciens messages. */ });
</script>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| SIMAI Courriel | Boîte de réception et dossiers |
| SIMAI Pro chat | Liste de conversations |
| Portail simai.io | Notifications |

## Voir aussi

- [Liste](/fr/smart/content/list/) — tous les paramètres de la liste
- [Fil d’activité](/fr/smart/content/list-feed/) — messages dans une conversation
- [Avatar](/fr/smart/content/avatar/) — initiales et teintes
