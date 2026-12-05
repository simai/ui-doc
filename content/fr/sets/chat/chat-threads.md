---
title: "Liste des conversations"
description: "Affichez les conversations de la plus récente à la plus ancienne, groupées par jour. Indiquez la conversation ouverte, renommez ou archivez une conversation, ou chargez les suivantes."
---

# Liste des conversations

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

La liste présente les discussions avec un assistant ou d’autres personnes, des plus récentes aux plus anciennes. Elle les regroupe par date de dernière modification, indique la discussion ouverte et permet de renommer ou d’archiver une discussion directement. Quand la fin de la liste devient visible, elle demande la page suivante. L’application fournit les discussions. Placez cette liste dans la colonne latérale.

**Composant du kit `chat`.** Il est distribué avec [SIMAI Chat](/fr/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`), séparément de SIMAI Framework, sous licence [Pro](/fr/sets/licence/). L’exemple et la référence utilisent la version du kit chargée sur ce site. Le badge indique la version du composant dans ce kit. Les versions de tous les composants figurent dans [Chat](/fr/sets/chat/#version-du-kit).

## Exemple

:::example {id="smart-components/thread-list/overview" label="Conversations par jour, deuxième conversation ouverte"}
:::

## Balisage

Ajouter l’élément dans le balisage. Fournir des conversations à partir d’un script en utilisant `setThreads()`.

- Une conversation a la forme `{id, title, updated_at, archived, caption, unread, avatar}`. `caption` est la ligne sous son titre, comme le nom du partenaire ou le dernier message. `unread` est le nombre non lu et `avatar` est `{image_url, text}`.
- `selected` identifie la conversation ouverte. Après `sf-chat-threads-open`, l’application ouvre la conversation et définit `selected`.
- Utilisez l’emplacement `footer` pour ajouter du contenu sous la liste.

## Variantes

### Liste non groupée

`group-by="none"` affiche une liste continue sans rubriques « Aujourd’hui », « Hier » ou « Plus tôt ». Ce mode convient par exemple aux échanges entre personnes lorsque la dernière ligne affiche leur dernier message. `no-archive` masque les archives, `no-create` le bouton de nouvelle conversation et `no-manage` les actions des lignes.

:::example {id="smart-components/thread-list/ungrouped" label="Conversations sans regroupement ni archive"}
:::

## États

### Chargement

Pendant que la première page se charge, `setLoading(true)` affiche un squelette de liste et marque la liste occupée.

:::example {id="smart-components/thread-list/state-loading" label="Chargement de la première page"}
:::

### Vide

En l’absence de conversations, la liste affiche un message et propose d’en créer une.

:::example {id="smart-components/thread-list/state-empty" label="Aucune conversation"}
:::

## Utilisation

### Données et événements

Utilisez `setThreads()`, `appendThreads()`, `upsert()` et `removeThread()` pour mettre à jour la liste. Utilisez `setStatus()` pour la remplacer par un message, par exemple une erreur.

- `sf-chat-threads-open` — `{id}`. L’utilisateur ouvre une conversation.
- `sf-chat-threads-create` — Nouvelle conversation.
- `sf-chat-threads-rename` — `{id, title}`. L’utilisateur a renommé la conversation directement dans la liste.
- `sf-chat-threads-archive` et `sf-chat-threads-restore` — `{ids, id}`.
- `sf-chat-threads-apply` — `{action, id}`. Une action d’application personnalisée de la propriété `actions`.
- `sf-chat-threads-load-more` — La fin de la liste est devenue visible alors que `has-more` était défini. Si la page suivante ne se charge pas, appelez `moreFailed()`.
- `sf-chat-threads-toggle` — `{archived}`. Naviguez vers ou depuis l’archive.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Avatar de la conversation

`avatar` : `shape` vaut `circle` (par défaut, pour une personne) ou `square` (groupe ou canal). `icon` indique une icône du framework à la place des initiales, par exemple pour un canal, un agent ou un robot. L’image `image-url` est prioritaire. En l’absence de `avatar`, la colonne d’avatars disparaît ; une liste de conversations avec des assistants ne réserve donc pas d’espace à gauche. Les initiales prennent une couleur atténuée calculée d’après le titre (`sf-avatar` `hue="auto"`, voir [Couleur des initiales](/fr/smart/content/avatar/#couleur-des-initiales)). À titre identique, la couleur reste la même. `activity` (`running`, `waiting`, `done`, `stopped`, `failed`) indique l’étape en cours par un petit `sf-badge` dans la ligne avec son propre nom accessible. Une conversation épinglée (`pinned: true`) apparaît en tête dans « Conversations épinglées » (`pinned`) avec la mention « Épinglée » (`pinned-text`). Sans groupes (`group-by="none"`), elle vient simplement en premier. L’application propose ses actions d’épinglage dans `actions` (`{id: "pin", text: "Épingler"}`), reçoit `sf-chat-threads-apply` et renvoie l’enregistrement avec le nouveau `pinned`. Avec `archived`, la liste ne conserve que les conversations archivées ; sinon, elle conserve les autres. Un titre modifié est limité à 120 caractères.

## Accessibilité

- La liste est une région de navigation avec un seul arrêt de `Tab`. `↑`, `↓`, `Home` et `End` déplacent le focus entre les conversations. `Enter` ou `Space` ouvre la conversation.
- La conversation ouverte a `aria-current="page"`.
- `F2` commence à renommer. `Enter` enregistre et `Escape` annule. `Shift+F10` ou la touche Menu ouvre les actions de la ligne.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `chat`, version `chat-1b76c55e12c8`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-chat-threads>` |
| Objet | Liste des conversations, de la plus récente à la plus ancienne, groupées par jour. Elle distingue la conversation ouverte et permet le renommage, l’archivage, la restauration et le chargement de la suite. |
| Contrat | `smart.chat-threads`, version `2.0.5` |
| Distribution | paquet `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur écrit `data-sf-skeleton="rows"` et rend son propre squelette pendant les chargements de données (voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` — `string`. Par défaut: `default`. Valeurs: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `has-more` — `boolean`. Par défaut: `false`. Indique qu’une autre page est disponible. La liste le demande lorsque la fin devient visible.
- `archived` — `boolean`. Par défaut: `false`. Vue d’archive. Offre un moyen de retour, montre restaurer au lieu d’archive, et omet une nouvelle conversation.
- `no-create` — `boolean`. Par défaut: `false`. Cache le bouton Nouvelle conversation.
- `no-manage` — `boolean`. Par défaut: `false`. Désactive les actions de ligne, y compris le menu et F2.
- `no-archive` — `boolean`. Par défaut: `false`. Cache le lien d’archive et l’action de la ligne Archive.
- `group-by` — `string`. Par défaut: `day`. Valeurs: `day`, `none`. `day` groupes par `updated-at` dans le fuseau horaire du lecteur, en utilisant Aujourd’hui, Hier, un jour de semaine, ou une date (comme dans `sf-list`). `none` affiche une seule liste.
- `label` — `string`. Nom accessible pour la région de navigation. Lorsque vide, utilise « Conversations » ou « Archive » dans la langue de la page.
- `loading` — `boolean`. Par défaut: `false`. Affiche un squelette de liste pendant que la première page se charge.
- `status` — `string`. Vide par défaut. Affiche un message, comme une erreur, à la place de la liste. Effacer avec une chaîne vide.
- `selected` — `string`, vide par défaut. Identifiant de la conversation ouverte. Un clic émet open {id}. L’application ouvre la conversation puis met à jour la valeur.
- `threads` — `array` du `object`. Par défaut: `[]`.
- `create-commands` — `array` de `object`. Par défaut: `[]`. Commandes d’en-tête remplaçant Nouvelle conversation: [{id, text, icon?}], fournie en tant que propriété. Une commande sélectionnée émet crée {kind: id}. Une liste vide conserve la commande Nouvelle conversation. Le mode sans création et l’archive cachent ces commandes.
- `actions` — `array`. Par défaut: `[]`.

### Méthodes

- `setThreads(args: object|list)` — Retourne `object`. Remplace la liste, ne conservant que les conversations correspondant à la vue d’archive courante.
- `appendThreads(args: object|list)` — Retourne `object`. Ajoute la page suivante sans dupliquer les conversations existantes.
- `upsert(args: object)` — Retourne `object`. Insère ou met à jour une conversation dans l’ordre des dates.
- `removeThread(args: object|string)` — Retourne `object`. Supprime une conversation dans la liste.
- `moreFailed()` — Retourne `object`. Signifie que la page suivante n’a pas été chargée. Atteindre la fin de la liste le demande à nouveau.
- `rename(args: object|string)` — Retourne `object`. Commence le renommage en ligne, comme F2.
- `openMenu(args: object|string)` — Retourne `object`. Ouvre les actions de conversation, comme le bouton « = » de la ligne ou Maj+F10.
- `setLoading(loading: boolean)` — Retourne `null`. Affiche un squelette et marque la liste occupée pendant que la première page se charge.
- `setStatus(message: string)` — Retourne `null`. Affiche un message à la place de la liste, par exemple une erreur. Une valeur vide l’efface.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-chat-threads-create` — `detail`: `{ kind?: string }`. L’utilisateur a sélectionné Nouvelle conversation ou commande de création (`kind` est son `id`).
- `sf-chat-threads-open` — `detail`: `{ id: any }`. L’utilisateur a demandé une conversation. L’application renvoie `selected`.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. L’utilisateur a rebaptisé une conversation en ligne. Le nouveau titre apparaît immédiatement. Si l’enregistrement échoue, restaurer le titre précédent via upsert.
- `sf-chat-threads-archive` — `detail`: `{ ids?: array, id: any }`. Archive `{ids, id}` (id reste disponible pour les auditeurs de la version 1.0).
- `sf-chat-threads-restore` — `detail`: `{ ids?: array, id: any }`. Restauration `{ids, id}`.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. L’utilisateur a sélectionné une action de ligne définie par l’application: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. La fin de la liste est devenue visible alors que `has-more` a été défini: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`. Naviguez vers ou depuis l’archive.

### Accessibilité

- Rôle : navigation (`navigation`).
- Nom accessible: fourni en interne.
- Clés: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`.
- La liste comporte un seul arrêt de tabulation. Le tabindex mobile privilégie la dernière ligne visitée, puis la conversation ouverte, puis la première ligne. La ligne ouverte porte aria-current=page et utilise une graisse moyenne, ou la couleur de surbrillance du système en mode couleurs forcées. F2 commence le renommage, Entrée enregistre et Échap annule sans atteindre le panneau parent. Quitter le champ enregistre aussi le nom. Le focus revient à la ligne. Maj+F10 ou la touche Menu ouvre les actions. Le bouton « ⋯ » est exclu de l’ordre de tabulation.

### Balisage minimal

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
