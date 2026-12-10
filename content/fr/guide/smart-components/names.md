---
title: "Noms et vocabulaire commun"
description: "Retrouvez les noms de balises, les familles et le registre des noms. Le vocabulaire simai.smart-vocabulary définit les rôles des écrans d’enregistrements, les clés, les verbes, les libellés, les termes de données, les noms d’événements et les alias datés."
---

# Noms et vocabulaire commun

Les composants et les événements suivent les mêmes règles de nommage. Les verbes, les clés et les termes relatifs aux données proviennent de `simai.smart-vocabulary` 1.1.5. Une action porte le même nom d’un composant à l’autre : Studio et les ports de l’hôte emploient ainsi un vocabulaire commun.

## Ce qu'un nom d'étiquette vous dit

- Une balise va de général à spécifique: `sf-[set]-<family>[-<variant>]`. **Mettez la famille avant la variante**, comme dans `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, et `sf-view-table`.
- La **famille** identifie le type de partie, comme `button`, `input`, `menu`, `header`, `view`, ou `slider`. Le membre principal prend seul le nom de famille, comme dans `sf-button`, `sf-input`, `sf-menu`, et `sf-view`. D'autres membres ajoutent une variante. Par exemple, la famille de boutons comprend `sf-button`, `sf-button-icon`, `sf-button-copy`, et `sf-button-close`.
- Ajouter le **set** avant la famille seulement lorsque le composant appartient exclusivement à ce set, comme dans `sf-admin-menu`, `sf-chat-threads`, et `sf-chat-composer`. Les parties partagées omettent le nom de l'ensemble.
- Une partie autonome peut former une famille d'un mot, comme `sf-modal` ou `sf-tabs`. Les parties ayant un rôle similaire, comme les croûtes, les étapes et la pagination, peuvent appartenir à différentes familles.
- Utilisez les paramètres pour changer une apparence de partie. Une table avec une apparence différente est toujours `sf-view-table`.
- Utilisez au plus trois mots après le préfixe.

## Qu'est-ce qu'il faut laisser hors d'un nom d'étiquette

| Omission | Motif | Utiliser à la place |
|:---|:---|:---|
| Aspect ou termes de mise en page tels que compact, horizontal, sombre ou grand | Les paramètres et modèles contrôlent ces fonctionnalités. | Utilisez `sf-admin-menu` avec `compact` au lieu de `sf-admin-menu-compact`. |
| Noms de lieux ou de produits tels que `larena`, `bitrix`, `simai`, ou noms d'écran | Un composant peut se déplacer entre les écrans et les produits. | Désigner le composant à son usage. |
| `--`, `__`, ou `.` | Le balisage par classe utilise ces formulaires pour les modifications et les éléments, comme dans `.sf-menu--compact`. | Séparer les mots par des traits simples. |
| Numéros de version | Le manifeste enregistre la version. | Utilisez le champ `version`. |

## Familles, préfixes et registre

- Le manifeste nomme la famille des composants, par exemple `"family": "menu"`. Le catalogue, la documentation et les composants du groupe Studio par famille de sorte que tous les menus apparaissent ensemble indépendamment de leurs noms de tag.
- ** SIMAI Framework et tous les SIMAI [ensembles de composants](/fr/sets/) partagent le préfixe `sf-`.**
- **Chaque famille a un propriétaire** Un ensemble déclare ses familles, telles que `admin`, `chat`, `mail`, ou `view`, dans son descripteur. Le registre partagé rejette les revendications familiales et les noms dupliqués qui sont déjà pris. Voir [Noms dans les ensembles de composants](/fr/sets/names/).
- ** Les parties partagées appartiennent à SIMAI Framework .** Une partie nécessaire à plus d'un ensemble se déplace dans le Framework en tant que composant Smart partagé. Les ensembles peuvent ensuite l'utiliser pour construire leurs écrans.
- Un composant développé pour un produit peut se déplacer dans un ensemble ou SIMAI Framework sous un nom `sf-`, avec son ancien nom conservé comme un alias daté. Par exemple, `sf-chat-composer` est originaire de UI Chat et a déplacé dans le jeu `chat`.
- Un préfixe [paquet partenaire ou projet](/fr/guide/smart-components/packages/) utilise son propre préfixe. Le préfixe `sf-` est réservé.
- Le contrôle de nom utilise `naming-words.json`, distribué avec la norme, pour identifier les termes du produit interdit, l'emplacement et l'apparence.
- Dans un assemblage, les parties sont identifiées par **roles**, tels que `search`, `list`, et `source`. Les noms de rôle sont locaux à l'assemblage et indépendants des noms de tags.

## Rôles sur un écran d'enregistrement

Un écran d'enregistrement peut être une section d'administration Larena, une fenêtre de chat ou une boîte aux lettres. Chaque produit utilise les rôles dont il a besoin.

| Rôle | Responsabilité | Exemples actuels |
|:---|:---|:---|
| `source` | Demande des données hôtes par un port utilisant `collection`, `query`, `filters`, `sort`, et `page`. Applique uniquement la dernière réponse (`concurrency: latest`), calcule l'état des données et émet des événements pour les mises à jour et les flux non sollicités. | Vue des données, vue des propriétés et ports de chat |
| `search` | Fournit la requête de texte. | Recherche de menus de table et d'administration |
| `filter` | Il fixe les conditions sur les dossiers. | Filtres de table |
| `list` | Affiche les enregistrements, ouvre un seul enregistrement et sélectionne plusieurs enregistrements. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Fournit la page, la taille de la page et la barre d'action en bloc. | `sf-pagination` |
| `feed` | Affiche les nouveaux éléments en bas et charge les plus anciens sur demande. | `sf-list-feed` |
| `record` | Affiche et édite un enregistrement. | `sf-view-properties` |
| `actions` | Fournit des contrôles pour des éléments sélectionnés ou un enregistrement individuel. | Actions de la barre d'outils et de la ligne |
| `composer` | Crée un enregistrement. | Entrée de la conversation avec l'interface utilisateur |
| `confirm` | Demande confirmation avant un changement et répond avec un digest. | `sf-confirm-change` |
| `navigation` | Affiche l'emplacement actuel et permet à l'utilisateur de changer de section. | `sf-admin-menu` |

## Écran des clés de données

| Clé | Type | Étiquette | Propriétaire habituel |
|:---|:---|:---|:---|
| `query` | chaîne | Texte de recherche | recherche |
| `filters` | objet | Filtre | filtre |
| `sort` | Liste de `[{key, direction}]`. La direction est `asc` ou `desc`, avec la colonne primaire en premier. | Ordre de tri | liste. Un changement d'utilisateur est une requête. L'hôte écrit la commande. |
| `sort-hint` | objet | Trier l'indice | source |
| `page` | nombre, à partir de 1 | Page | pagination. Une nouvelle requête conserve la page en cours, sauf si une règle sur `data.query` rétablit la première page. La navigation par curseur lit la clé `cursor` de l’enregistrement. |
| `page-size` | numéro | Comptes rendus par page | une stimulation |
| `items` | liste | Dossiers | source |
| `total` | nombre ou nul | Compteur des dossiers | source |
| `total-exact` | Blooléen | Dénombrement exact | source |
| `has-more` | Blooléen | Plus disponible | source |
| `state` | État | État | source |
| `capabilities` | liste | Capacités | source. La commande apparaît uniquement si l’hôte déclare la capacité correspondante. |
| `selected` | chaîne | Identifiant de l’enregistrement | liste |
| `selection` | liste des chaînes | Identifiants des dossiers | liste |
| `record` | objet | Enregistrement | source |
| `address` | chaîne | Adresse | source |
| `saved-view` | `{id, layer, target}` | Vue enregistrée | list. Les calques sont `package`, `shared` et `personal`. La norme réserve le nom `view`. |
| `settings` | `{layer, …}` | Paramètres | liste |
| `draft` | objet | Projet | zone de saisie ou enregistrement |
| `unread` | numéro | Non lu | source |
| `caption` | chaîne | Légende | source |
| `message` | chaîne | Message du serveur | source |
| `reason` | chaîne | Motif | source |

Pour les clés sur un enregistrement individuel, voir [Entrées: Lignes et nœuds](/fr/guide/smart-components/entries/).

## Noms des événements

- Les demandes utilisent `<tag>-<verb>`. Les événements qui signalent une action terminée utilisent `<tag>-<verb>ed`. Inclure la **component tag**, comme dans `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, et `sf-view-properties-saved`. Lorsqu'une balise change, ses événements sont renommés avec elle. Le composant transmet également les anciens noms après les nouveaux jusqu'à la date d'expiration de l'ancienne balise. Les composants partenaires utilisent leurs propres balises, comme dans `acme-map-pick`.
- Déclarez le verbe dans le manifeste, par exemple `close` ou `saved`. La construction dérive le nom DOM.
- Les événements de flux conservent leurs noms. Par exemple, `chunk` rapporte quelque chose qui s'est passé même si le verbe n'est pas dans le passé (`sf-message-log-chunk`).
- Les noms de rôles tels que `list` et `record` sont locaux au manifeste et Studio. Les noms d'événements DOM utilisent des balises pour que le développeur hôte puisse trouver le composant en faisant une recherche dans le code.
- Omettez les colons et le suffixe `-intent`.
- Les événements fournis par un trait partagé prennent le nom du trait, comme dans `sf-field-reset` avec `tag` dans `detail`.
- Les composants qui utilisent un port hôte reçoivent des résultats dans la réponse hôte. Expédiez un événement supplémentaire en signalant le résultat uniquement lorsqu'un script de page en a besoin.

