---
title: "Fenêtre de chat"
description: "Reliez la fenêtre de chat au port de l’application pour afficher les conversations, la zone de saisie, le sélecteur d’interlocuteur et « Mes fichiers »."
---

# Fenêtre de chat

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

La fenêtre réunit la liste des discussions, la discussion ouverte, le champ de saisie, le sélecteur d’interlocuteur et « Mes fichiers ». Le chargeur récupère les composants nécessaires : [Liste des discussions](/fr/sets/chat/chat-threads/), [Fil de discussion](/fr/smart/content/list-feed/), [Champ de saisie](/fr/sets/chat/chat-composer/), [Sélecteur d’interlocuteur](/fr/sets/chat/chat-interlocutor/) et [Message de discussion](/fr/sets/chat/chat-message/). Utilisez la fenêtre pour intégrer une interface de discussion complète.

L’hôte fournit les données et répond aux intentions de la fenêtre. Il gère les requêtes réseau, les permissions, la facturation, la mémoire et la livraison. La fenêtre ne conserve que l’état local de page: brouillons pour chaque conversation, qui a déjà échoué réponse a été retrié, et où le focus devrait se déplacer.

**Composant du kit `chat`.** Il est distribué avec [SIMAI Chat](/fr/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`), séparément de SIMAI Framework, sous licence [Pro](/fr/sets/licence/). L’exemple et la référence utilisent la version du kit chargée sur ce site. Le badge indique la version du composant dans ce kit. Les versions de tous les composants figurent dans [Chat](/fr/sets/chat/#version-du-kit).

## Exemple

:::example {id="smart-components/chat-window/overview" label="Conversation, liste et champ de saisie." preview=sandbox}
:::

## Balisage

Dans la mise en forme, il y a une balise indiquant la liste des fonctionnalités : `<sf-chat-window capabilities="…">`. Cette balise indique également que la page transmet un port et des données (voir [Port et intentions](#port-et-intentions)).

- `capabilities` énumère les parties du port supportées par l’hôte (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) et les capacités spécifiques de la fenêtre, séparées par des espaces. La fenêtre omet les fonctionnalités non supportées et répond à leurs intentions avec une réponse non disponible de capacité.
- Utilisez `landmark` et `heading-level` pour intégrer la fenêtre dans une autre page, avec `section` et le niveau de cap `2`.
- Les données portuaires sont également des paramètres: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors` et `notice`. Utilisez `set-data {data}` pour définir plusieurs valeurs à la fois.

## Variantes

### Fenêtre intégrée

`embedded` intègre la fenêtre dans une page avec sa propre bordure et une hauteur déterminée par son conteneur. Dans l’exemple, elle se trouve sous le titre de la page. `landmark="section"` en fait une section de page et `heading-level="2"` définit son titre un niveau sous le titre de page afin que les lecteurs d’écran annoncent correctement la hiérarchie.

Sans `embedded`, la fenêtre occupe la hauteur du port de vue pour une page dédiée. Ces exemples utilisent des fenêtres intégrées pour que les cadres d’exemple puissent s’adapter à leur contenu.

:::example {id="smart-components/chat-window/embedded" label="Fenêtre à l’intérieur d’une page." preview=sandbox}
:::

## États

### Aucune conversation ouverte

Avant l’ouverture d’une conversation, la fenêtre centre un message de bienvenue et le compositeur attend une première question. Si l’hôte ne déclare aucun partenaire (`interlocutors`), la fenêtre remplace le compositeur par « Sélectionnez une conversation à gauche ou commencez une nouvelle ».

:::example {id="smart-components/chat-window/greeting" label="Salutation sans échange de paroles." preview=sandbox}
:::

## Utilisation

### Port et intentions

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

Fournissez le port avec l’action de base `connect-port {port}`. Le port est un objet `{port, version, capabilities, raise}`. Sa fonction `raise` répond à une intention avec `{answer, reason, text, data}`. Le champ `answer` est `applied`, `conflict`, `refused` ou `unavailable`. La fenêtre applique les données retournées dans une réponse réussie comme elle le ferait pour toute donnée entrante.

Chaque intention émet d’abord un événement annulable `sf-chat-window-<Verbe>` window avec `detail` défini à `{request-id, intent, kind, payload}`. Si la page l’annule, la fenêtre refuse l’intention sans appeler le port. Un hôte sans port peut écouter ces événements et répondre avec `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### Fonctions prises en charge par la fenêtre

L’hôte déclare des fonctionnalités de fenêtre supplémentaires dans `capabilities`: `x-archive-view` pour une archive séparée, `x-conversations-paging` pour une autre page de conversations, `x-conversations-search` pour la recherche de titre, `x-conversation-pin` pour le pinning, `x-early-upload` pour le téléchargement immédiat sur la sélection de fichiers, `x-my-files` pour la présentation de Mes fichiers au lieu de la conversation, `x-brief` pour la clarification des tâches dans les réponses, `x-conversation-start` pour le nouveau message direct et le nouveau groupe, `x-members` pour la visualisation des membres du groupe, `x-members-manage` pour la gestion de l’adhésion, `x-reactions` pour les réactions de messages, et `x-reply` pour les réponses aux messages individuels.

### Mise en page et commandes de la page

Les zones sont organisées par le SIMAI Framework : la fenêtre constitue un espace de travail `.sf-workspace` issu du noyau. La largeur du conteneur détermine la disposition, et non celle du navigateur. Un espace de 72rem, comme par exemple, permet d’organiser la liste, la conversation et l’affichage de la source dans des colonnes. La fenêtre affiche une zone à la fois : le lien « Pour les discussions » dans l’en-tête de la conversation renvoie à la liste, et l’affichage de la source apparaît sous forme de panneau au-dessus de la conversation, avec un dégradé. La fenêtre affiche les nœuds de la page : une barre de recherche au-dessus de la liste, un titre, un champ en bas dans la colonne de lecture, et « Mes fichiers » à la place de la conversation. Les éléments de la page – liens, boutons, indicateurs d’utilisation – restent sur la page : les nœuds de la page sont ajoutés dans `parts` une fois que la fenêtre est connectée. La page place son « rail » (ou « élément ») en `parts.shell`, avec la classe `.sf-workspace-rail`. La page peut masquer la liste en utilisant l’attribut `data-sf-workspace-list="hidden"` sur l’interface. Il n’y a plus de classes `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` et `chat-shell--preview-sheet`. Les variables ouvertes : `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` et `--sf-chat-window-border-color`.

### Conversations entre personnes

Activer `people` pour les conversations entre les personnes. Ces fonctionnalités sont activées avec `people`. Les réactions et les réponses nécessitent également leurs propres capacités.

Qui parle. L’affichage du message suit l’auteur. `author.kind` : `person` (par défaut), `assistant`, `agent`, `bot` ; champ non provenant de la version 1.0, lisible uniquement avec `people` et `kind: assistant` sans lequel il s’agit de `assistant`. La personne est un « bulle » et `sf-avatar` (`author.avatar_url` ou `author.avatar`, sinon les initiales). Les autres sont un document sans « bulle » occupant toute la colonne, le texte au niveau du texte des personnes : un signe neutre (pas un visage), un nom, le mot « IA », « Agent » ou « Bot » (la couleur n’est pas la seule différence), « sur demande de… » provenant de `asked_by: {name}` (le nom est dessiné comme il a été donné : l’hôte le fournit au cas correct, « d’Anna »). Pour le document, toutes les parties de la réponse : étapes, sources, fichiers, attente ; la copie et l’affichage sont toujours visibles, l’évaluation n’est visible que pour celui qui l’évalue. Plus de 14 lignes de texte sont automatiquement réduites à « Afficher la totalité »; les tableaux et les propositions ne sont pas réduits. La recherche dans la conversation affiche la réduction uniquement après avoir révélé. Dans une conversation privée (`conversation.type: private`), il n’y a pas de signe ou de nom dans la liste : c’est ce que confirme l’en-tête. Il n’y a pas de modifications pour le document ; la suppression est effectuée avec `can_delete`.

**Disponibilité de l’ordinateur.** Une réponse AI en cours laisse le compositeur disponible. Elle ne fait la file d’attente à personne ou ne se concentre qu’une fois terminée. Seul le message lui-même affiche un bouton stop, et seulement lorsque l’hôte l’autorise (`can_stop`) et `assistant` est présent. La fenêtre émet `wait.stop {conversation_id}`, puisque le port n’a aucun verbe pour arrêter un message individuel.

**Header.** Avec `people`, l’en-tête identifie le partenaire avec l’avatar de la ligne de liste (`avatar`), un titre et un sous-titre (`subtitle` de la ligne ou de la conversation, par exemple « 12 membres » ou « Online »). Le sélecteur d’assistant vide reste caché sans `interlocutors`. Sans `people`, l’en-tête standard reste.

#### Réactions

`message.reactions: [{emoji, count, mine}]` ajoute des puces de réaction sous le message avec un état pressé et un nom accessible tel que « Réaction, 3, le vôtre. » Hover ou focus révèle jusqu’à trois contrôles: Répondre (avec `x-reply`), Réaction, et un menu « de  »de’ avec Édition et Supprimer quand autorisé. Sur les écrans tactiles ils restent visibles et ont des cibles tactiles d’au moins 44 px. Sans `x-reactions` et `x-reply`, un message humain garde ses deux boutons d’origine. Les touches fléchées se déplacent à travers le sélecteur six-emoji. Échap le ferme et retourne le focus à son déclencheur.

`message.react {conversation_id, message_id, emoji, on}` émet `react`. Jusqu’à ce que l’hôte réponde, la puce est en attente (`aria-busy`), ignore d’autres presses, et garde son ancien nombre. Sur `applied` avec `data: {message}`, la fenêtre fusionne le message par révision. Une révision égale est acceptée parce qu’une réaction n’a pas besoin de le changer. Une révision plus ancienne est ignorée. Un refus affiche une ligne de statut calme au-dessus du compositeur sans changement de nombre. Les réactions ne sont pas disponibles pour les messages supprimés et les propres messages non envoyés de l’utilisateur.

#### Répondre à un message

`message.reply_to: {id, author: {name}, text}` apparaît comme une citation en haut d’une bulle ou d’un document, avec le nom, un extrait d’une ligne, et une ligne sur la gauche. Répondre affiche une barre de citation rejetable au-dessus du compositeur et focalise le champ. Échapper dans le champ rejette la barre en premier. Cliquez sur un défilement de citation au message original s’il est dans le flux et le souligne brièvement. Avec `prefers-reduced-motion`, défiler et mettre en valeur n’utilisez pas d’animation. Si l’original n’a pas été chargé, le viewport reste en place et un indice dit « Message non chargé. » Un original supprimé affiche « Message supprimé » (`reply_to.is_deleted` ou un message supprimé dans le flux).

**Envoyer.** Le port 1.0 rejette les champs supplémentaires dans `message.send` (`additionalProperties: false`). Une réponse citée utilise donc l’intention `message.reply` séparée et le même événement `submit` avec `kind: reply`. Il porte les champs habituels plus `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Sans une citation, il utilise la norme `message.send`. L’hôte ajoute un cas à son adaptateur. Une réessayer utilise `message.retry` avec le même `client_key`.

La barre des guillemets s’efface après un envoi réussi. Si l’envoi échoue, elle reste avec le texte de projet. La commutation des conversations le cache. Comme le texte de projet, elle est rappelée par conversation sur cette page et restaurée lorsque l’utilisateur revient.

### Nouvelle conversation privée ou nouveau groupe

Avec `x-conversation-start`, l’en-tête de la liste offre un nouveau message direct et un nouveau groupe. Le formulaire apparaît à la place de la conversation et remplit l’écran sur les téléphones. Le composant `sf-input-lookup` recherche des personnes. La fenêtre demande à l’hôte via `recipients.search {query}` (événement `query`, `kind: recipients`), et la réponse est `data: {items: [{id, name}]}`. Les utilisateurs ne peuvent pas se sélectionner.

Le dialogue personnel commence dès le choix de la personne : `conversation.start {kind: 'private', user_id}`. Le groupe part avec « Créer » : `conversation.start {kind: 'group', title, member_ids, client_key}`. Les deux – un événement `create`. L’hôte répond `applied` avec `data: {conversation}` et fournit une nouvelle liste `conversations`. La fenêtre ferme le formulaire et ouvre la conversation, mettant le focus sur le champ. Les limites du groupe : `limits.group` : par défaut, le nom jusqu’à 120 caractères, jusqu’à 49 personnes, recherche à partir de 2 caractères, jusqu’à 20 réponses. Il n’est pas possible de revenir à la fenêtre précédente ; le port 1.0 n’est pas modifié.

### Membres du groupe

Avec `x-members`, l’en-tête du groupe ouvert (`conversation.type` est `group` ou `channel`) offre aux Membres. La vue des membres remplace la conversation et a un bouton en-tête et en arrière. Échap la ferme et restitue la focalisation aux Membres. L’ouverture demande la liste des membres: `members.list {conversation_id}`, événement `open`, `kind: members`. La réponse est `data: {participants: [{id, name, role}]}` avec jusqu’à 500 personnes. Les rôles sont Propriétaire, Gestionnaire, Membre et Observateur. Sans `x-members-manage`, cette vue est en lecture seule.

Avec `x-members-manage`, la vue prend en charge la gestion de groupe. Son en-tête offre Ajouter quand la conversation a `can_manage`, et Quitter quand elle a `can_leave`. Le menu « = » de chaque ligne offre Rôle, Supprimer et Transférer la propriété seulement si l’hôte a défini les drapeaux de ligne correspondants `canChangeRole`, `canRemove` et `canTransfer`. L’hôte détermine les permissions. Supprimer, Transférer la propriété et Leave nécessitent une confirmation en ligne. Un changement de rôle s’applique immédiatement. Ajouter ouvre le même groupe de personnes et explique que le nouveau membre verra la conversation entière.

Les intentions `member.add`, `member.remove`, `member.role`, `member.transfer` et `member.leave` émettent toutes `apply` avec `kind: member`. Ajouter des membres, changer un rôle, et transférer la propriété renvoie un `{participants}` mis à jour. Supprimer un membre renvoie `{removed_user_id}`. Après que l’utilisateur quitte, la fenêtre ferme la vue des membres et rouvre la conversation. La réponse `can_manage` et `can_leave` remplacent les drapeaux de conversation parce que le transfert de propriété change le rôle du lecteur actuel.

## Accessibilité

- Chaque partie conserve son propre comportement clavier, y compris la navigation avec la touche flèche dans la liste et Entrée dans le compositeur.
- Le compositeur reçoit le focus après une nouvelle conversation, un changement de partenaire ou la dernière réponse en attente. Si l’élément focalisé disparaît, focus se déplace pour restaurer au-dessus du compositeur au lieu de revenir à la page.
- Ouvrir Mes fichiers se concentre sur son titre. Retour et Échap retournent au compositeur. Supprimer demande confirmation dans la ligne et se concentre Annuler. Après suppression, focus se déplace vers la ligne qui a pris sa place.
- La ligne de statut au-dessus du compositeur est une région live polie. Elle reste visible tout en planant ou focalisé. Une erreur utilise `role="alert"` et offre Retry.
- Un conteneur étroit montre une région à la fois. Lorsque la région ciblée est cachée, le Framework se concentre sur la ligne active (`aria-current`) en retournant à la liste, ou à Retour aux conversations en entrant dans la conversation.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `chat`, version `chat-1b76c55e12c8`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-chat-window>` |
| Objet | La fenêtre de chat complète utilise le port d’application `simai.chat-port` 1.0.0. Elle fournit une liste de conversations avec archive, pagination, recherche et pinning, une conversation ouverte avec des messages, propositions, feedback et descriptions de tâches, un compositeur avec des pièces jointes et des questions en attente, une recherche en conversation, un sélecteur de partenaires et Mes fichiers. L’application gère la communication serveur, fournit des données et répond à chaque intention à travers le port ou l’action `settle`. |
| Contrat | `smart.chat-window`, version `1.15.0` |
| Distribution | paquet `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |

### Attributs

- `template` — `string`. Par défaut: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `capabilities` — `string`. Vide par défaut. Capacités portables séparées de l’espace supportées par l’application (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) et extensions de fenêtres (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). La fenêtre offre uniquement des fonctionnalités déclarées. Une intention non supportée reçoit une réponse non disponible sans émettre d’événement. La propriété accepte également un tableau.
- `landmark` — `string`. Par défaut: `main`. Valeurs: `main`, `section`. Utilisez `main` lorsque la fenêtre occupe la page entière. Utilisez `section` à l’intérieur d’une page qui a sa propre `main`.
- `heading-level` — `integer`. Par défaut: `1`. Portée: 1–2. Niveau de cap pour la conversation de la fenêtre et titres de bienvenue. Utilisez `2` dans une autre page.
- `embedded` — `boolean`. Par défaut: `false`. Embed la fenêtre dans la page d’application, en utilisant la hauteur de son conteneur et en dessinant sa propre bordure.
- `no-queue` — `boolean`. Par défaut: `false`. Désactive la file d’attente. En attendant une réponse, le compositeur bloque l’envoi et explique pourquoi.
- `feed-state` — `string`. Par défaut: `ready`. Valeurs: `ready`, `loading`, `revoked`. Données de port `feed_state`: `loading` redessine la colonne et `revoked` efface les éléments de flux, de brouillon et de non-envoi. Définissez via la propriété (`feedState` ou `feed_state` sur le port).
- `me` — `object` Données portuaires `me {id, name}`: identifie le lecteur.
- `conversations` — `array`. Par défaut: `[]`. Données portuaires `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, les plus récents en premier. `pinned` vient du `x-conversation-pin`.
- `conversation` — `object`. Données de port `conversation`: la conversation ouverte `{id, title, interlocutor, can_send, archived, revoked}`, ou `null` quand aucune n’est ouverte.
- `messages` — `array`. Par défaut: `[]`. Données portuaires `messages`: messages dans la conversation ouverte, plus anciens en premier (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`. Par défaut: `{"has_older":false}`. Données portuaires `history {has_older}`.
- `limits` — `object`. Défaut: `{}`. Limites de données de port {body_chars, files_per_message, file_bytes, file_types}. Avec x-conversation-start, la fenêtre a aussi des limites de groupe {title_chars, members_max, search_min, search_max, requête_chars?}, par défaut à 120, 49, 2, 20 et 80. Pour les conversations entre personnes (1.5.0), les limites du module.message_chars ont priorité sur body_chars. Le compositeur et l’éditeur partagent une limite de 4000 si les deux sont désordonnés.
- `interlocutors` — `array`. Données par défaut: `[]`. Données portuaires `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. La première entrée est la valeur par défaut.
- `notice` — `object`. Données de port `notice {kind: info|error, text, retry}`: une ligne au-dessus du compositeur. Erreurs offrent Reessayer quand `retry` est une fonction.
- `conversation-list` — `object`. Par défaut: `{"archived":false,"has_more":false,"loading":false}`. Données de fenêtre (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}`: la liste visible, la disponibilité d’une autre page, l’état de chargement et la recherche.
- `composer-files` — `array`. Données par défaut: `[]`. Données de fenêtre (`x-early-upload`): puces de compositeur dans le format de fichier du port `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` — `object`. Données de la fenêtre (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. L’application fournit l’URL `download_url`.

### Propriétés du document de mise en page

Un nœud de type `smart.chat-window` dans le [document de mise en page](/fr/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepte les éléments suivants :

- propriétés : `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

Les propriétés reprennent les valeurs et les types des attributs correspondants. Fournissez une chaîne pour un attribut de type chaîne (`"size": "1"` et non `1` ; un nombre est rejeté avec le diagnostic `schema_enum` ou `schema_type`). Utilisez `true` ou `false` pour un booléen.

### Méthodes

- `setData(args: object)` — Retourne `object`. Assigne plusieurs éléments de données de port par nom de port ou nom de paramètre, en sautant des clés inconnues. Conserve la méthode 0.3 `applyData(partial)`. Action `set-data` retourne un résultat.
- `settle(args: object)` — Retourne `object`. Permet à une application sans port de répondre à une intention: `result {answer, reason, text, data, current}`. Retourne `unknown-request` si aucune requête en attente ne correspond à l’ID. Conserve la méthode 0.3 `answer(request_id, result)`. Action `settle` retourne un résultat.
- `startConversation()` — Retourne `object`. Démarre une nouvelle conversation à partir d’un bouton de page personnalisé (port `conversation.create`) et résout quand l’application répond. Action `start-conversation` retourne un résultat.
- `openConversation(args: object|string)` — Retourne `object`. Ouvre une conversation (port `conversation.open`). Action `open-conversation` retourne un résultat.
- `focusComposer()` — Retourne `object`. Concentre le compositeur, par exemple depuis le lien de saut de page, ou retourne de Mes fichiers. Action `focus-composer` retourne un résultat.
- `openFiles()` — Retourne `object`. Affiche Mes fichiers au lieu de la conversation (`x-my-files`). Retourne `capability-not-provided` sans cette capacité. Action `open-files` retourne un résultat.
- `closeFiles(args?: object)` — Retourne `object`. Retourne à la conversation. Réglage `focus` à faux feuilles focus en place. Action `close-files` retourne un résultat.
- `setListFooter(args: object)` — Retourne `object`. Définit le contenu de la page sous la liste de conversation, après Mes fichiers (utilisation dans Mirai24). Passez `null` pour le supprimer. Action `set-list-footer` retourne un résultat.
- `openFind(args?: object)` — Retourne `object`. Ouvre la recherche de conversation et concentre son champ. Une requête démarre immédiatement la recherche. L’action open-find renvoie un résultat.
- `closeFind(args?: object)` — Retourne `object`. Ferme la recherche de conversation et restaure le focus à son déclencheur. L’action close-find renvoie un résultat.
- `openPreview(args: object)` — Retourne `object`. Ouvre un aperçu source à côté de la conversation. L’action `open-preview` retourne le résultat.
- `closePreview(args?: object)` — Renvoie `object`. Ferme l’aperçu source et restaure le focus à son déclencheur. L’action `close-preview` renvoie le résultat.
- `openStart(args?: object|string)` — Retours `object`. Affiche la nouvelle conversation ou forme de groupe à la place de la conversation (`x-conversation-start`). Le genre est `private` (par défaut) ou `group`. Retours `capability-not-provided` sans cette capacité. Action `open-start` retourne un résultat.
- `closeStart(args?: object)` — Retourne `object`. Ferme le formulaire. Réglage `focus` à false le focus en place. Sinon focus retourne à la commande qui l’a ouvert. Action `close-start` renvoie un résultat.
- `openMembers()` — Retourne `object`. Affiche les membres du groupe au lieu de la conversation (`x-members`). Retourne `capability-not-provided` sans cette capacité, ou `no-members` si la conversation ouverte n’est pas un groupe. Action `open-members` renvoie un résultat.
- `closeMembers(args?: object)` — Retourne `object`. Ferme la vue des membres. Réglage `focus` à faux feuilles focus en place. Sinon focus retourne à la commande qui l’a ouvert. Action `close-members` retourne un résultat.
- `focus(options?: object)` renvoie `null`. Place le focus sur l’élément de base.
- `applyData(partial: object)` — Retourne `object`. Définit plusieurs éléments de données de port et des données spécifiques à une fenêtre, en sautant des touches inconnues. Chaque élément est également disponible via une propriété du même nom. Retenu de 0.3. L’action `set-data` l’expose dans le manifeste.
- `answer(request_id: string, result: object)` — Retours `boolean`. Fournit une réponse de l’application à une intention: `{answer, reason, text, data, current}`. La fenêtre applique les données des réponses réussies comme données entrantes. Retourne `false` pour un `request_id` inconnu. Retenu à partir de 0.3 pour les hôtes sans port. L’action `settle` l’expose dans le manifeste.
- `request(intent: string, payload?: object)` — Retours `object`. Relève une intention par nom de port. Emits `sf-chat-window-<Verbe>`, appelle ensuite le `raise` du port ou attend le `settle` de l’application. Résout avec la réponse. Une capacité non déclarée renvoie `unavailable` sans événement. Un événement annulé retourne `refused` avec raison `prevented`.
- `connectPort(port: object)` — Retours `object`. Action de base `connect-port {port}`, équivalent à `setHostPort`. Fournit l’adaptateur `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}` qui répond à chaque intention.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Une conversation ouverte depuis la liste (port `conversation.open {conversation_id}`, genre `conversation`), l’archive ou la liste courante a été affichée (`x-archive-view`, `conversations.view {archived}`, genre `list`), ou Mes fichiers ont été demandés (`x-my-files`, `files.list`, genre `files`). Incite également avant que la fenêtre ouvre un aperçu source à côté de la conversation (1.2.0: type `preview`, intention `preview.open`, charge utile `{source}`). La fenêtre gère l’aperçu localement. Annuler l’événement pour ouvrir la liste source de la citation à la place. D’autres cas incluent une demande d’adhésion de groupe (1.4.0, `x-members`, `members.list {conversation_id}`, type `members`), une demande de discussion de message (`x-threads`, `thread.open`, type `thread`), et un document sur le point d’ouvrir dans le même panneau (1.12, `x-blocks`): type `document`, intention `document.open`, charge utile `{document}`.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Demande des messages antérieurs (port `history.older {conversation_id, before_id}`, genre `history`) ou de la page suivante des conversations (`x-conversations-paging`, `conversations.more {archived}`, genre `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Envoie un message (port message.send {conversation_id, corps, fichiers, client_key, interlocuteur}) du compositeur, une suggestion, une brève réponse, ou une question retriée. Une réponse à un message (x-reply) utilise message.reply, kind reply, with the meme datas plus reply_to_id. Enregistrer ou annuler une carte (1.11.0, x-blocks) utilise block.submit, kind block {conversation_id, message_id, block_id, action, revision, valeurs}.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Récupère le même message en utilisant son `client_key` (port `message.retry`, genre `message`), ou récupère une pièce jointe défaillante (port `file.retry {conversation_id, message_id, file_key}`, genre `file`).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Modifie un message contre sa révision (port message.edit). Depuis 1.3.0 l’éditeur de message utilisateur peut soumettre à nouveau contre la révision en cours après un conflit (« Remplacer avec ma version »).
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Supprime un message contre sa révision (message de port.delete, message gentil; depuis 1.3.0, après confirmation en ligne). Utilisé également pour supprimer un fichier enregistré (x-my-files files.supprimer {file_id}, fichier gentil).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Signale le dernier message effectivement lu (port message.read). Depuis 1.3.0 cela fait feu lorsque la fin de la conversation est visible, au plus une fois toutes les 2 secondes et seulement pour un message ultérieur.
- `sf-chat-window-rate` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Tarifs une réponse (port `message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Répond à une modification proposée. L’application envoie exactement la commande proposée (port `proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Vérifie si une réponse arrêtée ou retardée est arrivée (port `wait.check {message_id}`).
- `sf-chat-window-stop` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Arrête d’attendre une réponse (port `wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Commence une nouvelle conversation (port `conversation.create {interlocutor}`), ou une conversation directe ou de groupe (1.4.0, `x-conversation-start`, `conversation.start`, genre `private` `{kind, user_id}` ou `group` `{kind, title, member_ids, client_key}`).
- `sf-chat-window-rename` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Renomme une conversation (port `conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Archives une conversation (port `conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Restaure une conversation à partir de l’archive (port `conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Sélectionne un autre partenaire de discussion et commence une nouvelle conversation (port `interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Cherche la liste par titre (`x-conversations-search`, `conversations.search {query}`) après une pause de saisie ou sur Entrée, ou efface la recherche sur Échappement. Recherche aussi des personnes pour une nouvelle conversation (1.4.0, `x-conversation-start`, `recipients.search {query}`, kind `recipients`).
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Épingle ou déboîte une conversation à partir de ses actions en ligne (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`). Le verbe spécifique au chat est `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Fichiers sélectionnés, supprimés ou collés pour téléchargement immédiat (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Une puce a été retirée du compositeur (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Signale la réponse de l’application du port ou du `settle`: `{request-id, intent, payload, answer, reason}`. Feu après l’application des données de réponse et avant que la fenêtre ne réagit localement, par exemple en déplaçant le focus.
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Recherche de conversation, aperçu des sources, nouvelle forme de conversation, ou membres du groupe ouverts ou fermés: `{kind: find|preview|start|members, open, form?}`. Les états de demande `data-find-open`, `data-preview-open`, `data-start-open`, et `data-members-open` rapportent les mêmes informations.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Une réaction (x-réactions): message.réaction {conversation_id, message_id, emoji, on}. Une réponse appliquée avec des données {message} fusionne par révision.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gestion de l’adhésion de groupe (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, genre `member`. Les boutons suivent les drapeaux d’application (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### Accessibilité

- Rôle: région (`region`).
- Nom accessible: fourni en interne.
- Clés: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`.
- Focus : Chaque partie conserve son comportement clavier (en passant au focus dans la liste, en entrant dans le compositeur). Après avoir commencé une nouvelle conversation ou changé de partenaire, focus se déplace vers le compositeur. Lorsque la dernière réponse en attente de la conversation est terminée, focus revient là sans défilement. Si l’élément focalisé disparaît, par exemple parce que sa ligne a été archivée, focus se déplace vers le contrôle de retour au-dessus du compositeur. Une ligne de statut temporaire disparaît seulement lorsque ni plané ni focalisé et retourne au compositeur. Dans la file d’attente, Editer restaure la question et focalise le compositeur. Enlevez focalise la carte qui prend sa place ou revient vers le compositeur. Ouverture de la recherche de conversation focalise le champ de recherche.

### Balisage minimal

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## Voir aussi

- [Liste des conversations](/fr/sets/chat/chat-threads/) — Le côté gauche de la fenêtre.
- [Fil de messages](/fr/smart/content/list-feed/) — Le flux de conversation.
- [Zone de saisie du chat](/fr/sets/chat/chat-composer/) permet de saisir une question et de joindre des fichiers.
