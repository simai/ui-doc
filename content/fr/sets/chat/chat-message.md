---
title: "Message de chat"
description: "Présentez la réponse d’un assistant avec mise en forme, sources et évaluation, une question accompagnée de fichiers ou un message entre personnes."
---

# Message de chat

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

Le composant affiche une réponse de l’assistant avec mise en forme, sources, indication de vérification et évaluation, ou une question accompagnée de fichiers. Le modèle `person` affiche les messages échangés entre personnes. Le composant signale chaque action à l’application, qui décide du traitement et assure l’envoi. Utilisez-le dans un fil de discussion que vous composez.

**Composant du kit `chat`.** Il est distribué avec [SIMAI Chat](/fr/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`), séparément de SIMAI Framework, sous licence [Pro](/fr/sets/licence/). L’exemple et la référence utilisent la version du kit chargée sur ce site. Le badge indique la version du composant dans ce kit. Les versions de tous les composants figurent dans [Chat](/fr/sets/chat/#version-du-kit).

## Exemple

:::example {id="smart-components/chat-message/overview" label="Réponse avec mise en forme, sources et évaluation"}
:::

## Balisage

Insérez une balise `<sf-chat-message>`. L’hôte transmet le message, `display` et `features` via des propriétés ou un bloc de paramètres JSON.

- `message` contient le message. En son absence, le composant est vide. Réaffecter la propriété redessine le message, même si la référence à l’objet reste identique.
- `display` contient l’état connu de l’hôte : attente, traitement, évaluation, nouvelle tentative, sources ouvertes et brouillons. Pour le modèle `person`, il distingue aussi les messages de l’utilisateur, les limites de groupe, l’édition et la confirmation de suppression.
- `features` déclare les fonctions proposées par l’interface : évaluation, propositions de modification, mémoire et clarification de la demande.
- Le composant filtre une seconde fois le HTML de la réponse dans le navigateur. Il accepte les paragraphes, listes, citations, blocs de code, tableaux, trois niveaux de titres et les liens `http`, `https`, `mailto` ou relatifs à la racine.

## Variantes

### Conversation entre personnes

Le modèle `person` affiche l’auteur, les messages adjacents regroupés, les messages de l’utilisateur à droite, l’heure, l’indication de modification, les fichiers et les commandes de modification ou de suppression.

:::example {id="smart-components/chat-message/person" label="Message reçu et message envoyé"}
:::

## États

### Réponse en cours de rédaction

Pendant la préparation d’une réponse, une ligne indique l’étape en cours, par exemple « Recherche dans la base de connaissances » ou « Rédaction de la réponse ». Si l’attente est interrompue, prolongée ou que la connexion est perdue, la commande « Actualiser » apparaît.

:::example {id="smart-components/chat-message/waiting" label="Étape en cours"}
:::

### Réponse indisponible

L’hôte fournit les libellés pour les refus, les conversations closes, les erreurs et les quotas. « Réessayer » est disponible sur la dernière réponse en échec jusqu’à la première nouvelle tentative. La fenêtre de chat l’identifie avec la classe `sf-chat-message--last`. Sur un message isolé, c’est la page qui ajoute cette classe. Si le serveur fournit `limit_resets_at`, l’heure de renouvellement du quota apparaît sur la seconde ligne.

:::example {id="smart-components/chat-message/failed" label="Erreur et quota atteint"}
:::

## Utilisation

### Afficher un seul message

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Congés annuels — 28 jours calendaires.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Message dans un fil

La fenêtre insère le message dans le [fil de messages](/fr/smart/content/list-feed/) via son `renderMessage`. Le fil est indépendant du chat. Pour prévisualiser un message isolé, ajoutez vous-même le composant à la page.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Sources et évaluation

Hors des blocs de code, les renvois `[n]` deviennent des boutons si la source correspondante existe. « Sources · N » ouvre la liste. Un renvoi l’ouvre directement sur la source citée. Un extrait de plus de 160 caractères est réduit à deux lignes. Le composant propose « Utile » ou « Pas utile » et permet de préciser le motif et un commentaire. Les événements correspondants sont `rate`, `cancel` et `drafted`.

### Messages entre personnes

L’hôte active ces fonctions au moyen des champs et de `display`. En leur absence, le comportement du message reste celui par défaut.

| Champ ou réglage | Rôle |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`, dans les deux modèles : réactions sous le message. Un clic déclenche `react {id, emoji, on}`. L’application met à jour le compteur. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, dans les deux modèles : citation au-dessus du message. Un clic déclenche `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}` indique l’auteur avec le modèle `default`. |
| `message.asked_by` | `{name}` affiche « à la demande de… » suivi du nom tel que le fournit l’hôte, avec la forme grammaticale appropriée. |
| `display.document` | Affiche le document sur toute la largeur, sans bulle. Copier et évaluer restent visibles. `display.showAuthor: false` masque l’icône et le nom dans un échange individuel. |
| `display.canReact`, `canReply` | Affiche « Réagir » et « Répondre ». Avec `person`, les actions « Modifier » et « Supprimer » passent dans le menu « ⋯ ». Sans ces deux fonctions, les boutons d’origine restent visibles. |
| `display.reacting` | Une réaction est en cours d’envoi. Les clics suivants sont ignorés jusqu’à la réponse. |
| `display.picker` | Le sélecteur de six emoji est ouvert. Son ouverture et sa fermeture émettent `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | Si le message cité est absent du fil, une indication apparaît sans déplacement. S’il a été supprimé, le texte « Message supprimé » apparaît. |
| `display.canStop` | « Arrêter la génération » pendant l’attente d’un document émet `stop {id}`. |
| `display.fold_open` | Le texte long est développé. `toggle {kind: fold, open}`. |

Le texte d’un document se replie à partir d’environ 14 lignes, avec une marge de deux lignes, selon la hauteur de ligne de la colonne. Les tableaux restent visibles et sont exclus du décompte. Les propositions restent hors du texte. L’avatar d’une personne utilise `sf-avatar` (`inert`) et ne reçoit pas le focus dans le fil. Si l’image manque, ses initiales apparaissent dans une couleur atténuée calculée d’après le nom. Les autres auteurs utilisent le balisage `avatars` avec `sf-icon`, car `sf-avatar` ne possède pas de réglage d’icône. Le libellé près du nom provient de `sf-badge`. Sans le moteur d’exécution (widget, projet pilote), l’affichage conserve les lettres et l’icône d’origine et ne dispose pas de `ctx.avatar`.

### Apparence

Le composant lit ces variables sans les définir : `--sf-chat-message-width` (largeur de lecture), `--sf-chat-message-text-color`, `--sf-chat-message-muted-color`, `--sf-chat-message-bubble-color` et `--sf-chat-message-border-color`.

## Accessibilité

- Chaque message est un `article` nommé « Assistant » ou « Vous », ou portant le nom de l’auteur pour `person`. Une réponse en attente utilise `aria-busy="true"`.
- Les boutons de copie, d’évaluation, de sources et de notes portent des noms accessibles. Une région dynamique polie annonce le résultat de la copie ou de l’évaluation. Les erreurs et pertes de connexion utilisent `role="alert"`.
- Dans le formulaire d’évaluation, Entrée valide et Échap ferme. Dans l’éditeur du modèle `person`, Entrée enregistre, Maj+Entrée insère une ligne et Échap annule. À la confirmation de suppression, le focus se place sur « Annuler ».

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `chat`, version `chat-1b76c55e12c8`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-chat-message>` |
| Objet | Affiche une réponse de l’assistant ou son état d’attente, une question avec des fichiers, ou un message entre personnes avec `person`. La réponse peut comporter mise en forme, sources, contrôle, notes, proposition de modification, évaluation et clarification. Le composant signale l’action de l’utilisateur. L’application décide de la suite. |
| Contrat | `smart.chat-message`, version `1.8.2` |
| Distribution | paquet `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |

### Attributs

- `template` — `string`, valeur par défaut : `default`. `default` désigne une réponse de l’assistant ou une question de l’utilisateur (Message dans API.md). `person` représente un échange entre personnes.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `message` — `object`. Message fourni par la propriété ou dans un bloc JSON. Le texte est rendu comme tel et le HTML est filtré. Depuis la version 1.4.0, les messages entre personnes prennent en charge reactions et reply_to. Un document peut également indiquer asked_by.
- `display` — `object`, valeur par défaut : `{}`. État côté application (vue 0.3) : wait, busy, feedback, retried, note, code, sources_open, steps_open, brief, brief_draft. Pour person : own, first, last, showName, editing, askDelete, conflict (1.2.0). Autres champs : divider (1.2.0), day et editLimit (1.3.0). Les échanges entre personnes (1.4.0) ajoutent canReact, canReply, reacting, picker, replyLoaded, replyDeleted, document, showAuthor, canStop, askDelete et fold_open.
- `features` — `object`, valeur par défaut : `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. Fonctions de l’interface : évaluation, propositions de modification, notes de mémoire et clarification de la demande.

### Méthodes

- `focus(options?: object)` renvoie `null`. Place le focus sur l’élément de base.
- `focusField(blockId: string, key?: string)` renvoie `boolean`. Affiche un champ de la fiche et y place le focus (`x-blocks`, 1.7.0). Pour un champ manquant, le document fournit le `id` du bloc de fiche et la clé du champ. Le résultat indique si ce message contient la fiche.
- `settleBlock(blockId: string, result: object)` renvoie `null`. Réponse de l’application à l’envoi d’une fiche (`x-blocks`, 1.6.0) : applied `{block}`, conflict ou refused avec erreurs par champ, motif closed (les boutons disparaissent) ou message de l’application. La fenêtre appelle la méthode et la fiche affiche le résultat.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-chat-message-retry` — `detail` : `{ id?: any, key?: string, kind?: string }`. Nouvelle tentative pour une réponse en échec (`{id}`), un message de l’utilisateur non envoyé (`{key}`, code client) ou un fichier en échec (`{id, key, kind: file}`).
- `sf-chat-message-check` — `detail` : `{ id: any }`. « Actualiser » demande si la réponse est arrivée après une attente prolongée, interrompue ou une perte de connexion (verbe du chat : `check`).
- `sf-chat-message-rate` — `detail` : `{ id: any, value: string, reason?: string|null, note?: string }`. Évaluation « Utile » ou « Pas utile » (`{id, value: up|down}`), ou envoi de la fiche d’évaluation (`{id, value: down, reason, note}`). Les boutons affichent immédiatement le choix et l’application le conserve dans `display.feedback`.
- `sf-chat-message-cancel` — `detail` : `{ id: any, kind: string }`. « Plus tard » ou Échap dans la fiche d’évaluation (`{id, kind: rate}`). L’évaluation « Pas utile » reste enregistrée.
- `sf-chat-message-drafted` — `detail` : `{ id: any, reason: string|null, note: string }`. Le motif ou le commentaire a changé dans la fiche d’évaluation (`{id, reason, note}`). L’application conserve également le brouillon dans `display.feedback.draft`.
- `sf-chat-message-toggle` — `detail` : `{ id: any, kind: string, open: boolean, quiet?: boolean }`. Une partie du message s’est ouverte ou fermée : sources {kind: sources} (display.sources_open), étapes {kind: steps} (display.steps_open, 1.1.0), éditeur {kind: edit} ou confirmation de suppression {kind: delete} du modèle person (display.editing et display.askDelete). Depuis la version 1.4.0, les échanges entre personnes ajoutent le sélecteur {kind: react} et le pliage du texte {kind: fold}.
- `sf-chat-message-open` — `detail` : `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. Une source ou un fichier demande un aperçu via {id, kind: preview, source}. L’application annule l’événement si elle affiche l’aperçu elle-même. Sinon, un renvoi ouvre la liste des sources et un fichier s’ouvre dans un nouvel onglet. Une citation transmet {id, kind: quote, target}, une discussion {id, kind: thread} et l’ouverture d’un document {id, kind: document, document}.
- `sf-chat-message-copied` — `detail` : `{ id: any, done: boolean }`. La réponse et la liste des sources ont été copiées (`{id, done}`). La barre d’actions annonce le résultat dans une région dynamique polie.
- `sf-chat-message-submit` — `detail` : `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. Une réponse de clarification est envoyée comme message (API.md v1.2) : option, texte libre, réponses séparées par un point-virgule (« — » pour une réponse omise) ou « Oui » dans la fiche. Pour l’enregistrement ou l’annulation d’une fiche (1.6.0, `x-blocks`), `{id, kind: block, block_id, action, revision, values}` inclut uniquement les champs modifiés dans `values`. Un champ numérique est transmis sous forme de chaîne. La fenêtre répond via `settleBlock`.
- `sf-chat-message-save` — `detail` : `{ id: any, values: object }`. Pour `person`, envoie le message modifié `{id, values: {body}}` (port `message.edit`). Un texte vide ou inchangé produit `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete` — `detail` : `{ ids: array }`. Pour `person`, l’utilisateur a confirmé la suppression de `{ids: [id]}` (port `message.delete`).
- `sf-chat-message-react` — `detail` : `{ id: any, emoji: string, on: boolean }`. Sélection d’une réaction : {id, emoji, on}. L’application gère le compteur. display.reacting signale une requête en cours.
- `sf-chat-message-reply` — `detail` : `{ id: any }`. « Répondre » transmet {id}. L’application choisit le message auquel répond le champ de saisie.
- `sf-chat-message-stop` — `detail` : `{ id: any }`. Arrêt de l’attente d’un document lorsque display.canStop le permet : {id}.

### Accessibilité

- Rôle : article (`article`).
- Nom accessible: fourni en interne.
- Touches : `Tab`, `Enter`, `Escape`, `Shift+Enter`.
- Le message est un `article` nommé « Assistant » ou « Vous » (auteur ou « Vous » pour `person`). Une réponse en attente utilise `aria-busy`. Les boutons de copie, d’évaluation, de sources et de renvois ont des noms accessibles. Un renvoi ouvre la liste et place le focus sur la source. Une région dynamique polie annonce la copie et l’évaluation. Les erreurs et les pertes de connexion utilisent `role=alert`. Dans le formulaire d’évaluation, Entrée envoie et Échap ferme. Dans une demande de clarification, Entrée valide la réponse personnelle. Pour l’éditeur `person`, Entrée enregistre, Maj+Entrée insère une ligne et Échap annule. La confirmation de suppression place le focus sur « Annuler ».

### Balisage minimal

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Congés annuels — 28 jours calendaires.'}
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## Voir aussi

- [Fil de messages](/fr/smart/content/list-feed/) accueille les messages de la conversation.
- [Zone de saisie du chat](/fr/sets/chat/chat-composer/) permet de saisir une question et de joindre des fichiers.
- [Confirmation d’une modification](/fr/smart/actions/confirm-change/) présente la proposition de modification intégrée à la réponse.