## Verbes

Une demande utilise un verbe comme `delete`. Un événement au passé indique que l’action a déjà eu lieu. Le vocabulaire commun définit les verbes suivants :

| Verbe | Charge utile | Étiquette | Intention portuaire |
|:---|:---|:---|:---|
| `open` | `{id}` | Ouvrir | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | Ouvrez la vue complète | `list.open` ; sans port — utilisant `address` |
| `close` | `{reason, unsaved}`, annulable | Fermer | — |
| `cancel` | — ou `{id}` pour un flux | Annuler | —. Dans un panneau, utilisez `close {reason: cancelled}` ; pour un flux, demandez à l'hôte d'arrêter d'écrire (`reply-cancel` sur le port de chat) |
| `toggle` | `{id?}` | Commutation | — |
| `expand` | `{id}` | Élargir | `tree.expand` |
| `select` | `{ids}` | Sélectionner | — |
| `refresh` | — | Rafraîchir | `query.change` |
| `count` | — | Compter | `query.count` |
| `load-more` | `{direction: after or before, parent?}` | Afficher plus | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | Enregistrer | `record.mutate {action_id: edit}`, `group.save`, `record.save` et autres |
| `delete` | `{ids, revisions}` | Supprimer | `record.mutate {action_id: delete}`, `record.delete` et autres |
| `targets` | `{id}` | Déplacer des cibles | `node.targets` |
| `create` | `{kind?, parent?}` | Créer | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Renommer | `conversation.rename` |
| `archive` | `{ids}` | Archive | `conversation.archive` |
| `restore` | `{ids}` | Restaurer | `conversation.archive` (arrêt) |
| `move` | `{ids, parent, before, revisions}` | Déplacer | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection or filter, ids?, revisions?}` | Appliquer | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Réinitialiser | — |
| `query` | `{query}` — la requête entière: filtres, recherche, tri de l'ordre et page | Modifier la requête | `query.change` |
| `navigate` | `{id, href}` | Naviguer | navigation par `admin-navigation-port` |
| `download` | `{id}` | Télécharger | téléchargement du fichier |
| `rejected` (événement terminé) | `{files, reason}` | Rejeté | —. Le composant a rejeté le dossier avant de l'écrire. |
| `submit` | `{values, client-key}` | Soumettre | `message.send` |
| `retry` | `{key}` | Réessai | `message.retry`, `file.retry` |
| `read` | `{id}` | Marquer comme suit | `message.read` |
| `rate` | `{id, value, reason?}` | Taux | `message.rate` |
| `attach` | `{files}` | Joindre | téléchargement du fichier |
| `detach` | `{id or key}` | Détachement | suppression de fichier |
| `answer` | `{accepted, digest?}` | Réponse | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Régler l'enregistrement | —. La réponse de l'hôte à un changement record. |
| `minimize` | — | Réduire au minimum | — |
| `reset` sur un champ | `{tag, value, inherited-value, name}`, évènement `sf-field-reset`, annulable | Réinitialiser à la valeur héritée | — |

`refresh` relit les données. `retry` répète une seule modification avec la même clé. Voir [Changements et conflits](/fr/guide/smart-components/data/#changements-et-conflits) pour les verbes qui changent les données de l'hôte et la charge utile que chaque modification porte.

Les réponses AI, les téléchargements de fichiers et les tâches à long terme partagent les événements de flux `begun`, `chunk`, `completed`, `failed`, et `cancelled`. Voir [Cours](/fr/guide/smart-components/data/#cours) pour leur commande.

## Verbes propres aux composants

Un composant peut déclarer son propre verbe d'événement lorsque le vocabulaire partagé manque d'un avec le sens requis. Déclarez le verbe dans le manifeste et fournissez son label. La validation rejette les synonymes des verbes existants. Utilisez le temps passé (`-ed`) pour les événements terminés et le verbe de base pour les demandes. Rendre les notifications du cycle de vie comme `ready` et `update` sont en dehors de l'interface du composant.

| Nom précédent | Nouveau nom |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (fin de flux), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | enlevé sans remplacement |
| `sf-admin-menu-intent` | `sf-admin-menu-<verb>` basé sur `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — nommé d'après le tag compositeur |

Le chat utilise les verbes supplémentaires `check` et `stop`, et le champ d'enregistrement `wait`. Ceux-ci suivent `simai.chat-port` 1.0.0. La requête `stop {conversation, id?}` signifie . . stop attente. . Les valeurs autorisées de `wait` sont `delayed`, `stopped`, `network`, et `none`.

## Termes des données

Les champs de charge utile des événements et les paramètres d'action utilisent des termes de glossaire partagé comme des étiquettes. Studio utilise ces termes pour correspondre les champs aux paramètres :

Texte, texte de recherche, nombre, nombre d’enregistrements, décompte exact, oui/non, date, valeur, identifiant d’enregistrement, identifiants d’enregistrements, enregistrement, enregistrements, état, page, ordre de tri, indication de tri, filtre, vue, réglages, capacités, adresse, message, messages, message du serveur, motif, conversation, conversations, fichier, fichiers, utilisateur, brouillon, clé d’enregistrement, version, soumission, supprimé, non lu, légende, parent, position, présence d’enfants, développé, suite disponible, coché, nom du formulaire, valeur héritée, hérité, origine du changement, désactivé, lecture seule, erreur de champ, enregistrement courant, éléments sélectionnés, actions autorisées, modifiable, niveau, chemin, curseur, règlement de l’enregistrement, motif de fermeture, modifications non enregistrées, réponse de l’utilisateur, vue enregistrée, code de message, sens, enregistrements par page.

## Alias pour les noms précédents

**Tags.** Le [guide de mise à jour](/fr/guide/connection/updating/) liste les renoms de balise de novembre 2026, y compris `sf-table` à `sf-view-table` et `sf-datepicker` à `sf-input-date`. Une balise précédente fonctionne jusqu'à **2027-01-01** et enregistre son remplacement dans la console.

**Clés linguistiques.** Utilisez des clés synchronisées telles que `pages-label` et `show-more-text` dans les fichiers linguistiques et dans `SF.language.register()`. Jusqu'à **2026-12-01**, `sf-pagination` accepte également les clés camelCase précédentes comme `pagesLabel`. Sur d'autres composants, une clé précédente n'a aucun effet sur le texte.

**Ombres.** Les noms des ombres décrivent l'élévation, comme dans `shadow-raised` et `--sf-shadow-overlay`. Les noms numérotés précédents fonctionnent jusqu'à **2027-01-01**. Voir [Nouveaux noms d'ombre](/fr/guide/connection/updating/#nouveaux-noms-des-ombres) pour la cartographie.

**Événements et clés dans la première migration (octobre 2026).** Lorsqu'une famille de composants adopte les nouveaux noms, la couche de compatibilité dépêche le nouvel événement en premier, suivi de ses alias datés. Ils partagent un objet `detail` et une seule annulation. Chaque alias a une date `since` et `remove_after`. Après cette dernière date, l'alias est considéré `expired`.

| Point | Détails |
|:---|:---|
| Total des renoms | 72: 52 résolu, 10 déjà dans SIMAI Framework , 8 hors des plans originaux et résolu par le vocabulaire, et 2 enlevé sans remplacement |
| Même `detail` | 61 conservent la charge utile. Un autre 8 ajoutent des champs et 3 divisent un nom précédent en plusieurs événements. |
| Annulable | 12. Annulation de l'un ou l'autre nom annule les deux. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. Laisser au moins 30 jours et retirer les pseudonymes le premier jour du mois. |

Les hôtes ui-admin, bx-simai.main, bx-simai.property et Larena écoutent 16 noms précédents au total. Prévenez les hôtes avant que les alias expirent. `populated` reste un alias pour `ready`.

Les clés et les événements de flux ont également daté des alias (`since` 2026-10-27, `remove_after` 2026-12-01). La source et le tableau lisent les deux formes. Utilisez le nouveau formulaire dans les manifestes.

| Formulaire précédent | Nouveau formulaire |
|:---|:---|
| Clé `view` | `saved-view` |
| Trier l'entrée `{field, dir}` | `{key, direction}` |
| Objet `page` `{number, size}` | `page` numérique et `page-size` |
| Objet `page` `{cursor}` | Clé d'enregistrement `cursor` |
| Événement de diffusion `started` | `begun` |

Les noms étrangers au vocabulaire des écrans d’enregistrements comprennent `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change` et `sf-notification`. Les indicateurs de saisie et de présence, les confirmations de lecture et les réactions sont réservés. Une tâche longue communique sa progression dans son flux sous la forme `chunk {id, done, total}`. Il n’existe aucun événement `progress`.

**Dimensions des pivots en pixels.** Jusqu'à 2026-12-01, `<sf-spinner>` lit `width`, `height`, `stroke-width`, et `dot-radius`. Le spinner basé sur la classe lit `data-width`, `data-height`, `data-stroke-width`, et `data-dot-radius`. Les paramètres de constructeur correspondants sont `width`, `height`, `strokeWidth`, et `dotRadius`. Un spinner utilisant l'un de ces rendus en pixels et apparaît dans `SF.deprecations.list()`. Utiliser une étape de taille avec `size` ou la classe `sf-loader--size-…`.

**Noms manifestes extérieurs.** Sur `<sf-admin-menu>`, `setHostPort` est un alias pour `connectPort`. L'événement précédent `sf-host-port-request`, auquel la page a répondu avec un port , et le champ `base_revision` pour `baseRevision` dans les paramètres de menu évènements restent disponibles jusqu'en 2026-12-01 . Jusqu'à la même date , `data-sf-drawer-container` est lu comme `data-sf-overlay-container` (changer entrée de journal `attribute-overlay-container`).

** Composant de retrait.** `<sf-theme-generator>` fonctionne jusqu'à **2027-01-01**. Utilisez le [entrée couleur](/fr/smart/forms/color/#couleur-de-la-marque) avec `<sf-input-color variant="brand">` sur l'écran d'apparition ou `variant="theme"` dans l'en-tête du site. Son événement `change` porte les mêmes `theme`, `variables` et `css` comme les événements du générateur. Sur le générateur lui-même, `sf-theme-generator-change` et `sf-theme-change` sont des noms antérieurs pour `change`. Les noms `sf-theme-generator-apply` et `sf-theme-apply` identifient `sf-theme-generator-committed`. Ces alias d'événement restent disponibles jusqu'en 2026-12-01.

### Flux de message: `sf-message-log`

Le paquet `pro` `<sf-message-log>` est le nom précédent de la [alimentation](/fr/smart/content/list-feed/), `<sf-list-feed>`. Les alias suivants fonctionnent jusqu'en 2027-01-01 et sont enregistrés dans `SF.deprecations`. La console rapporte le premier `<sf-message-log>` sur la page une fois.

| Nom précédent | Nom du flux |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)` ; en `context`, utiliser `feed` à la place de `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | pour le réglage de `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

Le flux expédie également chaque événement sous son nom précédent avec le même `detail`. Un appel à `preventDefault()` annuler les deux. Précédemment les alias restent disponibles jusqu'à 2026-12-01: `sf-message-log-load-earlier` cartes à `-load-more`, les champs de message `pending` et `author_name` carte à `growing` et `author-name`, et `remove(id)` cartes à `detach(id)`. Mise à jour des styles de page ciblant `.sf-message-log`, `.sf-message-log__*`, et `--sf-message-log--*` pour utiliser `.sf-list-feed`, `.sf-list-feed__*`, et `--sf-list-feed--*`.

### Noms antérieurs par composante

Les tableaux ci-dessous proviennent des manifestes de sortie de `ui-22467e65a6a9` et de ses paquets et sont mis à jour avec ces manifestes. La dernière colonne donne la date de coupure pour le nom précédent, là où spécifié. La colonne d'état décrit la compatibilité et les rapports de déprécation. Utilisez la première colonne dans le nouveau balisage.

#### `<sf-accordion>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-accordion-toggle` | `sf-accordion:toggle` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-admin-menu-refresh` | `sf-admin-menu-intent` | Appuyé en tant qu'alias | — |

#### `<sf-alert>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `variant` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| Méthode `dismiss()` | `close()` | Appuyé en tant qu'alias | — |

#### `<sf-alert-bar>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — uniquement les valeurs `info`, `success`, `warning`, `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-breadcrumbs-press` | `sf-breadcrumb-click` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-button-copy-copied` | `sf-copy` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-button-copy-copy-failed` | `sf-copy-error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-button-copy-copied` | `sf-copy-button-copied` | Appuyé en tant qu'alias | — |
| événement `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | Appuyé en tant qu'alias | — |

#### `<sf-button-icon>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-chat-composer-submit` | `sf-chat-send` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-composer-stop` | `sf-chat-stop` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-composer-attach` | `sf-chat-files` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-composer-detach` | `sf-chat-action` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-chat-message-retry` | `sf-chat-action` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `display` | `view` | Appuyé en tant qu'alias | 2026-12-01 |

#### `<sf-chat-threads>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-threads-open` | `sf-thread-list-select` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-restore` | `sf-thread-list-unarchive` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-apply` | `sf-thread-list-action` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-toggle` | `sf-thread-list-view` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-create` | `sf-thread-list-create` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-open` | `sf-thread-list-open` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-rename` | `sf-thread-list-rename` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-archive` | `sf-thread-list-archive` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-restore` | `sf-thread-list-restore` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-apply` | `sf-thread-list-apply` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-load-more` | `sf-thread-list-load-more` | Appuyé en tant qu'alias | — |
| événement `sf-chat-threads-toggle` | `sf-thread-list-toggle` | Appuyé en tant qu'alias | — |

#### `<sf-chat-window>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-chat-window-open` | `chat-port:open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-load-more` | `chat-port:older` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-submit` | `chat-port:send` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-retry` | `chat-port:retry` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-save` | `chat-port:edit` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-delete` | `chat-port:delete` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-read` | `chat-port:read` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-rate` | `chat-port:rate` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-retry` | `chat-port:file-retry` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-answer` | `chat-port:decide` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-check` | `chat-port:check` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-stop` | `chat-port:stop` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-create` | `chat-port:create` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-rename` | `chat-port:rename` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-archive` | `chat-port:archive` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-select` | `chat-port:interlocutor` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-open` | `chat-window:view` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-load-more` | `chat-window:more` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-query` | `chat-window:search` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-pin` | `chat-window:pin` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-attach` | `chat-window:attach` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-detach` | `chat-window:detach` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-open` | `chat-window:files` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-chat-window-delete` | `chat-window:file-remove` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| Ajout de `state="waiting"` et de l’attribut `waiting-text` | États existants : `open`, `pending`, `accepted`, `declined`, `expired` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| Ajout de `state="waiting"` et de l’attribut `waiting-text` | États existants : `open`, `pending`, `accepted`, `declined`, `expired` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-confirm-change-answer` | `sf-change-confirm-accept` | Appuyé en tant qu'alias | — |
| événement `sf-confirm-change-answer` | `sf-change-confirm-decline` | Appuyé en tant qu'alias | — |
| événement `sf-confirm-change-expired` | `sf-change-confirm-expire` | Appuyé en tant qu'alias | — |
| événement `sf-confirm-change-answer` | `sf-change-confirm-answer` | Appuyé en tant qu'alias | — |
| événement `sf-confirm-change-expired` | `sf-change-confirm-expired` | Appuyé en tant qu'alias | — |

#### `<sf-contents>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-drawer-open` | `drawer:before-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-drawer-opened` | `drawer:after-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-drawer-close` | `drawer:before-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-drawer-closed` | `drawer:after-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-drawer-snapped` | `drawer:snap` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-dropdown:change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-editor-inline-input` | `sf-inline-edit-input` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-editor-inline-change` | `sf-inline-edit-commit` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-editor-inline-input` | `sf-inline-editor-input` | Appuyé en tant qu'alias | — |
| événement `sf-editor-inline-change` | `sf-inline-editor-change` | Appuyé en tant qu'alias | — |
| événement `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | Appuyé en tant qu'alias | — |

#### `<sf-editor-overlay>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-editor-overlay-apply` | `sf-composition-overlay-action` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-editor-overlay-change` | `sf-composition-overlay-edit` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-editor-overlay-select` | `sf-composition-overlay-select` | Appuyé en tant qu'alias | — |
| événement `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | Appuyé en tant qu'alias | — |
| événement `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | Appuyé en tant qu'alias | — |
| événement `sf-editor-overlay-move` | `sf-composition-overlay-move` | Appuyé en tant qu'alias | — |
| événement `sf-editor-overlay-change` | `sf-composition-overlay-change` | Appuyé en tant qu'alias | — |
| événement `sf-editor-overlay-open` | `sf-composition-overlay-open` | Appuyé en tant qu'alias | — |

#### `<sf-empty-state>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `file-type` | `icon` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-file-download-request` | `sf-download-file:click` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-download-request` | `sf-download-file-download` | Appuyé en tant qu'alias | — |
| événement `sf-file-download-retry` | `sf-download-file-retry` | Appuyé en tant qu'alias | — |
| événement `sf-file-download-request` | `sf-file-download-download` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-file-download-request` | `sf-download-file-request` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-file-download-cancel` | `sf-download-file-cancel` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-file-preview-download` | `sf-file-preview:download` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-preview-detach` | `sf-file-preview:remove` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-finished` | `sf-file-upload:complete` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-attached` | `sf-file-upload:file-add` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-completed` | `sf-file-upload:file-complete` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-failed` | `sf-file-upload:file-error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-rejected` | `sf-file-upload:reject` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-detach` | `sf-file-upload:remove` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-retry` | `sf-file-upload:retry` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-file-upload-attach` | `sf-file-upload:select` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-gallery-closed` | `sf-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-gallery-opened` | `sf-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `text` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `arrows` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `dots` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `space-between` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `speed` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `button-type` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `button-size` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `overlay` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `show-header` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `show-close` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `position` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `width` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `height` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `close-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `header-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `body-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `content-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | Retiré : sans effet, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | Retiré : sans effet, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | Retiré : sans effet, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-header-page-toggle` | `sf-page-header-star` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-header-page-toggle` | `sf-page-header-toggle` | Appuyé en tant qu'alias | — |

#### `<sf-header-site>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into “More” by itself, the tools stay whole` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-header-site-open` | `sf-site-header-open` | Appuyé en tant qu'alias | — |
| événement `sf-header-site-opened` | `sf-site-header-opened` | Appuyé en tant qu'alias | — |
| événement `sf-header-site-close` | `sf-site-header-close` | Appuyé en tant qu'alias | — |
| événement `sf-header-site-closed` | `sf-site-header-closed` | Appuyé en tant qu'alias | — |

#### `<sf-help-mark>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-help-mark-opened` | `sf-help-mark-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-help-mark-closed` | `sf-help-mark-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-input-code-completed` | `sf-code-input:complete` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-input-code-completed` | `sf-code-input-completed` | Appuyé en tant qu'alias | — |
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-datepicker-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `change` | `sf-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-input-image-attach` | `sf-image-field:select` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-input-image-detach` | `sf-image-field:remove` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-input-image-rejected` | `sf-image-field:reject` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-input-image-attach` | `sf-image-field-attach` | Appuyé en tant qu'alias | — |
| événement `sf-input-image-detach` | `sf-image-field-detach` | Appuyé en tant qu'alias | — |
| événement `sf-input-image-library` | `sf-image-field-library` | Appuyé en tant qu'alias | — |
| événement `sf-input-image-rejected` | `sf-image-field-rejected` | Appuyé en tant qu'alias | — |
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-input-lookup-create` | `sf-lookup-create` | Appuyé en tant qu'alias | — |

#### `<sf-input-quantity>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-input-quantity-remove` | `sf-quantity-remove` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Accepté pour compatibilité | — |
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-list-item-open` | `sf-list-item-activate` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-menu-navigate` | `sf-menu:navigate` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-menu-toggle` | `sf-menu:toggle` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-menu-context-select` | `sf-context-menu-select` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-change` | `sf-context-menu-change` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-changed` | `sf-context-menu-changed` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-reset` | `sf-context-menu-reset` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-open` | `sf-context-menu-open` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-opened` | `sf-context-menu-opened` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-close` | `sf-context-menu-close` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-closed` | `sf-context-menu-closed` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-search` | `sf-context-menu-search` | Appuyé en tant qu'alias | — |
| événement `sf-menu-context-tab` | `sf-context-menu-tab` | Appuyé en tant qu'alias | — |
| — | `position` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | — |
| — | `tooltip` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | — |
| — | `tabs` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-closed` | `modal:after-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-minimized` | `modal:after-hide` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-opened` | `modal:after-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-expanded` | `modal:after-show` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-close` | `modal:before-close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-minimize` | `modal:before-hide` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-open` | `modal:before-open` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-expand` | `modal:before-show` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-content-upload` | `modal:before-content-upload` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-modal-content-uploaded` | `modal:after-content-upload` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | Appuyé en tant qu'alias | 2026-12-01 |
| `dismissible` | `unclose` | Appuyé en tant qu'alias | 2026-12-01 |

#### `<sf-pager>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-pagination-apply` | `sf-action-apply` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-action-change` | `sf-action-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-count` | `sf-count-request` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-change` | `sf-page-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-size-change` | `sf-page-size-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-selection-clear` | `sf-selection-clear` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-pagination-load-more` | `sf-show-more` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `bottom` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `top-class` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `total-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `actions` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `action` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `surface-role` | `role` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-profile-picker-select` | `sf-profile-select` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-profile-picker-create` | `sf-profile-create` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-profile-picker-rename` | `sf-profile-rename` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-profile-picker-delete` | `sf-profile-delete` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-profile-picker-reset` | `sf-profile-reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status` | `tone` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status` | `tone` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `invalid` | `error` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-resizer-resize` | `sf-resize` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-button-group-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Appuyé en tant qu'alias | — |

#### `<sf-settings>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `variant` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-slide-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `change` | `sf-range-slider-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `change` | `onSliderChange` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `text-position` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | — |

#### `<sf-sortable>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-sortable-move` | `sf-sortable-intent` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `variant` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size` | `width` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size` | `height` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-steps-change` | `sf-step-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | — |

#### `<sf-switch>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-field-reset` | `sf-field:reset` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-tabs-change` | `sf-tab-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| — | `scheme` | Retiré : sans effet, consigné dans `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-tag-close` | `close` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `status` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `appearance` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-select` | `sf-tree-selection-change` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-move` | `sf-tree-records-drop` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-attach` | `sf-tree-files-drop` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-open` | `sf-tree-item-click` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-toggle` | `sf-tree-item-toggle` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `kind` | `type` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| événement `sf-tree-item-open` | `sf-tree-item-click` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |
| `label` | `text` | Pris en charge, consigné dans `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-view-tree` | `sf-table-tree-intent` | Appuyé en tant qu'alias | — |
| événement `sf-view-open` | `sf-data-view-open` | Appuyé en tant qu'alias | — |
| événement `sf-view-deleted` | `sf-data-view-deleted` | Appuyé en tant qu'alias | — |
| événement `sf-view-answer` | `sf-data-view-answer` | Appuyé en tant qu'alias | — |
| événement `sf-view-state` | `sf-data-view-state` | Appuyé en tant qu'alias | — |
| événement `sf-view-tree` | `sf-data-view-tree` | Appuyé en tant qu'alias | — |
| événement `sf-view-files-drop` | `sf-data-view-files-drop` | Appuyé en tant qu'alias | — |
| événement `sf-view-save` | `sf-data-view-saved-view-intent` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-view-save` | `sf-view-saved-view-intent` | Pris en charge, consigné dans `SF.deprecations` | 2027-01-01 |
| événement `sf-view-list-open` | `sf-data-view-list-open` | Appuyé en tant qu'alias | — |

#### `<sf-view-properties>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-view-properties-delete` | `sf-property-view-delete-record` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-open` | `sf-property-view-open-record` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-close` | `sf-property-view-close` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-open-full` | `sf-property-view-open-full` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-saved` | `sf-property-view-saved` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-failed` | `sf-property-view-failed` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-open` | `sf-property-view-open` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-delete` | `sf-property-view-delete` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-created` | `sf-property-view-created` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-cancel` | `sf-property-view-cancel` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-state` | `sf-property-view-state` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-address-copy` | `sf-property-view-address-copy` | Appuyé en tant qu'alias | — |
| événement `sf-view-properties-favourite` | `sf-property-view-favourite` | Appuyé en tant qu'alias | — |
| — | `unplaced-hint-text` | Retiré : sans effet, consigné dans `SF.deprecations` | — |
| — | `panel-width` | Legacy: lu pour la compatibilité, enregistré dans `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| Nom | Nom précédent | État | Supprimer après |
|:---|:---|:---|:---|
| événement `sf-view-table-select` | `sf-port-output` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-apply` | `sf-table-action-intent` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-save` | `sf-table-column-settings-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-create` | `sf-table-create-intent` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-query` | `sf-table-query-intent` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-refresh` | `sf-table-retry` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-expand` | `sf-table-tree-toggle` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-load-more` | `sf-table-tree-more` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-move` | `sf-table-rows-reorder` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-save` | `sf-table:column-settings-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-save` | `onColumnSettingsChange` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-search-change` | `onSearchEnd` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-template-save` | `onTemplateSave` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-filter-change` | `onFilterUpdate` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-select` | `sf-table-select` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-apply` | `sf-table-apply` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-save` | `sf-table-save` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-create` | `sf-table-create` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-filter-change` | `sf-table-filter-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-query` | `sf-table-query` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-refresh` | `sf-table-refresh` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-search-change` | `sf-table-search-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-sort-change` | `sf-table-sort-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-template-delete` | `sf-table-template-delete` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-template-save` | `sf-table-template-save` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-template-select` | `sf-table-template-select` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-reference-open` | `sf-table-reference-open` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-expand` | `sf-table-expand` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-load-more` | `sf-table-load-more` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-rows-drag` | `sf-table-rows-drag` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-move` | `sf-table-move` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-cell-set` | `sf-table-cell-set` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-view-change` | `sf-table-view-change` | Appuyé en tant qu'alias | — |
| événement `sf-view-table-window` | `sf-table-window` | Appuyé en tant qu'alias | — |

## Voir aussi

- [Intégration dans une page](/fr/guide/smart-components/page/) explique comment écouter les événements sur l'élément.
- [Données du serveur](/fr/guide/smart-components/data/) décrit les réponses de l'hôte et les états de données.
- [Vérifications](/fr/guide/smart-components/quality/) couvre la validation du nom.
